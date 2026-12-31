import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const out = '/tmp/shots'; mkdirSync(out, { recursive: true })
const SIZES = ['xs', 'sm', 'md', 'lg']
const row = (s) => `<div class="row"><b>${s}</b><z-button size="${s}" kind="outline">Button</z-button><z-theme-switcher size="${s}"></z-theme-switcher><z-select size="${s}" aria-label="Preset" value="Ink"></z-select><z-theme-switcher size="${s}" is-icon-only></z-theme-switcher><z-button size="${s}" kind="outline" is-icon aria-label="Add">+</z-button><z-theme-switcher size="${s}" kind="icon"></z-theme-switcher></div>`
const page = (dir, theme) => `<!doctype html><html data-theme="${theme}"><head><link rel="stylesheet" href="/${dir}/dist/ink.css"><link rel="stylesheet" href="/${dir}/dist/fonts.css"><style>
body{margin:0;padding:20px;box-sizing:border-box;font-family:var(--font-sans);background:var(--surface-page);color:var(--text-secondary);font-size:12px}
.row{display:flex;align-items:center;gap:12px;height:64px}.row b{width:24px}z-select{width:8rem}h4{margin:8px 0 0}</style></head><body>
<h4>Default density</h4>${SIZES.map(row).join('')}<div data-density="compact"><h4>Compact density</h4>${SIZES.map(row).join('')}</div>
<script type="module">import '/${dir}/dist/zest.js'
for (const s of document.querySelectorAll('z-select')) s.options=[{value:'Ink',label:'Ink'}]</script></body></html>`
let site = 'after'
const server = createServer((q, r) => {
	const u = new URL(q.url, 'http://x')
	if (u.pathname === '/bar') { r.setHeader('content-type', 'text/html'); return r.end(page(u.searchParams.get('dir'), u.searchParams.get('theme'))) }
	const lib = /^\/(before|after)\/dist\//.test(u.pathname)
	let f = lib ? join('/tmp', u.pathname) : join('/tmp', site, 'site', u.pathname)
	if (!existsSync(f) || statSync(f).isDirectory()) f = join('/tmp', site, 'site/index.html')
	r.setHeader('content-type', types[extname(f)] ?? 'application/octet-stream'); createReadStream(f).pipe(r)
}).listen(4180)
const browser = await chromium.launch()
const report = {}
for (const theme of ['light', 'dark']) for (const dir of ['before', 'after']) {
	site = dir
	const ctx = await browser.newContext({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2, colorScheme: theme })
	const p = await ctx.newPage()
	p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(dir, m.text()))
	await p.goto(`http://localhost:4180/bar?dir=${dir}&theme=${theme}`)
	await p.waitForFunction(() => customElements.get('z-theme-switcher')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(900)
	await p.screenshot({ path: `${out}/${dir}-${theme}.png` })
	report[`${dir}-${theme}`] = await p.evaluate(() => [...document.querySelectorAll('.row')].map((r) => [...r.children].slice(1).map((e) => { const b = (e.shadowRoot.querySelector('[part~=base]') ?? e).getBoundingClientRect(); return [b.width, b.height].map((n) => +n.toFixed(2)).join('x') }).join(' ')))
	await ctx.close()
	const docs = await browser.newContext({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1.5, colorScheme: theme, reducedMotion: 'reduce' })
	await docs.addInitScript((t) => localStorage.setItem('zest-theme-preference', t), theme)
	const SCENES = [
		['blocks', '/blocks', async (d) => ({ x: 0, y: 0, width: 1200, height: 200 })],
		['settings', '/docs/elements/z-theme-switcher', async (d) => { await d.locator('summary[aria-label="Settings"]').first().click(); await d.waitForTimeout(500); return { x: 700, y: 0, width: 500, height: 320 } }],
		['studio', '/studio', async (d) => { const b = await d.locator('.StudioDock').first().boundingBox(); return { x: 150, y: Math.max(0, b.y - 15), width: 900, height: Math.min(80, 800 - b.y + 15) } }],
		['docs', '/docs/elements/z-theme-switcher', async (d) => { const l = d.locator('z-theme-switcher[size="lg"]').first(); await l.evaluate((e) => e.scrollIntoView({ block: 'center' })); await d.waitForTimeout(800); const b = await l.boundingBox(); return { x: 320, y: b.y - 110, width: 880, height: 220 } }]
	]
	for (const [name, path, frame] of SCENES) {
		const d = await docs.newPage()
		try {
			await d.goto(`http://localhost:4180${path}`); await d.waitForTimeout(3000)
			const clip = await frame(d)
			report[`${dir}-${theme}-${name}`] = await d.locator('z-theme-switcher:visible').evaluateAll((l) => l.map((e) => (e.getAttribute('size') ?? 'md') + ' ' + (e.getAttribute('kind') ?? '') + ' ' + e.getBoundingClientRect().height))
			await d.screenshot({ path: `${out}/${name}-${dir}-${theme}.png`, clip })
		} catch (e) { console.log('MISS', name, dir, theme, String(e).slice(0, 300)) }
		await d.close()
	}
	await docs.close()
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1)); console.log(JSON.stringify(report, null, 1))
await browser.close(); server.close()
