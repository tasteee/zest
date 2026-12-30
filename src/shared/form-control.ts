import { useEffect, useFormAssociated, useFormDisabled, useFormReset, useHost, useRef, useState } from 'atomico'
import type { Ref } from 'atomico'
import { defineElement } from './define-element'
import { useLocale } from './locale'

/*
 * Form participation and single validity model (Rule 18) for Zest controls.
 *
 * A control inside a shadow root is invisible to the surrounding <form>: its
 * inner <input> has no form owner, so nothing is submitted, `required` never
 * blocks a submit, and reset() does nothing. The platform answer is
 * form-associated custom elements: the *host* becomes the form participant
 * through ElementInternals, and it is the host's `name` attribute that names
 * the FormData entry.
 *
 * `useFormControl` is that bridge, shared by every control. It
 *   - publishes the value to the form on every render,
 *   - mirrors the inner control's ValidityState (or flags the component
 *     computes itself) plus the single `custom-validity` slot onto the host,
 *     anchored so the browser's validation bubble points at the real input,
 *   - exposes `:state(invalid)` and `:state(user-invalid)` through
 *     ElementInternals.states so controls only show as invalid once the user
 *     has interacted with them or tried to submit,
 *   - honours reset (clearing user-invalid), fieldset/form disabling, and
 *     state restore,
 *   - treats a disabled or readonly control the way the platform does: no
 *     entry, no validation, no invalid states.
 *
 * `defineFormElement` installs the native constraint-validation surface on
 * the host (`form`, `validity`, `validationMessage`, `willValidate`, `labels`,
 * `isUserInvalid`, `customValidity`, `checkValidity()`, `reportValidity()`,
 * `setCustomValidity()`), so a Zest control can stand wherever an <input>
 * could. `custom-validity`, `customValidity`, and `setCustomValidity()` all
 * read and write the exact same slot.
 *
 * Where ElementInternals is unavailable (older Safari, happy-dom) everything
 * degrades to a no-op rather than throwing: the control still renders and
 * still fires its own events, it just does not take part in the form.
 */

const INTERNALS = Symbol.for('zest/form-control/internals')
const CUSTOM_MESSAGE = Symbol.for('zest/form-control/custom-message')
const CUSTOM_VALIDITY_WRAPPED = Symbol.for('zest/form-control/custom-validity-wrapped')
const RESTORE = Symbol.for('zest/form-control/restore')
const INTERACTED = Symbol.for('zest/form-control/interacted')
const IS_USER_INVALID = Symbol.for('zest/form-control/is-user-invalid')
const SILENT_CHECK = Symbol.for('zest/form-control/silent-check')
const SYNC_VALIDITY = Symbol.for('zest/form-control/sync-validity')

const NATIVE_FLAGS = [
	'valueMissing', 'typeMismatch', 'patternMismatch', 'tooLong', 'tooShort',
	'rangeUnderflow', 'rangeOverflow', 'stepMismatch', 'badInput'
] as const

export type ValidityFlagsT = Partial<Record<(typeof NATIVE_FLAGS)[number] | 'customError', boolean>>
export type FormValueT = string | File | FormData | null
export type FormRestoreModeT = 'restore' | 'autocomplete'

/** Spread into a control's Atomico `props` to expose the reflected `custom-validity` attribute in CEM/JSX types. */
export const customValidityProp = {
	customValidity: { type: String, reflect: true }
} as const

type FormHostT = HTMLElement & {
	[INTERNALS]?: ElementInternals | null
	[CUSTOM_MESSAGE]?: string
	[RESTORE]?: (state: FormValueT, mode: FormRestoreModeT) => void
	[INTERACTED]?: boolean
	[IS_USER_INVALID]?: boolean
	[SILENT_CHECK]?: boolean
	[SYNC_VALIDITY]?: () => void
	customValidity?: string
	update?: () => Promise<void>
	updated?: Promise<void>
}

