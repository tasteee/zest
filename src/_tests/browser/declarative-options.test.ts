import { afterEach, describe, expect, it } from 'vitest'
import '../../components/z-select'
import '../../components/z-combobox'
import '../../components/z-option'
import '../../components/z-option-group'
import { mount, settle } from './form-helpers'

describe('declarative <z-option> and <z-option-group>', () => {
	let container: HTMLDivElement | undefined
	afterEach(() => {
		container?.remove()
		container = undefined
	})

	it('z-select selects declarative options, renders trigger label, and supports keyboard navigation', async () => {
		container = await mount(`
			<z-select aria-label="Plan" value="pro">
				<z-option-group label="Standard">
					<z-option value="free" description="For hobby projects">Free</z-option>
					<z-option value="pro" shortcut="⌘P">Pro</z-option>
				</z-option-group>
				<z-option-group label="Enterprise" is-disabled>
					<z-option value="ent">Enterprise</z-option>
				</z-option-group>
			</z-select>
		`)
		await settle()

		const select = container.querySelector<HTMLElement & { value: string }>('z-select')!
		const trigger = select.shadowRoot!.querySelector<HTMLButtonElement>('.trigger')!
		expect(trigger.textContent).toContain('Pro')

		const changes: string[] = []
		select.addEventListener('change', (e: Event) => changes.push((e as CustomEvent).detail.value))

		// Open with Space, ArrowUp to Free, Enter to commit
		trigger.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }))
		await settle()
		const proOption = select.querySelector('z-option[value="pro"]')!
		expect(proOption.hasAttribute('data-selected')).toBe(true)
		expect(proOption.hasAttribute('data-active')).toBe(true)

		// Disabled group propagates disabled to its option without mutating is-disabled attribute
		const entOption = select.querySelector('z-option[value="ent"]')!
		expect(entOption.hasAttribute('data-disabled')).toBe(true)
		expect(entOption.hasAttribute('is-disabled')).toBe(false)

		trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))
		await settle()
		trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
		await settle()

		expect(select.value).toBe('free')
		expect(changes).toEqual(['free'])
		expect(trigger.textContent).toContain('Free')
	})

	it('z-combobox filters declarative options by label, description, and keywords and hides empty groups', async () => {
		container = await mount(`
			<z-combobox aria-label="Language">
				<z-option-group label="Web">
					<z-option value="ts" description="Typed JavaScript" keywords="frontend">TypeScript</z-option>
				</z-option-group>
				<z-option-group label="Systems">
					<z-option value="rs" description="Memory safe">Rust</z-option>
				</z-option-group>
			</z-combobox>
		`)
		await settle()

		const combo = container.querySelector<HTMLElement & { value: string }>('z-combobox')!
		const input = combo.shadowRoot!.querySelector<HTMLInputElement>('input')!
		input.focus()
		input.value = 'frontend'
		input.dispatchEvent(new Event('input', { bubbles: true }))
		await settle()

		const tsOpt = combo.querySelector('z-option[value="ts"]')!
		const rsOpt = combo.querySelector('z-option[value="rs"]')!
		const sysGroup = combo.querySelectorAll('z-option-group')[1]!

		expect(tsOpt.hasAttribute('data-filtered-out')).toBe(false)
		expect(rsOpt.hasAttribute('data-filtered-out')).toBe(true)
		expect(sysGroup.hasAttribute('data-empty')).toBe(true)

		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
		await settle()
		expect(combo.value).toBe('ts')
	})
})
