import { afterEach, describe, expect, it } from 'vitest'
import '../components/z-icon'
import {
	getIconLibrary,
	parseSafeSvg,
	registerIconLibrary,
	unregisterIconLibrary
} from '../shared/icon-registry'

describe('z-icon and registerIconLibrary()', () => {
	afterEach(() => {
		unregisterIconLibrary('default')
		unregisterIconLibrary('custom')
		document.body.innerHTML = ''
	})

	it('sanitizes dangerous tags and event handlers from SVG strings', () => {
		const svg = parseSafeSvg(
			'<svg viewBox="0 0 24 24" onclick="alert(1)"><script>alert(1)</script><path d="M0 0" onmouseover="x()" /></svg>'
		)
		expect(svg).not.toBeNull()
		expect(svg!.querySelector('script')).toBeNull()
		expect(svg!.hasAttribute('onclick')).toBe(false)
		expect(svg!.querySelector('path')?.hasAttribute('onmouseover')).toBe(false)
	})

	it('resolves icons from registered default and named libraries and runs mutators', async () => {
		registerIconLibrary('default', {
			resolver: (name) => (name === 'home' ? '<svg viewBox="0 0 24 24"><path d="M3 12l9-9 9 9" /></svg>' : null)
		})
		registerIconLibrary('custom', {
			resolver: (name) => (name === 'star' ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" /></svg>' : null),
			mutator: (svg) => svg.setAttribute('data-mutated', 'yes')
		})

		expect(getIconLibrary('default')).toBeDefined()
		document.body.innerHTML = `
			<z-icon name="home"></z-icon>
			<z-icon library="custom" name="star" aria-label="Favorite"></z-icon>
		`
		const icons = document.querySelectorAll('z-icon')
		await Promise.all(Array.from(icons).map((el: any) => el.updated))
		await new Promise((r) => setTimeout(r, 20))

		expect(icons[0].getAttribute('aria-hidden')).toBe('true')
		expect(icons[0].shadowRoot!.querySelector('svg path')).not.toBeNull()

		expect(icons[1].getAttribute('role')).toBe('img')
		expect(icons[1].hasAttribute('aria-hidden')).toBe(false)
		expect(icons[1].shadowRoot!.querySelector('svg')?.getAttribute('data-mutated')).toBe('yes')
	})
})
