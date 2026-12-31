import { createReadStream, existsSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const serve = (dir, port) => createServer((q, r) => {
	let f = join('/tmp', dir, new URL(q.url, 'http://x').pathname)
	if (!existsSync(f) || statSync(f).isDirectory()) f = join('/tmp', dir, 'index.html')
	r.setHeader('content-type', types[extname(f)] ?? 'application/octet-stream'); createReadStream(f).pipe(r)
}).listen(port)
const servers = [serve('before', 4181), serve('after', 4182)]
const browser = await chromium.launch(), report = {}
const shoot = async (dir, port, theme, density, width) => {
	const ctx = await browser.newContext({ viewport: { width, height: 600 }, deviceScaleFactor: 2 })
	const p = await ctx.newPage()
	await p.goto(`http://localhost:${port}/blocks`)
	const bar = p.locator('.BlocksToolbarBand')
	await bar.locator('select[aria-label="Density"]').selectOption(density)
	await bar.locator('z-theme-switcher').getByRole('radio', { name: theme }).click()
	await p.mouse.move(5, 590); await p.evaluate(() => { document.activeElement?.blur(); return document.fonts.ready }); await p.waitForTimeout(1500)
	const key = `${dir}-${theme.toLowerCase()}-${density}${width < 700 ? '-phone' : ''}`
	const height = (await bar.boundingBox()).y + (await bar.boundingBox()).height
	await p.screenshot({ path: `.shots/${key}.png`, clip: { x: 0, y: 0, width, height: Math.max(130, Math.ceil(height) + 14) } })
	report[key] = await p.evaluate(() => {
		const box = (e) => { const b = e.getBoundingClientRect(); return { top: b.top, height: b.height } }
		const b = document.querySelector('.BlocksToolbarBand'), s = b.querySelector('z-theme-switcher'), f = b.querySelector('z-select')
		return { theme: document.documentElement.dataset.theme, bar: box(b), preset: box(b.querySelectorAll('select')[0]), switcher: box(s.shadowRoot.querySelector('[part~=base]')), density: box(b.querySelector('select[aria-label="Density"]')), framework: f && box(f.shadowRoot.querySelector('[part~=trigger]')) }
	})
	await ctx.close()
}
const jobs = []
for (const [dir, port] of [['before', 4181], ['after', 4182]]) {
	for (const theme of ['Light', 'Dark']) for (const density of ['default', 'compact']) jobs.push(shoot(dir, port, theme, density, 1100))
	jobs.push(shoot(dir, port, 'Light', 'default', 390))
}
await Promise.all(jobs)
writeFileSync('.shots/report.json', JSON.stringify(report, null, 1))
await browser.close(); servers.forEach((s) => s.close())
