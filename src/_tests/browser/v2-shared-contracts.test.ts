import { c, h, useEffect, useHost, useProp, useRef, useState } from 'atomico'
import { describe, expect, it, vi } from 'vitest'
import { page } from 'vitest/browser'
import { describedBy, renderDescriptions, srOnlyStyles } from '../../shared/accessible'
import { defineElement } from '../../shared/define-element'
import {
	activateFieldControl,
	enableFieldLink,
	FIELD_STATE_CHANGE_EVENT,
	readFieldControlState,
	resolveFieldControl,
	useFieldLink
} from '../../shared/field-link'
import type { ControlSizeT, FieldControlStateT, FieldLinkedControlT } from '../../shared/field-link'
import { customValidityProp, defineFormElement, useFormControl } from '../../shared/form-control'
import type { FormControlHostT } from '../../shared/form-control'
import {
	resolveControlDisabled,
	resolveControlSize,
	useGroupContext,
	useGroupProvider
} from '../../shared/group-context'
import { expectNoA11yViolations } from './a11y-helpers'
import { deepActiveElement, entriesOf, innerOf, mount, mountForm, settle, trySubmit } from './form-helpers'

/*
 * Browser contract tests for the V2 shared modules (Phase 1 of
 * docs/v2-architecture-audit.md):
 *   - Rule 18 / D3 single validity model (`custom-validity`, `customValidity`,
 *     `setCustomValidity()`, `:state(invalid)`, `:state(user-invalid)`, reset)
 *   - Field <-> control contract across real Shadow DOM boundaries (Rules 3-11, 19)
 *   - Inherited group-context channel across Shadow DOM & slots (Rule 20)
 */

const ContractInput = c(
	(props) => {
		const inputRef = useRef<HTMLInputElement>()
		const [value, setValue] = useProp<string>('value')
		const defaultValue = useRef(value ?? '')
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: value ?? '',
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			isReadOnly: props.isReadOnly,
			control: inputRef,
			submitsOnEnter: true,
			onReset: () => setValue(defaultValue.current)
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			isReadOnly: props.isReadOnly,
			size: effectiveSize,
			isInvalid,
			isUserInvalid,
			validationMessage
		})

		return h('host', {
			shadowDom: { delegatesFocus: true },
			'data-effective-size': effectiveSize,
			children: [
				h('input', {
					ref: inputRef,
					type: props.type || 'text',
					value: value ?? '',
					required: props.isRequired,
					disabled: isDisabled,
					readonly: props.isReadOnly ? true : undefined,
					'aria-label': accessibleName,
					'aria-describedby': describedBy(descriptionText, errorText),
					'aria-invalid': isUserInvalid ? 'true' : undefined,
					oninput: (event: Event) => {
						event.stopPropagation()
						setValue((event.target as HTMLInputElement).value)
					}
				}),
				renderDescriptions(descriptionText, errorText)
			]
		})
	},
	{
		form: true,
		styles: srOnlyStyles,
		props: {
			name: { type: String, reflect: true },
			value: { type: String, reflect: true },
			type: String,
			size: { type: String, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadOnly: { type: Boolean, reflect: true },
			...customValidityProp
		}
	}
)
enableFieldLink(ContractInput)
defineFormElement('z-contract-input', ContractInput)

const ContractField = c(
	(props) => {
		const host = useHost()
		const slotRef = useRef<HTMLSlotElement>()
		const controlRef = useRef<FieldLinkedControlT | null>(null)
		const [controlState, setControlState] = useState<FieldControlStateT | null>(null)

		const syncSlot = () => {
			const assigned = slotRef.current?.assignedElements({ flatten: true }) ?? []
			const next = resolveFieldControl(host.current, assigned)
			if (controlRef.current && controlRef.current !== next) {
				controlRef.current.unlinkField()
			}
			controlRef.current = next
			if (next) {
				next.linkField({ labelText: props.label, descriptionText: props.description })
				setControlState(readFieldControlState(next))
			} else {
				setControlState(null)
			}
		}

		useEffect(() => {
			syncSlot()
			const control = controlRef.current
			if (!control) return
			const onStateChange = () => setControlState(readFieldControlState(control))
			control.addEventListener(FIELD_STATE_CHANGE_EVENT, onStateChange)
			return () => {
				control.removeEventListener(FIELD_STATE_CHANGE_EVENT, onStateChange)
			}
		}, [props.label, props.description])

		useEffect(() => () => { controlRef.current?.unlinkField() }, [])

		const shownError = controlState?.isUserInvalid ? controlState.validationMessage : ''

		return h('host', {
			shadowDom: true,
			'data-size': controlState?.size ?? 'md',
			'data-required': String(Boolean(controlState?.isRequired)),
			children: h('div', {
				class: 'field',
				children: [
					props.label
						? h('span', {
							class: 'label',
							onclick: () => { if (controlRef.current) activateFieldControl(controlRef.current) },
							children: [
								props.label,
								controlState?.isRequired ? h('span', { class: 'req', 'aria-hidden': 'true', children: ' *' }) : null
							]
						})
						: null,
					h('slot', { ref: slotRef, onslotchange: syncSlot }),
					shownError
						? h('p', { class: 'error', role: 'alert', children: shownError })
						: (props.description ? h('p', { class: 'description', children: props.description }) : null)
				]
			})
		})
	},
	{
		props: {
			label: String,
			description: String
		}
	}
)
defineElement('z-contract-field', ContractField)

