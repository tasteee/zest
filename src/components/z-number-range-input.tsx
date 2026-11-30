import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { c, css, event, useHost, useProp, useRef } from 'atomico'
import { oneOf, tupleOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import './z-number-input'

/*
 * z-number-range-input, two number fields for a lower and an upper bound.
 *
 *   input.value = [10, 50]
 *
 * `min`, `max`, and `step` are the shared domain. The two fields never
 * cross: editing one past the other pins it to the other's value.
 * An empty field is `null`, so open-ended ranges work ([10, null]).
 *
 * Form-associated. Both values submit under one `name`, like a
 * multiple <select>: FormData.getAll(name) gives [lower, upper].
 * `input` / `change` carry { value: [lower, upper] }.
 */
const styles = css`
	:host { display: inline-block; width: fit-content; max-width: 100%; --tone: var(--accent-primary); }
	:host([is-full-width]) { display: block; width: 100%; }
	:host([is-hidden]) { display: none; }
	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }
	.row { display: flex; align-items: stretch; box-sizing: border-box; width: 100%; background: var(--z-number-range-input-bg, var(--control-surface)); border: var(--control-border-width) solid var(--z-number-range-input-border-color, var(--border-default)); border-radius: var(--z-number-range-input-radius, var(--radius-md)); color: var(--text-primary); overflow: hidden; transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter); }
	.row.is-xs { height: var(--control-height-xs); border-radius: var(--z-number-range-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.row.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.row.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.row.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.row.is-filled { background: var(--z-number-range-input-bg, var(--surface-subtle)); border-color: var(--z-number-range-input-border-color, transparent); }
	.row.is-subtle { background: var(--z-number-range-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-number-range-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.row.is-ghost { border-color: transparent; background: transparent; }
	.row:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.row.is-filled:hover { background: var(--surface-strong); border-color: transparent; }
	.row.is-subtle:hover { background: color-mix(in oklch, var(--text-primary) 8%, transparent); border-color: var(--border-default); }
	.row:focus-within { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }
	.row.is-filled:focus-within { border-color: var(--tone); background: var(--surface-default); }
	.row.is-ghost:hover { border-color: transparent; background: color-mix(in oklch, var(--tone) 10%, transparent); }
	.row.is-ghost:focus-within { border-color: transparent; background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.row.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.row.is-ghost.is-invalid { --tone: var(--status-danger); background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.row.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }
	z-number-input { flex: 1 1 0; min-width: 0; }
	.separator { display: flex; align-items: center; padding-inline: var(--space-1); color: var(--text-secondary); user-select: none; -webkit-user-select: none; }
`

export type NumberRangeBoundT = number | null
export type NumberRangeValueT = [NumberRangeBoundT, NumberRangeBoundT]
type BoundT = NumberRangeBoundT
type RangeValueT = NumberRangeValueT

const toBound = (raw: unknown): BoundT => {
	if (raw == null || raw === '') return null
	const numeric = Number(raw)
	const isFiniteNumber = Number.isFinite(numeric)
	return isFiniteNumber ? numeric : null
}

const normalizeValue = (requested: unknown): RangeValueT => {
	const pair = Array.isArray(requested) ? requested : []
	return [toBound(pair[0]), toBound(pair[1])]
}

const isSamePair = (first: RangeValueT, second: unknown): boolean => {
	if (!Array.isArray(second)) return false
	return first[0] === second[0] && first[1] === second[1]
}

export const ZNumberRangeInput = c(
	(props) => {
		const host = useHost()
		const t = useLocale()
		const [requestedValue, setRequestedValue] = useProp<RangeValueT>('value')
		const value = normalizeValue(requestedValue)
		const lowerValue = value[0]
		const upperValue = value[1]
		const defaultValue = useRef<RangeValueT | null>(null)
		const lowerRef = useRef<HTMLElement>()
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)

		if (defaultValue.current === null) defaultValue.current = value

		const buildFormValue = () => {
			const data = new FormData()
			const name = host.current.getAttribute('name') ?? ''
			const hasLower = lowerValue !== null
			const hasUpper = upperValue !== null
			if (hasLower) data.append(name, String(lowerValue))
			if (hasUpper) data.append(name, String(upperValue))
			return data
		}

		const restoreFromForm = (state: unknown) => {
			const isFormData = state instanceof FormData
			if (!isFormData) return
			const name = host.current.getAttribute('name') ?? ''
			const restored = (state as FormData).getAll(name).map(Number)
			setRequestedValue([toBound(restored[0]), toBound(restored[1])])
		}

		const isMissingUpper = Boolean(props.isRequired) && lowerValue !== null && upperValue === null
		const formControl = useFormControl({
			value: buildFormValue(),
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			isReadOnly: props.isReadOnly,
			control: lowerRef,
			validity: isMissingUpper ? { flags: { valueMissing: true }, message: t('invalidValue') } : undefined,
			onReset: () => setRequestedValue(defaultValue.current as RangeValueT),
			onRestore: restoreFromForm
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, formControl.isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			isReadOnly: props.isReadOnly,
			size: effectiveSize,
			isInvalid: formControl.isInvalid,
			isUserInvalid: formControl.isUserInvalid,
			validationMessage: formControl.validationMessage
		})

		// Pins the edited bound to the other one so they never cross.
		const buildNextValue = (which: 'lower' | 'upper', bound: BoundT): RangeValueT => {
			const isLower = which === 'lower'
			const hasCrossedUpper = isLower && bound !== null && upperValue !== null && bound > upperValue
			if (hasCrossedUpper) return [upperValue, upperValue]
			const hasCrossedLower = !isLower && bound !== null && lowerValue !== null && bound < lowerValue
			if (hasCrossedLower) return [lowerValue, lowerValue]
			if (isLower) return [bound, upperValue]
			return [lowerValue, bound]
		}

		const handleBoundEvent = (which: 'lower' | 'upper', kind: 'input' | 'change', boundEvent: any) => {
			boundEvent.stopPropagation()
			const bound = toBound(boundEvent.detail?.value)
			const nextValue = buildNextValue(which, bound)
			const isUnchanged = isSamePair(nextValue, value)
			if (isUnchanged && kind === 'input') return
			setRequestedValue(nextValue)
			props[kind]({ value: nextValue })
		}

		const sizeClass = `is-${effectiveSize}`
		const kindClass = props.kind && props.kind !== 'outline' ? `is-${props.kind}` : ''
		const invalidClass = formControl.isUserInvalid ? 'is-invalid' : ''
		const disabledClass = isDisabled ? 'is-disabled' : ''
		const rowClass = ['row', sizeClass, kindClass, invalidClass, disabledClass].filter(Boolean).join(' ')
		const describedById = describedBy(descriptionText, errorText)

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<div part="base" class={rowClass} role="group" aria-label={accessibleName} aria-describedby={describedById} aria-invalid={formControl.isUserInvalid ? 'true' : undefined}>
					<z-number-input
						ref={lowerRef}
						part="control"
						aria-label={t('lowerValue')}
						value={lowerValue}
						min={props.min}
						max={upperValue ?? props.max}
						step={props.step}
						size={effectiveSize}
						tone={props.tone}
						placeholder={props.lowerPlaceholder}
						valuePrefix={props.valuePrefix}
						valueSuffix={props.valueSuffix}
						isBorderless={true}
						isDisabled={isDisabled}
						isReadOnly={props.isReadOnly}
						isRequired={props.isRequired}
						hasStepperButtons={props.hasStepperButtons}
						oninput={(boundEvent: any) => handleBoundEvent('lower', 'input', boundEvent)}
						onchange={(boundEvent: any) => handleBoundEvent('lower', 'change', boundEvent)}
					/>
					<span part="separator" class="separator" aria-hidden="true">{t('rangeSeparator')}</span>
					<z-number-input
						part="control"
						aria-label={t('upperValue')}
						value={upperValue}
						min={lowerValue ?? props.min}
						max={props.max}
						step={props.step}
						size={effectiveSize}
						tone={props.tone}
						placeholder={props.upperPlaceholder}
						valuePrefix={props.valuePrefix}
						valueSuffix={props.valueSuffix}
						isBorderless={true}
						isDisabled={isDisabled}
						isReadOnly={props.isReadOnly}
						isRequired={props.isRequired}
						hasStepperButtons={props.hasStepperButtons}
						oninput={(boundEvent: any) => handleBoundEvent('upper', 'input', boundEvent)}
						onchange={(boundEvent: any) => handleBoundEvent('upper', 'change', boundEvent)}
					/>
				</div>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...customValidityProp,
			value: { type: tupleOf<NumberRangeValueT>() },
			min: { type: Number, reflect: true },
			max: { type: Number, reflect: true },
			step: { type: Number, reflect: true },
			name: { type: String, reflect: true },
			lowerPlaceholder: String,
			upperPlaceholder: String,
			valuePrefix: String,
			valueSuffix: String,
			kind: { type: oneOf('outline', 'filled', 'subtle', 'ghost'), reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadOnly: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			hasStepperButtons: { type: Boolean, reflect: true },
			isFullWidth: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			input: event<{ value: NumberRangeValueT }>({ bubbles: true, composed: true }),
			change: event<{ value: NumberRangeValueT }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZNumberRangeInput)
defineFormElement('z-number-range-input', ZNumberRangeInput)
