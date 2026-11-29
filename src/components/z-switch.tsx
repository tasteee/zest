import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { c, css, event, useHost, useProp, useRef } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-switch, a binary toggle rendered as a track + sliding knob. Off is a
 * hairline outline track; on fills with the accent and slides the knob right.
 * No shadows, the knob is a solid disc, the track a bordered pill.
 */
const styles = css`
	:host {
		display: inline-flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-full-width]) {
		display: flex;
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
		--tone: var(--accent-primary);
	}

	label.is-sm { min-height: var(--control-height-sm); }
	label.is-lg { min-height: var(--control-height-lg); }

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

	.track {
		position: relative;
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
		width: 2.5rem;
		height: 1.375rem;
		padding: 2px;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-full);
		background: transparent;
		box-sizing: border-box;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter);
	}

	label.is-sm .track {
		width: 2.125rem;
		height: 1.2rem;
	}
	label.is-lg .track {
		width: 3rem;
		height: 1.625rem;
	}

	label:hover .track {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}

	.track.is-on {
		background: var(--tone);
		border-color: var(--tone);
	}

	/* The knob is the one part of a switch that is unambiguously an object
	   sitting on top of something else, so it takes the raised stack. */
	.knob {
		width: calc(1.375rem - 6px);
		height: calc(1.375rem - 6px);
		border-radius: var(--radius-full);
		background: var(--text-secondary);
		transition:
			transform var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	label.is-sm .knob {
		width: calc(1.2rem - 6px);
		height: calc(1.2rem - 6px);
	}
	label.is-lg .knob {
		width: calc(1.625rem - 6px);
		height: calc(1.625rem - 6px);
	}

	.track.is-on .knob {
		background: var(--on-accent);
		transform: translateX(calc(2.5rem - 1.375rem));
	}
	label.is-sm .track.is-on .knob {
		transform: translateX(calc(2.125rem - 1.2rem));
	}
	label.is-lg .track.is-on .knob {
		transform: translateX(calc(3rem - 1.625rem));
	}

	input {
		position: absolute;
		inset: 0;
		z-index: 1;
		opacity: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		cursor: inherit;
	}

	input:focus-visible + .track {
		outline: 2px solid var(--border-focus);
		outline-offset: 0;
	}
`

const resolveSizeClass = (size: ControlSizeT): string => {
	if (size === 'sm' || size === 'xs') return 'is-sm'
	if (size === 'lg') return 'is-lg'
	return 'is-md'
}

export const ZSwitch = c(
	(props) => {
		const host = useHost()
		const inputRef = useRef<HTMLInputElement>()
		const [isChecked, setIsChecked] = useProp<boolean>('isChecked')
		const defaultChecked = useRef(Boolean(isChecked))
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		// Submits like a checkbox: `value` (or "on") while on, nothing while off.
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

		const trackClass = ['track'].concat(isChecked ? ['is-on'] : []).join(' ')
		const handleClick = () => {
			if (isDisabled) return
			const next = !isChecked
			setIsChecked(next)
			props.change({ checked: next, value: props.value })
		}

		return (
			<host shadowDom={{ delegatesFocus: true }} onclick={(e: MouseEvent) => {
				// Preserve host.click(), while native label activation owns user clicks.
				if (e.composedPath()[0] === host.current) handleClick()
			}}>
				<label class={labelClass}>
					<input
						ref={inputRef}
						type="checkbox"
						role="switch"
						checked={isChecked}
						value={props.value}
						disabled={isDisabled}
						required={props.isRequired}
						aria-label={accessibleName}
						aria-describedby={describedBy(descriptionText, errorText)}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						aria-checked={isChecked ? 'true' : 'false'}
						onchange={(changeEvent: Event) => {
							changeEvent.stopPropagation()
							if (isDisabled) return
							const next = (changeEvent.target as HTMLInputElement).checked
							setIsChecked(next)
							props.change({ checked: next, value: props.value })
						}}
					/>
					<span class={trackClass} aria-hidden="true">
						<span class="knob"></span>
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
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			isFullWidth: { type: Boolean, reflect: true },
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

enableFieldLink(ZSwitch)
defineFormElement('z-switch', ZSwitch)