export type FormControlConfigT = {
	/** The entry submitted under the host's `name`. `null` submits nothing (an unchecked checkbox). */
	value: FormValueT
	/** True when the component's own or group-inherited disabled state is set. */
	isDisabled?: boolean
	/** True when the component's own `is-read-only` prop is set. Readonly controls are not validated, as in the platform. */
	isReadOnly?: boolean
	/** The native control inside the shadow root. Its ValidityState is mirrored and it anchors the validation bubble. */
	control?: Ref<HTMLElement | undefined>
	/** Validity the component works out itself, merged over the mirrored native flags. */
	validity?: { flags: ValidityFlagsT; message?: string }
	/** Pressing Enter in a single-line control submits the owning form, as it would in a native input. */
	submitsOnEnter?: boolean
	/** Called by form.reset(): put the control back to its default. */
	onReset: () => void
	/** Called by the browser restoring state after navigation or autofill. */
	onRestore?: (state: FormValueT, mode: FormRestoreModeT) => void
}

export type FormControlT = {
	internals: ElementInternals | null
	/** True while an ancestor <fieldset disabled> or the form itself disables this control. Combine with the component's own prop. */
	isFormDisabled: boolean
	/** True when the control is currently invalid (constraints or custom-validity). */
	isInvalid: boolean
	/** True when the control is invalid and the user has interacted with it or tried to submit. */
	isUserInvalid: boolean
	/** Current validation message from the control's validity state (empty when valid). */
	validationMessage: string
	/** Mark the control as interacted so any invalidity becomes `user-invalid`. */
	markInteracted: () => void
	/** Submits the owning form the way a native control's Enter key would, running validation first. */
	requestSubmit: () => void
}

const normalizeCustomValidity = (value: unknown): string => (value ? String(value) : '')

const readCustomValidity = (host: FormHostT): string =>
	normalizeCustomValidity(host.customValidity ?? host[CUSTOM_MESSAGE] ?? host.getAttribute('custom-validity'))

const hasObservedCustomValidity = (host: HTMLElement): boolean => {
	const observed = (host.constructor as CustomElementConstructor & { observedAttributes?: string[] }).observedAttributes
	return Array.isArray(observed) && observed.includes('custom-validity')
}

const flatContains = (ancestor: Node, node: Node | null): boolean => {
	let current: Node | null = node
	while (current) {
		if (current === ancestor) return true
		const assigned = (current as Element).assignedSlot
		if (assigned) { current = assigned; continue }
		const parent: Node | null = current.parentNode
		current = parent instanceof ShadowRoot ? parent.host : parent
	}
	return false
}

const syncCustomState = (internals: ElementInternals | null, state: string, active: boolean): void => {
	const states = internals?.states
	if (!states) return
	if (active) states.add(state)
	else states.delete(state)
}

const attachInternals = (host: FormHostT): ElementInternals | null => {
	if (host[INTERNALS] !== undefined) return host[INTERNALS]
	const canAttach = typeof host.attachInternals === 'function'
	host[INTERNALS] = canAttach ? host.attachInternals() : null
	return host[INTERNALS]
}

const readNativeValidity = (control: HTMLElement | undefined): { flags: ValidityFlagsT; message: string } => {
	const flags: ValidityFlagsT = {}
	const native = control as (HTMLElement & { validity?: ValidityState; validationMessage?: string }) | undefined
	if (!native?.validity) return { flags, message: '' }
	for (const flag of NATIVE_FLAGS) if (native.validity[flag]) flags[flag] = true
	return { flags, message: native.validationMessage ?? '' }
}

const hasFailure = (flags: ValidityFlagsT): boolean => Object.values(flags).some(Boolean)

type ValiditySnapshotT = {
	isInvalid: boolean
	isUserInvalid: boolean
	validationMessage: string
}

