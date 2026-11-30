// Installs the packed @tasteee/zest tarball into clean projects the way a user
// would, builds each one, and drives it in Chromium. It proves what unit tests
// cannot: that the published package, not the workspace source, imports, types,
// bundles and runs in plain HTML, React + TypeScript, Vue 3 and Svelte 5.
//
//   node scripts/consumer-smoke.mjs              all four
//   node scripts/consumer-smoke.mjs plain react  only those
//
// Each project renders a <z-switch>, flips it with a real click, and checks the
// framework's own event binding saw the change. It needs the package built
// (`pnpm build`), Chromium (`playwright install chromium`) and the npm registry.

import { execFileSync } from 'node:child_process'
import { createReadStream, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const here = dirname(fileURLToPath(import.meta.url))
const packageRoot = join(here, '..')
const requested = process.argv.slice(2)
const allScenarios = ['plain', 'react', 'vue', 'svelte']
const scenarios = requested.length ? requested : allScenarios

const workDir = mkdtempSync(join(tmpdir(), 'zest-consumer-'))
const failures = []

const run = (command, args, options = {}) => {
	const resolvedCommand = process.platform === 'win32' && (command === 'npm' || command === 'npx') ? `${command}.cmd` : command
	return execFileSync(resolvedCommand, args, { stdio: 'pipe', encoding: 'utf8', shell: process.platform === 'win32' && resolvedCommand.endsWith('.cmd'), ...options })
}

const write = (dir, file, text) => {
	const path = join(dir, file)
	mkdirSync(dirname(path), { recursive: true })
	writeFileSync(path, text)
}

// --- the tarball ---------------------------------------------------------------

const packTarball = () => {
	const output = run('npm', ['pack', '--pack-destination', workDir, '--silent'], { cwd: packageRoot })
	const name = output.trim().split('\n').pop()
	return join(workDir, name)
}

// --- a static server -----------------------------------------------------------

const contentTypes = {
	'.html': 'text/html',
	'.js': 'text/javascript',
	'.mjs': 'text/javascript',
	'.css': 'text/css',
	'.json': 'application/json',
	'.woff2': 'font/woff2',
	'.svg': 'image/svg+xml'
}

const serve = (rootDir) => {
	const server = createServer((request, response) => {
		const urlPath = decodeURIComponent((request.url ?? '/').split('?')[0])
		if (urlPath === '/favicon.ico') {
			response.writeHead(204)
			response.end()
			return
		}
		const safePath = normalize(urlPath).replace(/^(\.\.[/\\])+/, '')
		let filePath = join(rootDir, safePath)
		const isDirectory = existsSync(filePath) && statSync(filePath).isDirectory()
		if (isDirectory) filePath = join(filePath, 'index.html')
		if (!existsSync(filePath)) {
			response.writeHead(404)
			response.end('not found')
			return
		}
		response.writeHead(200, { 'content-type': contentTypes[extname(filePath)] ?? 'application/octet-stream' })
		createReadStream(filePath).pipe(response)
	})
	return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)))
}

// --- the browser check ---------------------------------------------------------

// Loads the page, clicks the switch, and reads what the framework recorded.
const driveBrowser = async (browser, rootDir, label) => {
	const server = await serve(rootDir)
	const port = server.address().port
	const page = await browser.newPage()
	const problems = []
	page.on('pageerror', (error) => problems.push(`page error: ${error.message}`))
	page.on('console', (message) => {
		if (message.type() === 'error') problems.push(`console error: ${message.text()}`)
	})
	page.on('requestfailed', (request) => problems.push(`request failed: ${request.url()}`))

	try {
		await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' })
		await page.waitForSelector('z-switch')
		const upgrade = await page.evaluate(() => ({
			isDefined: Boolean(customElements.get('z-switch')),
			hasShadow: Boolean(document.querySelector('z-switch')?.shadowRoot),
			hasTokens: getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim().length > 0
		}))
		if (!upgrade.isDefined) problems.push('z-switch is not defined')
		if (!upgrade.hasShadow) problems.push('z-switch rendered no shadow root')
		if (!upgrade.hasTokens) problems.push('ink.css tokens are missing (--text-primary is empty)')

		await page.locator('z-switch').click()
		await page.waitForTimeout(150)
		const recorded = await page.evaluate(() => document.querySelector('#count')?.textContent?.trim())
		const switchIsOn = await page.evaluate(() => Boolean(document.querySelector('z-switch')?.isChecked))
		if (recorded !== '1') problems.push(`the ${label} event handler saw "${recorded}" changes, expected "1"`)
		if (!switchIsOn) problems.push('the switch did not turn on after a click')
	} finally {
		await page.close()
		server.close()
	}
	return problems
}