const ContractGroup = c(
	(props) => {
		useGroupProvider({
			isDisabled: props.isDisabled,
			size: props.size as ControlSizeT | undefined
		})
		return h('host', { shadowDom: true, children: h('slot', null) })
	},
	{
		props: {
			isDisabled: { type: Boolean, reflect: true },
			size: { type: String, reflect: true }
		}
	}
)
defineElement('z-contract-group', ContractGroup)

const describedText = (host: HTMLElement, selector: string): string => {
	const inner = innerOf(host, selector)
	const ids = (inner.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean)
	return ids.map((id) => host.shadowRoot!.getElementById(id)?.textContent?.trim() ?? '').join(' ')
}

describe('D3 / Rule 18 single validity model in Chromium', () => {
	it('keeps a required empty control invalid on load, but not user-invalid until touched or submitted', async () => {
		const form = await mountForm(`
			<z-contract-field label="Email" description="Work address">
				<z-contract-input name="email" is-required></z-contract-input>
			</z-contract-field>
			<button type="button" id="outside">Outside</button>
		`)
		const field = form.querySelector<HTMLElement>('z-contract-field')!
		const host = form.querySelector<HTMLElement & FormControlHostT>('z-contract-input')!
		const input = innerOf<HTMLInputElement>(host, 'input')

		// Invalid on load, but NOT user-invalid yet.
		expect(host.validity.valueMissing).toBe(true)
		expect(host.matches(':state(invalid)')).toBe(true)
		expect(host.matches(':state(user-invalid)')).toBe(false)
		expect(host.isUserInvalid).toBe(false)
		expect(input.getAttribute('aria-invalid')).toBeNull()
		expect(field.shadowRoot!.querySelector('.error')).toBeNull()

		// Silent checkValidity() does not flip user-invalid.
		expect(host.checkValidity()).toBe(false)
		await settle(form)
		expect(host.matches(':state(user-invalid)')).toBe(false)

		// Focusing and blurring out ("touched") flips user-invalid and shows the control's validationMessage.
		input.focus()
		form.querySelector<HTMLButtonElement>('#outside')!.focus()
		await settle(form)
		expect(host.matches(':state(invalid)')).toBe(true)
		expect(host.matches(':state(user-invalid)')).toBe(true)
		expect(host.isUserInvalid).toBe(true)
		expect(input.getAttribute('aria-invalid')).toBe('true')
		expect(field.shadowRoot!.querySelector('.error')?.textContent).toBe(host.validationMessage)
		expect(describedText(host, 'input')).toContain(host.validationMessage)

		// Typing a valid value clears both states and the error.
		input.value = 'hi@zest.dev'
		input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
		await settle(form)
		expect(host.validity.valid).toBe(true)
		expect(host.matches(':state(invalid)')).toBe(false)
		expect(host.matches(':state(user-invalid)')).toBe(false)
		expect(input.getAttribute('aria-invalid')).toBeNull()
		expect(field.shadowRoot!.querySelector('.error')).toBeNull()
		await expectNoA11yViolations(form)
	})

	it('flips user-invalid on form submit attempt and clears user-invalid on form.reset()', async () => {
		const form = await mountForm(`
			<z-contract-field label="Username">
				<z-contract-input name="user" is-required></z-contract-input>
			</z-contract-field>
		`)
		const host = form.querySelector<HTMLElement & FormControlHostT>('z-contract-input')!

		expect(host.matches(':state(user-invalid)')).toBe(false)
		expect(trySubmit(form)).toBe(false)
		await settle(form)

		expect(host.matches(':state(invalid)')).toBe(true)
		expect(host.matches(':state(user-invalid)')).toBe(true)

		form.reset()
		await settle(form)
		expect(host.matches(':state(invalid)')).toBe(true)
		expect(host.matches(':state(user-invalid)')).toBe(false)
		expect(host.isUserInvalid).toBe(false)
	})

	it('treats custom-validity, customValidity, and setCustomValidity() as one slot and activates user-invalid immediately for SPA/AJAX errors', async () => {
		const form = await mountForm(`
			<z-contract-field label="Email">
				<z-contract-input name="email" value="taken@zest.dev" custom-validity="That email is taken"></z-contract-input>
			</z-contract-field>
		`)
		const field = form.querySelector<HTMLElement>('z-contract-field')!
		const host = form.querySelector<HTMLElement & FormControlHostT>('z-contract-input')!

		expect(host.customValidity).toBe('That email is taken')
		expect(host.validity.customError).toBe(true)
		expect(host.validationMessage).toBe('That email is taken')
		expect(host.matches(':state(invalid)')).toBe(true)
		expect(host.matches(':state(user-invalid)')).toBe(true)
		expect(host.isUserInvalid).toBe(true)
		expect(field.shadowRoot!.querySelector('.error')?.textContent).toBe('That email is taken')

		// Clearing via setCustomValidity('') removes the attribute and restores validity.
		host.setCustomValidity('')
		await settle(form)
		expect(host.customValidity).toBe('')
		expect(host.hasAttribute('custom-validity')).toBe(false)
		expect(host.validity.valid).toBe(true)
		expect(host.matches(':state(invalid)')).toBe(false)
		expect(host.matches(':state(user-invalid)')).toBe(false)
		expect(field.shadowRoot!.querySelector('.error')).toBeNull()
	})

	it('returns an untouched required control to quiet invalid state when custom-validity is cleared', async () => {
		const form = await mountForm(`
			<z-field label="Handle">
				<z-input name="handle" is-required></z-input>
			</z-field>
		`)
		const host = form.querySelector<HTMLElement & FormControlHostT>('z-input')!

		// Untouched required input is invalid but quiet.
		expect(host.matches(':state(invalid)')).toBe(true)
		expect(host.matches(':state(user-invalid)')).toBe(false)

		// Async server error appears immediately without blur or submit.
		host.customValidity = 'Server unavailable'
		await settle(form)
		expect(host.matches(':state(user-invalid)')).toBe(true)

		// Clearing custom error does not falsely mark the control as interacted.
		host.customValidity = ''
		await settle(form)
		expect(host.matches(':state(invalid)')).toBe(true)
		expect(host.matches(':state(user-invalid)')).toBe(false)
	})

	it('clears invalid and user-invalid states when disabled or read-only', async () => {
		const form = await mountForm('<z-contract-input name="q" is-required></z-contract-input>')
		const host = form.querySelector<HTMLElement & FormControlHostT & { isReadOnly: boolean }>('z-contract-input')!

		host.reportValidity()
		await settle(form)
		expect(host.matches(':state(user-invalid)')).toBe(true)

		host.isReadOnly = true
		await settle(form)
		expect(host.validity.valid).toBe(true)
		expect(host.matches(':state(invalid)')).toBe(false)
		expect(host.matches(':state(user-invalid)')).toBe(false)
	})

	it('keeps custom-validity, customValidity, and setCustomValidity() unified on shipped controls too', async () => {
		const form = await mountForm('<z-input name="email" value="a@b.co" custom-validity="Already registered"></z-input>')
		const host = form.querySelector<HTMLElement & FormControlHostT>('z-input')!

		expect(host.customValidity).toBe('Already registered')
		expect(host.validity.customError).toBe(true)
		expect(host.validationMessage).toBe('Already registered')
		expect(host.matches(':state(invalid)')).toBe(true)
		expect(host.matches(':state(user-invalid)')).toBe(true)

		host.setCustomValidity('')
		await settle(form)
		expect(host.customValidity).toBe('')
		expect(host.hasAttribute('custom-validity')).toBe(false)
		expect(host.validity.valid).toBe(true)
		expect(host.matches(':state(invalid)')).toBe(false)
		expect(host.matches(':state(user-invalid)')).toBe(false)
	})
})

