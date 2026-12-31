import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const out = '/tmp/shots'; mkdirSync(out, { recursive: true })
const sel = (l, v) => `<label>${l}<z-select size="xs" aria-label="${l}" value="${v}" style="width:9rem"></z-select></label>`
const bar = (attrs, compact) => `<div class="bar" ${compact ? 'data-density="compact"' : ''}>${sel('Preset', 'Ink')}<z-theme-switcher ${attrs}></z-theme-switcher>${sel('Density', 'Compact')}<z-button size="xs" kind="outline">Reset</z-button></div>`
const page = (dir, theme, size) => `<!doctype html><html data-theme="${theme}"><head><link rel="stylesheet" href="/${dir}/ink.css"><link rel="stylesheet" href="/${dir}/fonts.css"><style>
body{margin:0;padding:20px;width:760px;box-sizing:border-box;font-family:var(--font-sans);background:var(--surface-page);color:var(--text-secondary);font-size:12px}
.bar{display:flex;align-items:center;gap:12px;padding:12px;border-block:1px solid var(--border-default);margin-bottom:14px}label{display:flex;align-items:center;gap:8px}</style></head><body>
${bar(`size="${size}"`)}${bar(`size="${size}" is-icon-only`)}${bar(`size="${size}" kind="icon"`)}${bar(`size="${size}"`, true)}
<div id="sizes" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"></div>
<script type="module">import '/${dir}/zest.js'
for (const s of document.querySelectorAll('z-select')) s.options=[{value:s.getAttribute('value'),label:s.getAttribute('value')}]</script></body></html>`
const server = createServer((q, r) => {
	const u = new URL(q.url, 'http://x')
	if (u.pathname === '/bar') { r.setHeader('content-type', 'text/html'); return r.end(page(u.searchParams.get('dir'), u.searchParams.get('theme'), u.searchParams.get('size'))) }
	const lib = /^\/(before|after)\//.test(u.pathname)
	let f = lib ? join('/tmp', u.pathname) : join('site/dist', u.pathname)
	if (!existsSync(f) || statSync(f).isDirectory()) f = 'site/dist/index.html'
	r.setHeader('content-type', types[extname(f)] ?? 'application/octet-stream'); createReadStream(f).pipe(r)
}).listen(4180)
const browser = await chromium.launch()
const report = {}
for (const theme of ['light', 'dark']) {
	const ctx = await browser.newContext({ viewport: { width: 760, height: 330 }, deviceScaleFactor: 2, colorScheme: theme })
	await ctx.addInitScript(() => localStorage.clear())
	for (const [dir, size] of [['before', 'sm'], ['after', 'xs']]) {
		const p = await ctx.newPage()
		p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(dir, m.text()))
		await p.goto(`http://localhost:4180/bar?dir=${dir}&theme=${theme}&size=${size}`)
		await p.waitForFunction(() => customElements.get('z-theme-switcher')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(900)
		await p.screenshot({ path: `${out}/${dir}-${theme}.png` })
		report[`${dir}-${theme}`] = await p.evaluate(async () => {
			const h = (e) => e.getBoundingClientRect().height
			const bars = [...document.querySelectorAll('.bar')].map((b) => ({ switcher: h(b.querySelector('z-theme-switcher')), select: h(b.querySelector('z-select')), button: h(b.querySelector('z-button')) }))
			const box = document.querySelector('#sizes'), sizes = {}
			for (const density of ['default', 'compact']) for (const size of ['xs', 'sm', 'md', 'lg']) for (const kind of ['segmented', 'icon']) {
				box.innerHTML = `<div data-density="${density}"><z-theme-switcher size="${size}" kind="${kind}"></z-theme-switcher><z-button size="${size}">x</z-button></div>`
				await new Promise((d) => setTimeout(d, 60))
				sizes[`${density} ${size} ${kind}`] = [h(box.querySelector('z-theme-switcher').shadowRoot.querySelector('[part~=base]')), h(box.querySelector('z-button').shadowRoot.querySelector('button'))]
			}
			box.innerHTML = ''
			return { bars, sizes }
		})
		await p.close()
	}
	await ctx.close()
	const docs = await browser.newContext({ viewport: { width: 1100, height: 900 }, deviceScaleFactor: 1.5, colorScheme: theme })
	const p = await docs.newPage()
	await p.goto('http://localhost:4180/docs/elements/z-theme-switcher'); await p.waitForTimeout(2500)
	await p.evaluate(() => [...document.querySelectorAll('h2,h3,z-heading')].find((e) => e.textContent.trim() === 'Sizes')?.scrollIntoView({ block: 'center' })); await p.waitForTimeout(500)
	await p.screenshot({ path: `${out}/docs-${theme}.png` })
	await docs.close()
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1)); console.log(JSON.stringify(report))
await browser.close(); server.close()
