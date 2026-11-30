import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { c, css, useRef, useState, useEffect, useHost } from 'atomico'
import { floatingSurfaceStyles } from '../shared/overlay-styles'
import {
	computePosition,
	autoUpdate,
	applyPosition,
	applyArrowPosition,
	showFloating,
	hideFloating,
	overlayPositionProps,
	type Placement
} from '../shared/overlay'

/*
 * z-tooltip, a hover/focus label anchored to its slotted trigger. Wrap any
 * element: <z-tooltip content="Save"><z-button>…</z-button></z-tooltip>.
 * Built on the shared overlay core: a [popover=manual] surface positioned by
 * shared/overlay.ts, so it escapes overflow/stacking and flips near edges.
 * Opens after `open-delay` ms on pointerenter/focusin; closes on leave/blur or
 * Esc. Reuses the floating-surface chrome, just tighter.
 *
 * The arrow is on by default, a tooltip that does not point at anything is
 * just a floating box, and at this size the tie to the trigger is the whole
 * job. `does-hide-arrow` drops it for the rare dense cluster where several
 * tooltips share an edge.
 */
const ARROW_SIZE = 8
const CLOSE_DELAY_MS = 100

const styles = css`
	.surface {
		--tooltip-bg: var(--z-tooltip-bg, var(--surface-inverse));
		--tooltip-border: var(--z-tooltip-bg, var(--surface-inverse));
		padding: var(--z-tooltip-padding, var(--space-2) var(--space-2-5));
		max-width: var(--z-tooltip-max-width, 16rem);
		border-radius: var(--z-tooltip-radius, var(--radius-md));
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-snug);
		pointer-events: auto;
		width: max-content;
		user-select: none;
		-webkit-user-select: none;
		/* inverse surface: reads at a glance as "not part of the page" */
		background: var(--tooltip-bg);
		color: var(--z-tooltip-color, var(--text-inverse));
		border: var(--control-border-width) solid var(--tooltip-border);
		box-shadow: var(--shadow-overlay);
	}

	/* A square rotated onto its corner, centred exactly on the surface edge:
	   the outer half is the point, and the inner half's own background covers
	   the 1px border it straddles, so the two read as one shape. Only two of
	   its borders are drawn, the pair that meets at the leading corner. */
	.arrow {
		position: absolute;
		width: 8px;
		height: 8px;
		background: var(--tooltip-bg);
		rotate: 45deg;
	}

	/* physical: the arrow follows the side the overlay engine measured */
	.surface[data-side='top'] .arrow {
		bottom: -4px;
		left: var(--arrow-x, 50%); /* physical */
		margin-inline-start: -4px;
		border-inline-end: var(--control-border-width) solid var(--tooltip-border);
		border-bottom: var(--control-border-width) solid var(--tooltip-border);
	}

	.surface[data-side='bottom'] .arrow {
		top: -4px;
		left: var(--arrow-x, 50%); /* physical */
		margin-inline-start: -4px;
		border-inline-start: var(--control-border-width) solid var(--tooltip-border);
		border-top: var(--control-border-width) solid var(--tooltip-border);
	}

	.surface[data-side='left'] .arrow {
		right: -4px; /* physical */
		top: var(--arrow-y, 50%);
		margin-top: -4px;
		border-top: var(--control-border-width) solid var(--tooltip-border);
		border-inline-end: var(--control-border-width) solid var(--tooltip-border);
	}

	.surface[data-side='right'] .arrow {
		left: -4px; /* physical */
		top: var(--arrow-y, 50%);
		margin-top: -4px;
		border-bottom: var(--control-border-width) solid var(--tooltip-border);
		border-inline-start: var(--control-border-width) solid var(--tooltip-border);
	}

	/* a tone tints the inverse surface and arrow together via --tooltip-bg */
	:host([tone='secondary']) .surface {
		--tooltip-bg: var(--z-tooltip-bg, color-mix(in oklab, var(--surface-inverse) 82%, var(--accent-secondary)));
		--tooltip-border: transparent;
	}

	:host([tone='tertiary']) .surface {
		--tooltip-bg: var(--z-tooltip-bg, color-mix(in oklab, var(--surface-inverse) 82%, var(--accent-tertiary)));
		--tooltip-border: transparent;
	}
`

import { hasSlottedContent } from '../shared/slot'

