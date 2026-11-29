import { c, h, useProp } from 'atomico'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineElement } from '../shared/define-element'
import { reportMisuse } from '../shared/misuse'
import {
	activateFieldControl,
	enableFieldLink,
	FIELD_STATE_CHANGE_EVENT,
	isFieldLinkedControl,
	readFieldControlState,
	resolveFieldControl,
	useFieldLink
} from '../shared/field-link'
import type { ControlSizeT, FieldControlStateT, FieldLinkedControlT } from '../shared/field-link'
import {
	combineGroupState,
	createInheritedChannel,
	resolveControlDisabled,
	resolveControlSize,
	resolveInheritedValue,
	useGroupContext,
	useGroupProvider
} from '../shared/group-context'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import type { FormControlHostT } from '../shared/form-control'
import { getShadowRoot, waitForRender } from './test-helpers'

// --- test-only custom elements exercising the Phase 1 shared contracts ---------

const TestV2Control = c(
	(props) => {
		const [value, setValue] = useProp<string>('value')
		const inherited = useGroupContext()
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited)
		const size = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		const tone = resolveInheritedValue(props.tone, inherited.tone, 'primary')
		const { isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: value ?? '',
			isDisabled,
			isReadOnly: props.isReadOnly,
			onReset: () => setValue('')
		})
		const { accessibleName, descriptionText, errorText, isFieldLinked } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			isReadOnly: props.isReadOnly,
			size,
			isInvalid,
			isUserInvalid,
			validationMessage
		})
		return h('host', {
			shadowDom: { delegatesFocus: true },
			'data-size': size,
			'data-tone': tone,
			'data-disabled': String(isDisabled),
			'data-linked': String(isFieldLinked),
			children: h('input', {
				'aria-label': accessibleName,
				'data-description': descriptionText ?? '',
				'data-error': errorText ?? '',
				disabled: isDisabled
			})
		})
	},
	{
		form: true,
		props: {
			value: String,
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadOnly: { type: Boolean, reflect: true },
			size: { type: String, reflect: true },
			tone: { type: String, reflect: true },
			...customValidityProp
		}
	}
)
enableFieldLink(TestV2Control)
defineFormElement('test-v2-control', TestV2Control)

const TestV2Toggle = c(
	(props) => {
		const [isChecked, setIsChecked] = useProp<boolean>('isChecked')
		useFieldLink({
			isDisabled: props.isDisabled,
			isRequired: props.isRequired,
			onActivateFromLabel: () => setIsChecked(!isChecked)
		})
		return h('host', {
			shadowDom: true,
			children: h('button', { type: 'button', 'aria-pressed': String(Boolean(isChecked)), children: 'toggle' })
		})
	},
	{
		props: {
			isChecked: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true }
		}
	}
)
enableFieldLink(TestV2Toggle)
defineElement('test-v2-toggle', TestV2Toggle)

const TestV2Group = c(
	(props) => {
		const effective = useGroupProvider({
			isDisabled: props.isDisabled,
			size: props.size as ControlSizeT | undefined,
			tone: props.tone
		})
		return h('host', {
			shadowDom: true,
			'data-effective-disabled': String(effective.isDisabled),
			'data-value': props.value ?? '',
			children: h('slot', null)
		})
	},
	{
		props: {
			value: { type: String, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			size: { type: String, reflect: true },
			tone: { type: String, reflect: true }
		}
	}
)
defineElement('test-v2-group', TestV2Group)

const SelectionChannel = createInheritedChannel<{ selected: string }>('test-selection', { selected: '' })

const TestSelectionGroup = c(
	(props) => {
		SelectionChannel.useProvider({ selected: props.value ?? '' })
		return h('host', { shadowDom: true, children: h('slot', null) })
	},
	{ props: { value: { type: String, reflect: true } } }
)
defineElement('test-selection-group', TestSelectionGroup)

const TestSelectionItem = c(
	(props) => {
		const { selected } = SelectionChannel.useConsumer()
		return h('host', { shadowDom: true, 'data-selected': String(selected === props.itemValue) })
	},
	{ props: { itemValue: { type: String, reflect: true } } }
)
defineElement('test-selection-item', TestSelectionItem)

afterEach(() => {
	document.body.replaceChildren()
	vi.restoreAllMocks()
})

describe('reportMisuse (Rule 21)', () => {
	it('warns once per element and key with the [zest] prefix, and allows other keys or elements', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
		const first = document.createElement('div')
		const second = document.createElement('div')

		reportMisuse(first, 'field-missing-control', 'missing control')
		reportMisuse(first, 'field-missing-control', 'missing control')
		expect(warn).toHaveBeenCalledTimes(1)
		expect(warn).toHaveBeenCalledWith('[zest] missing control', first)

		reportMisuse(first, 'field-label-conflict', 'label conflict')
		expect(warn).toHaveBeenCalledTimes(2)

		reportMisuse(second, 'field-missing-control', 'missing control')
		expect(warn).toHaveBeenCalledTimes(3)
	})
})

