import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, resolveInheritedValue, useGroupContext } from '../shared/group-context'
import { CheckboxGroupContext, hasGroupValue } from '../shared/group-channels'
import { reportMisuse } from '../shared/misuse'
import { c, css, event, useEffect, useHost, useProp, useRef } from 'atomico'
import { useOptionLabel } from '../shared/option-label'
import { oneOf } from '../shared/prop-types'

/*
 * z-checkbox, square control. Unchecked is a hairline outline; checked fills
 * with the accent and reveals a stroked checkmark.
 * Optional slotted label sits to the right and is fully clickable.
 *
 * Inside a z-checkbox-group, checked state is owned by the group's `value`
 * over CheckboxGroupContext (Rule 20). Disabled, size, and tone inherit from
 * GroupContext with child-wins precedence for presentation defaults.
 */
const styles = css`
	:host {
		display: inline-flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	label {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2-5);
		min-height: var(--control-height-md);
		cursor: pointer;
		font-family: inherit;
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		user-select: none;
		-webkit-user-select: none;
		--tone: var(--accent-primary);
	}

	label.is-sm { min-height: var(--control-height-sm); font-size: var(--font-size-xs); }
	label.is-md { font-size: var(--font-size-sm); }
	label.is-lg { min-height: var(--control-height-lg); font-size: var(--font-size-md); }

	label.is-primary { --tone: var(--accent-primary); }
	label.is-secondary { --tone: var(--accent-secondary); }
	label.is-tertiary { --tone: var(--accent-tertiary); }
	label.is-success { --tone: var(--status-success); }
	label.is-warning { --tone: var(--status-warning); }
	label.is-danger { --tone: var(--status-danger); }

	label.is-unlabelled { gap: 0; }

	label.is-disabled {
		opacity: 0.5;
		pointer-events: none;
	}

	.box {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--z-checkbox-size, 1.125rem);
		height: var(--z-checkbox-size, 1.125rem);
		border: var(--control-border-width) solid var(--z-checkbox-border-color, var(--border-default));
		border-radius: var(--z-checkbox-radius, var(--radius-sm));
		background: var(--control-surface);
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	label.is-sm .box {
		width: var(--z-checkbox-size, 1rem);
		height: var(--z-checkbox-size, 1rem);
	}
	label.is-lg .box {
		width: var(--z-checkbox-size, 1.375rem);
		height: var(--z-checkbox-size, 1.375rem);
	}

	label:hover .box {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}

	.box.is-checked,
	.box.is-indeterminate {
		background: var(--tone);
		border-color: var(--tone);
	}

	.dash {
		width: 60%;
		height: 2px;
		border-radius: var(--radius-xs);
		background: var(--on-accent);
	}

	/* hidden native input drives focus + a11y */
	input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		margin: 0;
	}

	input:focus-visible + .box {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.check {
		width: 70%;
		height: 70%;
		color: var(--on-accent);
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		opacity: 0;
		transform: scale(0.6);
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			transform var(--motion-fast) var(--ease-enter);
	}

	.box.is-checked .check {
		opacity: 1;
		transform: scale(1);
	}

	@media (pointer: coarse) {
		label::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
`

const resolveSizeClass = (size: ControlSizeT): string => {
	if (size === 'sm' || size === 'xs') return 'is-sm'
	if (size === 'lg') return 'is-lg'
	return 'is-md'
}

export const ZCheckbox = c(
	(props) => {
		const host = useHost()
		const inputRef = useRef<HTMLInputElement>()
		const [ownChecked, setOwnChecked] = useProp<boolean>('isChecked')
		const [isIndeterminate, setIsIndeterminate] = useProp<boolean>('isIndeterminate')
		const defaultChecked = useRef(Boolean(ownChecked))
		const inherited = useGroupContext()
		const checkboxGroup = CheckboxGroupContext.useConsumer()
		const inGroup = Boolean(
			checkboxGroup.inGroup &&
			host.current.getRootNode() !== checkboxGroup.groupHost?.shadowRoot
		)

		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		const effectiveTone = resolveInheritedValue(props.tone, inherited.tone, 'primary')
		const boxValue = props.value ?? 'on'
		const effectiveChecked = inGroup
			? hasGroupValue(checkboxGroup.valuesKey, boxValue)
			: Boolean(ownChecked)

		useEffect(() => {
			if (!inGroup || !props.isChecked) return
			reportMisuse(
				host.current,
				'checkbox-checked-in-group',
				'z-checkbox: is-checked is ignored inside z-checkbox-group; set value on z-checkbox-group instead.'
			)
		}, [inGroup, props.isChecked])

		// A standalone checkbox contributes `value` (or "on") only while checked;
		// inside a z-checkbox-group, the group submits values on its behalf.
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: inGroup ? null : effectiveChecked ? boxValue : null,
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: inputRef,
			onReset: () => { if (!inGroup) setOwnChecked(defaultChecked.current) },
			onRestore: (state) => { if (!inGroup) setOwnChecked(state != null && state !== '') }
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			size: effectiveSize,
			isInvalid,
			isUserInvalid,
			validationMessage,
			onActivateFromLabel: () => {
				if (isDisabled) return
				inputRef.current?.focus()
				inputRef.current?.click()
			}
		})

		const optionLabel = useOptionLabel(props.label)
		const labelClass = ['label', resolveSizeClass(effectiveSize), `is-${effectiveTone}`]
			.concat(isDisabled ? ['is-disabled'] : [])
			.concat(optionLabel.hasLabel ? [] : ['is-unlabelled'])
			.join(' ')

		// Mixed wins over checked, as on a native checkbox.
		const isShownChecked = effectiveChecked && !isIndeterminate
		const boxStateClass = isIndeterminate ? 'is-indeterminate' : isShownChecked ? 'is-checked' : ''
		const boxClass = ['box', boxStateClass].join(' ').trim()
		const ariaChecked = isIndeterminate ? 'mixed' : effectiveChecked ? 'true' : 'false'
		const boxMark = isIndeterminate ? (
			<span class="dash" part="icon"></span>
		) : (
			<svg class="check" part="icon" viewBox="0 0 24 24">
				<polyline points="4 12 10 18 20 6" />
			</svg>
		)

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<label class={labelClass} part="base">
					<input
						ref={inputRef}
						type="checkbox"
						checked={effectiveChecked}
						value={props.value}
						disabled={isDisabled}
						required={props.isRequired}
						aria-label={accessibleName}
						aria-describedby={describedBy(descriptionText, errorText)}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						indeterminate={Boolean(isIndeterminate)}
						aria-checked={ariaChecked}
						onchange={(changeEvent: Event) => {
							changeEvent.stopPropagation()
							if (isDisabled) return
							const next = !effectiveChecked
							// A click resolves the mixed state, as the platform does.
							setIsIndeterminate(false)
							if (!inGroup) setOwnChecked(next)
							props.change({ checked: next, value: props.value })
						}}
					/>
					<span class={boxClass} part="control" aria-hidden="true">
						{boxMark}
					</span>
					<span class="label-text" part="label">
						<slot ref={optionLabel.slotRef} onslotchange={optionLabel.syncSlot}>{props.label}</slot>
					</span>
				</label>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...customValidityProp,
			isChecked: { type: Boolean, reflect: true },
			isIndeterminate: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			size: { type: oneOf('sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			name: { type: String, reflect: true },
			value: String,
			label: String,
			change: event<{ checked: boolean; value?: string }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZCheckbox)
defineFormElement('z-checkbox', ZCheckbox)
