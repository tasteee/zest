import { afterEach, describe, expect, it } from 'vitest'
import { mount, settle } from './form-helpers'
import '../../../dist/themes/presets.css'
import artcraft from '../../../dist/themes/artcraft.css?raw'
import posthog from '../../../dist/themes/posthog.css?raw'
import gumroad from '../../../dist/themes/gumroad.css?raw'
import instrument from '../../../dist/themes/teenage-engineering.css?raw'

const root = document.documentElement
const part = (host: Element, name = 'base') =>
	getComputedStyle(host.shadowRoot!.querySelector(`[part~="${name}"]`)!)

afterEach(() => {
	root.removeAttribute('data-zest-preset')
	root.removeAttribute('data-theme')
	document.body.replaceChildren()
})

describe.each(['standalone', 'scoped'])('ArtCraft (%s)', (sheet) => {
	it('paints paper and studio roles on real components in both modes', async () => {
		root.setAttribute('data-theme', 'light')
		if (sheet === 'scoped') root.setAttribute('data-zest-preset', 'artcraft')
		const wrapper = await mount(`
			${sheet === 'standalone' ? '<style>' + artcraft + '</style>' : ''}
			<z-card heading="Library">Your files.</z-card>
			<z-eyebrow>01/Library</z-eyebrow>
			<z-heading tag="h2">Your files.</z-heading>
			<z-badge tone="warning">Early alpha</z-badge>
			<z-button tone="primary">Open</z-button>
			<z-button tone="neutral">Close</z-button>
			<z-bento-grid><z-bento-item>Photo</z-bento-item><z-bento-item>Film</z-bento-item></z-bento-grid>
		`)
		const element = (selector: string) => wrapper.querySelector(selector)!
		const token = (name: string) => getComputedStyle(root).getPropertyValue(name).trim()
		const card = getComputedStyle(element('z-card'))
		expect(card.backgroundColor).toBe('rgb(239, 236, 230)')
		expect(card.borderTopColor).toBe('rgb(220, 216, 206)')
		expect(card.borderTopWidth).toBe('1px')
		expect(card.borderRadius).toBe('6px')
		expect(card.color).toBe('rgb(20, 20, 19)')
		expect(card.boxShadow).toBe('none')
		expect(token('--surface-page')).toBe('#f6f4ef')
		expect(token('--text-secondary')).toBe('#5c5a54')
		expect(token('--status-warning')).toBe('#b45309')
		expect(token('--status-danger')).toBe('#b91c1c')
		expect(part(element('z-heading')).fontFamily).toContain('Geist')
		expect(part(element('z-eyebrow'), 'label').fontFamily).toContain('Geist Mono')
		expect(part(element('z-eyebrow'), 'label').textTransform).toBe('none')
		expect(part(element('z-badge')).borderRadius).toBe('2px')
		expect(part(element('z-bento-grid')).gap).toBe('1px')
		expect(part(element('z-bento-grid')).backgroundColor).toBe(card.borderTopColor)
		expect(part(element('z-bento-item')).borderRadius).toBe('0px')
		const primary = () => part(element('z-button[tone="primary"]'), 'control')
		expect(primary().borderRadius).toBe('4px')
		expect(primary().backgroundColor).toBe('rgb(20, 20, 19)')
		expect(primary().color).toBe('rgb(246, 244, 239)')

		root.setAttribute('data-theme', 'dark')
		await settle(wrapper)
		expect(token('--surface-page')).toBe('#0e0f12')
		expect(token('--text-secondary')).toBe('#8e939e')
		expect(token('--status-warning')).toBe('#f59e0b')
		expect(token('--status-danger')).toBe('#ef4444')
		expect(card.backgroundColor).toBe('rgb(23, 25, 30)')
		expect(card.color).toBe('rgb(244, 244, 245)')
		expect(card.borderTopColor).toBe('rgb(40, 44, 52)')
		expect(primary().backgroundColor).toBe('rgb(59, 130, 246)')
		expect(primary().color).toBe('rgb(255, 255, 255)')
		expect(part(element('z-button[tone="neutral"]'), 'control').color).toBe('rgb(14, 15, 18)')
	})
})