describe('field-link contract (Rules 3-9, 19, 21, 22)', () => {
	it('identifies linkable controls and rejects zero or multiple controls via reportMisuse', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
		const field = document.createElement('div')
		const plain = document.createElement('span')
		const first = document.createElement('test-v2-control')
		const second = document.createElement('test-v2-control')

		expect(isFieldLinkedControl(first)).toBe(true)
		expect(isFieldLinkedControl(plain)).toBe(false)

		expect(resolveFieldControl(field, [plain])).toBeNull()
		expect(warn).toHaveBeenCalledTimes(1)

		expect(resolveFieldControl(field, [first, plain])).toBe(first)
		expect(warn).toHaveBeenCalledTimes(1)

		expect(resolveFieldControl(field, [first, second])).toBeNull()
		expect(warn).toHaveBeenCalledTimes(2)
	})

	it('forwards label and description via linkField without mutating consumer props and releases on unlinkField', async () => {
		const control = document.createElement('test-v2-control') as FieldLinkedControlT
		// Linking before mount must still apply on the control's first render.
		control.linkField({ labelText: 'Email address', descriptionText: 'We never share it' })
		document.body.append(control)
		await waitForRender()

		const input = getShadowRoot(control).querySelector('input')!
		expect(control.getAttribute('data-linked')).toBe('true')
		expect(input.getAttribute('aria-label')).toBe('Email address')
		expect(input.getAttribute('data-description')).toBe('We never share it')
		expect(control.hasAttribute('label')).toBe(false)

		control.unlinkField()
		await waitForRender()
		expect(control.getAttribute('data-linked')).toBe('false')
		expect(input.getAttribute('aria-label')).toBeNull()
		expect(input.getAttribute('data-description')).toBe('')
	})

	it('lets the field label win and reports misuse once when a linked control carries a conflicting aria-label', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
		const control = document.createElement('test-v2-control') as FieldLinkedControlT
		control.setAttribute('aria-label', 'Different name')
		document.body.append(control)
		await waitForRender()

		control.linkField({ labelText: 'Email' })
		await waitForRender()

		expect(getShadowRoot(control).querySelector('input')?.getAttribute('aria-label')).toBe('Email')
		expect(warn).toHaveBeenCalledTimes(1)
		expect(String(warn.mock.calls[0][0])).toContain('Email')
		expect(String(warn.mock.calls[0][0])).toContain('Different name')

		// Matching aria-label does not warn on a fresh element.
		const matching = document.createElement('test-v2-control') as FieldLinkedControlT
		matching.setAttribute('aria-label', 'Email')
		document.body.append(matching)
		matching.linkField({ labelText: 'Email' })
		await waitForRender()
		expect(warn).toHaveBeenCalledTimes(1)
	})

	it('flows control state (required, disabled, readonly, size xs|sm|md|lg) to the field via statechange', async () => {
		const control = document.createElement('test-v2-control') as FieldLinkedControlT & {
			isRequired: boolean
			isDisabled: boolean
			isReadOnly: boolean
			size: ControlSizeT
		}
		document.body.append(control)
		await waitForRender()

		const events: FieldControlStateT[] = []
		control.addEventListener(FIELD_STATE_CHANGE_EVENT, (event) => {
			events.push((event as CustomEvent<FieldControlStateT>).detail)
		})

		control.isRequired = true
		control.size = 'xs'
		await waitForRender()

		expect(readFieldControlState(control)).toMatchObject({
			isRequired: true,
			isDisabled: false,
			isReadOnly: false,
			size: 'xs'
		})
		expect(events).toHaveLength(1)
		expect(events[0].isRequired).toBe(true)
		expect(events[0].size).toBe('xs')
	})

	it('activates controls via public methods only (focus for inputs, activateFromLabel for toggles, no-op when disabled)', async () => {
		const control = document.createElement('test-v2-control') as FieldLinkedControlT
		const toggle = document.createElement('test-v2-toggle') as FieldLinkedControlT & { isChecked: boolean; isDisabled: boolean }
		document.body.append(control, toggle)
		await waitForRender()

		const focusSpy = vi.spyOn(control, 'focus')
		activateFieldControl(control)
		expect(focusSpy).toHaveBeenCalledTimes(1)

		expect(toggle.isChecked).toBeFalsy()
		activateFieldControl(toggle)
		await waitForRender()
		expect(toggle.isChecked).toBe(true)

		toggle.isDisabled = true
		await waitForRender()
		activateFieldControl(toggle)
		await waitForRender()
		expect(toggle.isChecked).toBe(true)
	})
})

