import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import type { ValidityFlagsT } from '../shared/form-control'
import { c, css, event, useEffect, useHost, useProp, useRef, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { reportMisuse } from '../shared/misuse'
import { hasSlottedContent } from '../shared/slot'

/*
 * z-number-input, a typed numeric field with optional ghost stepper buttons.
 * `step`, `min`, and `max` are numbers (including decimals). Input validates
 * as the user types; blur normalizes invalid and out-of-range values.
 *
 * Form-associated. The inner control is a text input (so the platform's
 * number spinner never fights the ghost steppers), which means range and step
 * validity are worked out here and handed to the form, the way a native
 * number input would report them.
 */
const styles = css`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host { display: inline-flex; width: fit-content; max-width: 100%; --tone: var(--accent-primary); }
	:host([is-full-width]) { width: 100%; }
	:host([is-inline]) { width: auto; }
	:host([is-hidden]) { display: none; }
	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }
	.field { display: inline-flex; align-items: stretch; width: 100%; box-sizing: border-box; min-width: 0; background: var(--z-number-input-bg, var(--control-surface)); border: var(--control-border-width) solid var(--z-number-input-border-color, var(--border-default)); border-radius: var(--z-number-input-radius, var(--radius-md)); color: var(--text-primary); font-family: inherit; overflow: hidden; transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter); }
	.field.is-xs { height: var(--control-height-xs); border-radius: var(--z-number-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.field.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.field.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.field.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.field.is-filled { background: var(--z-number-input-bg, var(--surface-subtle)); border-color: var(--z-number-input-border-color, transparent); }
	.field.is-subtle { background: var(--z-number-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-number-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.field.is-ghost { border-color: transparent; background: transparent; }
	.field:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.field.is-filled:hover { background: var(--surface-strong); border-color: transparent; }
	.field.is-subtle:hover { background: color-mix(in oklch, var(--text-primary) 8%, transparent); border-color: var(--border-default); }
	.field.is-focused { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); }
	.field.is-filled.is-focused { border-color: var(--tone); background: var(--surface-default); }
	.field.is-ghost:hover { border-color: transparent; background: color-mix(in oklch, var(--tone) 10%, transparent); }
	.field.is-ghost.is-focused, .field.is-ghost:active { border-color: transparent; background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.field.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.field.is-ghost.is-invalid { --tone: var(--status-danger); background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.field.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }
	.field.is-scrubbable { cursor: ew-resize; touch-action: pan-y; }
	.field.is-scrubbable input { cursor: ew-resize; user-select: none; -webkit-user-select: none; }
	input { flex: 1 1 auto; min-width: 0; width: calc(5ch + var(--affix-length, 0) * 1ch); appearance: textfield; background: transparent; border: 0; outline: none; color: inherit; font: inherit; font-family: var(--font-mono); text-align: center; }
	input::placeholder { color: var(--text-secondary); user-select: none; -webkit-user-select: none; }
	input::-webkit-outer-spin-button, input::-webkit-inner-spin-button { appearance: none; margin: 0; }
	:host([is-borderless]) .field:not(.is-xs) { height: auto; }
	:host([is-borderless]) .field { border: 0; border-radius: 0; background: transparent; outline: none; }
	:host([is-borderless]) .field:hover, :host([is-borderless]) .field.is-focused { background: transparent; }
	/* start / end slots: visual adornments inside the field box, outside
	   the value (a unit such as BPM, a currency sign, an icon). They stay
	   visible while editing, unlike value-prefix / value-suffix. */
	.adornment { display: inline-flex; align-items: center; gap: var(--space-1); max-height: 100%; overflow: hidden; flex-shrink: 0; color: var(--text-secondary); font-size: 0.875em; user-select: none; -webkit-user-select: none; }
	.adornment[hidden] { display: none; }
	.adornment.is-start { padding-inline-start: var(--space-2); }
	.adornment.is-end { padding-inline-end: var(--space-2); }
	:host([is-borderless]) .adornment.is-start { padding-inline-start: 0; padding-inline-end: var(--space-1); }
	:host([is-borderless]) .adornment.is-end { padding-inline-end: 0; padding-inline-start: var(--space-1); }
	.field.has-end:not(.has-start) input { text-align: end; }
	.field.has-start:not(.has-end) input { text-align: start; }
	::slotted(svg) { width: 1.125em; height: 1.125em; }
	.stepper { position: relative; display: grid; place-items: center; flex: 0 0 auto; width: 2rem; border: 0; background: transparent; color: var(--text-secondary); font: inherit; font-size: 1.125em; line-height: var(--line-height-none); cursor: pointer; user-select: none; -webkit-user-select: none; transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter); }
	.stepper:first-child { border-start-start-radius: inherit; border-end-start-radius: inherit; }
	.stepper:last-child { border-start-end-radius: inherit; border-end-end-radius: inherit; }
	.field.is-xs .stepper { width: var(--control-height-xs); padding: 0; }
	.stepper:hover:not(:disabled) { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 6%, transparent); }
	.stepper:active:not(:disabled) { background: color-mix(in oklch, var(--tone) 12%, transparent); color: var(--tone); }
	.stepper:focus-visible { position: relative; z-index: 1; outline: 2px solid var(--border-focus); outline-offset: -2px; }
	.stepper:disabled { cursor: not-allowed; opacity: 0.35; }
	@media (pointer: coarse) {
		.field { overflow: visible; }
		.stepper::after { content: ''; position: absolute; inset: -6px; }
	}
`

const resolveSizeClass = (size: ControlSizeT) => {
	if (size === 'xs') return 'is-xs'
	if (size === 'sm') return 'is-sm'
	if (size === 'lg') return 'is-lg'
	return 'is-md'
}
const isNumberText = (value: string) => /^-?(?:\d+|\d*\.\d+)$/.test(value)
const decimalPlaces = (value: number) => {
	const text = String(value).toLowerCase()
	const [coefficient, exponent] = text.split('e')
	const fractional = coefficient.split('.')[1]?.length || 0
	return Math.max(0, fractional - Number(exponent || 0))
}

export const ZNumberInput = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const inputRef = useRef<HTMLInputElement>()
		const [value, setValue] = useProp<number>('value')
		const defaultValue = useRef(value)
		const committedValue = useRef<number | null>(value ?? null)
		const skipBlurCommit = useRef(false)
		const isScrubbing = useRef(false)
		const [rawValue, setRawValue] = useState(value == null ? '' : String(value))
		const [isFocused, setIsFocused] = useState(false)
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)

		const requestedStep = Number(props.step)
		const requestedMin = Number(props.min)
		const requestedMax = Number(props.max)
		const step = Number.isFinite(requestedStep) && requestedStep > 0 ? requestedStep : 1
		const min = Number.isFinite(requestedMin) ? requestedMin : undefined
		const max = Number.isFinite(requestedMax) ? requestedMax : undefined
		const parsed = isNumberText(rawValue) ? Number(rawValue) : null

		const formValidity = (): { flags: ValidityFlagsT; message?: string } => {
			if (rawValue === '') return { flags: {} }
			if (parsed == null) return { flags: { badInput: true }, message: t('enterANumber') }
			if (min != null && parsed < min) return { flags: { rangeUnderflow: true }, message: t('valueAtLeast', { min }) }
			if (max != null && parsed > max) return { flags: { rangeOverflow: true }, message: t('valueAtMost', { max }) }
			const offset = (parsed - (min ?? 0)) / step
			const precision = Math.max(decimalPlaces(step), decimalPlaces(parsed), decimalPlaces(min ?? 0))
			const isOnStep = Math.abs(offset - Math.round(offset)) < 10 ** -Math.min(12, precision + 2)
			if (!isOnStep) return { flags: { stepMismatch: true }, message: t('valueOnStep', { low: Number((Math.floor(offset) * step + (min ?? 0)).toFixed(precision)), high: Number((Math.ceil(offset) * step + (min ?? 0)).toFixed(precision)) }) }
			return { flags: {} }
		}
		const { internals, isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: parsed != null ? String(parsed) : '',
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			isReadOnly: props.isReadOnly,
			control: inputRef,
			validity: formValidity(),
			submitsOnEnter: true,
			onReset: () => { setValue(defaultValue.current); setRawValue(defaultValue.current == null ? '' : String(defaultValue.current)) },
			onRestore: (state) => {
				if (typeof state !== 'string') return
				setRawValue(state)
				if (isNumberText(state)) setValue(Number(state))
			}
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

		useEffect(() => {
			if (isFocused) inputRef.current?.select()
		}, [isFocused])

		useEffect(() => {
			if (!isFocused && !isScrubbing.current) {
				committedValue.current = value ?? null
				setRawValue(value == null ? '' : String(value))
			}
		}, [value, isFocused])

		const clamp = (next: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, next))
		const snapAndClamp = (next: number) => {
			// Snap to the nearest legal step relative to the step base (min when
			// provided, otherwise 0), then round and clamp so fractional steps
			// and bounds never leave floating-point drift or out-of-range values.
			const stepBase = min ?? 0
			const snapped = stepBase + Math.round((next - stepBase) / step) * step
			const precision = Math.max(decimalPlaces(step), decimalPlaces(stepBase))
			return clamp(Number(snapped.toFixed(Math.min(12, precision))))
		}
		const syncFormState = (next: number | undefined) => {
			if (!internals || isDisabled || props.isReadOnly) return
			const formVal = next == null ? '' : String(next)
			internals.setFormValue(formVal, formVal)
			internals.setValidity({})
		}
		const commit = (next: number) => {
			const normalized = snapAndClamp(next)
			setValue(normalized)
			setRawValue(String(normalized))
			if (inputRef.current && isFocused) inputRef.current.value = String(normalized)
			syncFormState(normalized)
			if (normalized !== committedValue.current) {
				committedValue.current = normalized
				props.change({ value: normalized })
			}
		}

		// Optional studio/editor horizontal drag-to-scrub (Shift = 10x finer sensitivity on legal steps)
		const onScrubPointerDown = (e: PointerEvent) => {
			if (!props.canScrub || isDisabled || props.isReadOnly || e.button !== 0) return
			const target = e.target as HTMLElement | null
			if (target?.closest('.stepper, button, a, select, [tabindex]')) return
			if (isFocused && target === inputRef.current) return
			const pointerTarget = e.currentTarget as HTMLElement
			const pointerId = e.pointerId
			const startX = e.clientX
			let lastX = e.clientX
			const startVal = parsed ?? value ?? min ?? 0
			let accumulatedSteps = 0
			let dragged = false
			let lastVal = startVal
			let active = true
			let prevDocCursor = ''

			// Suppress competing native focus/text-selection drag while gesture is pending.
			if (target === inputRef.current) e.preventDefault()

			const cleanup = () => {
				if (!active) return
				active = false
				isScrubbing.current = false
				if (dragged) document.documentElement.style.cursor = prevDocCursor
				window.removeEventListener('pointermove', onMove)
				window.removeEventListener('pointerup', onUp)
				window.removeEventListener('pointercancel', onCancel)
				window.removeEventListener('blur', onWindowBlur)
				window.removeEventListener('keydown', onScrubKeyDown)
				pointerTarget.removeEventListener('lostpointercapture', onCancel)
				if (pointerTarget.hasPointerCapture?.(pointerId)) {
					try { pointerTarget.releasePointerCapture(pointerId) } catch { /* ignore */ }
				}
			}

			const revertAndCleanup = () => {
				const didDrag = dragged
				cleanup()
				if (didDrag && lastVal !== startVal) {
					setValue(startVal)
					setRawValue(String(startVal))
					props.input({ value: startVal, rawValue: String(startVal), isValid: true })
				}
			}

			const onScrubKeyDown = (ke: KeyboardEvent) => {
				if (ke.key === 'Escape' && dragged) {
					ke.preventDefault()
					ke.stopPropagation()
					revertAndCleanup()
				}
			}

			const onMove = (me: PointerEvent) => {
				if (!active || me.pointerId !== pointerId) return
				if (me.isTrusted && me.pointerType === 'mouse' && (me.buttons & 1) === 0) {
					const didDrag = dragged
					cleanup()
					if (didDrag && lastVal !== startVal) commit(lastVal)
					return
				}
				if (!dragged) {
					if (Math.abs(me.clientX - startX) < 4) return
					dragged = true
					isScrubbing.current = true
					prevDocCursor = document.documentElement.style.cursor
					document.documentElement.style.cursor = 'ew-resize'
					try { pointerTarget.setPointerCapture?.(pointerId) } catch { /* ignore */ }
					// Account for movement from startX across the threshold cleanly.
					const initDx = me.clientX - startX
					lastX = me.clientX
					accumulatedSteps += initDx / (me.shiftKey ? 40 : 4)
				} else {
					const dx = me.clientX - lastX
					lastX = me.clientX
					accumulatedSteps += dx / (me.shiftKey ? 40 : 4)
				}
				const next = snapAndClamp(startVal + Math.trunc(accumulatedSteps) * step)
				if (next !== lastVal) {
					lastVal = next
					setValue(next)
					setRawValue(String(next))
					props.input({ value: next, rawValue: String(next), isValid: true })
				}
			}

			const onUp = (ue: PointerEvent) => {
				if (!active || ue.pointerId !== pointerId) return
				const didDrag = dragged
				cleanup()
				if (didDrag) {
					if (lastVal !== startVal) commit(lastVal)
				} else if (target === inputRef.current) {
					inputRef.current?.focus()
					inputRef.current?.select()
				}
			}

			const onCancel = () => {
				revertAndCleanup()
			}

			const onWindowBlur = () => {
				const didDrag = dragged
				cleanup()
				if (didDrag && lastVal !== startVal) commit(lastVal)
			}

			window.addEventListener('pointermove', onMove)
			window.addEventListener('pointerup', onUp)
			window.addEventListener('pointercancel', onCancel)
			window.addEventListener('blur', onWindowBlur)
			window.addEventListener('keydown', onScrubKeyDown)
			pointerTarget.addEventListener('lostpointercapture', onCancel)
		}
		const stepValue = (direction: 1 | -1) => {
			if (isDisabled || props.isReadOnly) return
			const base = parsed ?? value ?? min ?? 0
			commit(base + direction * step)
		}
		const correctOnBlur = () => {
			setIsFocused(false)
			if (skipBlurCommit.current) { skipBlurCommit.current = false; return }
			const currentRaw = inputRef.current?.value ?? rawValue
			const currentParsed = isNumberText(currentRaw) ? Number(currentRaw) : null
			if (currentParsed == null) {
				if (committedValue.current != null) {
					const prev = committedValue.current
					const prevRaw = String(prev)
					setValue(prev)
					setRawValue(prevRaw)
					syncFormState(prev)
					if (value !== prev) props.input({ value: prev, rawValue: prevRaw, isValid: true })
				} else if (min != null) {
					commit(min)
				} else {
					setRawValue('')
				}
				return
			}
			commit(currentParsed)
		}
		// Blurred, a valid number shows with its prefix and suffix
		// ("$60", "60bpm"). Focused, the input holds the bare number.
		const valuePrefix = props.valuePrefix ?? ''
		const valueSuffix = props.valueSuffix ?? ''
		const affixLength = valuePrefix.length + valueSuffix.length
		const hasAffix = affixLength > 0
		const isShowingNumber = rawValue !== '' && parsed != null
		const decoratedValue = `${valuePrefix}${rawValue}${valueSuffix}`
		const shouldDecorate = hasAffix && isShowingNumber && !isFocused
		const displayedValue = shouldDecorate ? decoratedValue : rawValue
		const valueText = hasAffix && isShowingNumber ? decoratedValue : undefined
		const affixStyle = `--affix-length: ${affixLength}`
		const startSlotRef = useRef<HTMLSlotElement>()
		const endSlotRef = useRef<HTMLSlotElement>()
		const [hasStart, setHasStart] = useState(false)
		const [hasEnd, setHasEnd] = useState(false)
		const syncSlots = () => {
			const nextStart = hasSlottedContent(startSlotRef.current)
			const nextEnd = hasSlottedContent(endSlotRef.current)
			setHasStart((prev) => (prev === nextStart ? prev : nextStart))
			setHasEnd((prev) => (prev === nextEnd ? prev : nextEnd))
		}
		useEffect(syncSlots, [])
		const hasDoubledStart = hasStart && Boolean(props.valuePrefix)
		const hasDoubledEnd = hasEnd && Boolean(props.valueSuffix)
		useEffect(() => {
			if (hasDoubledStart) reportMisuse(host.current, 'double-start', 'z-number-input: both value-prefix and a start slot are set. Use one.')
			if (hasDoubledEnd) reportMisuse(host.current, 'double-end', 'z-number-input: both value-suffix and an end slot are set. Use one.')
		}, [hasDoubledStart, hasDoubledEnd])

		const isScrubbable = Boolean(props.canScrub && !isDisabled && !props.isReadOnly && !isFocused)
		const fieldClass = ['field', resolveSizeClass(effectiveSize)]
			.concat(props.kind && props.kind !== 'outline' ? [`is-${props.kind}`] : [])
			.concat(hasStart ? ['has-start'] : [])
			.concat(hasEnd ? ['has-end'] : [])
			.concat(isFocused ? ['is-focused'] : [])
			.concat(isScrubbable ? ['is-scrubbable'] : [])
			.concat(isUserInvalid ? ['is-invalid'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.join(' ')

		return <host shadowDom={{ delegatesFocus: true }}><div part="base" class={fieldClass} onpointerdown={onScrubPointerDown}>
			{props.hasStepperButtons && <button part="decrement" class="stepper" type="button" tabindex="-1" disabled={isDisabled || props.isReadOnly || (min != null && (parsed ?? value ?? min) <= min)} aria-label={t('decreaseValue')} onclick={() => stepValue(-1)}>−</button>}
			<span class="adornment is-start" hidden={!hasStart} inert={isDisabled || undefined}><slot ref={startSlotRef} name="start" onslotchange={syncSlots} /></span>
			<input
				ref={inputRef}
				part="control"
				type="text"
				role="spinbutton"
				aria-valuemin={min}
				aria-valuemax={max}
				aria-valuenow={parsed != null && Number.isFinite(parsed) ? parsed : undefined}
				inputmode="decimal"
				value={displayedValue}
				style={affixStyle}
				aria-valuetext={valueText}
				placeholder={props.placeholder}
				disabled={isDisabled}
				readonly={props.isReadOnly ? true : undefined}
				required={props.isRequired}
				aria-label={accessibleName}
				aria-describedby={describedBy(descriptionText, errorText)}
				aria-invalid={isUserInvalid ? 'true' : undefined}
				onfocus={(e: any) => { committedValue.current = value ?? null; setIsFocused(true); e.target.select() }}
				onblur={correctOnBlur}
				onkeydown={(e: KeyboardEvent) => {
					if (e.key === 'ArrowUp') { e.preventDefault(); stepValue(1); return }
					if (e.key === 'ArrowDown') { e.preventDefault(); stepValue(-1); return }
					if (e.key === 'Enter' && !e.isComposing && !isDisabled && !props.isReadOnly) {
						const currentRaw = inputRef.current?.value ?? rawValue
						const currentParsed = isNumberText(currentRaw) ? Number(currentRaw) : null
						if (currentParsed != null) {
							commit(currentParsed)
						} else if (committedValue.current != null) {
							const prev = committedValue.current
							const prevRaw = String(prev)
							setValue(prev)
							setRawValue(prevRaw)
							if (inputRef.current) inputRef.current.value = prevRaw
							syncFormState(prev)
							if (value !== prev) props.input({ value: prev, rawValue: prevRaw, isValid: true })
						}
						if (props.shouldBlurOnEnter) {
							skipBlurCommit.current = true
							inputRef.current?.blur()
						}
						return
					}
					if (props.shouldBlurOnEscape && e.key === 'Escape' && !e.isComposing) {
						e.preventDefault()
						e.stopPropagation()
						skipBlurCommit.current = true
						const prev = committedValue.current
						const prevRaw = prev == null ? '' : String(prev)
						const hadChanged = (value ?? null) !== prev || (inputRef.current?.value ?? rawValue) !== prevRaw
						setValue((prev ?? undefined) as any)
						setRawValue(prevRaw)
						if (inputRef.current) inputRef.current.value = prevRaw
						if (hadChanged) props.input({ value: prev, rawValue: prevRaw, isValid: prev != null })
						inputRef.current?.blur()
					}
				}}
				oninput={(e: any) => { e.stopPropagation(); const next = e.target.value; setRawValue(next); const numeric = isNumberText(next) ? Number(next) : null; if (numeric != null) setValue(numeric); const valid = numeric != null && (min == null || numeric >= min) && (max == null || numeric <= max); props.input({ value: numeric, rawValue: next, isValid: valid }) }}
			/>
			<span class="adornment is-end" hidden={!hasEnd} inert={isDisabled || undefined}><slot ref={endSlotRef} name="end" onslotchange={syncSlots} /></span>
			{props.hasStepperButtons && <button part="increment" class="stepper" type="button" tabindex="-1" disabled={isDisabled || props.isReadOnly || (max != null && (parsed ?? value ?? max) >= max)} aria-label={t('increaseValue')} onclick={() => stepValue(1)}>+</button>}
		</div>{renderDescriptions(descriptionText, errorText)}</host>
	},
	{
		props: {
			...customValidityProp,
			value: { type: Number, reflect: true },
			min: { type: Number, reflect: true },
			max: { type: Number, reflect: true },
			step: { type: Number, reflect: true },
			name: { type: String, reflect: true },
			placeholder: String,
			valuePrefix: String,
			valueSuffix: String,
			kind: { type: oneOf('outline', 'filled', 'subtle', 'ghost'), reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadOnly: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			hasStepperButtons: { type: Boolean, reflect: true },
			canScrub: { type: Boolean, reflect: true },
			isFullWidth: { type: Boolean, reflect: true },
			isInline: { type: Boolean, reflect: true },
			isBorderless: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			shouldBlurOnEnter: { type: Boolean, reflect: true },
			shouldBlurOnEscape: { type: Boolean, reflect: true },
			input: event<{ value: number | null; rawValue: string; isValid: boolean }>({ bubbles: true, composed: true }),
			change: event<{ value: number }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZNumberInput)
defineFormElement('z-number-input', ZNumberInput)
