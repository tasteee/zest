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
import { normalizeIsoDate } from '../shared/date-utils'
import { buildTimeOptions, formatDisplayTime, minutesToIsoTime, parseTimeToMinutes, splitIsoDatetime } from '../shared/time-utils'
import './z-calendar'
import { c, css, event, useEffect, useHost, useProp, useRef, useState } from 'atomico'

/*
 * z-datetime-input, a form-associated date + time picker matching z-date-input.
 * Stores canonical ISO local date-time ("YYYY-MM-DDTHH:MM"), supports 12h/24h
 * time display, `min`/`max`, `step`, optional `timezone` indicator, and a
 * combined calendar + time popover.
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
		background: var(--z-datetime-input-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-datetime-input-border-color, var(--border-default));
		border-radius: var(--z-datetime-input-radius, var(--radius-md));
		color: var(--text-primary);
		overflow: hidden;
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}
	.row.is-xs { height: var(--control-height-xs); border-radius: var(--z-datetime-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.row.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.row.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.row.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.row.is-filled { background: var(--z-datetime-input-bg, var(--surface-subtle)); border-color: var(--z-datetime-input-border-color, transparent); }
	.row.is-subtle { background: var(--z-datetime-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-datetime-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.row.is-ghost { border-color: transparent; background: transparent; }
	.row:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.row:focus-within, .row.is-open { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); }
	.row:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }
	.row.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.row.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }

	input {
		box-sizing: border-box;
		padding-block: 0;
		padding-inline: var(--space-2-5);
		background: transparent;
		border: 0;
		outline: none;
		color: inherit;
		font: inherit;
		font-variant-numeric: tabular-nums;
	}
	input.date-part { width: 12ch; flex: 1 1 11ch; }
	input.time-part { width: 9ch; flex: 0 1 9ch; border-inline-start: var(--control-border-width) solid var(--border-default); }
	input::placeholder { color: var(--text-secondary); }

	.tz {
		display: inline-flex;
		align-items: center;
		padding-inline: var(--space-2);
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
		border-inline-start: var(--control-border-width) solid var(--border-default);
		user-select: none;
	}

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
		padding: var(--space-2-5);
	}
	.panel:popover-open {
		display: flex;
		gap: var(--space-3);
		align-items: stretch;
	}
	.time-list {
		display: flex;
		flex-direction: column;
		gap: 1px;
		max-height: 17rem;
		overflow-y: auto;
		padding-inline-start: var(--space-2);
		border-inline-start: var(--control-border-width) solid var(--border-default);
		min-width: 6.5rem;
	}
	.slot-opt {
		padding: var(--space-1) var(--space-2);
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-primary);
		font: inherit;
		font-size: var(--font-size-xs);
		font-variant-numeric: tabular-nums;
		text-align: start;
		cursor: pointer;
	}
	.slot-opt:hover { background: color-mix(in oklch, var(--tone) 12%, transparent); color: var(--tone); }
	.slot-opt.is-selected { background: color-mix(in oklch, var(--tone) 16%, transparent); color: var(--tone); font-weight: var(--font-weight-semibold); }
`

const DATE_PLACEHOLDER = 'YYYY-MM-DD'

const resolveSizeClass = (size: ControlSizeT): string =>
	size === 'xs' ? 'is-xs' : size === 'sm' ? 'is-sm' : size === 'lg' ? 'is-lg' : 'is-md'

export const ZDatetimeInput = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const dateRef = useRef<HTMLInputElement>()
		const panelRef = useRef<HTMLDivElement>()
		const [value, setValue] = useProp<string>('value')
		const defaultValue = useRef(value ?? '')
		const hourFormat = (props.hourFormat === '12' ? '12' : '24') as '12' | '24'
		const stepMinutes = typeof props.step === 'number' && props.step > 0 ? props.step : 30

		const parsed = splitIsoDatetime(value)
		const [dateDraft, setDateDraft] = useState(parsed.date)
		const [timeDraft, setTimeDraft] = useState(parsed.time ? formatDisplayTime(parsed.time, hourFormat) : '')
		const [isOpen, setIsOpen] = useState(false)

		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)

		useEffect(() => {
			const parts = splitIsoDatetime(value)
			setDateDraft(parts.date)
			setTimeDraft(parts.time ? formatDisplayTime(parts.time, hourFormat) : '')
		}, [value, hourFormat])

		const computeValidity = (): { flags: ValidityFlagsT; message?: string } => {
			if (props.isReadOnly) return { flags: {} }
			if (!value) {
				if (props.isRequired) return { flags: { valueMissing: true }, message: t('enterADate', { format: 'YYYY-MM-DD' }) }
				return { flags: {} }
			}
			const { date, time } = splitIsoDatetime(value)
			if (!normalizeIsoDate(date) || parseTimeToMinutes(time) === null) {
				return { flags: { badInput: true }, message: t('invalidValue') }
			}
			if (props.min && value < props.min) return { flags: { rangeUnderflow: true }, message: t('dateOnOrAfter', { min: props.min }) }
			if (props.max && value > props.max) return { flags: { rangeOverflow: true }, message: t('dateOnOrBefore', { max: props.max }) }
			return { flags: {} }
		}

		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: value ?? '',
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: dateRef,
			validity: computeValidity(),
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

		const commitParts = (nextDate: string, nextTime: string, fireChange = true) => {
			const cleanDate = normalizeIsoDate(nextDate) || ''
			const mins = parseTimeToMinutes(nextTime)
			const cleanTime = mins !== null ? minutesToIsoTime(mins) : ''
			const combined = cleanDate && cleanTime ? `${cleanDate}T${cleanTime}` : ''
			setValue(combined)
			const detail = { value: combined, date: cleanDate, time: cleanTime, timezone: props.timezone || undefined }
			props.input(detail)
			if (fireChange) props.change(detail)
		}

		const options = buildTimeOptions(stepMinutes)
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
						ref={dateRef}
						part="control"
						class="date-part"
						type="text"
						value={dateDraft}
						placeholder={DATE_PLACEHOLDER}
						disabled={isDisabled}
						readonly={props.isReadOnly}
						aria-label={accessibleName}
						aria-required={props.isRequired ? 'true' : undefined}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						aria-describedby={describedBy(descriptionText, errorText)}
						oninput={(e: Event) => {
							const d = (e.target as HTMLInputElement).value
							setDateDraft(d)
							if (normalizeIsoDate(d)) commitParts(d, parsed.time || '09:00', false)
						}}
						onblur={() => commitParts(dateDraft, timeDraft || parsed.time || '09:00', true)}
					/>
					<input
						class="time-part"
						type="text"
						value={timeDraft}
						placeholder={hourFormat === '12' ? '09:00 AM' : '09:00'}
						disabled={isDisabled}
						readonly={props.isReadOnly}
						aria-label={t('options')}
						oninput={(e: Event) => {
							const val = (e.target as HTMLInputElement).value
							setTimeDraft(val)
							if (parseTimeToMinutes(val) !== null && parsed.date) commitParts(parsed.date, val, false)
						}}
						onblur={() => commitParts(dateDraft || parsed.date, timeDraft, true)}
					/>
					{props.timezone && <span class="tz">{props.timezone}</span>}
					<button
						type="button"
						part="trigger"
						class="trigger"
						disabled={isDisabled || props.isReadOnly}
						aria-label={t('openCalendar')}
						aria-expanded={isOpen ? 'true' : 'false'}
						onclick={() => setIsOpen(!isOpen)}
					>
						<svg part="icon" viewBox="0 0 24 24" aria-hidden="true">
							<rect x="3" y="5" width="18" height="16" rx="2" />
							<line x1="3" y1="10" x2="21" y2="10" />
							<line x1="8" y1="3" x2="8" y2="7" />
							<line x1="16" y1="3" x2="16" y2="7" />
						</svg>
					</button>
				</div>
				<div ref={panelRef} part="panel" class="surface panel" popover="manual">
					<z-calendar
						value={parsed.date}
						min={props.min ? splitIsoDatetime(props.min).date : undefined}
						max={props.max ? splitIsoDatetime(props.max).date : undefined}
						onchange={(e: CustomEvent<{ value: string }>) => {
							const nextDate = e.detail?.value
							if (nextDate) commitParts(nextDate, parsed.time || '09:00', true)
						}}
					/>
					<div class="time-list" role="listbox" aria-label={t('options')}>
						{options.map((iso) => (
							<button
								key={iso}
								type="button"
								part="option"
								role="option"
								aria-selected={parsed.time === iso ? 'true' : 'false'}
								class={parsed.time === iso ? 'slot-opt is-selected' : 'slot-opt'}
								onclick={() => {
									const d = parsed.date || new Date().toISOString().slice(0, 10)
									commitParts(d, iso, true)
									setIsOpen(false)
								}}
							>
								{formatDisplayTime(iso, hourFormat)}
							</button>
						))}
					</div>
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
			timezone: { type: String, reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			kind: { type: oneOf('outline', 'filled', 'subtle', 'ghost'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadOnly: { type: Boolean, reflect: true },
			isFullWidth: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			input: event<{ value: string; date: string; time: string; timezone?: string }>({ bubbles: true, composed: true }),
			change: event<{ value: string; date: string; time: string; timezone?: string }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, floatingSurfaceStyles, styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZDatetimeInput)
defineFormElement('z-datetime-input', ZDatetimeInput)
