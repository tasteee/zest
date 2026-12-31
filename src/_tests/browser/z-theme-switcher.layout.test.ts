import { afterEach, describe, expect, it } from 'vitest'
import '../../tokens.css'
import { mount } from './form-helpers'

/*
 * z-theme-switcher against real layout: at xs the whole control, track
 * included, shares the control height scale with its neighbors (Rule 22).
 */

afterEach(() => {
	document.body.replaceChildren()
})

const heightOf = (wrapper: Element, tag: string, part: string) =>
	wrapper.querySelector(tag)!.shadowRoot!.querySelector(`[part~="${part}"]`)!.getBoundingClientRect().height

const switcherMarkup = (attributes: string) => `<z-theme-switcher size="xs" ${attributes}></z-theme-switcher>`

describe('<z-theme-switcher size="xs">', () => {
	const kinds = ['kind="segmented"', 'kind="segmented" is-icon-only', 'kind="icon"']

	it.each(kinds)('%s is as tall as an xs button and select', async (attributes) => {
		const wrapper = await mount(`<div>${switcherMarkup(attributes)}<z-button size="xs">Go</z-button><z-select size="xs" aria-label="Preset"></z-select></div>`)
		const height = heightOf(wrapper, 'z-theme-switcher', 'base')
		expect(height).toBe(28)
		expect(wrapper.querySelector('z-theme-switcher')!.getBoundingClientRect().height).toBe(height)
		expect(wrapper.querySelector('z-button')!.shadowRoot!.querySelector('button')!.getBoundingClientRect().height).toBe(height)
		expect(heightOf(wrapper, 'z-select', 'trigger')).toBe(height)
	})

	it.each(kinds)('%s follows compact density', async (attributes) => {
		const wrapper = await mount(`<div data-density="compact">${switcherMarkup(attributes)}</div>`)
		expect(heightOf(wrapper, 'z-theme-switcher', 'base')).toBe(24)
	})
})
