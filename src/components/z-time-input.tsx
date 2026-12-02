import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import type { ValidityFlagsT } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { floatingSurfaceStyles } from '../shared/overlay-styles'
import { applyPosition, autoUpdate, computePosition, hideFloating, showFloating } from '../shared/overlay'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { buildTimeOptions, formatDisplayTime, minutesToIsoTime, parseTimeToMinutes, stepIsoTime } from '../shared/time-utils'
import { c, css, event, useEffect, useHost, useProp, useRef, useState } from 'atomico'

/*
 * z-time-input, a form-associated time picker matching z-date-input.
 * Stores canonical 24-hour ISO time ("HH:MM"), displays 12h or 24h via
 * `hour-format`, supports `min`, `max`, `step` (minutes), ArrowUp/Down
 * stepping, and a top-layer popover time list.
 */
const styles = css`
	:host {
		display: inline-block;
		width: fit-content;
		max-width: 100%;
		--tone: var(--accent-primary);
	}
	:host([is-full-width]) { display: block; width: 100%; }
	:host([is-hidden]) { display: none; }
	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }

	.row {
		display: flex;
		align-items: stretch;
		box-sizing: border-box;
		width: 100%;
		background: var(--z-time-input-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-time-input-border-color, var(--border-default));
		border-radius: var(--z-time-input-radius, var(--radius-md));
		color: var(--text-primary);
		overflow: hidden;
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}
	.row.is-xs { height: var(--control-height-xs); border-radius: var(--z-time-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.row.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.row.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.row.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.row.is-filled { background: var(--z-time-input-bg, var(--surface-subtle)); border-color: var(--z-time-input-border-color, transparent); }
	.row.is-subtle { background: var(--z-time-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-time-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.row.is-ghost { border-color: transparent; background: transparent; }
	.row:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.row:focus-within, .row.is-open { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); }
	.row:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }
	.row.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.row.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }

	input {
		flex: 1 1 0;
		min-width: 7ch;
		box-sizing: border-box;
		padding-block: 0;
		padding-inline: var(--space-3);
		background: transparent;
		border: 0;
		outline: none;
		color: inherit;
		font: inherit;
		font-variant-numeric: tabular-nums;
	}
	input::placeholder { color: var(--text-secondary); }

	.trigger {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding-inline: var(--space-2-5);
		border: 0;
		border-inline-start: var(--control-border-width) solid var(--border-default);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
	}
	.trigger:hover { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 5%, transparent); }
	.trigger:focus-visible { outline: 2px solid var(--border-focus); outline-offset: -2px; }
	.trigger svg { width: 1rem; height: 1rem; stroke: currentColor; stroke-width: var(--icon-stroke-width); stroke-linecap: round; stroke-linejoin: round; fill: none; }

	.panel {
		min-width: 9rem;
		max-height: 15rem;
		overflow-y: auto;
		padding: var(--space-1-5);
	}
	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}
	.slot-opt {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-1-5) var(--space-2-5);
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-primary);
		font: inherit;
		font-size: var(--font-size-sm);
		font-variant-numeric: tabular-nums;
		text-align: start;
		cursor: pointer;
	}
	.slot-opt:hover { background: color-mix(in oklch, var(--tone) 12%, transparent); color: var(--tone); }
	.slot-opt.is-selected { background: color-mix(in oklch, var(--tone) 16%, transparent); color: var(--tone); font-weight: var(--font-weight-semibold); }
`

const resolveSizeClass = (size: ControlSizeT): string =>
	size === 'xs' ? 'is-xs' : size === 'sm' ? 'is-sm' : size === 'lg' ? 'is-lg' : 'is-md'

