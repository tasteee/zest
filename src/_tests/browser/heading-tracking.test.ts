import { afterEach, describe, expect, it } from 'vitest'
import { mount } from './form-helpers'

/*
 * Large type needs tighter letter spacing than small type. These tests pin the
 * direction of the heading scale, not its exact values.
 */

afterEach(() => {
	document.body.replaceChildren()
})

// Letter spacing as a share of the font size, so sizes can be compared.
const trackingOf = (element: Element): number => {
	const base = element.shadowRoot?.querySelector('[part~="base"]')
	if (!base) throw new Error(`${element.localName} has no base part`)
	const style = getComputedStyle(base)
	return parseFloat(style.letterSpacing) / parseFloat(style.fontSize)
}

describe('heading letter spacing', () => {
	it('gets tighter with every larger z-heading size', async () => {
		const sizes = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']
		const wrapper = await mount(`<div>${sizes.map((size) => `<z-heading size="${size}">Title</z-heading>`).join('')}</div>`)
		const tracking = [...wrapper.querySelectorAll('z-heading')].map(trackingOf)

		expect(tracking).toHaveLength(sizes.length)
		tracking.slice(1).forEach((value, index) => expect(value).toBeLessThan(tracking[index]))
	})

	it('sets z-display at least as tight as the largest z-heading', async () => {
		const wrapper = await mount('<div><z-heading size="xxl">Title</z-heading><z-display size="xl">Title</z-display></div>')
		const heading = trackingOf(wrapper.querySelector('z-heading')!)
		const display = trackingOf(wrapper.querySelector('z-display')!)

		expect(display).toBeLessThanOrEqual(heading + 0.0001)
	})
})
