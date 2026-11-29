import { useEffect, useHost, useRef, useState } from 'atomico'
import { resolveHostAriaName, resolveNativeLabels } from './accessible'
import { reportMisuse } from './misuse'

/*
 * Field <-> control public contract (Rules 3-9, 11, 18, 19, 21, 22).
 *
 * A field composes. A control operates. Neither writes into the other's
 * public props or reaches into the other's shadow root:
 *
 *   - field -> control: `linkField({ labelText, descriptionText })` and
 *     `unlinkField()`. The control presents the text inside its own shadow
 *     root and owns nothing about the field.
 *   - control -> field: public state (`isRequired`, `isDisabled`, `isReadOnly`,
 *     `size`, `validity`, `validationMessage`, `isUserInvalid`) read via
 *     `readFieldControlState()`, plus a non-bubbling `statechange` event
 *     whenever any of those values changes.
 *   - label activation: `activateFieldControl()` invokes `activateFromLabel()`
 *     on toggles or `focus()` (delegatesFocus) on focusable controls.
 *   - error text is never passed through the link: both the field and the
 *     control's `aria-describedby` read the control's own `validationMessage`
 *     while `isUserInvalid` is true (Rule 18).
 */

export type ControlSizeT = 'xs' | 'sm' | 'md' | 'lg'

export const FIELD_STATE_CHANGE_EVENT = 'statechange'

const FIELD_LINK = Symbol.for('zest/field-link/link')
const FIELD_LINK_NOTIFY = Symbol.for('zest/field-link/notify')
const FIELD_STATE = Symbol.for('zest/field-link/state')
const FIELD_LINK_INSTALLED = Symbol.for('zest/field-link/installed')

const NAME_ATTRIBUTES = ['aria-label', 'aria-labelledby']

export type FieldLinkT = {
	labelText?: string
	descriptionText?: string
}

export type FieldControlStateT = {
	isRequired: boolean
	isDisabled: boolean
	isReadOnly: boolean
	size: ControlSizeT
	isInvalid: boolean
	isUserInvalid: boolean
	validationMessage: string
}

export type FieldLinkedControlT = HTMLElement & {
	// field -> control: present this text, own nothing
	linkField: (link: FieldLinkT) => void
	unlinkField: () => void
	// control -> field: public state the field reads
	readonly isRequired: boolean
	readonly isDisabled: boolean
	readonly isReadOnly: boolean
	readonly size: ControlSizeT
	readonly validity: ValidityState
	readonly validationMessage: string
	readonly isUserInvalid: boolean
	// label activation, per the control's semantics
	focus: () => void
	activateFromLabel?: () => void
}

type FieldLinkedHostT = FieldLinkedControlT & {
	[FIELD_LINK]?: FieldLinkT | null
	[FIELD_LINK_NOTIFY]?: () => void
	[FIELD_STATE]?: FieldControlStateT
	[FIELD_LINK_INSTALLED]?: boolean
	update?: () => Promise<void>
}

const normalizeText = (value?: string): string | undefined => {
	const trimmed = value?.trim()
	return trimmed ? trimmed : undefined
}

const normalizeLink = (link: FieldLinkT): FieldLinkT => ({
	labelText: normalizeText(link.labelText),
	descriptionText: normalizeText(link.descriptionText)
})

const linksEqual = (a: FieldLinkT | null, b: FieldLinkT | null): boolean =>
	a?.labelText === b?.labelText && a?.descriptionText === b?.descriptionText

const statesEqual = (a: FieldControlStateT | null, b: FieldControlStateT): boolean =>
	a !== null &&
	a.isRequired === b.isRequired &&
	a.isDisabled === b.isDisabled &&
	a.isReadOnly === b.isReadOnly &&
	a.size === b.size &&
	a.isInvalid === b.isInvalid &&
	a.isUserInvalid === b.isUserInvalid &&
	a.validationMessage === b.validationMessage

export const normalizeControlSize = (size: unknown): ControlSizeT => {
	if (size === 'xs' || size === 'sm' || size === 'md' || size === 'lg') return size
	return 'md'
}

/**
 * Installs `linkField()` and `unlinkField()` on a control's prototype so a
 * surrounding `z-field` can recognize and link the control immediately on
 * upgrade, even before the control's first render.
 */