describe('field-link and group-context across Shadow DOM in Chromium', () => {
	it('establishes cross-shadow accessible name, description, label focus, and control->field state flow', async () => {
		const wrapper = await mount(`
			<z-contract-field label="API key" description="Rotate monthly">
				<z-contract-input name="key" size="sm" is-required></z-contract-input>
			</z-contract-field>
		`)
		const field = wrapper.querySelector<HTMLElement>('z-contract-field')!
		const host = wrapper.querySelector<HTMLElement>('z-contract-input')!

		await expect.element(page.getByRole('textbox', { name: 'API key' })).toBeInTheDocument()
		expect(describedText(host, 'input')).toBe('Rotate monthly')
		expect(field.getAttribute('data-size')).toBe('sm')
		expect(field.getAttribute('data-required')).toBe('true')

		// Clicking the field label focuses the inner input via delegatesFocus (no shadowRoot.querySelector).
		field.shadowRoot!.querySelector<HTMLElement>('.label')!.click()
		expect(deepActiveElement()).toBe(innerOf(host, 'input'))
		await expectNoA11yViolations(wrapper)
	})

	it('flows inherited group disabled and size through z-contract-field to z-contract-input without mutating child props', async () => {
		const form = await mountForm(`
			<z-contract-group is-disabled size="xs">
				<z-contract-field label="Inherited">
					<z-contract-input name="a" value="1"></z-contract-input>
				</z-contract-field>
				<z-contract-field label="Own disabled">
					<z-contract-input name="b" value="2" size="lg" is-disabled></z-contract-input>
				</z-contract-field>
			</z-contract-group>
		`)
		const group = form.querySelector<HTMLElement & { isDisabled: boolean }>('z-contract-group')!
		const [fieldA, fieldB] = [...form.querySelectorAll<HTMLElement>('z-contract-field')]
		const [inputA, inputB] = [...form.querySelectorAll<HTMLElement & { isDisabled?: boolean }>('z-contract-input')]

		expect(fieldA.getAttribute('data-size')).toBe('xs')
		expect(fieldB.getAttribute('data-size')).toBe('lg')
		expect(innerOf<HTMLInputElement>(inputA, 'input').disabled).toBe(true)
		expect(innerOf<HTMLInputElement>(inputB, 'input').disabled).toBe(true)
		expect(inputA.hasAttribute('is-disabled')).toBe(false)
		expect(entriesOf(form)).toEqual([])

		// Re-enabling the group enables A while keeping consumer-disabled B disabled.
		group.isDisabled = false
		await settle(form)
		expect(innerOf<HTMLInputElement>(inputA, 'input').disabled).toBe(false)
		expect(innerOf<HTMLInputElement>(inputB, 'input').disabled).toBe(true)
		expect(entriesOf(form)).toEqual([['a', '1']])
	})

	it('reports misuse when a field wraps zero or multiple linkable controls', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
		await mount(`
			<z-contract-field label="Ambiguous">
				<z-contract-input name="one"></z-contract-input>
				<z-contract-input name="two"></z-contract-input>
			</z-contract-field>
		`)
		expect(warn).toHaveBeenCalled()
		expect(warn.mock.calls.some(([msg]) => String(msg).includes('expected one control, found multiple'))).toBe(true)
		warn.mockRestore()
	})
})