export const ZTimeInput = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const inputRef = useRef<HTMLInputElement>()
		const panelRef = useRef<HTMLDivElement>()
		const [value, setValue] = useProp<string>('value')
		const defaultValue = useRef(value ?? '')
		const hourFormat = (props.hourFormat === '12' ? '12' : '24') as '12' | '24'
		const stepMinutes = typeof props.step === 'number' && props.step > 0 ? props.step : 15
		const [draft, setDraft] = useState(value ? formatDisplayTime(value, hourFormat) : '')
		const [isEditing, setIsEditing] = useState(false)
		const [isOpen, setIsOpen] = useState(false)

		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)

		useEffect(() => {
			if (!isEditing) setDraft(value ? formatDisplayTime(value, hourFormat) : '')
		}, [value, hourFormat, isEditing])

		const computeValidity = (): { flags: ValidityFlagsT; message?: string } => {
			if (props.isReadOnly) return { flags: {} }
			if (!value) {
				if (draft.trim()) return { flags: { badInput: true }, message: t('enterATime') }
				if (props.isRequired) return { flags: { valueMissing: true }, message: t('enterATime') }
				return { flags: {} }
			}
			const mins = parseTimeToMinutes(value)
			if (mins === null) return { flags: { badInput: true }, message: t('enterATime') }
			const minMins = parseTimeToMinutes(props.min)
			const maxMins = parseTimeToMinutes(props.max)
			if (minMins !== null && mins < minMins) {
				return { flags: { rangeUnderflow: true }, message: t('timeOnOrAfter', { min: formatDisplayTime(props.min!, hourFormat) }) }
			}
			if (maxMins !== null && mins > maxMins) {
				return { flags: { rangeOverflow: true }, message: t('timeOnOrBefore', { max: formatDisplayTime(props.max!, hourFormat) }) }
			}
			return { flags: {} }
		}

		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: value ?? '',
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: inputRef,
			validity: computeValidity(),
			onReset: () => {
				setValue(defaultValue.current)
				setDraft(defaultValue.current ? formatDisplayTime(defaultValue.current, hourFormat) : '')
			},
			onRestore: (state) => {
				if (typeof state === 'string') setValue(state)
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
			if (!isOpen) return
			const onDown = (e: Event) => {
				if (!e.composedPath().includes(host.current as EventTarget)) setIsOpen(false)
			}
			document.addEventListener('pointerdown', onDown)
			return () => document.removeEventListener('pointerdown', onDown)
		}, [isOpen])

		useEffect(() => {
			const panel = panelRef.current
			if (!panel) return
			if (!isOpen) { hideFloating(panel); return }
			showFloating(panel)
			const cleanup = autoUpdate(host.current, panel, () => {
				applyPosition(panel, computePosition(host.current, panel, { placement: 'bottom-start', offset: 6, padding: 8 }))
			})
			return () => { cleanup(); hideFloating(panel) }
		}, [isOpen])

		const commitValue = (nextIso: string, fireChange = true) => {
			setValue(nextIso)
			setDraft(nextIso ? formatDisplayTime(nextIso, hourFormat) : '')
			props.input({ value: nextIso })
			if (fireChange) props.change({ value: nextIso })
		}

		const onInputText = (text: string) => {
			setDraft(text)
			if (!text.trim()) {
				setValue('')
				props.input({ value: '' })
				return
			}
			const parsed = parseTimeToMinutes(text)
			if (parsed !== null) {
				const iso = minutesToIsoTime(parsed)
				setValue(iso)
				props.input({ value: iso })
			}
		}

		const onBlur = () => {
			setIsEditing(false)
			if (!draft.trim()) {
				if (value) commitValue('', true)
				return
			}
			const parsed = parseTimeToMinutes(draft)
			if (parsed !== null) {
				const iso = minutesToIsoTime(parsed)
				commitValue(iso, true)
			}
		}

		const onKeyDown = (e: KeyboardEvent) => {
			if (isDisabled || props.isReadOnly) return
			if (e.key === 'Escape' && isOpen) {
				e.preventDefault()
				setIsOpen(false)
				return
			}
			if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
				e.preventDefault()
				const next = stepIsoTime(value, e.key === 'ArrowUp' ? stepMinutes : -stepMinutes, props.min, props.max)
				commitValue(next, true)
				return
			}
			if (e.key === 'Enter') {
				const parsed = parseTimeToMinutes(draft)
				if (parsed !== null) commitValue(minutesToIsoTime(parsed), true)
			}
		}

		const options = buildTimeOptions(stepMinutes, props.min, props.max)
		const rowClass = ['row', resolveSizeClass(effectiveSize)]
			.concat(props.kind && props.kind !== 'outline' ? [`is-${props.kind}`] : [])
			.concat(isOpen ? ['is-open'] : [])
			.concat(isUserInvalid ? ['is-invalid'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.join(' ')

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<div part="base" class={rowClass}>
					<input
						ref={inputRef}
						part="control"
						type="text"
						inputmode="numeric"
						value={draft}
						placeholder={props.placeholder || (hourFormat === '12' ? '09:00 AM' : '09:00')}
						disabled={isDisabled}
						readonly={props.isReadOnly}
						aria-label={accessibleName}
						aria-required={props.isRequired ? 'true' : undefined}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						aria-describedby={describedBy(descriptionText, errorText)}
						onfocus={() => setIsEditing(true)}
						onblur={onBlur}
						oninput={(e: Event) => onInputText((e.target as HTMLInputElement).value)}
						onkeydown={onKeyDown}
					/>
					<button
						type="button"
						part="trigger"
						class="trigger"
						disabled={isDisabled || props.isReadOnly}
						aria-label={t('options')}
						aria-expanded={isOpen ? 'true' : 'false'}
						onclick={() => setIsOpen(!isOpen)}
					>
						<svg part="icon" viewBox="0 0 24 24" aria-hidden="true">
							<circle cx="12" cy="12" r="9" />
							<polyline points="12 7 12 12 15.5 14" />
						</svg>
					</button>
				</div>
				<div ref={panelRef} part="panel" class="surface panel" popover="manual" role="listbox" aria-label={accessibleName || t('options')}>
					{options.map((iso) => (
						<button
							key={iso}
							type="button"
							part="option"
							role="option"
							aria-selected={value === iso ? 'true' : 'false'}
							class={value === iso ? 'slot-opt is-selected' : 'slot-opt'}
							onclick={() => {
								commitValue(iso, true)
								setIsOpen(false)
								inputRef.current?.focus()
							}}
						>
							{formatDisplayTime(iso, hourFormat)}
						</button>
					))}
				</div>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...customValidityProp,
			value: { type: String, reflect: true },
			name: { type: String, reflect: true },
			min: { type: String, reflect: true },
			max: { type: String, reflect: true },
			step: { type: Number, reflect: true },
			hourFormat: { type: oneOf('12', '24'), reflect: true },
			placeholder: String,
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			kind: { type: oneOf('outline', 'filled', 'subtle', 'ghost'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadOnly: { type: Boolean, reflect: true },
			isFullWidth: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			input: event<{ value: string }>({ bubbles: true, composed: true }),
			change: event<{ value: string }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, floatingSurfaceStyles, styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZTimeInput)
defineFormElement('z-time-input', ZTimeInput)
