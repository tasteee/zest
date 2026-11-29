import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { isFieldLinkedControl, readFieldControlState } from '../shared/field-link'
import { useGroupProvider } from '../shared/group-context'
import { c, css, useEffect, useHost, useRef, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-fieldset, a titled group of related controls. A legend names the
 * group, an optional description sits under it, the controls stack in
 * the body, and a group-level error closes it.
 *
 * `is-disabled` disables every Zest control inside through the inherited
 * group channel (Rule 20) without ever writing a child's `isDisabled` prop.
 * Native HTML controls (<button>, <input>, <select>, <textarea>) cannot
 * subscribe to the channel, so the fieldset tracks only those native controls
 * and restores only the ones it disabled.
 *
 * The required marker on the legend is derived from required descendant
 * controls (Rule 1 / L2); z-fieldset has no `is-required` prop of its own.
 */
const styles = css`
	:host {
		display: block;
		min-width: 0;
		--z-fieldset-gap: var(--space-4);
	}

	:host([is-hidden]) {
		display: none;
	}

	.fieldset {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		min-width: 0;
	}

	.fieldset.is-outline {
		padding: var(--space-5);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-lg);
	}

	.fieldset.is-soft {
		padding: var(--space-5);
		background: var(--surface-default);
		border: 1px solid transparent;
		border-radius: var(--radius-lg);
	}

	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		min-width: 0;
	}

	.header[hidden],
	.description[hidden],
	.error[hidden] {
		display: none;
	}

	.legend-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		min-width: 0;
	}

	.legend {
		color: var(--text-primary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-tight);
		min-width: 0;
	}

	:host([size='lg']) .legend {
		font-size: var(--font-size-md);
	}

	.required {
		color: var(--status-danger);
	}

	.actions {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		flex-shrink: 0;
	}

	.description {
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-snug);
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: var(--z-fieldset-gap);
		min-width: 0;
	}

	:host([is-horizontal]) .content {
		flex-direction: row;
		flex-wrap: wrap;
		align-items: flex-start;
	}

	:host([is-horizontal]) .content ::slotted(*) {
		flex: 1 1 12rem;
	}

	.error {
		color: var(--status-danger);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-snug);
	}

	.fieldset.is-invalid.is-outline {
		border-color: color-mix(in oklab, var(--status-danger) 55%, var(--border-default));
	}

	:host([is-legend-hidden]) .header {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		padding: 0;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
		border: 0;
	}
`

type NativeControlT = HTMLButtonElement | HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

const NATIVE_CONTROL_SELECTOR = 'button, input, select, textarea'
const NATIVE_REQUIRED_SELECTOR = 'input[required], select[required], textarea[required]'

const readNativeControls = (host: HTMLElement): NativeControlT[] => {
	return [...host.querySelectorAll<NativeControlT>(NATIVE_CONTROL_SELECTOR)]
}

const hasRequiredDescendant = (host: HTMLElement): boolean => {
	for (const element of host.querySelectorAll<HTMLElement>('*')) {
		if (isFieldLinkedControl(element) && readFieldControlState(element).isRequired) return true
		if (element.matches(NATIVE_REQUIRED_SELECTOR)) return true
	}
	return false
}

const readSlotText = (slot: HTMLSlotElement | undefined): string => {
	if (!slot) return ''
	const nodes = slot.assignedNodes({ flatten: true })
	const texts = nodes.map((node) => node.textContent ?? '')
	return texts.join(' ').trim()
}

const resolveKindClass = (kind?: string): string => {
	if (kind === 'outline') return 'is-outline'
	if (kind === 'soft') return 'is-soft'
	return 'is-plain'
}

export const ZFieldset = c(
	(props) => {
		const host = useHost()
		const legendSlotRef = useRef<HTMLSlotElement>()
		const descriptionSlotRef = useRef<HTMLSlotElement>()
		const errorSlotRef = useRef<HTMLSlotElement>()
		const actionsSlotRef = useRef<HTMLSlotElement>()
		const disabledNativeControls = useRef(new Set<NativeControlT>())
		const [slottedLegend, setSlottedLegend] = useState('')
		const [hasSlottedDescription, setHasSlottedDescription] = useState(false)
		const [hasSlottedError, setHasSlottedError] = useState(false)
		const [hasActions, setHasActions] = useState(false)
		const [isRequired, setIsRequired] = useState(false)

		const groupState = useGroupProvider({ isDisabled: Boolean(props.isDisabled) })
		const isDisabled = groupState.isDisabled

		const disableNativeControls = () => {
			for (const control of readNativeControls(host.current)) {
				if (disabledNativeControls.current.has(control)) continue
				if (control.disabled) continue
				control.disabled = true
				disabledNativeControls.current.add(control)
			}
		}

		const enableNativeControls = () => {
			for (const control of disabledNativeControls.current) control.disabled = false
			disabledNativeControls.current.clear()
		}

		const syncNativeDisabled = () => {
			if (isDisabled) {
				disableNativeControls()
				return
			}
			enableNativeControls()
		}

		const syncRequired = () => {
			const next = hasRequiredDescendant(host.current)
			setIsRequired((prev) => (prev === next ? prev : next))
		}

		useEffect(syncNativeDisabled, [isDisabled])

		useEffect(() => {
			syncRequired()
			const canObserve = typeof MutationObserver !== 'undefined'
			if (!canObserve) return
			const observer = new MutationObserver(() => {
				if (isDisabled) disableNativeControls()
				syncRequired()
			})
			observer.observe(host.current, {
				childList: true,
				subtree: true,
				attributes: true,
				attributeFilter: ['is-required', 'required']
			})
			return () => observer.disconnect()
		}, [isDisabled])

		useEffect(() => {
			setSlottedLegend(readSlotText(legendSlotRef.current))
			setHasSlottedDescription((descriptionSlotRef.current?.assignedNodes().length ?? 0) > 0)
			setHasSlottedError((errorSlotRef.current?.assignedNodes().length ?? 0) > 0)
			setHasActions((actionsSlotRef.current?.assignedNodes().length ?? 0) > 0)
		}, [])

		const handleLegendSlotChange = () => setSlottedLegend(readSlotText(legendSlotRef.current))

		const handleDescriptionSlotChange = (slotEvent: Event) => {
			const slot = slotEvent.target as HTMLSlotElement
			setHasSlottedDescription(slot.assignedNodes().length > 0)
		}

		const handleErrorSlotChange = (slotEvent: Event) => {
			const slot = slotEvent.target as HTMLSlotElement
			setHasSlottedError(slot.assignedNodes().length > 0)
		}

		const handleActionsSlotChange = (slotEvent: Event) => {
			const slot = slotEvent.target as HTMLSlotElement
			setHasActions(slot.assignedNodes().length > 0)
		}

		const handleContentSlotChange = () => {
			syncNativeDisabled()
			syncRequired()
		}

		const legendText = props.legend || slottedLegend
		const hasLegend = Boolean(legendText)
		const hasDescription = Boolean(props.description) || hasSlottedDescription
		const hasError = Boolean(props.error) || hasSlottedError
		const hasHeader = hasLegend || hasDescription || hasActions

		const isNamedByAuthor = host.current.hasAttribute('aria-labelledby')
		const accessibleName = isNamedByAuthor ? undefined : legendText || undefined
		const descriptionParts = [props.description, props.error].filter(Boolean)
		const accessibleDescription = descriptionParts.join(' ') || undefined

		const fieldsetClass = ['fieldset', resolveKindClass(props.kind)]
			.concat(hasError ? ['is-invalid'] : [])
			.join(' ')

		return (
			<host
				shadowDom
				role="group"
				aria-label={accessibleName}
				aria-description={accessibleDescription}
				aria-disabled={isDisabled ? 'true' : undefined}
				aria-invalid={hasError ? 'true' : undefined}
			>
				<div class={fieldsetClass} part="fieldset">
					<div class="header" hidden={!hasHeader}>
						<div class="legend-row">
							<span class="legend" part="legend">
								<slot ref={legendSlotRef} name="legend" onslotchange={handleLegendSlotChange}>
									{props.legend}
								</slot>
								{isRequired && (
									<span class="required" aria-hidden="true">
										{' *'}
									</span>
								)}
							</span>
							<span class="actions">
								<slot ref={actionsSlotRef} name="actions" onslotchange={handleActionsSlotChange} />
							</span>
						</div>
						<div class="description" hidden={!hasDescription}>
							<slot ref={descriptionSlotRef} name="description" onslotchange={handleDescriptionSlotChange}>
								{props.description}
							</slot>
						</div>
					</div>
					<div class="content" part="content">
						<slot onslotchange={handleContentSlotChange} />
					</div>
					<div class="error" role="alert" hidden={!hasError}>
						<slot ref={errorSlotRef} name="error" onslotchange={handleErrorSlotChange}>
							{props.error}
						</slot>
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			legend: String,
			description: String,
			error: String,
			kind: { type: oneOf('plain', 'outline', 'soft'), reflect: true },
			size: { type: oneOf('md', 'lg'), reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHorizontal: { type: Boolean, reflect: true },
			isLegendHidden: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-fieldset', ZFieldset)
