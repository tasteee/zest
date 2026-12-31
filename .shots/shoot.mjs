import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png' }
const out = '/tmp/shots'; mkdirSync(out, { recursive: true })
let site = 'after'
const server = createServer((q, r) => {
	const u = new URL(q.url, 'http://x')
	let f = join('/tmp', site, u.pathname)
	if (!existsSync(f) || statSync(f).isDirectory()) f = join('/tmp', site, 'index.html')
	r.setHeader('content-type', types[extname(f)] ?? 'application/octet-stream'); createReadStream(f).pipe(r)
}).listen(4180)
const lines = () => {
	const read = (el) => {
		const rows = []
		const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
		while (walk.nextNode()) {
			const n = walk.currentNode
			for (const m of n.data.matchAll(/\S+/g)) {
				const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length)
				const b = g.getBoundingClientRect(); const mid = b.top + b.height / 2
				const row = rows.find((x) => Math.abs(x.mid - mid) < b.height * 0.4)
				if (row) row.t += ' ' + m[0]; else rows.push({ mid, t: m[0] })
			}
		}
		return rows.map((x) => x.t)
	}
	return { h1: read(document.querySelector('#hero-heading')), lede: read(document.querySelector('.HeroLede')), overflow: document.documentElement.scrollWidth - innerWidth }
}
const browser = await chromium.launch()
const report = {}
for (const dir of ['before', 'after']) for (const theme of ['light', 'dark']) {
	site = dir
	for (const [name, width, height, shoot] of [['desktop', 1440, 900, 1], ['phone', 390, 844, 1], ['w320', 320, 700, 0], ['w430', 430, 900, 0], ['w600', 600, 800, 0], ['w768', 768, 900, 0], ['w1024', 1024, 800, 0]]) {
		const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: name === 'phone' ? 2 : 1, colorScheme: theme, reducedMotion: 'reduce' })
		await ctx.addInitScript((t) => localStorage.setItem('zest-theme-preference', t), theme)
		const p = await ctx.newPage()
		p.on('pageerror', (e) => console.log(dir, name, String(e)))
		await p.goto('http://localhost:4180/'); await p.waitForSelector('#hero-heading'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2500)
		report[`${dir}-${theme}-${name}`] = await p.evaluate(lines)
		if (name === 'desktop' && dir === 'after') {
			report[`accent-${theme}`] = await p.evaluate(() => {
				const px = (c) => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3) }
				const lum = (c) => { const [r, g, b] = px(c).map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
				const em = getComputedStyle(document.querySelector('#hero-heading em')); const bg = getComputedStyle(document.body).backgroundColor
				const [hi, lo] = [lum(em.color), lum(bg)].sort((a, b) => b - a)
				return { color: em.color, bg, weight: em.fontWeight, style: em.fontStyle, family: em.fontFamily, size: em.fontSize, contrast: +((hi + 0.05) / (lo + 0.05)).toFixed(2), faces: [...document.fonts].filter((f) => f.status === 'loaded' && f.family.includes('Google Sans')).map((f) => f.weight) }
			})
		}
		if (shoot) await p.screenshot({ path: `${out}/${dir}-${theme}-${name}.png` })
		await ctx.close()
	}
}
for (const dir of ['before', 'after']) for (const preset of []) for (const width of [390, 630, 660]) {
	site = dir
	const ctx = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })
	await ctx.addInitScript((v) => localStorage.setItem('zest-preset-preference', v), preset)
	const p = await ctx.newPage()
	await p.goto('http://localhost:4180/'); await p.waitForSelector('#hero-heading'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200)
	report[`${dir}-preset-${preset}-${width}`] = await p.evaluate(() => { const b = document.querySelector('#hero-heading').getBoundingClientRect(); return [document.documentElement.dataset.zestPreset, document.querySelector('#hero-heading').innerText, b.width, b.height] })
	await ctx.close()
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1)); console.log(JSON.stringify(report, null, 1))
await browser.close(); server.close()
