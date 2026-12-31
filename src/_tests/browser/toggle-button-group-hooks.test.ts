import { afterEach, describe, expect, it } from 'vitest'
import { page } from 'vitest/browser'
import '../../tokens.css'
import '../../../dist/themes/presets.css'
import { mount, settle } from './form-helpers'

/*
 * The documented --z-toggle-button-* properties belong to the consumer
 * (Rule 32): a value on the group wins over every kind, tone and size.
 */

const root = document.documentElement
const KINDS = ['', 'solid', 'outline', 'ghost', 'soft', 'plain']
const HOOKS = `
	--z-toggle-button-bg: rgb(1, 1, 1);
	--z-toggle-button-color: rgb(2, 2, 2);
	--z-toggle-button-border: rgb(3, 3, 3);
	--z-toggle-button-padding-inline: 13px;
	--z-toggle-button-hover-bg: rgb(4, 4, 4);
	--z-toggle-button-hover-border: rgb(5, 5, 5);
	--z-toggle-button-on-bg: rgb(6, 6, 6);
	--z-toggle-button-on-color: rgb(7, 7, 7);
	--z-toggle-button-on-border: rgb(8, 8, 8);
`

const group = (kind: string, attributes = '') => `
	<z-toggle-button-group ${kind ? `kind="${kind}"` : ''} ${attributes} value='["one"]' aria-label="View">
		<z-toggle-button-group-item value="one">One</z-toggle-button-group-item>
		<z-toggle-button-group-item value="two">Two</z-toggle-button-group-item>
	</z-toggle-button-group>`

const stylesOf = (wrapper: HTMLElement): CSSStyleDeclaration[] =>
	[...wrapper.querySelectorAll('z-toggle-button-group-item')].map((item) => getComputedStyle(item.shadowRoot!.querySelector('button')!))

afterEach(() => {
	root.removeAttribute('data-zest-preset')
	root.removeAttribute('data-theme')
})

describe('z-toggle-button-group-item CSS properties', () => {
	it.each(KINDS)('win over kind="%s", a tone and a size', async (kind) => {
		const wrapper = await mount(group(kind, `tone="secondary" size="xs" style="${HOOKS}"`))
		const [pressed, resting] = stylesOf(wrapper)

		expect(resting.backgroundColor).toBe('rgb(1, 1, 1)')
		expect(resting.color).toBe('rgb(2, 2, 2)')
		expect(resting.borderTopColor).toBe('rgb(3, 3, 3)')
		expect(resting.paddingInlineStart).toBe('13px')

		expect(pressed.backgroundColor).toBe('rgb(6, 6, 6)')
		expect(pressed.color).toBe('rgb(7, 7, 7)')
		expect(pressed.borderTopColor).toBe('rgb(8, 8, 8)')

		const two = page.getByRole('button', { name: 'Two' })
		await two.hover()
		await settle(wrapper)
		expect(resting.backgroundColor).toBe('rgb(4, 4, 4)')
		expect(resting.borderTopColor).toBe('rgb(5, 5, 5)')
		await two.unhover()
	})

	it.each(KINDS)('leave the default look of kind="%s" readable when pressed', async (kind) => {
		const wrapper = await mount(group(kind, 'tone="secondary"'))
		const [pressed] = stylesOf(wrapper)
		expect(pressed.color).not.toBe(pressed.backgroundColor)
	})

	it.each(['solid', 'outline', 'ghost', 'soft', 'plain'])('pair the neutral pressed fill of kind="%s" with --on-neutral', async (kind) => {
		root.setAttribute('data-zest-preset', 'gumroad')
		root.setAttribute('data-theme', 'light')
		const wrapper = await mount(group(kind))
		const [pressed] = stylesOf(wrapper)
		expect(pressed.backgroundColor).toBe('rgb(21, 20, 20)')
		expect(pressed.color).toBe('rgb(244, 244, 240)')
	})
})
