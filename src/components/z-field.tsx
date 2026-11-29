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

/*
 * z-field, the standard visible label, guidance, and validation-message
 * treatment for a single form control (Rules 1-13, 18, 19, 21).
 *
 * A field composes. A control operates.
 *   - z-field owns visible field labeling, field-header placement, help
 *     description, and validation-message presentation.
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
		--z-field-control-height: var(--control-height-md);
	}

	.field.size-xs { --z-field-control-height: var(--control-height-xs); }
	.field.size-sm { --z-field-control-height: var(--control-height-sm); }
	.field.size-md { --z-field-control-height: var(--control-height-md); }
	.field.size-lg { --z-field-control-height: var(--control-height-lg); }

	/* minmax(0, 1fr) rather than the implicit auto track: an auto track is
	   floored at its content's min-content width, so a field in a narrow
	   container (a grid cell, a split pane) grew past it and overlapped its
	   neighbour instead of letting the control shrink. */
	.field { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--field-gap); }

	/* Labels stay in normal flow and align with the control's outer edge. This
	   works on every surface and for every control shape without painting a
	   theme-dependent patch or shadow over a border. The fixed height keeps
	   mixed rows aligned even when a theme uses different font metrics. */
	.header { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); height: var(--field-label-height); min-width: 0; }
	.header[hidden] { display: none; }

	.header-extra { display: inline-flex; align-items: center; gap: var(--space-2); flex-shrink: 0; min-width: 0; }
	.header-extra[hidden] { display: none; }

	.label { color: var(--text-primary); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); line-height: var(--line-height-tight); letter-spacing: normal; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; user-select: none; -webkit-user-select: none; }
	.required { color: var(--status-danger); }

	/* The band. Whatever is slotted sits vertically centred in a row of the
	   control height, which is what lets a switch and a select agree. */
	.control { display: flex; align-items: center; min-width: 0; min-height: var(--z-field-control-height); }

	/* The slotted control is a flex item, so its automatic minimum size is its
	   own min-content — the last place the field could still be forced wider
	   than the space it was given. Controls set min-width: 0 on their inner
	   input already; this carries that the rest of the way out. */
	.control ::slotted(*) { min-width: 0; max-width: 100%; }

	.description, .error { font-size: var(--font-size-sm); line-height: var(--line-height-snug); }
	.description { color: var(--text-secondary); }
	.description ::slotted(*) { color: var(--text-secondary); }
	.error { color: var(--status-danger); }

	/* Horizontal puts the label in its own column left of the control. The
	   label band takes the control's height so the text centres on it, and
	   the error and description line up under the control. */
	:host([is-horizontal]) .field { grid-template-columns: max-content minmax(0, 1fr); column-gap: var(--space-4); align-items: start; }
	:host([is-horizontal]) .header { grid-column: 1; grid-row: 1; height: var(--z-field-control-height); }
	:host([is-horizontal]) .control { grid-column: 2; grid-row: 1; justify-content: flex-end; }
	:host([is-horizontal][is-start]) .control { justify-content: flex-start; }
	:host([is-space-between]) .control { justify-content: flex-end; }
	:host([is-horizontal]) .error, :host([is-horizontal]) .description { grid-column: 2; }

	:host([is-label-hidden]) .header { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
`

const slottedText = (slot?: HTMLSlotElement): string | undefined =>
	slot?.assignedNodes({ flatten: true }).map((node) => node.textContent ?? '').join(' ').trim() || undefined

export const ZField = c(
	(props) => {
		const host = useHost()
		const slotRef = useRef<HTMLSlotElement>()
		const headerSlotRef = useRef<HTMLSlotElement>()
		const descriptionSlotRef = useRef<HTMLSlotElement>()
		const controlRef = useRef<FieldLinkedControlT | null>(null)
		const stateListenerRef = useRef<{ control: FieldLinkedControlT; listener: () => void } | null>(null)

		const [hasHeader, setHasHeader] = useState(false)
		const [hasDescription, setHasDescription] = useState(false)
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

			const descriptionText = props.description || slottedText(descriptionSlotRef.current)
			nextControl.linkField({ labelText: props.label, descriptionText })
			setControlState(readFieldControlState(nextControl))
		}

		const syncSlotPresence = () => {
			const nextHeader = (headerSlotRef.current?.assignedNodes().length ?? 0) > 0
			const nextDescription = (descriptionSlotRef.current?.assignedNodes().length ?? 0) > 0
			setHasHeader((prev) => (prev === nextHeader ? prev : nextHeader))
			setHasDescription((prev) => (prev === nextDescription ? prev : nextDescription))
		}

		useEffect(() => {
			syncSlotPresence()
			syncLink()
		}, [props.label, props.description, hasDescription])

		useEffect(() => () => detachControl(), [])

		const activateControl = () => {
			if (controlRef.current) activateFieldControl(controlRef.current)
		}

		const size = controlState?.size ?? 'md'
		const isRequired = Boolean(controlState?.isRequired)
		const errorMessage = controlState?.isUserInvalid ? controlState.validationMessage : ''
		const showError = Boolean(errorMessage)
		const shouldReserveLabel = !props.label && !hasHeader && props.isLabelReserved
		const showHeader = Boolean(props.label) || hasHeader || shouldReserveLabel

		return (
			<host shadowDom>
				<div class={`field size-${size}`}>
					<div class="header" hidden={!showHeader} aria-hidden={shouldReserveLabel ? 'true' : undefined}>
						{props.label && (
							<span class="label" onclick={activateControl}>
								{props.label}
								{isRequired && <span class="required" aria-hidden="true"> *</span>}
							</span>
						)}
						<span class="header-extra" hidden={!hasHeader}>
							<slot
								ref={headerSlotRef}
								name="header"
								onslotchange={(event: Event) => setHasHeader((event.target as HTMLSlotElement).assignedNodes().length > 0)}
							/>
						</span>
					</div>
					<div class="control">
						<slot ref={slotRef} onslotchange={syncLink} />
					</div>
					<div class="error" aria-live="polite" hidden={!showError}>{errorMessage}</div>
					<div class="description" hidden={showError || (!props.description && !hasDescription)}>
						<slot
							ref={descriptionSlotRef}
							name="description"
							onslotchange={(event: Event) => {
								setHasDescription((event.target as HTMLSlotElement).assignedNodes().length > 0)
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
