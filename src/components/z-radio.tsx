import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { resolveControlDisabled, resolveInheritedValue, useGroupContext } from '../shared/group-context'
import { RadioGroupContext } from '../shared/group-channels'
import { reportMisuse } from '../shared/misuse'
import { c, css, event, useEffect, useHost, useProp } from 'atomico'
import { useOptionLabel } from '../shared/option-label'
import { oneOf } from '../shared/prop-types'

/*
 * z-radio, a single radio option. Circular control: hairline ring when off,
 * accent ring with a filled dot when selected. Designed to live inside
 * z-radio-group, which owns `value` and publishes it over RadioGroupContext
 * (Rule 20 / L3). `label` renders visible text (Rule 17 / D1); the default
 * slot overrides it.
 */
const styles = css`
	:host {
		display: flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	label {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2-5);
		cursor: pointer;
		font-family: inherit;
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		user-select: none;
		--tone: var(--accent-primary);
	}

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

	.ring {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--z-radio-size, 1.125rem);
		height: var(--z-radio-size, 1.125rem);
		border: var(--control-border-width) solid var(--z-radio-border-color, var(--border-default));
		border-radius: var(--radius-full);
		background: var(--control-surface);
		transition: border-color var(--motion-instant) var(--ease-enter);
	}

	label:hover .ring {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}

	.ring.is-checked {
		border-color: var(--tone);
	}

	.dot {
		width: var(--z-radio-dot-size, 0.55rem);
		height: var(--z-radio-dot-size, 0.55rem);
		border-radius: var(--radius-full);
		background: var(--tone);
		transform: scale(0);
		transition: transform var(--motion-instant) var(--ease-enter);
	}

	.ring.is-checked .dot {
		transform: scale(1);
	}

	input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		margin: 0;
	}

	input:focus-visible + .ring {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	@media (pointer: coarse) {
		label::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
`

export const ZRadio = c(
	(props) => {
		const host = useHost()
		const [ownChecked, setOwnChecked] = useProp<boolean>('isChecked')
		const inherited = useGroupContext()
		const radioGroup = RadioGroupContext.useConsumer()

		const isDisabled = resolveControlDisabled(props.isDisabled, inherited)
		const effectiveTone = resolveInheritedValue(props.tone, inherited.tone, 'primary')
		const effectiveChecked = radioGroup.inGroup
			? props.value != null && radioGroup.value === props.value
			: Boolean(ownChecked)

		useEffect(() => {
			if (!radioGroup.inGroup || !props.isChecked) return
			reportMisuse(
				host.current,
				'radio-checked-in-group',
				'z-radio: is-checked is ignored inside z-radio-group; set value on z-radio-group instead.'
			)
		}, [radioGroup.inGroup, props.isChecked])

		const optionLabel = useOptionLabel(props.label)
		const labelClass = ['label', `is-${effectiveTone}`]
			.concat(isDisabled ? ['is-disabled'] : [])
			.concat(optionLabel.hasLabel ? [] : ['is-unlabelled'])
			.join(' ')
		const ringClass = ['ring'].concat(effectiveChecked ? ['is-checked'] : []).join(' ')
		const ariaLabel = host.current?.getAttribute('aria-label') || undefined

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<label class={labelClass} part="base">
					<input
						type="radio"
						checked={effectiveChecked}
						disabled={isDisabled}
						value={props.value}
						aria-label={ariaLabel}
						aria-checked={effectiveChecked ? 'true' : 'false'}
						onchange={(changeEvent: Event) => {
							changeEvent.stopPropagation()
							if (isDisabled) return
							if (!radioGroup.inGroup) setOwnChecked(true)
							props.select({ value: props.value })
						}}
					/>
					<span class={ringClass} part="control" aria-hidden="true">
						<span class="dot" part="dot"></span>
					</span>
					<span class="label-text" part="label">
						<slot ref={optionLabel.slotRef} onslotchange={optionLabel.syncSlot}>{props.label}</slot>
					</span>
				</label>
			</host>
		)
	},
	{
		props: {
			isChecked: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			value: String,
			label: String,
			select: event<{ value?: string }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-radio', ZRadio)
