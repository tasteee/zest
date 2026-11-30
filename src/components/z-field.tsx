import { c, css, useEffect, useHost, useRef, useState } from 'atomico'
import { defineElement } from '../shared/define-element'
import {
	activateFieldControl,
	FIELD_STATE_CHANGE_EVENT,
	readFieldControlState,
	resolveFieldControl
} from '../shared/field-link'
import type { FieldControlStateT, FieldLinkedControlT } from '../shared/field-link'
import { interactionStyles } from '../shared/interaction-styles'
import { hasSlottedContent, readSlottedText } from '../shared/slot'

/*
 * z-field, the standard visible label, guidance, and validation-message
 * treatment for a single form control (Rules 1-13, 18, 19, 21, 26, 27).
 *
 * A field composes. A control operates.
 *   - z-field owns visible field labeling, label-row slots (`start`, `center`,
 *     `end`), help guidance (`description` prop / `below` slot), and
 *     validation-message presentation (plus optional validity-gated
 *     `error-action` follow-up).
 *   - z-field communicates with its single slotted control exclusively through
 *     the public field-link contract (`src/shared/field-link.ts`): it never
 *     writes into child props and never queries another element's shadow root.
 *   - Required, disabled, read-only, size, and validity come from the control.
 *     z-field reads them and subscribes to `statechange`.
 *
 * It is also what makes a row of mixed controls line up. Put any control in a
 * z-field and it resolves to the same three bands: label, gap, control, with
 * the control band sized to the control's own `size` token.
 */
const styles = css`
	:host {
		display: block;
		width: 100%;
		--field-control-height: var(--control-height-md);
	}

	.field.size-xs { --field-control-height: var(--control-height-xs); }
	.field.size-sm { --field-control-height: var(--control-height-sm); }
	.field.size-md { --field-control-height: var(--control-height-md); }
	.field.size-lg { --field-control-height: var(--control-height-lg); }

	/* minmax(0, 1fr) rather than the implicit auto track: an auto track is
	   floored at its content's min-content width, so a field in a narrow
	   container (a grid cell, a split pane) grew past it and overlapped its
	   neighbour instead of letting the control shrink. */
	.field { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--z-field-gap, var(--field-gap)); }

	/* Labels stay in normal flow and align with the control's outer edge. This
	   works on every surface and for every control shape without painting a
	   theme-dependent patch or shadow over a border. The fixed height keeps
	   mixed rows aligned even when a theme uses different font metrics. */
	.header { display: flex; align-items: center; gap: var(--space-2); height: var(--field-label-height); min-width: 0; }
	.header[hidden] { display: none; }

	.slot-start, .slot-center, .slot-end { display: inline-flex; align-items: center; gap: var(--space-2); min-width: 0; max-height: 100%; }
	.slot-start, .slot-end { flex-shrink: 0; }
	.slot-center { flex: 1 1 auto; }
	.slot-end { margin-inline-start: auto; }
	.slot-start[hidden], .slot-center[hidden], .slot-end[hidden] { display: none; }

	.label { min-width: 0; color: var(--z-field-label-color, var(--text-primary)); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); line-height: var(--line-height-tight); letter-spacing: normal; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; user-select: none; -webkit-user-select: none; }
	.required { color: var(--status-danger); }

	/* The band. Whatever is slotted sits vertically centred in a row of the
	   control height, which is what lets a switch and a select agree. */
	.control { display: flex; align-items: center; min-width: 0; min-height: var(--field-control-height); }

	/* The slotted control is a flex item, so its automatic minimum size is its
	   own min-content — the last place the field could still be forced wider
	   than the space it was given. Controls set min-width: 0 on their inner
	   input already; this carries that the rest of the way out. */
	.control ::slotted(*) { min-width: 0; max-width: 100%; }

	.description, .error { font-size: var(--font-size-sm); line-height: var(--line-height-snug); }
	.description { color: var(--text-secondary); }
	.description ::slotted(*) { color: var(--text-secondary); }
	.description[hidden] { display: none; }

	.error { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-1-5); color: var(--status-danger); }
	.error[hidden] { display: none; }
	.error-action { display: inline-flex; align-items: baseline; gap: var(--space-1-5); }
	.error-action[hidden] { display: none; }

	/* Horizontal puts the label in its own column left of the control. The
	   label band takes the control's height so the text centres on it, and
	   the error and description line up under the control. */
	:host([is-horizontal]) .field { grid-template-columns: max-content minmax(0, 1fr); column-gap: var(--space-4); align-items: start; }
	:host([is-horizontal]) .header { grid-column: 1; grid-row: 1; height: var(--field-control-height); }
	:host([is-horizontal]) .control { grid-column: 2; grid-row: 1; justify-content: flex-end; }
	:host([is-horizontal][is-start]) .control { justify-content: flex-start; }
	:host([is-space-between]) .control { justify-content: flex-end; }
	:host([is-horizontal]) .error, :host([is-horizontal]) .description { grid-column: 2; }

	.is-visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
`