export const useFormControl = (config: FormControlConfigT): FormControlT => {
	const host = useHost() as unknown as { current: FormHostT }
	const [isFormDisabled, setIsFormDisabled] = useState(false)
	const internals = attachInternals(host.current)
	const [associatedForm, setAssociatedForm] = useState<HTMLFormElement | null>(() => internals?.form ?? null)
	const [snapshot, setSnapshot] = useState<ValiditySnapshotT>({
		isInvalid: false,
		isUserInvalid: false,
		validationMessage: ''
	})
	const t = useLocale()

	const configRef = useRef(config)
	configRef.current = config
	const formDisabledRef = useRef(isFormDisabled)
	formDisabledRef.current = isFormDisabled
	const localeRef = useRef(t)
	localeRef.current = t

	const syncFormValue = () => {
		if (!internals) return
		const currentConfig = configRef.current
		const disabled = Boolean(currentConfig.isDisabled || formDisabledRef.current)
		if (disabled) internals.setFormValue(null)
		else internals.setFormValue(currentConfig.value, currentConfig.value)
	}

	const syncValidity = () => {
		const element = host.current
		const currentConfig = configRef.current
		const disabled = Boolean(currentConfig.isDisabled || formDisabledRef.current)
		const inert = disabled || Boolean(currentConfig.isReadOnly)

		let isInvalid = false
		let validationMessage = ''
		let hasCustomValidity = false

		if (inert) {
			internals?.setValidity({})
		} else {
			const native = readNativeValidity(currentConfig.control?.current)
			const custom = readCustomValidity(element)
			hasCustomValidity = Boolean(custom)
			const flags: ValidityFlagsT = { ...native.flags, ...currentConfig.validity?.flags }
			if (custom) flags.customError = true
			isInvalid = hasFailure(flags)
			validationMessage = custom || currentConfig.validity?.message || native.message || (isInvalid ? localeRef.current('invalidValue') : '')
			if (internals) {
				const anchor = currentConfig.control?.current
				if (isInvalid) internals.setValidity(flags, validationMessage, anchor)
				else internals.setValidity({})
				isInvalid = !internals.validity.valid
				validationMessage = internals.validationMessage
			}
		}

		// Native constraints stay quiet until the user interacts or submits, while
		// a non-empty `custom-validity` is an explicit application/server error
		// and activates `:state(user-invalid)` immediately (Rule 18).
		const isUserInvalid = isInvalid && (Boolean(element[INTERACTED]) || hasCustomValidity)
		element[IS_USER_INVALID] = isUserInvalid
		syncCustomState(internals, 'invalid', isInvalid)
		syncCustomState(internals, 'user-invalid', isUserInvalid)

		setSnapshot((prev) => {
			if (
				prev.isInvalid === isInvalid &&
				prev.isUserInvalid === isUserInvalid &&
				prev.validationMessage === validationMessage
			) return prev
			return { isInvalid, isUserInvalid, validationMessage }
		})
	}

	const markInteracted = () => {
		if (host.current[INTERACTED]) return
		host.current[INTERACTED] = true
		syncValidity()
	}

	useFormAssociated((form) => setAssociatedForm(form))
	useFormDisabled((disabled) => setIsFormDisabled(disabled))
	useFormReset(() => {
		host.current[INTERACTED] = false
		configRef.current.onReset()
		syncValidity()
	})

	// Prototype callbacks live on the class (see defineFormElement); the hook
	// supplies the per-instance handlers.
	host.current[RESTORE] = config.onRestore
	host.current[SYNC_VALIDITY] = syncValidity

	useEffect(() => {
		syncFormValue()
		syncValidity()
	})

	// Track user interaction (blurring out, committing a change) and interactive
	// validation attempts (`invalid` events not originating from silent
	// `host.checkValidity()`).
	useEffect(() => {
		const element = host.current
		const onFocusOut = (event: FocusEvent) => {
			if (flatContains(element, event.relatedTarget as Node | null)) return
			markInteracted()
		}
		const onChange = () => markInteracted()
		const onInvalid = () => {
			if (element[SILENT_CHECK]) return
			markInteracted()
		}
		element.addEventListener('focusout', onFocusOut)
		element.addEventListener('change', onChange)
		element.addEventListener('invalid', onInvalid)
		return () => {
			element.removeEventListener('focusout', onFocusOut)
			element.removeEventListener('change', onChange)
			element.removeEventListener('invalid', onInvalid)
		}
	}, [])

	// A form submit (including novalidate forms) counts as a submission attempt.
	useEffect(() => {
		const form = associatedForm ?? internals?.form ?? null
		if (!form) return
		const onSubmit = () => markInteracted()
		form.addEventListener('submit', onSubmit)
		return () => form.removeEventListener('submit', onSubmit)
	}, [associatedForm])

	// Controls that have not declared `customValidityProp` in Atomico `props`
	// still keep `custom-validity` synchronized if set via HTML/setAttribute.
	useEffect(() => {
		const element = host.current
		if (hasObservedCustomValidity(element) || typeof MutationObserver === 'undefined') return
		const observer = new MutationObserver(() => {
			element[CUSTOM_MESSAGE] = normalizeCustomValidity(element.getAttribute('custom-validity'))
			syncValidity()
			void element.update?.()
		})
		observer.observe(element, { attributes: true, attributeFilter: ['custom-validity'] })
		return () => observer.disconnect()
	}, [])

	const requestSubmit = () => {
		const form = internals?.form
		if (!form) return
		form.requestSubmit()
	}

	useEffect(() => {
		if (!config.submitsOnEnter) return
		const control = config.control?.current
		if (!control) return
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Enter' || event.isComposing || event.defaultPrevented) return
			if (config.isDisabled || isFormDisabled || config.isReadOnly) return
			if (!internals?.form) return
			event.preventDefault()
			requestSubmit()
		}
		control.addEventListener('keydown', onKeyDown)
		return () => control.removeEventListener('keydown', onKeyDown)
	}, [config.control?.current, config.submitsOnEnter, config.isDisabled, isFormDisabled, config.isReadOnly])

	return {
		internals,
		isFormDisabled,
		isInvalid: snapshot.isInvalid,
		isUserInvalid: snapshot.isUserInvalid,
		validationMessage: snapshot.validationMessage,
		markInteracted,
		requestSubmit
	}
}

