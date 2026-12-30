import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { hasSlottedContent } from '../shared/slot'
import { c, css, event, useEffect, useProp, useRef, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'

/*
 * z-input, single-line text field. Transparent fill, hairline border that
 * lifts to the accent on focus (theme primary by default, with explicit
 * `dom` and `sub` accents). Optional `start` and `end` slots inside the border
 * for icons or adornments (Rules 26, 27). No shadows.
 *
 * Form-associated: the host carries `name`, submits `value`, mirrors the
 * inner input's validity, resets to its initial value, and Enter submits the
 * owning form. See ../shared/form-control.ts.
 */
const styles = css`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host {
		display: inline-flex;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-inline]) {
		width: auto;
	}

	.field {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2-5);
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
		background: var(--z-input-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-input-border-color, var(--border-default));
		border-radius: var(--z-input-radius, var(--radius-md));
		color: var(--text-primary);
		font-family: inherit;
		cursor: text;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) .field {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) .field {
		--tone: var(--accent-tertiary);
	}

	/* sizes */
	.field.is-xs {
		height: var(--control-height-xs);
		padding-inline: var(--z-input-padding-inline, var(--space-2));
		border-radius: var(--z-input-radius, var(--radius-sm));
		font-size: var(--font-size-xs);
	}
	.field.is-sm {
		height: var(--control-height-sm);
		padding-inline: var(--z-input-padding-inline, var(--space-2-5));
		font-size: var(--font-size-sm);
	}
	.field.is-md {
		height: var(--control-height-md);
		padding-inline: var(--z-input-padding-inline, var(--space-3));
		font-size: var(--font-size-sm);
	}
	.field.is-lg {
		height: var(--control-height-lg);
		padding-inline: var(--z-input-padding-inline, var(--space-3-5));
		font-size: var(--font-size-md);
	}

	.field.is-filled {
		background: var(--z-input-bg, var(--surface-subtle));
		border-color: var(--z-input-border-color, transparent);
	}

	.field.is-subtle {
		background: var(--z-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
	}

	.field.is-ghost {
		border-color: transparent;
		background: transparent;
	}

	.field:hover {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.field.is-filled:hover {
		background: var(--surface-strong);
		border-color: transparent;
	}

	.field.is-subtle:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		border-color: var(--border-default);
	}

	.field.is-focused {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
	}

	.field.is-filled.is-focused {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.field.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.field.is-ghost.is-focused,
	.field.is-ghost:active {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-invalid:not(.is-ghost) {
		border-color: var(--status-danger);
		--tone: var(--status-danger);
	}

	.field.is-ghost.is-invalid {
		--tone: var(--status-danger);
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	input {
		flex: 1 1 auto;
		min-width: 0;
		height: 100%;
		appearance: none;
		background: transparent;
		border: none;
		outline: none;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		line-height: var(--line-height-none);
		padding: 0;
	}

	input::placeholder {
		color: var(--text-secondary);
		user-select: none;
		-webkit-user-select: none;
	}

	/* kill the ugly native number spinners / search clear */
	input::-webkit-outer-spin-button,
	input::-webkit-inner-spin-button {
		appearance: none;
		margin: 0;
	}
	input[type='search']::-webkit-search-cancel-button {
		appearance: none;
	}

	.adornment {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		max-height: 100%;
		overflow: hidden;
		color: var(--text-secondary);
		flex-shrink: 0;
		cursor: default;
	}

	.adornment[hidden] {
		display: none;
	}

	.field.is-focused .adornment {
		color: var(--tone);
	}

	::slotted(svg) {
		width: 1.125em;
		height: 1.125em;
	}

	.action-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
		transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}

	.action-btn:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.action-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
	}

	.action-btn svg {
		width: 0.9375rem;
		height: 0.9375rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.count {
		font-size: var(--font-size-xs);
		font-variant-numeric: tabular-nums;
		color: var(--text-secondary);
		flex-shrink: 0;
		user-select: none;
	}
`

const resolveSizeClass = (size: ControlSizeT): string => {
	if (size === 'xs') return 'is-xs'
	if (size === 'sm') return 'is-sm'
	if (size === 'lg') return 'is-lg'
	return 'is-md'
}

export const ZInput = c(
	(props) => {
		const t = useLocale()
		const fieldRef = useRef<HTMLDivElement>()
		const inputRef = useRef<HTMLInputElement>()
		const startSlotRef = useRef<HTMLSlotElement>()
		const endSlotRef = useRef<HTMLSlotElement>()
		const [value, setValue] = useProp<string>('value')
		const defaultValue = useRef(value ?? '')
		const committedValue = useRef(value ?? '')
		const skipBlurCommit = useRef(false)
		const [isFocused, setIsFocused] = useState(false)
		const [isRevealed, setIsRevealed] = useState(false)
		const [hasStart, setHasStart] = useState(false)
		const [hasEnd, setHasEnd] = useState(false)
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		const { internals, isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: value ?? '',
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			isReadOnly: props.isReadOnly,
			control: inputRef,
			submitsOnEnter: true,
			onReset: () => setValue(defaultValue.current),
			onRestore: (state) => { if (typeof state === 'string') setValue(state) }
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

		const syncSlots = () => {
			const nextStart = hasSlottedContent(startSlotRef.current)
			const nextEnd = hasSlottedContent(endSlotRef.current)
			setHasStart((prev) => (prev === nextStart ? prev : nextStart))
			setHasEnd((prev) => (prev === nextEnd ? prev : nextEnd))
		}

		useEffect(syncSlots, [])

		useEffect(() => {
			const states = internals?.states
			if (!states) return
			if (isFocused) states.add('focused')
			else states.delete('focused')
		}, [internals, isFocused])

		// Clicking empty padding inside the border focuses the input; clicking
		// slotted content does not (Rule 27).
		const handleFieldPointerDown = (pointerEvent: PointerEvent) => {
			if (pointerEvent.target !== fieldRef.current) return
			pointerEvent.preventDefault()
			inputRef.current?.focus()
		}

		const fieldClass = ['field', resolveSizeClass(effectiveSize)]
			.concat(props.kind && props.kind !== 'outline' ? [`is-${props.kind}`] : [])
			.concat(isFocused ? ['is-focused'] : [])
			.concat(isUserInvalid ? ['is-invalid'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.join(' ')

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<div ref={fieldRef} part="base" class={fieldClass} onpointerdown={handleFieldPointerDown}>
					<span class="adornment" hidden={!hasStart} inert={isDisabled || undefined}>
						<slot ref={startSlotRef} name="start" onslotchange={syncSlots} />
					</span>
					<input
						ref={inputRef}
						part="control"
						type={props.type === 'password' && props.canReveal && isRevealed ? 'text' : (props.type || 'text')}
						value={value ?? ''}
						placeholder={props.placeholder}
						maxlength={props.maxlength}
						disabled={isDisabled}
						readonly={props.isReadOnly ? true : undefined}
						required={props.isRequired}
						autocomplete={props.autocomplete as any}
						inputmode={props.inputmode}
						aria-label={accessibleName}
						aria-describedby={describedBy(descriptionText, errorText)}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						onfocus={() => { committedValue.current = value ?? ''; setIsFocused(true) }}
						onkeydown={(e: KeyboardEvent) => {
							if (e.key === 'Enter' && !e.isComposing && !isDisabled && !props.isReadOnly) {
								const next = inputRef.current?.value ?? value ?? ''
								if (next !== committedValue.current) {
									committedValue.current = next
									props.change({ value: next })
								}
								if (props.shouldBlurOnEnter) {
									skipBlurCommit.current = true
									inputRef.current?.blur()
								}
								return
							}
							if (!props.shouldBlurOnEscape || e.key !== 'Escape' || e.isComposing) return
							e.preventDefault()
							e.stopPropagation()
							skipBlurCommit.current = true
							const prev = committedValue.current
							const current = inputRef.current?.value ?? value ?? ''
							setValue(prev)
							if (inputRef.current) inputRef.current.value = prev
							if (current !== prev) props.input({ value: prev })
							inputRef.current?.blur()
						}}
						onblur={(e: Event) => {
							setIsFocused(false)
							if (skipBlurCommit.current) { skipBlurCommit.current = false; return }
							// Read the control, not the render closure: a keystroke and a blur
							// in the same task would otherwise compare against a stale value.
							const next = (e.target as HTMLInputElement).value
							if (next !== committedValue.current) { committedValue.current = next; props.change({ value: next }) }
						}}
						onchange={(e: Event) => e.stopPropagation()}
						oninput={(e: any) => {
							e.stopPropagation()
							const next = e.target.value
							setValue(next)
							props.input({ value: next })
						}}
					/>
					{props.doesShowCount && (
						<span class="count" aria-live="polite">
							{props.maxlength ? `${(value ?? '').length}/${props.maxlength}` : `${(value ?? '').length}`}
						</span>
					)}
					{props.canClear && Boolean(value) && !isDisabled && !props.isReadOnly && (
						<button
							type="button"
							part="close"
							class="action-btn"
							aria-label={t('clearInput')}
							onmousedown={(e: MouseEvent) => e.preventDefault()}
							onclick={() => {
								setValue('')
								committedValue.current = ''
								props.input({ value: '' })
								props.change({ value: '' })
								inputRef.current?.focus()
							}}
						>
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<line x1="18" y1="6" x2="6" y2="18" />
								<line x1="6" y1="6" x2="18" y2="18" />
							</svg>
						</button>
					)}
					{props.type === 'password' && props.canReveal && !isDisabled && (
						<button
							type="button"
							class="action-btn"
							aria-label={isRevealed ? t('hidePassword') : t('showPassword')}
							aria-pressed={isRevealed ? 'true' : 'false'}
							onmousedown={(e: MouseEvent) => e.preventDefault()}
							onclick={() => setIsRevealed(!isRevealed)}
						>
							{isRevealed ? (
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
									<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
									<line x1="1" y1="1" x2="23" y2="23" />
								</svg>
							) : (
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
									<circle cx="12" cy="12" r="3" />
								</svg>
							)}
						</button>
					)}
					<span class="adornment" hidden={!hasEnd} inert={isDisabled || undefined}>
						<slot ref={endSlotRef} name="end" onslotchange={syncSlots} />
					</span>
				</div>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...customValidityProp,
			value: { type: String, reflect: true },
			type: { type: oneOf('text', 'email', 'password', 'number', 'search', 'tel', 'url') },
			placeholder: String,
			name: { type: String, reflect: true },
			autocomplete: String,
			inputmode: String,
			maxlength: { type: Number, reflect: true },
			canClear: { type: Boolean, reflect: true },
			canReveal: { type: Boolean, reflect: true },
			doesShowCount: { type: Boolean, reflect: true },
			kind: { type: oneOf('outline', 'filled', 'subtle', 'ghost'), reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadOnly: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isInline: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			shouldBlurOnEnter: { type: Boolean, reflect: true },
			shouldBlurOnEscape: { type: Boolean, reflect: true },
			input: event<{ value: string }>({ bubbles: true, composed: true }),
			change: event<{ value: string }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZInput)
defineFormElement('z-input', ZInput)
