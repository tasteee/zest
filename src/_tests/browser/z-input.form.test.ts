import { describe, expect, it } from 'vitest'
import { describeFormContract, entriesOf, innerOf, mountForm, settle, trySubmit } from './form-helpers'
import type { FormHostT } from './form-helpers'

describeFormContract({
	tag: 'z-input',
	filled: 'value="Zest"',
	expected: 'Zest',
	empty: '',
	emptyEntry: '',
	inner: 'input',
	mutate: (host) => { host.value = 'changed' },
	read: (host) => host.value
})

describe('<z-input> in a form', () => {
	const type = async (host: HTMLElement, text: string) => {
		const input = innerOf<HTMLInputElement>(host, 'input')
		input.focus()
		input.value = text
		input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
		await settle(host.getRootNode() as ParentNode)
	}

	it('submits what the user typed', async () => {
		const form = await mountForm('<z-input name="email"></z-input>')
		const host = form.querySelector<FormHostT>('z-input')!
		await type(host, 'hi@zest.dev')
		expect(entriesOf(form)).toEqual([['email', 'hi@zest.dev']])
	})

	it('mirrors the inner input type validation onto the host', async () => {
		const form = await mountForm('<z-input name="email" type="email" value="not-an-email"></z-input>')
		const host = form.querySelector<FormHostT>('z-input')!
		expect(host.validity.typeMismatch).toBe(true)
		expect(form.checkValidity()).toBe(false)

		await type(host, 'hi@zest.dev')
		expect(host.validity.valid).toBe(true)
		expect(form.checkValidity()).toBe(true)
	})

	it('submits the owning form on Enter, running validation first', async () => {
		const form = await mountForm('<z-input name="q" is-required></z-input>')
		const host = form.querySelector<FormHostT>('z-input')!
		const input = innerOf<HTMLInputElement>(host, 'input')
		let submitted = 0
		form.addEventListener('submit', (event) => { event.preventDefault(); submitted += 1 })

		input.focus()
		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true }))
		expect(submitted).toBe(0)

		await type(host, 'zest')
		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true }))
		expect(submitted).toBe(1)
	})

	it('is not validated while readonly, as a native input is not', async () => {
		const form = await mountForm('<z-input name="q" is-required is-read-only></z-input>')
		expect(form.checkValidity()).toBe(true)
		expect(trySubmit(form)).toBe(true)
		expect(entriesOf(form)).toEqual([['q', '']])
	})

	it('commits changed value on Enter standalone and keeps focus by default', async () => {
		document.body.innerHTML = '<z-input value="alpha"></z-input>'
		const host = document.querySelector<FormHostT>('z-input')!
		await settle()
		const input = innerOf<HTMLInputElement>(host, 'input')
		const changes: string[] = []
		host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: string }>).detail.value))

		input.focus()
		input.value = 'beta'
		input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
		await settle()

		const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true, cancelable: true })
		input.dispatchEvent(enterEvent)
		await settle()

		expect(enterEvent.defaultPrevented).toBe(false)
		expect(changes).toEqual(['beta'])
		expect(host.shadowRoot!.activeElement).toBe(input)

		// Subsequent blur without further edits does not emit a duplicate change.
		input.blur()
		await settle()
		expect(changes).toEqual(['beta'])
	})

	it('commits and blurs on Enter without duplicate change when should-blur-on-enter is set', async () => {
		document.body.innerHTML = '<z-input value="alpha" should-blur-on-enter></z-input>'
		const host = document.querySelector<FormHostT>('z-input')!
		await settle()
		const input = innerOf<HTMLInputElement>(host, 'input')
		const changes: string[] = []
		host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: string }>).detail.value))

		input.focus()
		input.value = 'gamma'
		input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
		await settle()

		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true, cancelable: true }))
		await settle()

		expect(changes).toEqual(['gamma'])
		expect(host.shadowRoot!.activeElement).toBeNull()
	})

	it('restores pre-edit value, emits restoring input, emits no change, and blurs on Escape when should-blur-on-escape is set', async () => {
		document.body.innerHTML = '<z-input value="start"></z-input>'
		const host = document.querySelector<FormHostT>('z-input')!
		host.setAttribute('should-blur-on-escape', '')
		await settle()
		const input = innerOf<HTMLInputElement>(host, 'input')
		const inputs: string[] = []
		const changes: string[] = []
		let bubbledEscape = 0
		host.addEventListener('input', (e) => inputs.push((e as CustomEvent<{ value: string }>).detail.value))
		host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: string }>).detail.value))
		document.body.addEventListener('keydown', (e) => { if (e.key === 'Escape') bubbledEscape += 1 })

		input.focus()
		input.value = 'edited'
		input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
		await settle()

		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true, cancelable: true }))
		await settle()

		expect(host.value).toBe('start')
		expect(input.value).toBe('start')
		expect(inputs).toEqual(['edited', 'start'])
		expect(changes).toEqual([])
		expect(bubbledEscape).toBe(0)
		expect(host.shadowRoot!.activeElement).toBeNull()
	})

	it('leaves value and focus intact and lets Escape bubble by default', async () => {
		document.body.innerHTML = '<z-input value="start"></z-input>'
		const host = document.querySelector<FormHostT>('z-input')!
		await settle()
		const input = innerOf<HTMLInputElement>(host, 'input')
		let bubbledEscape = 0
		const onEscape = (e: KeyboardEvent) => { if (e.key === 'Escape') bubbledEscape += 1 }
		document.body.addEventListener('keydown', onEscape)

		input.focus()
		input.value = 'edited'
		input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
		await settle()

		const esc = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true, cancelable: true })
		input.dispatchEvent(esc)
		await settle()
		document.body.removeEventListener('keydown', onEscape)

		expect(esc.defaultPrevented).toBe(false)
		expect(bubbledEscape).toBe(1)
		expect(host.value).toBe('edited')
		expect(host.shadowRoot!.activeElement).toBe(input)
	})
})
