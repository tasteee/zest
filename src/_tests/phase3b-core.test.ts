import { afterEach, describe, expect, it } from 'vitest'
import '../components/z-visually-hidden'
import '../components/z-aspect-ratio'
import '../components/z-banner'
import '../components/z-menubar'
import '../components/z-menu'
import '../components/z-button'

describe('Phase 3B core elements (z-visually-hidden, z-aspect-ratio, z-banner, z-menubar)', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('mounts z-visually-hidden and z-aspect-ratio with expected props', async () => {
		document.body.innerHTML = `
			<z-visually-hidden is-focusable><a href="#main">Skip to content</a></z-visually-hidden>
			<z-aspect-ratio ratio="4/3" fit="contain" radius="md"><img alt="Demo" /></z-aspect-ratio>
		`
		const vh = document.querySelector('z-visually-hidden') as any
		const ar = document.querySelector('z-aspect-ratio') as any
		await vh.updated
		await ar.updated
		expect(vh.hasAttribute('is-focusable')).toBe(true)
		expect(ar.shadowRoot!.querySelector('.frame')?.getAttribute('style')).toContain('aspect-ratio')
	})

	it('z-banner sets live roles by tone and dismisses cleanly', async () => {
		document.body.innerHTML = `<z-banner tone="warning" position="top" is-dismissable>Maintenance at 02:00 UTC.</z-banner>`
		const banner = document.querySelector('z-banner') as any
		await banner.updated
		expect(banner.shadowRoot!.querySelector('.banner')?.getAttribute('role')).toBe('alert')

		let dismissed = false
		banner.addEventListener('dismiss', () => { dismissed = true })
		;(banner.shadowRoot!.querySelector('.close') as HTMLButtonElement).click()
		await banner.updated
		expect(dismissed).toBe(true)
		expect(banner.hasAttribute('is-dismissed')).toBe(true)
	})

	it('z-menubar sets roving tabindex across child z-menu triggers', async () => {
		document.body.innerHTML = `
			<z-menubar aria-label="App menu">
				<z-menu><z-button slot="trigger">File</z-button><z-menu-item value="new">New</z-menu-item></z-menu>
				<z-menu><z-button slot="trigger">Edit</z-button><z-menu-item value="undo">Undo</z-menu-item></z-menu>
			</z-menubar>
		`
		const bar = document.querySelector('z-menubar') as any
		await bar.updated
		const triggers = bar.querySelectorAll('[slot="trigger"]')
		expect(triggers[0].getAttribute('tabindex')).toBe('0')
		expect(triggers[1].getAttribute('tabindex')).toBe('-1')
		expect(bar.shadowRoot!.querySelector('[role="menubar"]')).not.toBeNull()
	})
})
