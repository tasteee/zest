// Packs @tasteee/zest, extracts the tarball into a clean temp directory, and
// bundles every element subpath (`import "@tasteee/zest/<tag>"`) as well as the
// root import (`import "@tasteee/zest"`) with esbuild (ESM, target chrome125).
// Evaluates each bundle in a fresh happy-dom Window and asserts that the custom
// element(s) actually register. This catches tree-shaking/sideEffects bugs that
// only appear in the published package output.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, renameSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'
import { Window } from 'happy-dom'

const here = dirname(fileURLToPath(import.meta.url))
const packageRoot = join(here, '..')

const run = (command, args, options = {}) => {
	if (process.platform === 'win32' && command === 'npm') {
		return execFileSync('cmd.exe', ['/d', '/s', '/c', ['npm', ...args].join(' ')], {
			stdio: 'pipe',
			encoding: 'utf8',
			...options
		})
	}
	return execFileSync(command, args, {
		stdio: 'pipe',
		encoding: 'utf8',
		...options
	})
}

const packAndExtract = (workDir) => {
	const packOutput = run('npm', ['pack', '--ignore-scripts', '--pack-destination', workDir, '--silent'], { cwd: packageRoot })
	const tarballName = packOutput.trim().split('\n').pop()
	const tarballPath = join(workDir, tarballName)
	execFileSync('tar', ['-xzf', tarballPath, '-C', workDir], { stdio: 'pipe' })
	const pkgDest = join(workDir, 'node_modules', '@tasteee', 'zest')
	mkdirSync(dirname(pkgDest), { recursive: true })
	renameSync(join(workDir, 'package'), pkgDest)
	return pkgDest
}

const evaluateBundle = (code) => {
	const window = new Window({ url: 'http://localhost/' })
	const registered = new Set()
	const origDefine = window.customElements.define.bind(window.customElements)
	window.customElements.define = (name, ctor, options) => {
		registered.add(name)
		return origDefine(name, ctor, options)
	}
	try {
		window.eval(code)
	} finally {
		window.happyDOM.close()
	}
	return registered
}

const bundleImport = async (specifier, resolveDir) => {
	const result = await esbuild.build({
		stdin: {
			contents: `import "${specifier}";`,
			resolveDir
		},
		bundle: true,
		write: false,
		format: 'esm',
		target: 'chrome125'
	})
	return result.outputFiles[0].text
}

const main = async () => {
	if (!existsSync(join(packageRoot, 'dist', 'zest.js'))) {
		throw new Error('Build the package first: pnpm build')
	}

	const workDir = mkdtempSync(join(tmpdir(), 'zest-bundle-check-'))
	const failures = []

	try {
		const pkgDir = packAndExtract(workDir)
		const elementsDir = join(pkgDir, 'dist', 'elements')
		const tags = readdirSync(elementsDir)
			.filter((name) => name.endsWith('.js'))
			.map((name) => name.slice(0, -3))
			.sort()

		if (tags.length === 0) {
			throw new Error('No element entries found in packed dist/elements/')
		}

		for (const tag of tags) {
			const specifier = `@tasteee/zest/${tag}`
			const code = await bundleImport(specifier, workDir)
			if (code.trim().length === 0) {
				failures.push(`${specifier}: bundled output is 0 bytes`)
				continue
			}
			const registered = evaluateBundle(code)
			if (!registered.has(tag)) {
				failures.push(`${specifier}: did not register <${tag}> (registered: ${[...registered].join(', ') || 'none'})`)
			}
		}

		const rootCode = await bundleImport('@tasteee/zest', workDir)
		if (rootCode.trim().length === 0) {
			failures.push('@tasteee/zest: bundled output is 0 bytes')
		} else {
			const rootRegistered = evaluateBundle(rootCode)
			const missing = tags.filter((tag) => !rootRegistered.has(tag))
			if (missing.length > 0) {
				failures.push(`@tasteee/zest root import did not register: ${missing.join(', ')}`)
			}
		}

		if (failures.length > 0) {
			console.error(failures.map((f) => `- ${f}`).join('\n'))
			process.exitCode = 1
			return
		}

		console.log(`bundle registration: all ${tags.length} elements registered via subpath and root imports`)
	} finally {
		rmSync(workDir, { recursive: true, force: true })
	}
}

main().catch((error) => {
	console.error(error.message)
	process.exit(1)
})
