import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { c, css, event, useProp, useRef } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-checkbox, square control. Unchecked is a hairline outline; checked fills
 * with the accent and reveals a stroked checkmark.
 * Optional slotted label sits to the right and is fully clickable.
 */
const styles = css`
	:host {
		display: inline-flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	label {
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
		--tone: var(--z-checkbox-group-accent, var(--accent-primary));
	}

	label.is-sm { min-height: var(--control-height-sm); font-size: var(--font-size-xs); }
	label.is-md { font-size: var(--font-size-sm); }
	label.is-lg { min-height: var(--control-height-lg); font-size: var(--font-size-md); }

	:host([tone='secondary']) label {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) label {
		--tone: var(--accent-tertiary);
	}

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
		width: 1.125rem;
		height: 1.125rem;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		background: transparent;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	label.is-sm .box {
		width: 1rem;
		height: 1rem;
	}
	label.is-lg .box {
		width: 1.375rem;
		height: 1.375rem;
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
		outline-offset: 0;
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

`

const resolveSizeClass = (size: ControlSizeT): string => {
	if (size === 'sm' || size === 'xs') return 'is-sm'
	if (size === 'lg') return 'is-lg'
	return 'is-md'
}

export const ZCheckbox = c(
	(props) => {
		const inputRef = useRef<HTMLInputElement>()
		const [isChecked, setIsChecked] = useProp<boolean>('isChecked')
		const [isIndeterminate, setIsIndeterminate] = useProp<boolean>('isIndeterminate')
		const defaultChecked = useRef(Boolean(isChecked))
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		// A checkbox contributes `value` (or the platform's "on") only while
		// checked; unchecked, it is absent from the FormData, as native.
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: isChecked ? (props.value ?? 'on') : null,
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: inputRef,
			onReset: () => setIsChecked(defaultChecked.current),
			onRestore: (state) => setIsChecked(state != null && state !== '')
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

		const labelClass = ['label', resolveSizeClass(effectiveSize)]
			.concat(isDisabled ? ['is-disabled'] : [])
			.join(' ')

		// Mixed wins over checked, as on a native checkbox.
		const isShownChecked = isChecked && !isIndeterminate
		const boxStateClass = isIndeterminate ? 'is-indeterminate' : isShownChecked ? 'is-checked' : ''
		const boxClass = ['box', boxStateClass].join(' ').trim()
		const ariaChecked = isIndeterminate ? 'mixed' : isChecked ? 'true' : 'false'
		const boxMark = isIndeterminate ? (
			<span class="dash"></span>
		) : (
			<svg class="check" viewBox="0 0 24 24">
				<polyline points="4 12 10 18 20 6" />
			</svg>
		)

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<label class={labelClass}>
					<input
						ref={inputRef}
						type="checkbox"
						checked={isChecked}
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
							const next = !isChecked
							// A click resolves the mixed state, as the platform does.
							setIsIndeterminate(false)
							setIsChecked(next)
							props.change({ checked: next, value: props.value })
						}}
					/>
					<span class={boxClass} aria-hidden="true">
						{boxMark}
					</span>
					<slot>{props.label}</slot>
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
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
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