describe('real z-field and migrated controls in Chromium (Phase 2)', () => {
	it('focuses z-number-input through delegatesFocus, activates z-switch through activateFromLabel, and keeps header actions independent', async () => {
		const wrapper = await mount(`
			<z-field label="Seats">
				<button slot="end" id="help-btn" type="button">Help</button>
				<z-number-input min="1" value="1" has-stepper-buttons></z-number-input>
			</z-field>
			<z-field label="Alerts">
				<z-switch></z-switch>
			</z-field>
		`)
		const [seatsField, alertsField] = [...wrapper.querySelectorAll<HTMLElement>('z-field')]
		const numberInput = seatsField.querySelector<HTMLElement>('z-number-input')!
		const sw = alertsField.querySelector<HTMLElement & { isChecked?: boolean }>('z-switch')!
		let helpClicks = 0
		const helpBtn = seatsField.querySelector<HTMLButtonElement>('#help-btn')!
		helpBtn.addEventListener('click', () => { helpClicks += 1 })

		// Clicking an interactive action in the header slot must not focus the control (Rule 9).
		helpBtn.click()
		expect(helpClicks).toBe(1)
		expect(deepActiveElement()).not.toBe(innerOf(numberInput, 'input'))

		// Clicking the field label focuses the number input even with a disabled leading stepper.
		seatsField.shadowRoot!.querySelector<HTMLElement>('.label')!.click()
		expect(deepActiveElement()).toBe(innerOf(numberInput, 'input'))

		// Clicking the field label around a toggle activates it through activateFromLabel().
		expect(sw.isChecked).toBeFalsy()
		alertsField.shadowRoot!.querySelector<HTMLElement>('.label')!.click()
		await settle(wrapper)
		expect(sw.isChecked).toBe(true)
	})

	it('exposes :state(focused) on z-input without an is-focused attribute', async () => {
		const wrapper = await mount('<z-input aria-label="Search"></z-input><button id="out" type="button">Out</button>')
		const host = wrapper.querySelector<HTMLElement>('z-input')!
		const input = innerOf<HTMLInputElement>(host, 'input')

		expect(host.hasAttribute('is-focused')).toBe(false)
		expect(host.matches(':state(focused)')).toBe(false)

		input.focus()
		await settle(wrapper)
		expect(host.hasAttribute('is-focused')).toBe(false)
		expect(host.matches(':state(focused)')).toBe(true)

		wrapper.querySelector<HTMLButtonElement>('#out')!.focus()
		await settle(wrapper)
		expect(host.matches(':state(focused)')).toBe(false)
	})
})