describe.each([
	['posthog', posthog, 'IBM Plex Sans', '#faf9f5', '#1b1b1a', '2px 2px'],
	['gumroad', gumroad, 'DM Sans', '#f4f4f0', '#181518', '3px 3px'],
	['teenage-engineering', instrument, 'Inter', '#d6d3cf', '#0c0c0c', '0 2px']
])('%s', (id, css, family, light, dark, press) => {
	it.each(['standalone', 'scoped'])('applies both palettes and tactile controls (%s)', async (sheet) => {
		if (sheet === 'scoped') root.setAttribute('data-zest-preset', id)
		const wrapper = await mount(`
			${sheet === 'standalone' ? '<style>' + css + '</style>' : ''}
			<z-card><z-button tone="primary">Install</z-button></z-card>
			<z-button kind="ghost">More</z-button>
		`)
		const card = getComputedStyle(wrapper.querySelector('z-card')!)
		const button = part(wrapper.querySelector('z-button')!, 'control')
		for (const mode of ['light', 'dark']) {
			root.setAttribute('data-theme', mode)
			await settle(wrapper)
			expect(card.getPropertyValue('--surface-page').trim()).toBe(mode === 'light' ? light : dark)
			expect(card.getPropertyValue('--font-sans')).toContain(family)
			expect(card.boxShadow).not.toBe('none')
			expect(button.boxShadow).not.toBe('none')
			expect(button.getPropertyValue('--z-button-press-offset').trim()).toBe(press)
			expect(part(wrapper.querySelector('[kind="ghost"]')!, 'control').boxShadow).toBe('none')
		}
	})
})

describe('Preset boundaries', () => {
	it('resets press effects and bento rules when previewing a different brand', async () => {
		root.setAttribute('data-zest-preset', 'gumroad')
		const wrapper = await mount(`
			<section data-zest-preset="artcraft">
				<z-button>Open</z-button>
				<div data-zest-preset="posthog"><z-bento-grid></z-bento-grid></div>
			</section>
		`)
		expect(part(wrapper.querySelector('z-button')!, 'control').boxShadow).toBe('none')
		expect(part(wrapper.querySelector('z-bento-grid')!).backgroundColor).toBe('rgba(0, 0, 0, 0)')
	})

	it('keeps Ink independent and restores its default component hooks inside ArtCraft', async () => {
		root.setAttribute('data-theme', 'light')
		const wrapper = await mount(`
			<z-card id="default"><z-badge>Ink</z-badge></z-card>
			<section data-zest-preset="artcraft">
				<z-card id="paper">Paper</z-card>
				<div data-theme="dark">
					<z-card id="carbon" data-density="compact">Carbon</z-card>
				</div>
				<div data-zest-preset="ink">
					<z-card id="restored"><z-badge>Ink</z-badge></z-card>
				</div>
			</section>
		`)
		const style = (selector: string) => getComputedStyle(wrapper.querySelector(selector)!)
		expect(style('#paper').backgroundColor).toBe('rgb(239, 236, 230)')
		expect(style('#carbon').backgroundColor).toBe('rgb(23, 25, 30)')
		expect(style('#carbon').getPropertyValue('--accent-primary').trim()).toBe('#3b82f6')
		expect(style('#restored').borderRadius).toBe('10px')
		expect(style('#restored').color).toBe(style('#default').color)
		expect(style('#restored').backgroundColor).toBe(style('#default').backgroundColor)
		expect(part(wrapper.querySelector('#restored z-badge')!).borderRadius)
			.toBe(part(wrapper.querySelector('#default z-badge')!).borderRadius)
	})
})