// Shared warm-up / skip-delay timestamp across all <z-tooltip> instances.
// When a user moves from one tooltip trigger to an adjacent one within
// SKIP_DELAY_MS, the next tooltip opens immediately without waiting for openDelay.
const SKIP_DELAY_MS = 400
let lastTooltipClosedAt = 0

export const ZTooltip = c(
	(props) => {
		const host = useHost()
		const floatRef = useRef<HTMLDivElement>()
		const slotRef = useRef<HTMLSlotElement>()
		const contentSlotRef = useRef<HTMLSlotElement>()
		const timer = useRef<ReturnType<typeof setTimeout>>()
		const [isOpen, setIsOpen] = useState(false)
		const [hasRichContent, setHasRichContent] = useState(false)

		const syncRichContent = () => setHasRichContent(hasSlottedContent(contentSlotRef.current))
		useEffect(syncRichContent, [])

		// aria-describedby cannot point from the slotted trigger (light DOM) into
		// this shadow root, so the tooltip text is forwarded as aria-description
		// on the trigger instead — owned here, and released if the content goes.
		const described = useRef<{ element: Element; text: string }>()
		const syncDescription = () => {
			const element = slotRef.current?.assignedElements({ flatten: true })[0]
			const previous = described.current
			if (previous && (previous.element !== element || !props.content)) {
				if (previous.element.getAttribute('aria-description') === previous.text) previous.element.removeAttribute('aria-description')
				described.current = undefined
			}
			if (!element || !props.content) return
			const ownsIt = described.current?.element === element
			if (!ownsIt && element.hasAttribute('aria-description')) return
			element.setAttribute('aria-description', props.content)
			described.current = { element, text: props.content }
		}
		useEffect(syncDescription, [props.content])

		useEffect(() => {
			const floating = floatRef.current
			if (!floating || !isOpen) {
				if (floating) hideFloating(floating)
				return
			}
			showFloating(floating)
			const update = () => {
				const position = computePosition(host.current, floating, {
					placement: (props.placement as Placement) || 'top',
					offset: props.offset ?? 8
				})
				applyPosition(floating, position)
				applyArrowPosition(floating, host.current, position, ARROW_SIZE)
			}
			const cleanup = autoUpdate(host.current, floating, update)
			return () => {
				cleanup()
				hideFloating(floating)
			}
		}, [isOpen, props.placement, props.offset])

		const open = () => {
			if (props.isDisabled || (!props.content && !hasRichContent)) return
			clearTimeout(timer.current)
			const isWarm = Date.now() - lastTooltipClosedAt <= SKIP_DELAY_MS
			const delay = isWarm ? 0 : (props.openDelay ?? 150)
			if (delay === 0) setIsOpen(true)
			else timer.current = setTimeout(() => setIsOpen(true), delay)
		}
		const cancelClose = () => {
			clearTimeout(timer.current)
		}
		const scheduleClose = () => {
			clearTimeout(timer.current)
			timer.current = setTimeout(() => {
				setIsOpen(false)
				lastTooltipClosedAt = Date.now()
			}, CLOSE_DELAY_MS)
		}
		const closeNow = () => {
			clearTimeout(timer.current)
			setIsOpen(false)
			lastTooltipClosedAt = Date.now()
		}

		return (
			<host
				shadowDom
				onpointerenter={open}
				onpointerleave={scheduleClose}
				onfocusin={open}
				onfocusout={closeNow}
				onkeydown={(e: KeyboardEvent) => e.key === 'Escape' && closeNow()}
			>
				<slot ref={slotRef} onslotchange={syncDescription} />
				<div
					ref={floatRef}
					class="surface"
					part="base panel"
					popover="manual"
					role="tooltip"
					onpointerenter={cancelClose}
					onpointerleave={scheduleClose}
				>
					<slot ref={contentSlotRef} name="content" onslotchange={syncRichContent} />
					{!hasRichContent && props.content}
					{!props.doesHideArrow && <span class="arrow" part="arrow" aria-hidden="true" />}
				</div>
			</host>
		)
	},
	{
		props: {
			...overlayPositionProps,
			content: String,
			openDelay: { type: Number },
			doesHideArrow: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true }
		},
		styles: [floatingSurfaceStyles, styles, interactionStyles]
	}
)

defineElement('z-tooltip', ZTooltip)