// --- one project ---------------------------------------------------------------

const createProject = (name, packageJson) => {
	const dir = join(workDir, name)
	mkdirSync(dir, { recursive: true })
	// ZEST_CONSUMER_OVERRIDES='{"some-package":"1.2.3"}' pins a transitive
	// dependency when the registry is serving a broken release of it.
	const overrides = JSON.parse(process.env.ZEST_CONSUMER_OVERRIDES || '{}')
	write(dir, 'package.json', JSON.stringify({ name: `consumer-${name}`, private: true, type: 'module', overrides, ...packageJson }, null, 2))
	return dir
}

// The npm registry is the one thing here we do not control, and a package
// published a minute ago can be listed before its tarball is served. Try a few
// times before calling an install a failure.
const install = (dir, tarball, extra = []) => {
	const attempts = 3
	for (let attempt = 1; attempt <= attempts; attempt += 1) {
		try {
			run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error', tarball, ...extra], { cwd: dir })
			return
		} catch (error) {
			const isLastAttempt = attempt === attempts
			if (isLastAttempt) throw error
			execFileSync('sleep', ['5'])
		}
	}
}

const reportProblems = (name, problems) => {
	const status = problems.length ? 'FAIL' : 'ok'
	console.log(`  ${status}  ${name}`)
	for (const problem of problems) console.log(`        - ${problem}`)
	for (const problem of problems) failures.push(`${name}: ${problem}`)
}

// --- scenarios -----------------------------------------------------------------

// The page every project shares. `count` is where a framework writes how many
// change events it saw; a project that renders its own #count leaves it out.
const pageHtml = (page) => `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<title>consumer</title>
	${page.css ? `<link rel="stylesheet" href="${page.css}" />` : ''}
</head>
<body>
	<div id="app">${page.body ?? ''}</div>
	${page.hasOwnCount ? '' : '<p id="count">0</p>'}
	${page.tail ?? ''}
</body>
</html>
`

const scenarioPlain = async (browser, tarball) => {
	const dir = createProject('plain', {})
	install(dir, tarball)
	const problems = []
	if (existsSync(join(dir, 'node_modules', 'atomico'))) {
		problems.push('atomico was installed as a runtime dependency in plain consumer')
	}
	write(dir, 'index.html', pageHtml({
		css: './node_modules/@tasteee/zest/dist/ink.css',
		body: '<z-switch label="Dark mode"></z-switch>',
		tail: `<script type="module">
			import './node_modules/@tasteee/zest/dist/zest.js'
			let count = 0
			document.querySelector('z-switch').addEventListener('change', () => {
				count += 1
				document.querySelector('#count').textContent = String(count)
			})
		</script>`
	}))
	problems.push(...(await driveBrowser(browser, dir, 'plain DOM')))
	return problems
}