export const ZField = c(
	(props) => {
		const host = useHost()
		const slotRef = useRef<HTMLSlotElement>()
		const startSlotRef = useRef<HTMLSlotElement>()
		const centerSlotRef = useRef<HTMLSlotElement>()
		const endSlotRef = useRef<HTMLSlotElement>()
		const belowSlotRef = useRef<HTMLSlotElement>()
		const errorActionSlotRef = useRef<HTMLSlotElement>()
		const controlRef = useRef<FieldLinkedControlT | null>(null)
		const stateListenerRef = useRef<{ control: FieldLinkedControlT; listener: () => void } | null>(null)

		const [hasStart, setHasStart] = useState(false)
		const [hasCenter, setHasCenter] = useState(false)
		const [hasEnd, setHasEnd] = useState(false)
		const [hasBelow, setHasBelow] = useState(false)
		const [hasErrorAction, setHasErrorAction] = useState(false)
		const [controlState, setControlState] = useState<FieldControlStateT | null>(null)

		const detachControl = () => {
			if (stateListenerRef.current) {
				stateListenerRef.current.control.removeEventListener(FIELD_STATE_CHANGE_EVENT, stateListenerRef.current.listener)
				stateListenerRef.current = null
			}
			if (controlRef.current) {
				controlRef.current.unlinkField()
				controlRef.current = null
			}
		}

		const syncLink = () => {
			const slot = slotRef.current
			if (!slot) return
			const assigned = slot.assignedElements({ flatten: true })
			const nextControl = resolveFieldControl(host.current, assigned)

			if (controlRef.current && controlRef.current !== nextControl) {
				detachControl()
			}

			if (!nextControl) {
				setControlState(null)
				return
			}

			if (controlRef.current !== nextControl) {
				controlRef.current = nextControl
				const onStateChange = () => setControlState(readFieldControlState(nextControl))
				nextControl.addEventListener(FIELD_STATE_CHANGE_EVENT, onStateChange)
				stateListenerRef.current = { control: nextControl, listener: onStateChange }
			}

			// Rule 26 (C2): `below` overrides the `description` prop shorthand.
			const descriptionText = readSlottedText(belowSlotRef.current) || props.description
			nextControl.linkField({ labelText: props.label, descriptionText })
			setControlState(readFieldControlState(nextControl))
		}

		const syncSlotPresence = () => {
			const nextStart = hasSlottedContent(startSlotRef.current)
			const nextCenter = hasSlottedContent(centerSlotRef.current)
			const nextEnd = hasSlottedContent(endSlotRef.current)
			const nextBelow = hasSlottedContent(belowSlotRef.current)
			const nextErrorAction = hasSlottedContent(errorActionSlotRef.current)
			setHasStart((prev) => (prev === nextStart ? prev : nextStart))
			setHasCenter((prev) => (prev === nextCenter ? prev : nextCenter))
			setHasEnd((prev) => (prev === nextEnd ? prev : nextEnd))
			setHasBelow((prev) => (prev === nextBelow ? prev : nextBelow))
			setHasErrorAction((prev) => (prev === nextErrorAction ? prev : nextErrorAction))
		}

		useEffect(() => {
			syncSlotPresence()
			syncLink()
		}, [props.label, props.description, hasBelow])

		useEffect(() => () => detachControl(), [])

		const activateControl = () => {
			if (controlRef.current) activateFieldControl(controlRef.current)
		}

		const size = controlState?.size ?? 'md'
		const isRequired = Boolean(controlState?.isRequired)
		const errorMessage = controlState?.isUserInvalid ? controlState.validationMessage : ''
		const showError = Boolean(errorMessage)
		const hasLabelRowSlots = hasStart || hasCenter || hasEnd
		const shouldReserveLabel = !props.label && !hasLabelRowSlots && props.isLabelReserved
		const showHeader = Boolean(props.label) || hasLabelRowSlots || shouldReserveLabel
		// Rule 27 (C7): with `is-label-hidden`, only the label text hides;
		// label-row slots stay visible. Hide the whole row only when no label-row slots exist.
		const hideHeaderRow = Boolean(props.isLabelHidden) && !hasLabelRowSlots
		const hideLabelOnly = Boolean(props.isLabelHidden) && hasLabelRowSlots

		return (
			<host shadowDom>
				<div class={`field size-${size}`} part="base">
					<div
						class={hideHeaderRow ? 'header is-visually-hidden' : 'header'}
						part="header"
						hidden={!showHeader}
						aria-hidden={shouldReserveLabel ? 'true' : undefined}
					>
						<span class="slot-start" hidden={!hasStart}>
							<slot ref={startSlotRef} name="start" onslotchange={syncSlotPresence} />
						</span>
						{props.label && (
							<span class={hideLabelOnly ? 'label is-visually-hidden' : 'label'} part="label" onclick={activateControl}>
								{props.label}
								{isRequired && <span class="required" aria-hidden="true"> *</span>}
							</span>
						)}
						<span class="slot-center" hidden={!hasCenter}>
							<slot ref={centerSlotRef} name="center" onslotchange={syncSlotPresence} />
						</span>
						<span class="slot-end" hidden={!hasEnd}>
							<slot ref={endSlotRef} name="end" onslotchange={syncSlotPresence} />
						</span>
					</div>
					<div class="control" part="control">
						<slot ref={slotRef} onslotchange={syncLink} />
					</div>
					<div class="error" part="error" aria-live="polite" hidden={!showError}>
						<span class="error-message">{errorMessage}</span>
						<span class="error-action" hidden={!hasErrorAction}>
							<slot ref={errorActionSlotRef} name="error-action" onslotchange={syncSlotPresence} />
						</span>
					</div>
					<div class="description" part="description" hidden={showError || (!props.description && !hasBelow)}>
						<slot
							ref={belowSlotRef}
							name="below"
							onslotchange={() => {
								syncSlotPresence()
								syncLink()
							}}
						>
							{props.description}
						</slot>
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			label: String,
			description: String,
			isLabelHidden: { type: Boolean, reflect: true },
			isLabelReserved: { type: Boolean, reflect: true },
			isHorizontal: { type: Boolean, reflect: true },
			isSpaceBetween: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-field', ZField)
