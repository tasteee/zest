import { afterEach, describe, expect, it } from 'vitest'
import '../../tokens.css'
import { mount } from './form-helpers'

/*
 * z-tabs against real layout: the tab list shares the control height scale
 * (Rule 22), and an active pill stands out from its track without a shadow (Rule 33).
 */

afterEach(() => {
	document.body.replaceChildren()
})

const tabsMarkup = (attributes: string) => `
	<z-tabs ${attributes} value="a" aria-label="View">
		<z-tab value="a">All</z-tab>
		<z-tab value="b">Project</z-tab>
	</z-tabs>`

const partOf = (wrapper: Element, selector: string) =>
	wrapper.querySelector('z-tabs')!.shadowRoot!.querySelector<HTMLElement>(selector)!

const luminance = (color: string): number => {
	const context = document.createElement('canvas').getContext('2d')!
	context.fillStyle = color
	context.fillRect(0, 0, 1, 1)
	const [red, green, blue] = context.getImageData(0, 0, 1, 1).data
	return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

describe('<z-tabs> size', () => {
	const kinds = ['underline', 'pill', 'enclosed']
	const sizes = ['xs', 'sm', 'md', 'lg']
	it.each(kinds.flatMap((kind) => sizes.map((size) => [kind, size])))('%s matches a button at %s', async (kind, size) => {
		const wrapper = await mount(`<div>${tabsMarkup(`kind="${kind}" size="${size}"`)}<z-button size="${size}">Go</z-button></div>`)
		const button = wrapper.querySelector('z-button')!.shadowRoot!.querySelector('button')!
		expect(partOf(wrapper, '.list').getBoundingClientRect().height).toBe(button.getBoundingClientRect().height)
		expect(partOf(wrapper, '.list').scrollWidth).toBeLessThanOrEqual(partOf(wrapper, '.list').clientWidth)
	})

	it('defaults to md and follows compact density', async () => {
		const wrapper = await mount(tabsMarkup(''))
		expect(partOf(wrapper, '.list').getBoundingClientRect().height).toBe(40)
		const compact = await mount(`<div data-density="compact">${tabsMarkup('kind="pill" size="xs"')}</div>`)
		expect(partOf(compact, '.list').getBoundingClientRect().height).toBe(24)
	})

	it('sizes each tab when vertical', async () => {
		const wrapper = await mount(tabsMarkup('is-vertical size="sm"'))
		expect(partOf(wrapper, '.tab').getBoundingClientRect().height).toBe(32)
	})
})

describe('<z-tabs kind="pill"> active tab', () => {
	it.each(['dark', 'light'])('is lighter than its track in the %s theme', async (theme) => {
		const wrapper = await mount(`<div data-theme="${theme}">${tabsMarkup('kind="pill"')}</div>`)
		const active = partOf(wrapper, '.tab.is-active')
		active.style.transition = 'none'
		const activeColor = getComputedStyle(active).backgroundColor
		const trackColor = getComputedStyle(partOf(wrapper, '.list')).backgroundColor
		expect(luminance(activeColor)).toBeGreaterThan(luminance(trackColor))
		expect(getComputedStyle(active).boxShadow).toBe('none')
	})

	it('has no side bar when vertical', async () => {
		const wrapper = await mount(tabsMarkup('kind="pill" is-vertical'))
		const active = getComputedStyle(partOf(wrapper, '.tab.is-active'))
		expect(active.borderInlineEndWidth).toBe(active.borderInlineStartWidth)
		expect(active.borderInlineEndColor).toBe(active.borderInlineStartColor)
		expect(getComputedStyle(partOf(wrapper, '.list')).borderInlineEndWidth).toBe('0px')
	})
})
