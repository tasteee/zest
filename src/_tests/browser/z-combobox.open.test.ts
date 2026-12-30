import { afterEach, describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import { mount, settle } from './form-helpers'

/*
 * When z-combobox opens and where it starts, with real pointer and keyboard
 * input, following the ARIA combobox pattern.
 */

afterEach(() => {
	document.body.replaceChildren()
})

type ComboboxT = HTMLElement & { value: string }

const setup = async () => {
	const wrapper = await mount(`
		<z-combobox aria-label="Font" value="b">
			<z-option value="a">Arial</z-option>
			<z-option value="b">Baskerville</z-option>
			<z-option value="c">Courier</z-option>
		</z-combobox>`)
	const combobox = wrapper.querySelector<ComboboxT>('z-combobox')!
	const input = combobox.shadowRoot!.querySelector('input')!
	const isOpen = () => input.getAttribute('aria-expanded') === 'true'
	const activeValue = () => combobox.querySelector('z-option[data-active]')?.getAttribute('value')
	return { combobox, input, isOpen, activeValue }
}

describe('<z-combobox> opening', () => {
	it('opens on click, closes on a pick, and opens again on the next click', async () => {
		const { combobox, input, isOpen } = await setup()
		await userEvent.click(input)
		await settle()
		expect(isOpen()).toBe(true)

		await userEvent.click(combobox.querySelector('z-option[value="c"]')!)
		await settle()
		expect(combobox.value).toBe('c')
		expect(isOpen()).toBe(false)

		await userEvent.click(input)
		await settle()
		expect(isOpen()).toBe(true)
	})

	it('stays open when the text is clicked while searching', async () => {
		const { input, isOpen } = await setup()
		await userEvent.click(input)
		await userEvent.keyboard('cou')
		await userEvent.click(input)
		await settle()
		expect(isOpen()).toBe(true)
		expect(input.value).toBe('cou')
	})

	it('opens on the selected option, after Escape too', async () => {
		const { input, isOpen, activeValue } = await setup()
		await userEvent.click(input)
		await settle()
		expect(activeValue()).toBe('b')

		await userEvent.keyboard('{Escape}')
		await settle()
		expect(isOpen()).toBe(false)
		await userEvent.keyboard('{ArrowDown}')
		await settle()
		expect(activeValue()).toBe('b')
		await userEvent.keyboard('{ArrowDown}')
		await settle()
		expect(activeValue()).toBe('c')
	})

	it('exposes the active z-option to assistive technology', async () => {
		const { combobox, input } = await setup()
		if (!('ariaActiveDescendantElement' in input)) return
		await userEvent.click(input)
		await settle()
		expect(input.ariaActiveDescendantElement).toBe(combobox.querySelector('z-option[value="b"]'))
		await userEvent.keyboard('{Escape}')
		await settle()
		expect(input.ariaActiveDescendantElement).toBeNull()
	})
})