describe('Phase 3 group & coordinator ownership in Chromium', () => {
	it('z-fieldset derives its required legend marker from descendant controls and inherits disabled without writing child props (L1, L2)', async () => {
		const wrapper = await mount(`
			<z-fieldset legend="Account">
				<z-field label="Email"><z-input name="email"></z-input></z-field>
				<z-button>Save</z-button>
			</z-fieldset>
		`)
		const fieldset = wrapper.querySelector<HTMLElement & { isDisabled?: boolean }>('z-fieldset')!
		const input = wrapper.querySelector<HTMLElement & { isRequired?: boolean; isDisabled?: boolean }>('z-input')!
		const button = wrapper.querySelector<HTMLElement & { isDisabled?: boolean }>('z-button')!

		expect(fieldset.shadowRoot!.querySelector('.required')).toBeNull()
		input.isRequired = true
		await settle(wrapper)
		expect(fieldset.shadowRoot!.querySelector('.required')).not.toBeNull()

		fieldset.isDisabled = true
		await settle(wrapper)
		expect(innerOf<HTMLInputElement>(input, 'input').disabled).toBe(true)
		expect(innerOf<HTMLButtonElement>(button, 'button').disabled).toBe(true)
		expect(Boolean(input.isDisabled)).toBe(false)
		expect(Boolean(button.isDisabled)).toBe(false)

		input.isRequired = false
		fieldset.isDisabled = false
		await settle(wrapper)
		expect(fieldset.shadowRoot!.querySelector('.required')).toBeNull()
		expect(innerOf<HTMLInputElement>(input, 'input').disabled).toBe(false)
		expect(innerOf<HTMLButtonElement>(button, 'button').disabled).toBe(false)
	})

	it('z-radio renders visible label text and inherits tone with child-wins precedence (D1, L10)', async () => {
		const wrapper = await mount(`
			<z-radio-group tone="success" value="a" aria-label="Tier">
				<z-radio value="a" label="Starter"></z-radio>
				<z-radio value="b" tone="danger" label="Enterprise"></z-radio>
			</z-radio-group>
		`)
		const [a, b] = [...wrapper.querySelectorAll<HTMLElement>('z-radio')]
		expect(a.shadowRoot!.querySelector('slot')?.textContent).toBe('Starter')
		expect(a.shadowRoot!.querySelector('label')?.classList.contains('is-success')).toBe(true)
		expect(b.shadowRoot!.querySelector('label')?.classList.contains('is-danger')).toBe(true)
	})

	it('z-chip-group and z-timeline inherit presentation defaults with child-wins precedence (L5, L10)', async () => {
		const wrapper = await mount(`
			<z-chip-group tone="warning" size="lg" kind="soft" value='["a"]' aria-label="Filters">
				<z-chip value="a">Inherited</z-chip>
				<z-chip value="b" tone="danger" size="sm" kind="outline">Own</z-chip>
			</z-chip-group>
			<z-timeline tone="success" size="sm">
				<z-timeline-item heading="Default"></z-timeline-item>
				<z-timeline-item heading="Override" tone="danger"></z-timeline-item>
			</z-timeline>
		`)
		const [chipA, chipB] = [...wrapper.querySelectorAll<HTMLElement>('z-chip')]
		expect(chipA.shadowRoot!.querySelector('.chip')?.className).toContain('is-warning')
		expect(chipA.shadowRoot!.querySelector('.chip')?.className).toContain('is-lg')
		expect(chipA.shadowRoot!.querySelector('.chip')?.className).toContain('is-soft')
		expect(chipB.shadowRoot!.querySelector('.chip')?.className).toContain('is-danger')
		expect(chipB.shadowRoot!.querySelector('.chip')?.className).toContain('is-sm')
		expect(chipB.shadowRoot!.querySelector('.chip')?.className).toContain('is-outline')

		const [itemA, itemB] = [...wrapper.querySelectorAll<HTMLElement>('z-timeline-item')]
		expect(itemA.shadowRoot!.querySelector('.item')?.className).toContain('is-success')
		expect(itemA.shadowRoot!.querySelector('.item')?.className).toContain('is-sm')
		expect(itemB.shadowRoot!.querySelector('.item')?.className).toContain('is-danger')
	})

	it('z-toggle-button-group owns pressed state via value and exposes read-only item.isPressed (L6)', async () => {
		const wrapper = await mount(`
			<z-toggle-button-group value='["a"]' is-disabled aria-label="Align">
				<z-toggle-button-group-item value="a">Left</z-toggle-button-group-item>
				<z-toggle-button-group-item value="b">Right</z-toggle-button-group-item>
			</z-toggle-button-group>
		`)
		const group = wrapper.querySelector<HTMLElement & { value?: string[]; isDisabled?: boolean }>('z-toggle-button-group')!
		const [a, b] = [...wrapper.querySelectorAll<HTMLElement & { isPressed: boolean; isDisabled?: boolean }>('z-toggle-button-group-item')]

		expect(a.isPressed).toBe(true)
		expect(b.isPressed).toBe(false)
		expect(innerOf<HTMLButtonElement>(a, 'button').disabled).toBe(true)
		expect(Boolean(a.isDisabled)).toBe(false)

		group.isDisabled = false
		group.value = ['b']
		await settle(wrapper)
		expect(a.isPressed).toBe(false)
		expect(b.isPressed).toBe(true)
		expect(innerOf<HTMLButtonElement>(b, 'button').getAttribute('aria-pressed')).toBe('true')
	})

	it('z-stepper derives read-only step state, index, isLast, and size without writing child props (L7)', async () => {
		const wrapper = await mount(`
			<z-stepper value="1" size="sm" is-vertical is-navigable>
				<z-step label="One"></z-step>
				<z-step label="Two"></z-step>
				<z-step label="Three"></z-step>
			</z-stepper>
		`)
		const steps = [...wrapper.querySelectorAll<HTMLElement & { state: string; index: number; isLast: boolean; isVertical: boolean; isNavigable: boolean; size: string }>('z-step')]
		expect(steps.map((s) => s.state)).toEqual(['complete', 'current', 'upcoming'])
		expect(steps.map((s) => s.index)).toEqual([1, 2, 3])
		expect(steps.map((s) => s.isLast)).toEqual([false, false, true])
		expect(steps.map((s) => s.isVertical)).toEqual([true, true, true])
		expect(steps.map((s) => s.isNavigable)).toEqual([true, false, false])
		expect(steps.map((s) => s.size)).toEqual(['sm', 'sm', 'sm'])
		// None of these are reflected consumer attributes on z-step.
		expect(steps[0].hasAttribute('state')).toBe(false)
		expect(steps[0].hasAttribute('index')).toBe(false)
		expect(steps[2].hasAttribute('is-last')).toBe(false)
	})

	it('z-accordion owns open items via value in single and multiple modes and warns on child is-open (L8)', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
		const wrapper = await mount(`
			<z-accordion type="multiple" value='["a"]'>
				<z-collapsible value="a" label="First">One</z-collapsible>
				<z-collapsible value="b" label="Second" is-open>Two</z-collapsible>
			</z-accordion>
		`)
		const accordion = wrapper.querySelector<HTMLElement & { value?: string[] }>('z-accordion')!
		const [a, b] = [...wrapper.querySelectorAll<HTMLElement>('z-collapsible')]
		expect(innerOf<HTMLButtonElement>(a, 'button').getAttribute('aria-expanded')).toBe('true')
		expect(innerOf<HTMLButtonElement>(b, 'button').getAttribute('aria-expanded')).toBe('false')
		expect(warn.mock.calls.some(([msg]) => String(msg).includes('is-open is ignored inside z-accordion'))).toBe(true)
		warn.mockRestore()

		innerOf<HTMLButtonElement>(b, 'button').click()
		await settle(wrapper)
		expect(accordion.value).toEqual(['a', 'b'])
		expect(innerOf<HTMLButtonElement>(a, 'button').getAttribute('aria-expanded')).toBe('true')
		expect(innerOf<HTMLButtonElement>(b, 'button').getAttribute('aria-expanded')).toBe('true')
	})
})