const emptyValidity = (): ValidityState => {
	const state = { valid: true } as Record<string, boolean>
	for (const flag of NATIVE_FLAGS) state[flag] = false
	state.customError = false
	return state as unknown as ValidityState
}

const emptyLabels = (): NodeList => document.createDocumentFragment().childNodes

const installCustomValiditySlot = (prototype: FormHostT & { [CUSTOM_VALIDITY_WRAPPED]?: boolean }): void => {
	if (prototype[CUSTOM_VALIDITY_WRAPPED]) return
	prototype[CUSTOM_VALIDITY_WRAPPED] = true

	const existing = Object.getOwnPropertyDescriptor(prototype, 'customValidity')
	if (existing?.get && existing?.set) {
		// Wrap Atomico's reflected prop so empty/absent always reads as '' and
		// removes the attribute instead of leaving a dangling custom-validity="".
		Object.defineProperty(prototype, 'customValidity', {
			configurable: true,
			get(this: FormHostT) {
				return normalizeCustomValidity(existing.get!.call(this))
			},
			set(this: FormHostT, value: string) {
				const normalized = normalizeCustomValidity(value)
				const current = normalizeCustomValidity(existing.get!.call(this))
				if (current === normalized) {
					if (!normalized && this.hasAttribute('custom-validity')) this.removeAttribute('custom-validity')
					return
				}
				existing.set!.call(this, normalized || undefined)
				if (!normalized) {
					if (this.hasAttribute('custom-validity')) this.removeAttribute('custom-validity')
					// Atomico's reflect step reads `this.customValidity` (which normalizes
					// to '') and would write custom-validity=""; clean it up right after.
					void this.updated?.then(() => {
						if (!normalizeCustomValidity(existing.get!.call(this)) && this.hasAttribute('custom-validity')) {
							this.removeAttribute('custom-validity')
						}
					})
				}
				this[SYNC_VALIDITY]?.()
			}
		})
		return
	}

	Object.defineProperty(prototype, 'customValidity', {
		configurable: true,
		get(this: FormHostT) {
			return normalizeCustomValidity(this[CUSTOM_MESSAGE] ?? this.getAttribute('custom-validity'))
		},
		set(this: FormHostT, value: string) {
			const normalized = normalizeCustomValidity(value)
			const current = normalizeCustomValidity(this[CUSTOM_MESSAGE] ?? this.getAttribute('custom-validity'))
			const attrMatches = normalized ? this.getAttribute('custom-validity') === normalized : !this.hasAttribute('custom-validity')
			if (current === normalized && attrMatches) return
			this[CUSTOM_MESSAGE] = normalized
			if (normalized) {
				if (this.getAttribute('custom-validity') !== normalized) this.setAttribute('custom-validity', normalized)
			} else if (this.hasAttribute('custom-validity')) {
				this.removeAttribute('custom-validity')
			}
			this[SYNC_VALIDITY]?.()
			void this.update?.()
		}
	})
}