describe('custom-validity unified slot (Rule 18)', () => {
	it('keeps custom-validity attribute, customValidity property, and setCustomValidity() as one value', async () => {
		const control = document.createElement('test-v2-control') as HTMLElement & FormControlHostT
		document.body.append(control)
		await waitForRender()

		expect(control.customValidity).toBe('')
		expect(control.hasAttribute('custom-validity')).toBe(false)

		control.setCustomValidity('That email is taken')
		await waitForRender()
		expect(control.customValidity).toBe('That email is taken')
		expect(control.getAttribute('custom-validity')).toBe('That email is taken')

		control.customValidity = 'Try another address'
		await waitForRender()
		expect(control.customValidity).toBe('Try another address')
		expect(control.getAttribute('custom-validity')).toBe('Try another address')

		control.setCustomValidity('')
		await waitForRender()
		expect(control.customValidity).toBe('')
		expect(control.hasAttribute('custom-validity')).toBe(false)

		control.setAttribute('custom-validity', 'From HTML')
		await waitForRender()
		expect(control.customValidity).toBe('From HTML')

		control.removeAttribute('custom-validity')
		await waitForRender()
		expect(control.customValidity).toBe('')
	})
})

describe('group-context inherited channel (Rule 20)', () => {
	it('combines restrictive disabled state and yields presentation defaults without touching child props', async () => {
		expect(combineGroupState({ isDisabled: true, size: 'sm', tone: 'secondary' }, { isDisabled: false, size: 'lg' })).toEqual({
			isDisabled: true,
			size: 'lg',
			tone: 'secondary',
			kind: undefined
		})

		const group = document.createElement('test-v2-group') as HTMLElement & {
			value: string
			isDisabled: boolean
			size?: ControlSizeT
			tone?: string
		}
		group.value = 'plan-a'
		group.isDisabled = true
		group.size = 'sm'
		group.tone = 'secondary'

		const inheritedChild = document.createElement('test-v2-control') as HTMLElement & { isDisabled?: boolean; size?: ControlSizeT }
		const ownDisabledChild = document.createElement('test-v2-control') as HTMLElement & { isDisabled?: boolean; size?: ControlSizeT }
		ownDisabledChild.isDisabled = true
		ownDisabledChild.size = 'lg'

		group.append(inheritedChild, ownDisabledChild)
		document.body.append(group)
		await waitForRender()
		await waitForRender()

		// Provider's own `value` prop is never clobbered by the channel.
		expect(group.value).toBe('plan-a')
		expect(group.getAttribute('data-value')).toBe('plan-a')

		// Group never writes into child public props.
		expect(inheritedChild.isDisabled).toBeFalsy()
		expect(inheritedChild.hasAttribute('is-disabled')).toBe(false)
		expect(inheritedChild.getAttribute('data-disabled')).toBe('true')
		expect(inheritedChild.getAttribute('data-size')).toBe('sm')
		expect(inheritedChild.getAttribute('data-tone')).toBe('secondary')

		// Child's own presentation prop wins over group default.
		expect(ownDisabledChild.getAttribute('data-size')).toBe('lg')
		expect(ownDisabledChild.getAttribute('data-disabled')).toBe('true')

		// Re-enabling the group leaves the consumer-disabled child disabled.
		group.isDisabled = false
		await waitForRender()
		await waitForRender()
		expect(inheritedChild.getAttribute('data-disabled')).toBe('false')
		expect(ownDisabledChild.getAttribute('data-disabled')).toBe('true')
		expect(ownDisabledChild.isDisabled).toBe(true)
	})

	it('composes nested groups so an inner enabled group cannot un-disable an outer disabled group', async () => {
		const outer = document.createElement('test-v2-group') as HTMLElement & { isDisabled: boolean; size?: ControlSizeT; tone?: string }
		outer.isDisabled = true
		outer.size = 'sm'
		outer.tone = 'secondary'

		const inner = document.createElement('test-v2-group') as HTMLElement & { isDisabled: boolean; size?: ControlSizeT }
		inner.isDisabled = false
		inner.size = 'xs'

		const child = document.createElement('test-v2-control')
		inner.append(child)
		outer.append(inner)
		document.body.append(outer)
		await waitForRender()
		await waitForRender()

		expect(inner.getAttribute('data-effective-disabled')).toBe('true')
		expect(child.getAttribute('data-disabled')).toBe('true')
		expect(child.getAttribute('data-size')).toBe('xs')
		expect(child.getAttribute('data-tone')).toBe('secondary')
	})

	it('supports independent group-owned state channels via createInheritedChannel', async () => {
		const group = document.createElement('test-selection-group') as HTMLElement & { value: string }
		group.value = 'b'
		const itemA = document.createElement('test-selection-item')
		itemA.setAttribute('item-value', 'a')
		const itemB = document.createElement('test-selection-item')
		itemB.setAttribute('item-value', 'b')
		group.append(itemA, itemB)
		document.body.append(group)
		await waitForRender()
		await waitForRender()

		expect(itemA.getAttribute('data-selected')).toBe('false')
		expect(itemB.getAttribute('data-selected')).toBe('true')

		group.value = 'a'
		await waitForRender()
		await waitForRender()
		expect(itemA.getAttribute('data-selected')).toBe('true')
		expect(itemB.getAttribute('data-selected')).toBe('false')
	})

	it('updates inherited state when a child moves between groups or out to the top level', async () => {
		const groupA = document.createElement('test-v2-group') as HTMLElement & { isDisabled: boolean; size?: ControlSizeT }
		groupA.isDisabled = true
		groupA.size = 'xs'

		const groupB = document.createElement('test-v2-group') as HTMLElement & { isDisabled: boolean; size?: ControlSizeT }
		groupB.isDisabled = false
		groupB.size = 'lg'

		const child = document.createElement('test-v2-control')
		groupA.append(child)
		document.body.append(groupA, groupB)
		await waitForRender()
		await waitForRender()

		expect(child.getAttribute('data-disabled')).toBe('true')
		expect(child.getAttribute('data-size')).toBe('xs')

		groupB.append(child)
		await waitForRender()
		await waitForRender()
		expect(child.getAttribute('data-disabled')).toBe('false')
		expect(child.getAttribute('data-size')).toBe('lg')

		document.body.append(child)
		await waitForRender()
		await waitForRender()
		expect(child.getAttribute('data-disabled')).toBe('false')
		expect(child.getAttribute('data-size')).toBe('md')
	})
})

describe('shadow DOM boundary invariant (Rule 6)', () => {
	it('shared V2 contract modules never reach into another element shadow root', () => {
		const files = ['form-control.ts', 'field-link.ts', 'group-context.ts', 'misuse.ts']
		for (const file of files) {
			const source = readFileSync(join(process.cwd(), 'src', 'shared', file), 'utf8')
			expect(source).not.toMatch(/\.shadowRoot\b/)
		}
	})
})