describe('Phase 1A unified slot vocabulary & rich error UX in Chromium (Rules 18, 26, 27)', () => {
	it('renders z-field error-action only while the control is user-invalid without holding error text (Rule 18)', async () => {
		const wrapper = await mount(`
			<z-field label="Email" description="Work email">
				<z-input name="email" value="taken@zest.dev"></z-input>
				<button slot="error-action" id="sign-in-action" type="button">Sign in</button>
			</z-field>
		`)
		const field = wrapper.querySelector<HTMLElement>('z-field')!
		const input = wrapper.querySelector<HTMLElement & FormControlHostT>('z-input')!
		const actionBtn = wrapper.querySelector<HTMLButtonElement>('#sign-in-action')!
		const errorBox = field.shadowRoot!.querySelector<HTMLElement>('.error')!
		let actionClicks = 0
		actionBtn.addEventListener('click', () => { actionClicks += 1 })

		// Valid control: error box and error-action stay hidden.
		expect(errorBox.hidden).toBe(true)
		expect(actionBtn.getBoundingClientRect().width).toBe(0)

		// Async server error via custom-validity shows both validationMessage and error-action immediately.
		input.customValidity = 'Email already registered.'
		await settle(wrapper)
		expect(errorBox.hidden).toBe(false)
		expect(field.shadowRoot!.querySelector('.error-message')?.textContent).toBe('Email already registered.')
		expect(actionBtn.getBoundingClientRect().width).toBeGreaterThan(0)
		actionBtn.click()
		expect(actionClicks).toBe(1)
		await expectNoA11yViolations(wrapper)

		// Clearing custom-validity hides both again.
		input.customValidity = ''
		await settle(wrapper)
		expect(errorBox.hidden).toBe(true)
		expect(actionBtn.getBoundingClientRect().width).toBe(0)
	})

	it('keeps z-field start/center/end outside accessible name & click target, lets below override description, and keeps field slots live when disabled (C2, C5, C6, C7)', async () => {
		const wrapper = await mount(`
			<z-field label="API token" description="Prop fallback">
				<span slot="start" id="lead">Key</span>
				<span slot="center" id="mid">Optional</span>
				<button slot="end" id="docs-btn" type="button">Docs</button>
				<z-input name="token" is-disabled></z-input>
				<span slot="below">Rotate every 90 days</span>
			</z-field>
		`)
		const field = wrapper.querySelector<HTMLElement & { isLabelHidden?: boolean }>('z-field')!
		const input = wrapper.querySelector<HTMLElement>('z-input')!
		const docsBtn = wrapper.querySelector<HTMLButtonElement>('#docs-btn')!
		let docsClicks = 0
		docsBtn.addEventListener('click', () => { docsClicks += 1 })

		// Accessible name comes only from label, never start/center/end (C6).
		await expect.element(page.getByRole('textbox', { name: 'API token' })).toBeInTheDocument()
		// `below` overrides `description` prop (C2).
		expect(describedText(input, 'input')).toBe('Rotate every 90 days')
		// Field slots stay interactive even when the control is disabled (Rule 8 / C5).
		docsBtn.click()
		expect(docsClicks).toBe(1)

		// With is-label-hidden, only the label hides; label-row slots stay visible (C7).
		field.isLabelHidden = true
		await settle(wrapper)
		expect(field.shadowRoot!.querySelector('.label')?.classList.contains('is-visually-hidden')).toBe(true)
		expect(field.shadowRoot!.querySelector('.header')?.classList.contains('is-visually-hidden')).toBe(false)
		expect(docsBtn.getBoundingClientRect().width).toBeGreaterThan(0)
	})

	it('collapses empty z-input start/end slots, keeps clicks on slotted content from focusing input, and marks them inert when disabled (Rule 27 / C5)', async () => {
		const wrapper = await mount(`
			<z-input aria-label="Search">
				<button slot="end" id="end-btn" type="button">Go</button>
			</z-input>
		`)
		const host = wrapper.querySelector<HTMLElement & { isDisabled?: boolean }>('z-input')!
		const input = innerOf<HTMLInputElement>(host, 'input')
		const endBtn = wrapper.querySelector<HTMLButtonElement>('#end-btn')!
		const [startWrap, endWrap] = [...host.shadowRoot!.querySelectorAll<HTMLElement>('.adornment')]

		// Empty start slot collapses; populated end slot renders.
		expect(startWrap.hidden).toBe(true)
		expect(startWrap.getBoundingClientRect().width).toBe(0)
		expect(endWrap.hidden).toBe(false)
		expect(endWrap.getBoundingClientRect().width).toBeGreaterThan(0)

		// Clicking slotted button does not steal focus to the input (Rule 27 #8).
		let clicks = 0
		endBtn.addEventListener('click', () => { clicks += 1 })
		endBtn.click()
		expect(clicks).toBe(1)
		expect(deepActiveElement()).not.toBe(input)

		// Disabled control marks interior slot wrappers inert (Rule 27 #7 / C5).
		host.isDisabled = true
		await settle(wrapper)
		expect(endWrap.inert).toBe(true)
		host.isDisabled = false
		await settle(wrapper)
		expect(endWrap.inert).toBe(false)
	})

	it('supports start and end slots on z-badge, z-chip, and z-tag-input and collapses when empty (Rule 26)', async () => {
		const wrapper = await mount(`
			<z-badge><span slot="start">S</span>Tag<span slot="end">E</span></z-badge>
			<z-chip><span slot="start">S</span>Filter<span slot="end">E</span></z-chip>
			<z-tag-input aria-label="Tags"><span slot="start">#</span><span slot="end">max 5</span></z-tag-input>
		`)
		const badge = wrapper.querySelector<HTMLElement>('z-badge')!
		const chip = wrapper.querySelector<HTMLElement>('z-chip')!
		const tagInput = wrapper.querySelector<HTMLElement>('z-tag-input')!

		for (const el of [badge, chip, tagInput]) {
			const wraps = [...el.shadowRoot!.querySelectorAll<HTMLElement>('.adornment')]
			expect(wraps).toHaveLength(2)
			expect(wraps.every((w) => !w.hidden && w.getBoundingClientRect().width > 0)).toBe(true)
		}
	})
})