const scenarioReact = async (browser, tarball) => {
	const dir = createProject('react', { scripts: { build: 'vite build' } })
	install(dir, tarball, ['react@^19', 'react-dom@^19', '@types/react@^19', '@types/react-dom@^19', 'typescript@^5', 'vite@^6', '@vitejs/plugin-react@^4'])
	const problems = []
	if (existsSync(join(dir, 'node_modules', 'atomico'))) {
		problems.push('atomico was installed as a runtime dependency in React consumer')
	}
	write(dir, 'vite.config.ts', "import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\nexport default defineConfig({ plugins: [react()] })\n")
	write(dir, 'tsconfig.json', JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', jsx: 'react-jsx', strict: true, noEmit: true, skipLibCheck: false }, include: ['src'] }))
	write(dir, 'src/zest.d.ts', '/// <reference types="@tasteee/zest/react" />\n')
	write(dir, 'index.html', pageHtml({ hasOwnCount: true, tail: '<script type="module" src="/src/main.tsx"></script>' }))
	write(dir, 'src/main.tsx', `import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@tasteee/zest'
import '@tasteee/zest/ink.css'
import { ZButton, ZSelect, ZSwitch, ZTable, type NestedOptionT, type TableColumnT, type TableRowT } from '@tasteee/zest/react'

const selectOptions: NestedOptionT[] = [
	{ value: 'a', label: 'Alpha' },
	{ value: 'b', label: 'Beta' }
]
const tableColumns: TableColumnT[] = [{ key: 'name', label: 'Name' }]
const tableRows: TableRowT[] = [{ id: 1, name: 'Ada' }]

const App = () => {
	const [count, setCount] = useState(0)
	const [selected, setSelected] = useState('a')
	return (
		<>
			<ZSwitch label="Dark mode" onChange={(event) => { if (event.detail.checked) setCount((c) => c + 1) }} />
			<ZButton kind="solid" tone="secondary" size="md">Save</ZButton>
			<ZSelect value={selected} options={selectOptions} onChange={(event) => setSelected(event.detail.value)} />
			<ZTable columns={tableColumns} rows={tableRows} isStriped />
			<z-button kind="outline" tone="primary" size="sm">Raw</z-button>
			<p id="count">{count}</p>
		</>
	)
}

createRoot(document.querySelector('#app')!).render(<App />)
`)

	try {
		run('npx', ['tsc', '--noEmit', '-p', 'tsconfig.json'], { cwd: dir })
	} catch (error) {
		problems.push(`the React typings reject correct usage:\n${error.stdout ?? error.message}`)
	}

	// Wrong values must be a type error on both React wrappers and raw custom elements.
	write(dir, 'negative/bad.tsx', `import { ZButton, ZSwitch } from '@tasteee/zest/react'
export const Bad = () => (
	<>
		<ZButton kind="huge">x</ZButton>
		<ZSwitch tone="purple" />
		<z-button kind="massive">x</z-button>
		<z-switch tone="magenta"></z-switch>
	</>
)
`)
	write(dir, 'tsconfig.negative.json', JSON.stringify({ extends: './tsconfig.json', include: ['src/zest.d.ts', 'negative'] }))
	let negativeOutput = ''
	try {
		run('npx', ['tsc', '--noEmit', '-p', 'tsconfig.negative.json'], { cwd: dir })
	} catch (error) {
		negativeOutput = String(error.stdout ?? '')
	}
	for (const badLiteral of ['"huge"', '"purple"', '"massive"', '"magenta"']) {
		if (!negativeOutput.includes(badLiteral)) {
			problems.push(`the React typings accept ${badLiteral}. tsc said: ${negativeOutput.slice(0, 300) || '(nothing)'}`)
		}
	}

	// Verify Node SSR renders wrappers cleanly without DOM globals or Atomico errors.
	write(dir, 'ssr-check.mjs', `import * as React from 'react'
import { renderToString } from 'react-dom/server'
import { ZButton, ZSelect, ZTable } from '@tasteee/zest/react'

const html = renderToString(
	React.createElement('div', null,
		React.createElement(ZButton, { kind: 'solid', isLoading: true, className: 'cta' }, 'Save'),
		React.createElement(ZSelect, { value: 'a', options: [{ value: 'a', label: 'Alpha' }] }),
		React.createElement(ZTable, { columns: [{ key: 'name', label: 'Name' }], rows: [{ name: 'Ada' }], isStriped: true })
	)
)
if (!html.includes('<z-button kind="solid" is-loading="" class="cta">Save</z-button>')) throw new Error('bad ZButton SSR: ' + html)
if (html.includes('[object Object]')) throw new Error('object serialized into SSR HTML: ' + html)
`)
	try {
		run('node', ['ssr-check.mjs'], { cwd: dir })
	} catch (error) {
		problems.push(`React SSR failed:\n${error.stderr || error.stdout || error.message}`)
	}

	run('npx', ['vite', 'build'], { cwd: dir })
	problems.push(...(await driveBrowser(browser, join(dir, 'dist'), 'React')))
	return problems
}

const scenarioVue = async (browser, tarball) => {
	const dir = createProject('vue', { scripts: { build: 'vite build' } })
	install(dir, tarball, ['vue@^3', 'vue-tsc@^2', 'typescript@^5', 'vite@^6', '@vitejs/plugin-vue@^5'])
	const problems = []
	if (existsSync(join(dir, 'node_modules', 'atomico'))) {
		problems.push('atomico was installed as a runtime dependency in Vue consumer')
	}
	write(dir, 'vite.config.ts', `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
	plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('z-') } } })]
})
`)
	write(dir, 'tsconfig.json', JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', strict: true, noEmit: true, skipLibCheck: false }, include: ['src'] }))
	write(dir, 'src/env.d.ts', '/// <reference types="@tasteee/zest/vue" />\n')
	write(dir, 'index.html', pageHtml({ hasOwnCount: true, tail: '<script type="module" src="/src/main.ts"></script>' }))
	write(dir, 'src/main.ts', `import { createApp } from 'vue'
import '@tasteee/zest'
import '@tasteee/zest/ink.css'
import App from './App.vue'
createApp(App).mount('#app')
`)
	write(dir, 'src/App.vue', `<script setup lang="ts">
import { ref } from 'vue'
import type { NestedOptionT } from '@tasteee/zest/vue'
const count = ref(0)
const options: NestedOptionT[] = [{ value: 'a', label: 'Alpha' }]
const handleChange = (event: CustomEvent<{ checked: boolean }>) => {
	if (event.detail.checked) count.value += 1
}
</script>
<template>
	<z-switch label="Dark mode" @change="handleChange"></z-switch>
	<z-button kind="solid" tone="secondary" is-loading>Save</z-button>
	<z-select value="a" :options="options"></z-select>
	<p id="count">{{ count }}</p>
</template>
`)
	try {
		run('npx', ['vue-tsc', '--noEmit', '-p', 'tsconfig.json'], { cwd: dir })
	} catch (error) {
		problems.push(`the Vue typings reject correct usage:\n${error.stdout ?? error.message}`)
	}

	write(dir, 'negative/Bad.vue', `<template>
	<z-button kind="huge">x</z-button>
	<z-switch tone="purple"></z-switch>
</template>
`)
	write(dir, 'tsconfig.negative.json', JSON.stringify({ extends: './tsconfig.json', include: ['src/env.d.ts', 'negative'] }))
	let vueNegativeOutput = ''
	try {
		run('npx', ['vue-tsc', '--noEmit', '-p', 'tsconfig.negative.json'], { cwd: dir })
	} catch (error) {
		vueNegativeOutput = String(error.stdout ?? '')
	}
	if (!vueNegativeOutput.includes('"huge"')) problems.push(`the Vue typings accept kind="huge". vue-tsc said: ${vueNegativeOutput.slice(0, 300) || '(nothing)'}`)
	if (!vueNegativeOutput.includes('"purple"')) problems.push(`the Vue typings accept tone="purple". vue-tsc said: ${vueNegativeOutput.slice(0, 300) || '(nothing)'}`)

	run('npx', ['vite', 'build'], { cwd: dir })
	problems.push(...(await driveBrowser(browser, join(dir, 'dist'), 'Vue')))
	return problems
}

const scenarioSvelte = async (browser, tarball) => {
	const dir = createProject('svelte', { scripts: { build: 'vite build' } })
	install(dir, tarball, ['svelte@^5', 'svelte-check@^4', 'typescript@^5', 'vite@^6', '@sveltejs/vite-plugin-svelte@^5'])
	const problems = []
	if (existsSync(join(dir, 'node_modules', 'atomico'))) {
		problems.push('atomico was installed as a runtime dependency in Svelte consumer')
	}
	write(dir, 'vite.config.js', "import { defineConfig } from 'vite'\nimport { svelte } from '@sveltejs/vite-plugin-svelte'\nexport default defineConfig({ plugins: [svelte()] })\n")
	write(dir, 'svelte.config.js', "import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'\nexport default { preprocess: vitePreprocess() }\n")
	write(dir, 'tsconfig.json', JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', strict: true, noEmit: true, skipLibCheck: false }, include: ['src'] }))
	write(dir, 'src/app.d.ts', '/// <reference types="@tasteee/zest/svelte" />\n')
	write(dir, 'index.html', pageHtml({ hasOwnCount: true, tail: '<script type="module" src="/src/main.ts"></script>' }))
	write(dir, 'src/main.ts', `import { mount } from 'svelte'
import '@tasteee/zest'
import '@tasteee/zest/ink.css'
import App from './App.svelte'
mount(App, { target: document.querySelector('#app')! })
`)
	write(dir, 'src/App.svelte', `<script lang="ts">
	import type { NestedOptionT } from '@tasteee/zest/svelte'
	let count = $state(0)
	const options: NestedOptionT[] = [{ value: 'a', label: 'Alpha' }]
</script>

<z-switch label="Dark mode" onchange={(event) => { if (event.detail.checked) count += 1 }}></z-switch>
<z-button kind="solid" tone="secondary" is-loading>Save</z-button>
<z-select value="a" {options}></z-select>
<p id="count">{count}</p>
`)
	try {
		run('npx', ['svelte-check', '--tsconfig', './tsconfig.json'], { cwd: dir })
	} catch (error) {
		problems.push(`the Svelte typings reject correct usage:\n${error.stdout ?? error.message}`)
	}

	write(dir, 'negative/Bad.svelte', `<script lang="ts"></script>
<z-button kind="huge">x</z-button>
<z-switch tone="purple"></z-switch>
`)
	write(dir, 'tsconfig.negative.json', JSON.stringify({ extends: './tsconfig.json', include: ['src/app.d.ts', 'negative'] }))
	let svelteNegativeOutput = ''
	try {
		run('npx', ['svelte-check', '--tsconfig', './tsconfig.negative.json'], { cwd: dir })
	} catch (error) {
		svelteNegativeOutput = String(error.stdout ?? '')
	}
	if (!svelteNegativeOutput.includes('"huge"')) problems.push(`the Svelte typings accept kind="huge". svelte-check said: ${svelteNegativeOutput.slice(0, 300) || '(nothing)'}`)
	if (!svelteNegativeOutput.includes('"purple"')) problems.push(`the Svelte typings accept tone="purple". svelte-check said: ${svelteNegativeOutput.slice(0, 300) || '(nothing)'}`)

	run('npx', ['vite', 'build'], { cwd: dir })
	problems.push(...(await driveBrowser(browser, join(dir, 'dist'), 'Svelte')))
	return problems
}

const scenarioRunners = { plain: scenarioPlain, react: scenarioReact, vue: scenarioVue, svelte: scenarioSvelte }

// --- main ----------------------------------------------------------------------

const main = async () => {
	if (!existsSync(join(packageRoot, 'dist', 'zest.js'))) throw new Error('Build the package first: pnpm build')
	const unknown = scenarios.filter((name) => !scenarioRunners[name])
	if (unknown.length) throw new Error(`Unknown scenario: ${unknown.join(', ')}. Choose from ${allScenarios.join(', ')}.`)

	console.log('packing @tasteee/zest')
	const tarball = packTarball()
	const edgePaths = [
		'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
		'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
	]
	const useEdge = process.platform === 'win32' && edgePaths.some((p) => existsSync(p))
	const browser = await chromium.launch(useEdge ? { channel: 'msedge' } : undefined)
	console.log(`consumer smoke test: ${scenarios.join(', ')}`)

	try {
		for (const name of scenarios) {
			try {
				const problems = await scenarioRunners[name](browser, tarball)
				reportProblems(name, problems)
			} catch (error) {
				reportProblems(name, [`could not run: ${String(error.stderr || error.stdout || error.message).slice(0, 800)}`])
			}
		}
	} finally {
		await browser.close()
		rmSync(workDir, { recursive: true, force: true })
	}

	if (failures.length) {
		console.error(`\n${failures.length} problem(s)`)
		process.exit(1)
	}
	console.log('\nevery consumer works')
}

main().catch((error) => {
	console.error(error.message)
	process.exit(1)
})