/**
 * Registers a form-associated element and gives its prototype the same
 * constraint-validation surface a native control has, plus `isUserInvalid` and
 * the unified `customValidity` / `custom-validity` / `setCustomValidity()` slot.
 * The component must pass `form: true` to `c()` and call `useFormControl` in its view.
 */
export const defineFormElement = (name: string, constructor: CustomElementConstructor): void => {
	const prototype = constructor.prototype as FormHostT
	const internalsOf = (host: FormHostT) => attachInternals(host)
	const alreadyInstalled = Object.getOwnPropertyDescriptor(prototype, 'checkValidity')
	if (!alreadyInstalled) {
		Object.defineProperties(prototype, {
			form: { get(this: FormHostT) { return internalsOf(this)?.form ?? null }, configurable: true },
			validity: { get(this: FormHostT) { return internalsOf(this)?.validity ?? emptyValidity() }, configurable: true },
			validationMessage: { get(this: FormHostT) { return internalsOf(this)?.validationMessage ?? '' }, configurable: true },
			willValidate: { get(this: FormHostT) { return internalsOf(this)?.willValidate ?? false }, configurable: true },
			labels: { get(this: FormHostT) { return internalsOf(this)?.labels ?? emptyLabels() }, configurable: true },
			isUserInvalid: { get(this: FormHostT) { return Boolean(this[IS_USER_INVALID]) }, configurable: true },
			checkValidity: {
				value(this: FormHostT) {
					this[SILENT_CHECK] = true
					try {
						return internalsOf(this)?.checkValidity() ?? true
					} finally {
						this[SILENT_CHECK] = false
					}
				},
				configurable: true
			},
			reportValidity: {
				value(this: FormHostT) {
					const internals = internalsOf(this)
					if (!internals) return true
					const valid = internals.reportValidity()
					if (!valid) {
						this[INTERACTED] = true
						this[SYNC_VALIDITY]?.()
					}
					return valid
				},
				configurable: true
			},
			setCustomValidity: {
				value(this: FormHostT, message: string) {
					this.customValidity = normalizeCustomValidity(message)
				},
				configurable: true
			},
			formStateRestoreCallback: {
				value(this: FormHostT, state: FormValueT, mode: FormRestoreModeT) { this[RESTORE]?.(state, mode) },
				configurable: true
			}
		})
	}
	// Wrap Atomico's `observedAttributes` getter before registration so it runs
	// once (caching the array so runtimes that re-read it cannot overwrite
	// prototype descriptors) and installs/wraps the unified `customValidity` slot.
	const observedDesc = Object.getOwnPropertyDescriptor(constructor, 'observedAttributes')
	if (observedDesc?.get) {
		const originalGet = observedDesc.get
		let cached: string[] | undefined
		Object.defineProperty(constructor, 'observedAttributes', {
			configurable: true,
			get() {
				if (!cached) {
					cached = originalGet.call(this)
					installCustomValiditySlot(prototype)
				}
				return cached
			}
		})
	}
	defineElement(name, constructor)
	if (observedDesc?.get) {
		void (constructor as CustomElementConstructor & { observedAttributes?: string[] }).observedAttributes
	} else {
		installCustomValiditySlot(prototype)
	}
}

/** The public surface `defineFormElement` adds to a control's instances. */
export type FormControlHostT = {
	readonly form: HTMLFormElement | null
	readonly validity: ValidityState
	readonly validationMessage: string
	readonly willValidate: boolean
	readonly labels: NodeList
	readonly isUserInvalid: boolean
	customValidity: string
	checkValidity(): boolean
	reportValidity(): boolean
	setCustomValidity(message: string): void
}
