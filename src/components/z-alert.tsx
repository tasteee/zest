import { defineElement } from '../shared/define-element'
import { interactionStyles } from '../shared/interaction-styles'
import { hasSlottedContent } from '../shared/slot'
import { c, css, event, useEffect, useProp, useRef, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'

/*
 * z-alert, a live, in-flow UI status notice (Rule 29 — distinct from z-callout
 * static prose admonitions and z-toaster transient overlays). Compact single-row
 * layout by default, expanding to two rows only when both `heading` and body
 * copy are present, with inline trailing `actions` and optional `is-dismissable`.
 * `role="alert"` for urgent tones (`warning`, `danger`) and `role="status"` for
 * ambient tones.
 */
const styles = css`
	:host {
		display: block;
		--alert-color: var(--text-secondary);
	}

	:host([tone='secondary']) { --alert-color: var(--accent-secondary); }
	:host([tone='tertiary']) { --alert-color: var(--accent-tertiary); }
	:host([tone='success']) { --alert-color: var(--status-success); }
	:host([tone='warning']) { --alert-color: var(--status-warning); }
	:host([tone='danger']) { --alert-color: var(--status-danger); }

	:host([is-hidden]) {
		display: none;
	}

	.alert {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		box-sizing: border-box;
		padding: var(--z-alert-padding, var(--space-2-5) var(--space-3-5));
		border: var(--control-border-width) solid var(--z-alert-border-color, color-mix(in oklab, var(--alert-color) 40%, var(--border-default)));
		border-radius: var(--z-alert-radius, var(--radius-md));
		background: var(--z-alert-bg, color-mix(in oklch, var(--alert-color) 8%, transparent));
		color: var(--text-primary);
	}

	.alert.is-expanded {
		align-items: flex-start;
		padding: var(--z-alert-padding, var(--space-3) var(--space-4));
	}

	.icon {
		display: inline-flex;
		flex-shrink: 0;
		width: 1.125rem;
		height: 1.125rem;
		color: var(--alert-color);
	}

	.alert.is-expanded .icon {
		margin-top: 0.0625rem;
	}

	.icon svg {
		width: 100%;
		height: 100%;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.content {
		flex: 1 1 auto;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
	}

	.title {
		margin: 0;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-snug);
		color: var(--text-primary);
	}

	.title[hidden],
	.body[hidden],
	.actions[hidden] {
		display: none;
	}

	.title a,
	::slotted(a) {
		color: inherit;
	}

	.body {
		font-size: var(--font-size-sm);
		line-height: var(--line-height-snug);
		color: var(--text-secondary);
	}

	.alert:not(.is-expanded) .body {
		color: var(--text-primary);
	}

	.actions {
		display: inline-flex;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-2);
		flex-shrink: 0;
		margin-inline-start: auto;
	}

	.close {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		flex-shrink: 0;
		margin-inline-end: calc(var(--space-1) * -1);
		background: transparent;
		border: 0;
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.alert.is-expanded .close {
		margin-top: -0.125rem;
	}

	.close:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.close:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.close svg {
		width: 0.875rem;
		height: 0.875rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		fill: none;
	}
`

const ICONS: Record<string, any> = {
	primary: <circle cx="12" cy="12" r="9" />,
	success: <polyline points="5 13 10 18 19 6" />,
	warning: <path d="M12 3 2 20h20L12 3Z M12 10v5 M12 17.5v.5" />,
	danger: <path d="M12 3 2 20h20L12 3Z M12 10v5 M12 17.5v.5" />,
	neutral: <circle cx="12" cy="12" r="9" />
}

// Only the two tones that carry urgency interrupt a screen reader; the
// rest are ambient and announce politely.
const URGENT_TONES = ['danger', 'warning']

export const ZAlert = c(
	(props) => {
		const t = useLocale()
		const [, setIsHidden] = useProp<boolean>('isHidden')
		const headingSlotRef = useRef<HTMLSlotElement>()
		const bodySlotRef = useRef<HTMLSlotElement>()
		const actionsSlotRef = useRef<HTMLSlotElement>()
		const tone = (props.tone as string) || 'neutral'
		const [hasHeadingSlot, setHasHeadingSlot] = useState(false)
		const [hasBodySlot, setHasBodySlot] = useState(false)
		const [hasActions, setHasActions] = useState(false)

		const syncSlots = () => {
			const nextHeading = hasSlottedContent(headingSlotRef.current)
			const nextBody = hasSlottedContent(bodySlotRef.current)
			const nextActions = hasSlottedContent(actionsSlotRef.current)
			setHasHeadingSlot((prev) => (prev === nextHeading ? prev : nextHeading))
			setHasBodySlot((prev) => (prev === nextBody ? prev : nextBody))
			setHasActions((prev) => (prev === nextActions ? prev : nextActions))
		}
		useEffect(syncSlots, [])

		const hasHeading = Boolean(props.heading) || hasHeadingSlot
		const isExpanded = hasHeading && hasBodySlot
		const isUrgent = URGENT_TONES.includes(tone)
		const liveRole = isUrgent ? 'alert' : 'status'

		const dismiss = () => {
			setIsHidden(true)
			props.dismiss()
		}

		return (
			<host shadowDom>
				<div class={isExpanded ? 'alert is-expanded' : 'alert'} part="base" role={liveRole}>
					<span class="icon" part="icon" aria-hidden="true">
						<slot name="icon">
							<svg viewBox="0 0 24 24">{ICONS[tone] || ICONS.neutral}</svg>
						</slot>
					</span>
					<div class="content">
						<p class="title" part="title" hidden={!hasHeading}>
							<slot ref={headingSlotRef} name="heading" onslotchange={syncSlots}>
								{props.heading}
							</slot>
						</p>
						<div class="body" part="body" hidden={!hasBodySlot}>
							<slot ref={bodySlotRef} onslotchange={syncSlots} />
						</div>
					</div>
					<div class="actions" hidden={!hasActions}>
						<slot ref={actionsSlotRef} name="actions" onslotchange={syncSlots} />
					</div>
					{props.isDismissable && (
						<button type="button" class="close" part="close" aria-label={t('dismiss')} onclick={dismiss}>
							<svg viewBox="0 0 24 24">
								<line x1="6" y1="6" x2="18" y2="18" />
								<line x1="18" y1="6" x2="6" y2="18" />
							</svg>
						</button>
					)}
				</div>
			</host>
		)
	},
	{
		props: {
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			heading: String,
			isDismissable: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			dismiss: event<void>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-alert', ZAlert)
