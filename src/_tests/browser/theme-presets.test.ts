import { afterEach, describe, expect, it } from 'vitest'
import { mount } from './form-helpers'
import '../../../dist/themes/presets.css'

/*
 * Theme preset ecosystem browser tests:
 * Verifies that every drop-in preset shifts visual identity (radii, borders,
 * surfaces, shadows, typography, and dark/light palettes) cleanly via
 * [data-zest-preset], and that nested presets remain isolated from outer presets.
 */

afterEach(() => {
	document.documentElement.removeAttribute('data-zest-preset')
	document.documentElement.removeAttribute('data-theme')
	document.body.replaceChildren()
})

describe('Theme Preset Ecosystem (dist/themes/presets.css)', () => {
	it('applies distinct structural identities across all 6 presets side-by-side', async () => {
		const wrapper = await mount(`
			<div id="p-ink" data-zest-preset="ink" data-theme="light">
				<z-card>Ink</z-card>
				<z-input aria-label="Ink input"></z-input>
			</div>
			<div id="p-haze" data-zest-preset="haze" data-theme="light">
				<z-card>Haze</z-card>
				<z-heading tag="h2">Haze heading</z-heading>
			</div>
			<div id="p-editorial" data-zest-preset="editorial" data-theme="light">
				<z-card>Editorial</z-card>
				<z-heading tag="h2">Editorial heading</z-heading>
			</div>
			<div id="p-soft" data-zest-preset="soft-elevated" data-theme="light">
				<z-card>Soft</z-card>
				<z-input aria-label="Soft input"></z-input>
			</div>
			<div id="p-studio" data-zest-preset="studio" data-theme="dark">
				<z-card>Studio</z-card>
				<z-input aria-label="Studio input"></z-input>
			</div>
			<div id="p-brutalist" data-zest-preset="brutalist" data-theme="light">
				<z-card>Brutalist</z-card>
				<z-input aria-label="Brutalist input"></z-input>
			</div>
			<div id="p-hc" data-zest-preset="high-contrast" data-theme="light">
				<z-card>High Contrast</z-card>
				<z-input aria-label="HC input"></z-input>
			</div>
		`)

		const inkCard = getComputedStyle(wrapper.querySelector('#p-ink z-card')!)
		const hazeCard = getComputedStyle(wrapper.querySelector('#p-haze z-card')!)
		const hazeHeading = getComputedStyle(wrapper.querySelector('#p-haze z-heading')!.shadowRoot!.querySelector('[part~="base"]')!)
		const editorialCard = getComputedStyle(wrapper.querySelector('#p-editorial z-card')!)
		const softCard = getComputedStyle(wrapper.querySelector('#p-soft z-card')!)
		const softInput = getComputedStyle(wrapper.querySelector('#p-soft z-input')!.shadowRoot!.querySelector('[part~="base"]')!)
		const studioInput = getComputedStyle(wrapper.querySelector('#p-studio z-input')!.shadowRoot!.querySelector('[part~="base"]')!)
		const brutalistCard = getComputedStyle(wrapper.querySelector('#p-brutalist z-card')!)
		const hcCard = getComputedStyle(wrapper.querySelector('#p-hc z-card')!)

		// Ink: flat default
		expect(inkCard.boxShadow).toBe('none')
		expect(inkCard.borderTopWidth).toBe('1px')

		// Haze: serif headings, elevated lavender card, generous radius (14px)
		expect(hazeCard.borderTopLeftRadius).toBe('14px')
		expect(hazeCard.boxShadow).not.toBe('none')
		expect(hazeHeading.fontFamily).toContain('DM Serif Display')

		// Editorial: razor-sharp 0px corners, flat
		expect(editorialCard.borderTopLeftRadius).toBe('0px')
		expect(editorialCard.boxShadow).toBe('none')

		// Soft Elevated: lifted shadow card + filled input surface
		expect(softCard.boxShadow).not.toBe('none')
		expect(softCard.borderTopLeftRadius).toBe('14px')
		expect(softInput.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')

		// Studio Pro: dense compact height (32px md vs 40px default), tight 4px radius, filled control
		expect(studioInput.height).toBe('32px')
		expect(studioInput.borderTopLeftRadius).toBe('2px')
		expect(studioInput.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')

		// Brutalist: 2px thick ink border + hard zero-blur offset shadow
		expect(brutalistCard.borderTopWidth).toBe('2px')
		expect(brutalistCard.boxShadow).toContain('4px 4px 0px')

		// High Contrast: 2px border, pure white surface, zero shadow
		expect(hcCard.borderTopWidth).toBe('2px')
		expect(hcCard.backgroundColor).toBe('rgb(255, 255, 255)')
		expect(hcCard.boxShadow).toBe('none')
	})

	it('isolates nested preset regions even when an outer preset is active on <html>', async () => {
		document.documentElement.setAttribute('data-zest-preset', 'brutalist')
		document.documentElement.setAttribute('data-theme', 'light')

		const wrapper = await mount(`
			<z-card id="outer-card">Outer brutalist</z-card>
			<section data-zest-preset="editorial">
				<z-card id="nested-editorial">Nested editorial</z-card>
			</section>
			<section data-zest-preset="ink">
				<z-card id="nested-ink">Nested ink</z-card>
			</section>
		`)

		const outer = getComputedStyle(wrapper.querySelector('#outer-card')!)
		const nestedEditorial = getComputedStyle(wrapper.querySelector('#nested-editorial')!)
		const nestedInk = getComputedStyle(wrapper.querySelector('#nested-ink')!)

		expect(outer.borderTopWidth).toBe('2px')
		expect(outer.boxShadow).toContain('4px 4px 0px')

		expect(nestedEditorial.borderTopLeftRadius).toBe('0px')
		expect(nestedEditorial.borderTopWidth).toBe('1px')
		expect(nestedEditorial.boxShadow).toBe('none')

		expect(nestedInk.borderTopWidth).toBe('1px')
		expect(nestedInk.boxShadow).toBe('none')
	})
})