export const enableFieldLink = (constructor: CustomElementConstructor): void => {
	const prototype = constructor.prototype as FieldLinkedHostT
	if (prototype[FIELD_LINK_INSTALLED]) return
	prototype[FIELD_LINK_INSTALLED] = true

	Object.defineProperties(prototype, {
		linkField: {
			value(this: FieldLinkedHostT, link: FieldLinkT) {
				const next = normalizeLink(link)
				if (linksEqual(this[FIELD_LINK] ?? null, next)) return
				this[FIELD_LINK] = next
				this[FIELD_LINK_NOTIFY]?.()
				void this.update?.()
			},
			configurable: true
		},
		unlinkField: {
			value(this: FieldLinkedHostT) {
				if (!this[FIELD_LINK]) return
				this[FIELD_LINK] = null
				this[FIELD_LINK_NOTIFY]?.()
				void this.update?.()
			},
			configurable: true
		}
	})
}

export const isFieldLinkedControl = (node: unknown): node is FieldLinkedControlT =>
	node instanceof HTMLElement &&
	typeof (node as Partial<FieldLinkedControlT>).linkField === 'function' &&
	typeof (node as Partial<FieldLinkedControlT>).unlinkField === 'function'

/**
 * Rule 5 & Rule 21: a field associates with exactly one logical control.
 * When zero or more than one linkable controls are present, report misuse
 * and return `null` instead of guessing.
 */
export const resolveFieldControl = (field: Element, candidates: readonly Element[]): FieldLinkedControlT | null => {
	const linked = candidates.filter(isFieldLinkedControl)
	if (linked.length === 1) return linked[0]
	if (linked.length === 0) {
		reportMisuse(field, 'field-missing-control', 'z-field: expected one Zest form control in the default slot, found none.')
		return null
	}
	reportMisuse(field, 'field-multiple-controls', 'z-field: expected one control, found multiple. Put each control in its own z-field or use a group element.')
	return null
}

/**
 * Reads the control's current public state for `z-field`. Uses the effective
 * state published by `useFieldLink` (which already combines inherited group
 * defaults and form disabling) and falls back to public properties for custom
 * implementations of `FieldLinkedControlT`.
 */
export const readFieldControlState = (control: FieldLinkedControlT): FieldControlStateT => {
	const published = (control as FieldLinkedHostT)[FIELD_STATE]
	if (published) return { ...published }
	return {
		isRequired: Boolean(control.isRequired),
		isDisabled: Boolean(control.isDisabled),
		isReadOnly: Boolean(control.isReadOnly),
		size: normalizeControlSize(control.size),
		isInvalid: control.validity ? !control.validity.valid : false,
		isUserInvalid: Boolean(control.isUserInvalid),
		validationMessage: control.validationMessage ?? ''
	}
}

/**
 * Rule 9: activate a field's control through its public interface only,
 * never by querying into its shadow root.
 */
export const activateFieldControl = (control: FieldLinkedControlT): void => {
	const state = readFieldControlState(control)
	if (state.isDisabled) return
	if (typeof control.activateFromLabel === 'function') control.activateFromLabel()
	else control.focus()
}

/**
 * Rule 3, Rule 4, and Rule 21:
 *   - Inside a labeled `z-field`, the field label wins as the accessible name.
 *     If the host also carries a differing `aria-label` or `aria-labelledby`,
 *     report the conflict once via `reportMisuse`.
 *   - Standalone controls resolve `aria-labelledby`, then `aria-label`, then
 *     associated native `<label for>` elements.
 */
export const resolveFieldAccessibleName = (host: HTMLElement, fieldLabel?: string): string | undefined => {
	const linkedLabel = normalizeText(fieldLabel)
	const explicitAriaName = resolveHostAriaName(host)
	if (linkedLabel) {
		if (explicitAriaName && explicitAriaName !== linkedLabel) {
			reportMisuse(
				host,
				'field-label-conflict',
				`${host.localName}: inside a z-field labeled "${linkedLabel}", but also has an accessible name "${explicitAriaName}". Remove aria-label/aria-labelledby on the control so the field label is the single source.`
			)
		}
		return linkedLabel
	}
	return explicitAriaName ?? resolveNativeLabels(host)
}

