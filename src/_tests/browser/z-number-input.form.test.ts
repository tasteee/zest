import { describe, expect, it } from 'vitest'
import { describeFormContract, entriesOf, innerOf, mountForm, settle } from './form-helpers'
import type { FormHostT } from './form-helpers'

describeFormContract({
	tag: 'z-number-input',
	filled: 'value="42"',
	expected: '42',
	empty: '',
	emptyEntry: '',
	inner: 'input',
	mutate: (host) => { host.value = 7 },
	read: (host) => host.value
})

describe('<z-number-input> in a form', () => {
	const type = async (host: HTMLElement, text: string) => {
		const input = innerOf<HTMLInputElement>(host, 'input')
		input.focus()
		input.value = text
		input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
		await settle(host.getRootNode() as ParentNode)
	}

	it('reports rangeUnderflow and rangeOverflow against min and max', async () => {
		const form = await mountForm('<z-number-input name="qty" min="1" max="5" value="3"></z-number-input>')
		const host = form.querySelector<FormHostT>('z-number-input')!
		expect(host.validity.valid).toBe(true)

		await type(host, '0')
		expect(host.validity.rangeUnderflow).toBe(true)
		expect(host.validationMessage).toContain('1')
		expect(form.checkValidity()).toBe(false)

		await type(host, '9')
		expect(host.validity.rangeOverflow).toBe(true)
		expect(host.validationMessage).toContain('5')

		await type(host, '4')
		expect(host.validity.valid).toBe(true)
		expect(form.checkValidity()).toBe(true)
	})

	it('reports stepMismatch from min in the given step', async () => {
		const form = await mountForm('<z-number-input name="qty" min="0.5" step="0.25" value="1"></z-number-input>')
		const host = form.querySelector<FormHostT>('z-number-input')!
		expect(host.validity.valid).toBe(true)

		await type(host, '1.1')
		expect(host.validity.stepMismatch).toBe(true)
		expect(host.validationMessage).toContain('1')
		expect(host.validationMessage).toContain('1.25')
	})

	it('reports badInput for text that is not a number and submits an empty entry', async () => {
		const form = await mountForm('<z-number-input name="qty" value="2"></z-number-input>')
		const host = form.querySelector<FormHostT>('z-number-input')!
		await type(host, '2x')
		expect(host.validity.badInput).toBe(true)
		expect(form.checkValidity()).toBe(false)
		expect(entriesOf(form)).toEqual([['qty', '']])
	})

	it('submits the owning form on Enter', async () => {
		const form = await mountForm('<z-number-input name="qty" value="2"></z-number-input>')
		const host = form.querySelector<FormHostT>('z-number-input')!
		let submitted = 0
		form.addEventListener('submit', (event) => { event.preventDefault(); submitted += 1 })
		innerOf<HTMLInputElement>(host, 'input').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true }))
		expect(submitted).toBe(1)
	})

	it('snaps off-step value before submitting on Enter', async () => {
		const form = await mountForm('<z-number-input name="qty" min="0" step="0.5" value="1"></z-number-input>')
		const host = form.querySelector<FormHostT>('z-number-input')!
		const input = innerOf<HTMLInputElement>(host, 'input')
		const changes: number[] = []
		host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))
		let submittedData: FormDataEntryValue | null = null
		form.addEventListener('submit', (event) => {
			event.preventDefault()
			submittedData = new FormData(form).get('qty')
		})

		await type(host, '1.2')
		expect(host.validity.stepMismatch).toBe(true)
		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true, cancelable: true }))
		await settle()

		expect(host.value).toBe(1)
		expect(submittedData).toBe('1')
		// Value snapped back to committed value (1), so no redundant change event.
		expect(changes).toEqual([])
		expect(host.validity.valid).toBe(true)
	})

	it('commits and snaps on Enter standalone without blurring by default', async () => {
		document.body.innerHTML = '<z-number-input min="0" max="10" step="0.5" value="2"></z-number-input>'
		const host = document.querySelector<FormHostT>('z-number-input')!
		await settle()
		const input = innerOf<HTMLInputElement>(host, 'input')
		const changes: number[] = []
		host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))

		await type(host, '3.6')
		const enter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true, cancelable: true })
		input.dispatchEvent(enter)
		await settle()

		expect(enter.defaultPrevented).toBe(false)
		expect(host.value).toBe(3.5)
		expect(changes).toEqual([3.5])
		expect(host.shadowRoot!.activeElement).toBe(input)
	})

	it('commits and blurs on Enter without duplicate change when should-blur-on-enter is set', async () => {
		document.body.innerHTML = '<z-number-input min="0" max="10" step="1" value="2" should-blur-on-enter></z-number-input>'
		const host = document.querySelector<FormHostT>('z-number-input')!
		await settle()
		const input = innerOf<HTMLInputElement>(host, 'input')
		const changes: number[] = []
		host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))

		await type(host, '7')
		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true, cancelable: true }))
		await settle()

		expect(host.value).toBe(7)
		expect(changes).toEqual([7])
		expect(host.shadowRoot!.activeElement).toBeNull()
	})

	it('does not emit change when focusing and blurring without modifying the value', async () => {
		document.body.innerHTML = '<z-number-input min="0" max="10" value="5"></z-number-input>'
		const host = document.querySelector<FormHostT>('z-number-input')!
		await settle()
		const input = innerOf<HTMLInputElement>(host, 'input')
		const changes: number[] = []
		host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))

		input.focus()
		await settle()
		input.blur()
		await settle()

		expect(changes).toEqual([])
	})

	it('reverts valid and invalid typed edits on Escape when should-blur-on-escape is set', async () => {
		document.body.innerHTML = '<z-number-input value="10" should-blur-on-escape></z-number-input>'
		const host = document.querySelector<FormHostT>('z-number-input')!
		await settle()
		const input = innerOf<HTMLInputElement>(host, 'input')
		const inputs: Array<number | null> = []
		const changes: number[] = []
		host.addEventListener('input', (e) => inputs.push((e as CustomEvent<{ value: number | null }>).detail.value))
		host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))

		// Valid edit reverted on Escape
		await type(host, '99')
		expect(host.value).toBe(99)
		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true, cancelable: true }))
		await settle()
		expect(host.value).toBe(10)
		expect(input.value).toBe('10')
		expect(inputs).toEqual([99, 10])
		expect(changes).toEqual([])
		expect(host.shadowRoot!.activeElement).toBeNull()

		// Invalid edit reverted on Escape
		inputs.length = 0
		await type(host, 'abc')
		input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true, cancelable: true }))
		await settle()
		expect(host.value).toBe(10)
		expect(input.value).toBe('10')
		expect(inputs).toEqual([null, 10])
		expect(changes).toEqual([])
	})

	describe('can-scrub', () => {
		const pointer = (type: string, init: PointerEventInit) =>
			new PointerEvent(type, { bubbles: true, composed: true, cancelable: true, pointerId: 1, button: 0, ...init })

		it('is scrubbable only when unfocused, focuses on click, and does not scrub while focused', async () => {
			document.body.innerHTML = '<z-number-input value="10" min="0" max="100" can-scrub></z-number-input>'
			const host = document.querySelector<FormHostT>('z-number-input')!
			await settle()
			const field = host.shadowRoot!.querySelector<HTMLElement>('.field')!
			const input = innerOf<HTMLInputElement>(host, 'input')
			const changes: number[] = []
			host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))

			expect(field.classList.contains('is-scrubbable')).toBe(true)

			// Click without drag focuses and selects, dropping is-scrubbable
			input.dispatchEvent(pointer('pointerdown', { clientX: 50 }))
			window.dispatchEvent(pointer('pointerup', { clientX: 50 }))
			await settle()
			expect(host.shadowRoot!.activeElement).toBe(input)
			expect(field.classList.contains('is-scrubbable')).toBe(false)

			// Dragging while focused does not scrub
			input.dispatchEvent(pointer('pointerdown', { clientX: 50 }))
			window.dispatchEvent(pointer('pointermove', { clientX: 110 }))
			window.dispatchEvent(pointer('pointerup', { clientX: 110 }))
			await settle()
			expect(host.value).toBe(10)
			expect(changes).toEqual([])
		})

		it('scrubs on legal steps, commits one change on pointerup, and suppresses change when clamped', async () => {
			document.body.innerHTML = '<z-number-input value="10" min="0" max="20" step="2" can-scrub></z-number-input>'
			const host = document.querySelector<FormHostT>('z-number-input')!
			await settle()
			const input = innerOf<HTMLInputElement>(host, 'input')
			const inputs: number[] = []
			const changes: number[] = []
			host.addEventListener('input', (e) => inputs.push((e as CustomEvent<{ value: number }>).detail.value))
			host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))

			// Move +12px -> 3 steps of 2 = +6 -> 16
			input.dispatchEvent(pointer('pointerdown', { clientX: 100 }))
			window.dispatchEvent(pointer('pointermove', { clientX: 112 }))
			await settle()
			expect(host.value).toBe(16)
			expect(changes).toEqual([])
			window.dispatchEvent(pointer('pointerup', { clientX: 112 }))
			await settle()
			expect(changes).toEqual([16])
			expect(inputs).toEqual([16])

			// Drag past max until clamped at 20 -> commits 20 once
			changes.length = 0
			input.dispatchEvent(pointer('pointerdown', { clientX: 100 }))
			window.dispatchEvent(pointer('pointermove', { clientX: 200 }))
			window.dispatchEvent(pointer('pointerup', { clientX: 200 }))
			await settle()
			expect(host.value).toBe(20)
			expect(changes).toEqual([20])

			// Drag further right while already at max -> no change emitted
			changes.length = 0
			input.dispatchEvent(pointer('pointerdown', { clientX: 100 }))
			window.dispatchEvent(pointer('pointermove', { clientX: 160 }))
			window.dispatchEvent(pointer('pointerup', { clientX: 160 }))
			await settle()
			expect(host.value).toBe(20)
			expect(changes).toEqual([])
		})

		it('uses Shift for 10x finer sensitivity mid-drag without jumping or snapping back', async () => {
			document.body.innerHTML = '<z-number-input value="10" min="0" max="100" step="1" can-scrub></z-number-input>'
			const host = document.querySelector<FormHostT>('z-number-input')!
			await settle()
			const input = innerOf<HTMLInputElement>(host, 'input')
			const changes: number[] = []
			host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))

			input.dispatchEvent(pointer('pointerdown', { clientX: 100 }))
			// Normal drag +40px -> +10 steps -> 20
			window.dispatchEvent(pointer('pointermove', { clientX: 140, shiftKey: false }))
			await settle()
			expect(host.value).toBe(20)

			// Press Shift with zero movement -> no jump!
			window.dispatchEvent(pointer('pointermove', { clientX: 140, shiftKey: true }))
			await settle()
			expect(host.value).toBe(20)

			// Shift drag +40px -> +1 step (40px per step) -> 21
			window.dispatchEvent(pointer('pointermove', { clientX: 180, shiftKey: true }))
			await settle()
			expect(host.value).toBe(21)

			// Release commits 21 cleanly without snapping
			window.dispatchEvent(pointer('pointerup', { clientX: 180, shiftKey: true }))
			await settle()
			expect(host.value).toBe(21)
			expect(changes).toEqual([21])
			expect(host.validity.valid).toBe(true)
		})

		it('reverts to start value with no change on Escape and pointercancel mid-scrub', async () => {
			document.body.innerHTML = '<z-number-input value="10" min="0" max="100" can-scrub></z-number-input>'
			const host = document.querySelector<FormHostT>('z-number-input')!
			await settle()
			const input = innerOf<HTMLInputElement>(host, 'input')
			const changes: number[] = []
			const inputs: number[] = []
			host.addEventListener('input', (e) => inputs.push((e as CustomEvent<{ value: number }>).detail.value))
			host.addEventListener('change', (e) => changes.push((e as CustomEvent<{ value: number }>).detail.value))

			// Escape mid-scrub
			input.dispatchEvent(pointer('pointerdown', { clientX: 100 }))
			window.dispatchEvent(pointer('pointermove', { clientX: 120 }))
			await settle()
			expect(host.value).toBe(15)
			window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
			await settle()
			expect(host.value).toBe(10)
			expect(changes).toEqual([])
			expect(inputs).toEqual([15, 10])

			// pointercancel mid-scrub
			inputs.length = 0
			input.dispatchEvent(pointer('pointerdown', { clientX: 100 }))
			window.dispatchEvent(pointer('pointermove', { clientX: 120 }))
			await settle()
			expect(host.value).toBe(15)
			window.dispatchEvent(pointer('pointercancel', { clientX: 120 }))
			await settle()
			expect(host.value).toBe(10)
			expect(changes).toEqual([])
			expect(inputs).toEqual([15, 10])
		})

		it('does not start a scrub when clicking stepper buttons', async () => {
			document.body.innerHTML = '<z-number-input value="10" min="0" max="100" has-stepper-buttons can-scrub></z-number-input>'
			const host = document.querySelector<FormHostT>('z-number-input')!
			await settle()
			const inc = host.shadowRoot!.querySelector<HTMLButtonElement>('[part="increment"]')!
			const inputs: number[] = []
			host.addEventListener('input', (e) => inputs.push((e as CustomEvent<{ value: number }>).detail.value))

			inc.dispatchEvent(pointer('pointerdown', { clientX: 100 }))
			window.dispatchEvent(pointer('pointermove', { clientX: 140 }))
			window.dispatchEvent(pointer('pointerup', { clientX: 140 }))
			await settle()
			expect(host.value).toBe(10)
			expect(inputs).toEqual([])
		})
	})
})