describe('Phase 1B vocabulary & feedback taxonomy in Chromium (Rules 28-30)', () => {
	it('keeps z-badge strictly read-only with no interactive roles or remove button (Rule 28)', async () => {
		const wrapper = await mount('<z-badge tone="success" is-dot>Live</z-badge>')
		const badge = wrapper.querySelector<HTMLElement>('z-badge')!
		const root = badge.shadowRoot!
		expect(root.querySelector('button')).toBeNull()
		expect(root.querySelector('[role="button"]')).toBeNull()
		expect(root.querySelector('[tabindex]')).toBeNull()
		expect(root.querySelector('.dot')).not.toBeNull()
		await expectNoA11yViolations(wrapper)
	})

	it('collapses empty z-button start/end slots and marks them inert when disabled (Rules 26-28)', async () => {
		const wrapper = await mount(`
			<z-button id="plain">Plain</z-button>
			<z-button id="slotted" kind="outline" is-disabled>
				<span slot="start">S</span>
				Settings
				<span slot="end">E</span>
			</z-button>
		`)
		const plain = wrapper.querySelector<HTMLElement>('#plain')!
		const slotted = wrapper.querySelector<HTMLElement & { isDisabled?: boolean }>('#slotted')!
		const plainWraps = [...plain.shadowRoot!.querySelectorAll<HTMLElement>('.adornment')]
		const slottedWraps = [...slotted.shadowRoot!.querySelectorAll<HTMLElement>('.adornment')]

		expect(plainWraps).toHaveLength(2)
		expect(plainWraps.every((w) => w.hidden && w.getBoundingClientRect().width === 0)).toBe(true)
		expect(slottedWraps).toHaveLength(2)
		expect(slottedWraps.every((w) => !w.hidden && w.getBoundingClientRect().width > 0)).toBe(true)
		expect(slottedWraps.every((w) => w.inert)).toBe(true)

		slotted.isDisabled = false
		await settle(wrapper)
		expect(slottedWraps.every((w) => !w.inert)).toBe(true)
	})

	it('renders z-alert compact by default, expands with heading + body, places actions inline, and uses role="status"/"alert" (Rule 29)', async () => {
		const wrapper = await mount(`
			<z-alert id="compact" tone="primary">Saved draft.<z-button slot="actions" size="xs" kind="outline">Undo</z-button></z-alert>
			<z-alert id="expanded" tone="danger" heading="Sync failed" is-dismissable>Check your connection.<z-button slot="actions" size="xs" kind="outline">Retry</z-button></z-alert>
		`)
		const compact = wrapper.querySelector<HTMLElement>('#compact')!
		const expanded = wrapper.querySelector<HTMLElement>('#expanded')!
		const compactEl = compact.shadowRoot!.querySelector<HTMLElement>('.alert')!
		const expandedEl = expanded.shadowRoot!.querySelector<HTMLElement>('.alert')!

		expect(compactEl.getAttribute('role')).toBe('status')
		expect(compactEl.classList.contains('is-expanded')).toBe(false)
		expect(expandedEl.getAttribute('role')).toBe('alert')
		expect(expandedEl.classList.contains('is-expanded')).toBe(true)

		// Actions sit inline before the close button.
		const children = [...expandedEl.children]
		const actionsIdx = children.findIndex((el) => el.classList.contains('actions'))
		const closeIdx = children.findIndex((el) => el.classList.contains('close'))
		expect(actionsIdx).toBeGreaterThan(-1)
		expect(closeIdx).toBeGreaterThan(actionsIdx)
		await expectNoA11yViolations(wrapper)
	})

	it('always gives z-callout role="note" across every tone including warning and danger (Rule 29)', async () => {
		const wrapper = await mount(`
			<z-callout tone="secondary" heading="Note">Info</z-callout>
			<z-callout tone="warning" heading="Warning">Heads up</z-callout>
			<z-callout tone="danger" heading="Caution">Careful</z-callout>
		`)
		const callouts = [...wrapper.querySelectorAll<HTMLElement>('z-callout')]
		for (const callout of callouts) {
			const box = callout.shadowRoot!.querySelector('.callout')!
			expect(box.getAttribute('role')).toBe('note')
		}
		await expectNoA11yViolations(wrapper)
	})
})
