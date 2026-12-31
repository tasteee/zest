import { afterEach, describe, expect, it } from 'vitest'
import '../../tokens.css'
import { mount } from './form-helpers'

/*
 * z-theme-switcher against real layout: at every size the whole control, track
 * included, shares the control height scale with its neighbors (Rule 22).
 */

afterEach(() => {
	document.body.replaceChildren()
})

const heightOf = (wrapper: Element, tag: string, part: string) =>
	wrapper.querySelector(tag)!.shadowRoot!.querySelector(`[part~="${part}"]`)!.getBoundingClientRect().height

const KINDS = ['kind="segmented"', 'kind="segmented" is-icon-only', 'kind="icon"']

const SIZES = [
	{ size: 'xs', height: 28, compactHeight: 24 },
	{ size: 'sm', height: 32, compactHeight: 28 },
	{ size: 'md', height: 40, compactHeight: 30 },
	{ size: 'lg', height: 48, compactHeight: 40 }
]

const CASES = SIZES.flatMap((entry) => KINDS.map((kind) => ({ ...entry, kind })))

const expectSharedHeight = (wrapper: Element, height: number) => {
	expect(heightOf(wrapper, 'z-theme-switcher', 'base')).toBe(height)
	expect(wrapper.querySelector('z-theme-switcher')!.getBoundingClientRect().height).toBe(height)
	expect(wrapper.querySelector('z-button')!.shadowRoot!.querySelector('button')!.getBoundingClientRect().height).toBe(height)
	expect(heightOf(wrapper, 'z-select', 'trigger')).toBe(height)
}

describe('<z-theme-switcher> height', () => {
	it.each(CASES)('$kind at $size is as tall as a button and select', async ({ size, height, kind }) => {
		const wrapper = await mount(
			`<div><z-theme-switcher size="${size}" ${kind}></z-theme-switcher><z-button size="${size}">Go</z-button><z-select size="${size}" aria-label="Preset"></z-select></div>`
		)
		expectSharedHeight(wrapper, height)
	})

	it.each(CASES)('$kind at $size follows compact density', async ({ size, compactHeight, kind }) => {
		const wrapper = await mount(
			`<div data-density="compact"><z-theme-switcher size="${size}" ${kind}></z-theme-switcher><z-button size="${size}">Go</z-button><z-select size="${size}" aria-label="Preset"></z-select></div>`
		)
		expectSharedHeight(wrapper, compactHeight)
	})

	it.each(KINDS)('%s without a size is as tall as a default button', async (kind) => {
		const wrapper = await mount(
			`<div><z-theme-switcher ${kind}></z-theme-switcher><z-button>Go</z-button><z-select aria-label="Preset"></z-select></div>`
		)
		expectSharedHeight(wrapper, 40)
	})
})
