import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import { resolveControlDisabled, useGroupContext } from '../shared/group-context'
import { hasSlottedContent } from '../shared/slot'
import { c, css, event, useEffect, useHost, useProp, useRef, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-slider, a range control built on a native input[type=range] so keyboard
 * and a11y come for free, then fully restyled: hairline track, accent-filled
 * progress, and a solid accent thumb. The filled portion is driven by a
 * --fill custom property computed from the current value.
 *
 * Visible field labels and custom header content belong to z-field (Rules 2,
 * 13). z-slider owns its value presentation (`does-show-value`, `value-prefix`,
 * `value-suffix`, and the `value` slot at the inline end of the track row,
 * Rules 16, 26), thumb double-click reset (`can-reset`), and a public
 * `reset()` method a header button can call.
 */
const styles = css`
	:host {
		display: block;
		width: 100%;
		--tone: var(--accent-primary);
	}

	.track-row {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		width: 100%;
		min-width: 0;
	}

	.value {
		flex-shrink: 0;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		font-variant-numeric: tabular-nums;
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
		padding: var(--space-0-5) var(--space-2);
		border-radius: var(--radius-full);
		line-height: var(--line-height-snug);
		white-space: nowrap;
	}

	.value[hidden] {
		display: none;
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-disabled]) {
		opacity: 0.5;
		pointer-events: none;
	}

	input {
		flex: 1 1 auto;
		min-width: 0;
		appearance: none;
		width: 100%;
		height: var(--z-slider-thumb-size, 1rem);
		margin: 0;
		background: transparent;
		cursor: pointer;
	}

	/* WebKit track */
	input::-webkit-slider-runnable-track {
		height: var(--z-slider-track-height, 4px);
		border-radius: var(--radius-full);
		background: linear-gradient(
			to right,
			var(--tone) 0%,
			var(--tone) var(--fill, 0%),
			var(--z-slider-track-bg, var(--border-default)) var(--fill, 0%),
			var(--z-slider-track-bg, var(--border-default)) 100%
		);
	}
	input:dir(rtl)::-webkit-slider-runnable-track {
		background: linear-gradient(
			to left,
			var(--tone) 0%,
			var(--tone) var(--fill, 0%),
			var(--z-slider-track-bg, var(--border-default)) var(--fill, 0%),
			var(--z-slider-track-bg, var(--border-default)) 100%
		);
	}

	/* Firefox track + progress */
	input::-moz-range-track {
		height: var(--z-slider-track-height, 4px);
		border-radius: var(--radius-full);
		background: var(--z-slider-track-bg, var(--border-default));
	}
	input::-moz-range-progress {
		height: var(--z-slider-track-height, 4px);
		border-radius: var(--radius-full);
		background: var(--tone);
	}

	input::-webkit-slider-thumb {
		appearance: none;
		width: var(--z-slider-thumb-size, 1rem);
		height: var(--z-slider-thumb-size, 1rem);
		margin-top: calc((var(--z-slider-track-height, 4px) - var(--z-slider-thumb-size, 1rem)) / 2);
		border-radius: var(--radius-full);
		background: var(--tone);
		border: 2px solid var(--surface-page);
		transition: transform var(--motion-instant) var(--ease-enter);
	}
	input::-webkit-slider-thumb:active {
		transform: scale(1.15);
	}

	/* Firefox thumb */
	input::-moz-range-thumb {
		width: var(--z-slider-thumb-size, 1rem);
		height: var(--z-slider-thumb-size, 1rem);
		border-radius: var(--radius-full);
		background: var(--tone);
		border: 2px solid var(--surface-page);
	}

	input:focus-visible::-webkit-slider-thumb {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
	input:focus-visible::-moz-range-thumb {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
`

const SLIDER_RESET = Symbol.for('zest/slider/reset')

export const ZSlider = c(
	(props) => {
		const host = useHost() as unknown as { current: HTMLElement & { [SLIDER_RESET]?: () => void } }
		const [value, setValue] = useProp<number>('value')
		const inputRef = useRef<HTMLInputElement>()
		const valueSlotRef = useRef<HTMLSlotElement>()
		const [hasSlottedValue, setHasSlottedValue] = useState(false)
		const defaultValue = useRef(value)
		// Where the thumb sat before the current click sequence began. A first click
		// on the track moves the thumb under the pointer, so the second click of a
		// double click would otherwise always look like it landed on the thumb.
		const press = useRef({ at: 0, fill: 0 })
		const inherited = useGroupContext()

		const min = props.min ?? 0
		const max = props.max ?? 100
		const current = Math.min(max, Math.max(min, value ?? min))
		// A range always has a value, so it always submits one, as native does.
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: String(current),
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: inputRef,
			onReset: () => setValue(defaultValue.current),
			onRestore: (state) => { if (typeof state === 'string' && state !== '') setValue(Number(state)) }
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isDisabled,
			isInvalid,
			isUserInvalid,
			validationMessage
		})
		const fill = max > min ? ((current - min) / (max - min)) * 100 : 0

		// Restore the value the slider started with, announcing it like a drag would.
		const resetToDefault = () => {
			if (isDisabled) return
			const original = Math.min(max, Math.max(min, defaultValue.current ?? min))
			if (original === current) return
			setValue(original)
			props.input({ value: original })
			props.change({ value: original })
		}
		host.current[SLIDER_RESET] = resetToDefault
		useEffect(() => () => { delete host.current[SLIDER_RESET] }, [])

		// The native range has no thumb element to listen on, so a double click
		// counts when it lands within reach of where the thumb is drawn.
		const rememberThumb = (e: PointerEvent) => {
			const isNewSequence = e.timeStamp - press.current.at > 600
			press.current = { at: e.timeStamp, fill: isNewSequence ? fill : press.current.fill }
		}
		const resetFromThumb = (e: MouseEvent) => {
			if (!props.canReset) return
			const input = e.currentTarget as HTMLInputElement
			const thumb = 16
			const center = thumb / 2 + ((input.clientWidth - thumb) * press.current.fill) / 100
			if (Math.abs(e.offsetX - center) <= thumb) resetToDefault()
		}

		const syncValueSlot = () => {
			const next = hasSlottedContent(valueSlotRef.current)
			setHasSlottedValue((prev) => (prev === next ? prev : next))
		}
		useEffect(syncValueSlot, [])

		const formattedValue = `${props.valuePrefix ?? ''}${current}${props.valueSuffix ?? ''}`
		const hasAffix = Boolean(props.valuePrefix || props.valueSuffix)
		const showValue = Boolean(props.doesShowValue) || hasSlottedValue

		return (
			<host shadowDom={{ delegatesFocus: true }} style={{ '--fill': `${fill}%` }}>
				<div class="track-row" part="base">
					<input
						ref={inputRef}
						part="control"
						type="range"
						min={min}
						max={max}
						step={props.step ?? 1}
						value={current}
						disabled={isDisabled}
						aria-label={accessibleName}
						aria-valuetext={hasAffix ? formattedValue : undefined}
						aria-describedby={describedBy(descriptionText, errorText)}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						onpointerdown={props.canReset ? rememberThumb : undefined}
						ondblclick={props.canReset ? resetFromThumb : undefined}
						oninput={(e: any) => {
							e.stopPropagation()
							const next = Number(e.target.value)
							setValue(next)
							props.input({ value: next })
						}}
						onchange={(e: any) => {
							e.stopPropagation()
							props.change({ value: Number(e.target.value) })
						}}
					/>
					<span class="value" part="value" hidden={!showValue}>
						<slot ref={valueSlotRef} name="value" onslotchange={syncValueSlot}>
							{formattedValue}
						</slot>
					</span>
				</div>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...customValidityProp,
			value: { type: Number, reflect: true },
			min: { type: Number, reflect: true },
			max: { type: Number, reflect: true },
			step: { type: Number, reflect: true },
			name: { type: String, reflect: true },
			doesShowValue: { type: Boolean, reflect: true },
			canReset: { type: Boolean, reflect: true },
			valuePrefix: String,
			valueSuffix: String,
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			input: event<{ value: number }>({ bubbles: true, composed: true }),
			change: event<{ value: number }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

if (!Object.getOwnPropertyDescriptor(ZSlider.prototype, 'reset')) {
	Object.defineProperty(ZSlider.prototype, 'reset', {
		value(this: HTMLElement & { [SLIDER_RESET]?: () => void }) {
			this[SLIDER_RESET]?.()
		},
		configurable: true
	})
}

enableFieldLink(ZSlider)
defineFormElement('z-slider', ZSlider)
