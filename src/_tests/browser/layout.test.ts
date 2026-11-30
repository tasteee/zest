import { afterEach, describe, expect, it } from 'vitest'
import { mount } from './form-helpers'

/*
 * Layout elements must fit the space they are given. A page that scrolls
 * sideways on a phone is a bug in the element, not in the page.
 */

afterEach(() => {
	document.body.replaceChildren()
})

describe('<z-grid>', () => {
	it('min-column-width never makes the grid wider than its container', async () => {
		const wrapper = await mount('<div id="box" style="width: 200px"><z-grid min-column-width="22rem" gap="3"><div>One</div><div>Two</div></z-grid></div>')
		const box = wrapper.querySelector<HTMLElement>('#box')!
		const grid = wrapper.querySelector<HTMLElement>('z-grid')!
		expect(grid.getBoundingClientRect().width).toBeLessThanOrEqual(box.getBoundingClientRect().width)
		expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
	})

	it('min-column-width still makes several columns when there is room', async () => {
		const wrapper = await mount('<div style="width: 900px"><z-grid min-column-width="10rem" gap="3"><div>One</div><div>Two</div><div>Three</div></z-grid></div>')
		const cells = [...wrapper.querySelectorAll<HTMLElement>('z-grid > div')]
		const tops = new Set(cells.map((cell) => Math.round(cell.getBoundingClientRect().top)))
		expect(tops.size).toBe(1)
	})
})

describe.each(['z-scroll-area'])('<%s>', (tag) => {
	it('never widens the grid that holds it, however wide its content is', async () => {
		const markup = `<div id="box" style="display: grid; grid-template-columns: 1fr; width: 200px"><${tag} direction="horizontal"><div style="width: 900px">Wide content</div></${tag}></div>`
		const wrapper = await mount(markup)
		const box = wrapper.querySelector<HTMLElement>('#box')!
		const scroller = wrapper.querySelector<HTMLElement>(tag)!
		expect(scroller.getBoundingClientRect().width).toBeLessThanOrEqual(box.getBoundingClientRect().width)
		expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
	})
})

describe('nested layouts', () => {
	it('a nested z-column does not inherit the gap or padding of its parent', async () => {
		const wrapper = await mount('<z-column gap="8" padding="8"><z-column id="inner"><span>One</span><span>Two</span></z-column></z-column>')
		const inner = wrapper.querySelector<HTMLElement>('#inner')!
		const style = getComputedStyle(inner)
		expect(style.rowGap === 'normal' || style.rowGap === '0px').toBe(true)
		expect(style.paddingTop).toBe('0px')
		expect(style.paddingLeft).toBe('0px')
	})

	it('a nested z-row does not inherit the alignment of its parent', async () => {
		const wrapper = await mount('<z-row aligns-x="end"><z-row id="inner"><span>One</span></z-row></z-row>')
		const inner = wrapper.querySelector<HTMLElement>('#inner')!
		// Chromium versions disagree on the spelling of the default (flex-start / flow-start).
		expect(getComputedStyle(inner).justifyContent).toMatch(/^(flex-start|flow-start|start|normal)$/)
	})

	it('a nested z-column still applies its own props', async () => {
		const wrapper = await mount('<z-column gap="8"><z-column id="inner" gap="3"><span>One</span><span>Two</span></z-column></z-column>')
		const inner = wrapper.querySelector<HTMLElement>('#inner')!
		expect(getComputedStyle(inner).rowGap).toBe('12px')
		expect(getComputedStyle(inner).rowGap).not.toBe('32px')
	})
})

describe('<z-scroll-area> in a height-constrained flex parent', () => {
	it('scrolls its content instead of growing past the parent', async () => {
		const rows = Array.from({ length: 30 }, (_, index) => `<div style="height: 40px">Row ${index}</div>`).join('')
		const wrapper = await mount(`<div id="box" style="display: flex; flex-direction: column; height: 200px"><z-scroll-area style="flex: 1 1 0; min-height: 0">${rows}</z-scroll-area></div>`)
		const scroller = wrapper.querySelector<HTMLElement>('z-scroll-area')!
		const viewport = scroller.shadowRoot!.querySelector<HTMLElement>('.viewport')!
		expect(scroller.getBoundingClientRect().height).toBeLessThanOrEqual(200)
		expect(viewport.clientHeight).toBeLessThanOrEqual(200)
		expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
	})

	it('still grows with its content in an auto-height parent', async () => {
		const wrapper = await mount('<div><z-scroll-area><div style="height: 500px">Tall</div></z-scroll-area></div>')
		const viewport = wrapper.querySelector<HTMLElement>('z-scroll-area')!.shadowRoot!.querySelector<HTMLElement>('.viewport')!
		expect(viewport.clientHeight).toBeGreaterThanOrEqual(500)
	})
})

describe('Rule 30: box model & numeric spacing scale', () => {
	it('z-box is a single-purpose block/inline-block box-model primitive with 1:1 numeric --space-* tokens', async () => {
		const wrapper = await mount(`
			<z-box id="outer" padding="4" margin-bottom="3">
				<z-box id="inner" is-inline padding-x="5">Inline</z-box>
			</z-box>
		`)
		const outer = wrapper.querySelector<HTMLElement>('#outer')!
		const inner = wrapper.querySelector<HTMLElement>('#inner')!
		const outerStyle = getComputedStyle(outer)
		const innerStyle = getComputedStyle(inner)

		expect(outerStyle.display).toBe('block')
		expect(outerStyle.paddingTop).toBe('16px')
		expect(outerStyle.marginBottom).toBe('12px')

		expect(innerStyle.display).toBe('inline-block')
		// Nested z-box must not inherit parent padding-top; its own padding-x="5" maps 1:1 to --space-5 (20px).
		expect(innerStyle.paddingTop).toBe('0px')
		expect(innerStyle.paddingLeft).toBe('20px')
		expect(innerStyle.paddingRight).toBe('20px')
	})

	it('maps numeric spacing 1:1 to --space-N across z-grid, z-card, z-surface, and z-center', async () => {
		const wrapper = await mount(`
			<z-grid columns="2" gap="5" padding="3">
				<z-card gap="5"><span>A</span><span>B</span></z-card>
				<z-surface padding="6">S</z-surface>
			</z-grid>
			<z-center padding="4"><span>C</span></z-center>
		`)
		const grid = wrapper.querySelector<HTMLElement>('z-grid')!
		const card = wrapper.querySelector<HTMLElement>('z-card')!
		const surface = wrapper.querySelector<HTMLElement>('z-surface')!
		const center = wrapper.querySelector<HTMLElement>('z-center')!

		expect(getComputedStyle(grid).columnGap).toBe('20px')
		expect(getComputedStyle(grid).paddingTop).toBe('12px')
		expect(getComputedStyle(card).rowGap).toBe('20px')
		expect(getComputedStyle(surface).paddingTop).toBe('24px')
		expect(getComputedStyle(center).paddingTop).toBe('16px')
	})
})