export type UseFieldLinkConfigT = {
	isRequired?: boolean
	isDisabled?: boolean
	isReadOnly?: boolean
	size?: ControlSizeT
	isInvalid?: boolean
	isUserInvalid?: boolean
	validationMessage?: string
	/** Custom label-click handler for toggle controls (checkbox, switch, radio). */
	onActivateFromLabel?: () => void
}

export type UseFieldLinkResultT = {
	/** Resolved accessible name for the inner control. */
	accessibleName: string | undefined
	/** Supporting description forwarded by the surrounding field, if any. */
	descriptionText: string | undefined
	/** Control's validation message while `isUserInvalid` is true (never field-owned). */
	errorText: string | undefined
	/** True while a `z-field` is linked to this control. */
	isFieldLinked: boolean
}

/**
 * Connects a control to the field <-> control contract:
 *   - observes `linkField` / `unlinkField` calls and host ARIA name mutations,
 *   - publishes the control's effective state for `z-field` and emits
 *     `statechange` whenever any published fact changes,
 *   - registers `activateFromLabel` when supplied by toggle controls.
 */
export const useFieldLink = (config: UseFieldLinkConfigT): UseFieldLinkResultT => {
	const host = useHost() as unknown as { current: FieldLinkedHostT }
	const [link, setLink] = useState<FieldLinkT | null>(() => host.current[FIELD_LINK] ?? null)
	const [, setNameTick] = useState(0)
	const prevStateRef = useRef<FieldControlStateT | null>(null)
	const activateRef = useRef<{ fn?: () => void }>({ fn: config.onActivateFromLabel })
	activateRef.current.fn = config.onActivateFromLabel

	const nextState: FieldControlStateT = {
		isRequired: Boolean(config.isRequired),
		isDisabled: Boolean(config.isDisabled),
		isReadOnly: Boolean(config.isReadOnly),
		size: normalizeControlSize(config.size),
		isInvalid: Boolean(config.isInvalid),
		isUserInvalid: Boolean(config.isUserInvalid),
		validationMessage: config.validationMessage ?? ''
	}

	// Keep the latest snapshot readable synchronously between renders.
	host.current[FIELD_STATE] = nextState

	useEffect(() => {
		const element = host.current
		const syncLink = () => setLink(element[FIELD_LINK] ?? null)
		element[FIELD_LINK_NOTIFY] = syncLink
		syncLink()
		return () => {
			if (element[FIELD_LINK_NOTIFY] === syncLink) delete element[FIELD_LINK_NOTIFY]
		}
	}, [])

	useEffect(() => {
		const element = host.current
		if (typeof MutationObserver === 'undefined') return
		const observer = new MutationObserver(() => setNameTick((tick) => tick + 1))
		observer.observe(element, { attributes: true, attributeFilter: NAME_ATTRIBUTES })
		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		const element = host.current
		if (!config.onActivateFromLabel) {
			delete element.activateFromLabel
			return
		}
		const handler = () => activateRef.current.fn?.()
		element.activateFromLabel = handler
		return () => {
			if (element.activateFromLabel === handler) delete element.activateFromLabel
		}
	}, [Boolean(config.onActivateFromLabel)])

	useEffect(() => {
		const prev = prevStateRef.current
		if (statesEqual(prev, nextState)) return
		prevStateRef.current = nextState
		// Emit on any change after mount, or on initial mount when a field has
		// already linked before the control completed its first render.
		if (prev !== null || host.current[FIELD_LINK] != null) {
			host.current.dispatchEvent(new CustomEvent<FieldControlStateT>(FIELD_STATE_CHANGE_EVENT, {
				bubbles: false,
				composed: false,
				detail: { ...nextState }
			}))
		}
	}, [
		nextState.isRequired,
		nextState.isDisabled,
		nextState.isReadOnly,
		nextState.size,
		nextState.isInvalid,
		nextState.isUserInvalid,
		nextState.validationMessage
	])

	const currentLink = host.current[FIELD_LINK] ?? link
	const accessibleName = resolveFieldAccessibleName(host.current, currentLink?.labelText)
	const descriptionText = currentLink?.descriptionText
	const errorText = nextState.isUserInvalid && nextState.validationMessage ? nextState.validationMessage : undefined

	return {
		accessibleName,
		descriptionText,
		errorText,
		isFieldLinked: currentLink !== null
	}
}
