import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import { syncPopupTrigger } from '../shared/popup-trigger'
import { getTabbables } from '../shared/focus'
import { c, css, event, useRef, useProp, useEffect, useHost } from 'atomico'
import { floatingSurfaceStyles } from '../shared/overlay-styles'
import {
	computePosition,
	autoUpdate,
	applyPosition,
	showFloating,
	hideFloating,
	overlayPositionProps,
	type Placement
} from '../shared/overlay'

/*
 * z-popover, a click-triggered floating panel for rich content. The trigger
 * goes in [slot="trigger"]; the panel body is the default slot:
 *   <z-popover><z-button slot="trigger">Open</z-button><div>…</div></z-popover>
 * Uses the shared overlay core (a top-layer [popover=manual] surface positioned
 * by shared/overlay.ts). Dismiss is handled here (outside-click + Esc), mirroring
 * z-select / z-menu so behavior stays uniform. Fires `toggle` with { open }.
 *
 * Focus: opening moves focus into the panel (its first focusable element, or
 * the panel itself), Escape closes and hands focus back to the trigger; an
 * outside click closes without moving focus, since the user has already
 * put it somewhere else.
 *
 * `is-open` reflects and is two-way, matching the dialog family: assigning it
 * opens or closes the panel and fires the same `toggle` a click would.
 */
const styles = css`
	.trigger {
		display: inline-flex;
	}

	.surface {
		max-width: var(--z-popover-max-width, var(--z-overlay-max-width, 22rem));
		min-width: var(--z-popover-min-width, 12rem);
		padding: var(--z-popover-padding, var(--z-overlay-padding, var(--space-4)));
		background: var(--z-popover-bg, var(--z-overlay-bg, var(--surface-overlay)));
		border-color: var(--z-popover-border-color, var(--z-overlay-border-color, var(--border-default)));
		border-radius: var(--z-popover-radius, var(--z-overlay-radius, var(--radius-md)));
		pointer-events: auto;
	}
`

export const ZPopover = c(
	(props) => {
		const host = useHost()
		const floatRef = useRef<HTMLDivElement>()
		const triggerSlotRef = useRef<HTMLSlotElement>()
		const [isOpen, setIsOpen] = useProp<boolean>('isOpen')
		const lastAnnouncedOpen = useRef<boolean | undefined>(undefined)

		const focusInside = () => {
			const floating = floatRef.current
			if (!floating) return
			const [first] = getTabbables(floating)
			if (first) first.focus()
			else floating.focus()
		}
		const triggerElement = () => triggerSlotRef.current?.assignedElements({ flatten: true })[0] as HTMLElement | undefined
		const focusTrigger = () => triggerElement()?.focus()
		// Popup ARIA travels through the public popup-trigger contract for Zest
		// buttons (avoiding illegal ARIA on role-less custom hosts) or standard
		// attributes for native triggers.
		const syncTriggerAria = () => {
			syncPopupTrigger(triggerElement(), 'dialog', Boolean(isOpen))
		}
		useEffect(syncTriggerAria, [isOpen])

		// `toggle` is announced from the state itself rather than from the click
		// handler, so opening the panel by assigning `isOpen` fires the same
		// event as clicking the trigger. The initial state is not an event.
		useEffect(() => {
			const isCurrentlyOpen = Boolean(isOpen)

			const isFirstRun = lastAnnouncedOpen.current === undefined
			if (isFirstRun) {
				lastAnnouncedOpen.current = isCurrentlyOpen
				return
			}

			const hasChanged = lastAnnouncedOpen.current !== isCurrentlyOpen
			if (!hasChanged) return

			lastAnnouncedOpen.current = isCurrentlyOpen
			props.toggle({ open: isCurrentlyOpen })
		}, [isOpen])

		useEffect(() => {
			const floating = floatRef.current
			if (!floating || !isOpen) {
				if (floating) hideFloating(floating)
				return
			}
			showFloating(floating)
			focusInside()
			const update = () =>
				applyPosition(
					floating,
					computePosition(host.current, floating, {
						placement: (props.placement as Placement) || 'bottom',
						offset: props.offset ?? 8
					})
				)
			const cleanup = autoUpdate(host.current, floating, update)

			const onDocumentPointerDown = (e: Event) => {
				if (!e.composedPath().includes(host.current as EventTarget)) setIsOpen(false)
			}
			const onKey = (e: KeyboardEvent) => {
				if (e.key !== 'Escape') return
				e.preventDefault()
				setIsOpen(false)
				focusTrigger()
			}
			document.addEventListener('pointerdown', onDocumentPointerDown)
			document.addEventListener('keydown', onKey)

			return () => {
				cleanup()
				document.removeEventListener('pointerdown', onDocumentPointerDown)
				document.removeEventListener('keydown', onKey)
				hideFloating(floating)
			}
		}, [isOpen, props.placement, props.offset])

		const accessibleName = useAccessibleName()
		return (
			<host shadowDom>
				<div class="trigger" onclick={() => !props.isDisabled && setIsOpen(!isOpen)}>
					<slot ref={triggerSlotRef} name="trigger" onslotchange={syncTriggerAria} />
				</div>
				<div ref={floatRef} class="surface" part="base panel" popover="manual" role="dialog" tabindex="-1" aria-label={accessibleName}>
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			...overlayPositionProps,
			isOpen: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			toggle: event<{ open: boolean }>({ bubbles: true, composed: true })
		},
		styles: [floatingSurfaceStyles, styles, interactionStyles]
	}
)

defineElement('z-popover', ZPopover)
