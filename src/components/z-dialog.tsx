import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import { c, css, event, useHost, useRef, useProp, useState, useEffect } from 'atomico'
import { dialogSurfaceStyles } from '../shared/overlay-styles'
import { openModal, closeModal, interceptCancel, trapModalTab } from '../shared/modal'
import { useLocale } from '../shared/locale'
import { oneOf } from '../shared/prop-types'
import { useCompactBreakpoint } from '../shared/responsive'

/*
 * z-dialog, a modal built on the native <dialog> element, so focus trapping,
 * Esc-to-close, top-layer stacking, and the backdrop all come from the
 * platform rather than hand-rolled JS. An optional [slot="trigger"] opens it;
 * `heading` / `description` props (or slotted content) fill the body, and a
 * [slot="footer"] holds actions. `is-open` is reflected and two-way: set it to
 * open/close imperatively. Fires `open` and `close`. Backdrop click closes
 * unless `is-static`.
 *
 * Set `drawer-below` (`small` | `medium` | `large` | `extra-large`) to adapt
 * automatically into a bottom drawer with a drag-to-dismiss handle on narrow
 * viewports while keeping `is-open` as the single source of truth.
 */
const styles = css`
	.trigger {
		display: inline-flex;
	}

	.dialog[data-layout='drawer'] {
		position: fixed;
		inset: auto 0 0 0;
		margin: 0;
		width: 100%;
		max-width: none;
		height: auto;
		max-height: var(--z-drawer-size, 90vh);
		max-height: var(--z-drawer-size, 90dvh);
		border-radius: var(--z-dialog-radius, var(--radius-xl)) var(--z-dialog-radius, var(--radius-xl)) 0 0;
		scale: 1;
		translate: 0 calc(100% * var(--motion-travel));
		transition:
			opacity var(--motion-exit-slow) var(--ease-exit),
			translate var(--motion-exit-slow) var(--ease-exit);
		touch-action: none;
	}

	.dialog[data-layout='drawer'][data-state='open'] {
		scale: 1;
		translate: 0 0;
		transition:
			opacity var(--motion-slow) var(--ease-enter),
			translate var(--motion-slow) var(--ease-enter);
	}

	.dialog[data-layout='drawer'].is-dragging {
		transition: none;
	}

	.dialog[data-layout='drawer']::backdrop {
		transition: opacity var(--motion-exit-slow) var(--ease-exit);
	}

	.dialog[data-layout='drawer'][data-state='open']::backdrop {
		transition: opacity var(--motion-slow) var(--ease-enter);
	}

	.handle-area {
		display: flex;
		justify-content: center;
		padding: var(--space-3) 0 var(--space-1);
		cursor: grab;
		touch-action: none;
	}

	.handle-area[hidden] {
		display: none;
	}

	.handle-area:active {
		cursor: grabbing;
	}

	.handle {
		width: 2.5rem;
		height: 0.3125rem;
		border-radius: var(--radius-full);
		background: var(--border-default);
	}

	.dialog[data-layout='drawer'] .body {
		flex: 1;
		padding-top: var(--space-2);
	}

	.dialog[data-layout='drawer']:not(.has-footer) .body {
		padding-bottom: max(var(--space-6), env(safe-area-inset-bottom, 0px));
	}

	.dialog[data-layout='drawer'] .footer {
		padding-bottom: max(var(--space-6), env(safe-area-inset-bottom, 0px));
	}

	:host([size='sm']) .dialog:not([data-layout='drawer']) { --z-dialog-width: 22rem; }
	:host([size='md']) .dialog:not([data-layout='drawer']) { --z-dialog-width: 30rem; }
	:host([size='lg']) .dialog:not([data-layout='drawer']) { --z-dialog-width: 42rem; }
	:host([size='xl']) .dialog:not([data-layout='drawer']) { --z-dialog-width: 56rem; }
	:host([size='full']) .dialog:not([data-layout='drawer']) {
		width: calc(100vw - 2rem);
		max-width: calc(100vw - 2rem);
		max-height: calc(100dvh - 2rem);
	}

	.header {
		position: sticky;
		inset-block-start: 0;
		z-index: 1;
		background: var(--z-dialog-bg, var(--surface-overlay));
	}

	.footer {
		position: sticky;
		inset-block-end: 0;
		z-index: 1;
		background: var(--z-dialog-bg, var(--surface-overlay));
		border-top: var(--control-border-width) solid var(--border-default);
	}
`

const isOutsideDialog = (e: PointerEvent | MouseEvent, dialog: HTMLDialogElement): boolean => {
	const r = dialog.getBoundingClientRect()
	if (r.width === 0 && r.height === 0) return false
	return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
}

export const ZDialog = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const dialogRef = useRef<HTMLDialogElement>()
		const dragStart = useRef<number | null>(null)
		const dragDelta = useRef(0)
		const pressedOutside = useRef(false)
		const [isOpen, setIsOpen] = useProp<boolean>('isOpen')
		const [hasFooter, setHasFooter] = useState(false)
		const isDrawer = useCompactBreakpoint(host, props.drawerBelow, 'viewport')

		useEffect(() => {
			const dialog = dialogRef.current
			if (!dialog) return
			if (isOpen) {
				dialog.style.translate = ''
				if (openModal(dialog)) props.open()
			} else {
				closeModal(dialog)
			}
		}, [isOpen])

		useEffect(() => {
			const dialog = dialogRef.current
			if (!dialog) return
			const onClose = () => {
				if (isOpen) setIsOpen(false)
				props.close()
			}
			dialog.addEventListener('close', onClose)
			return () => dialog.removeEventListener('close', onClose)
		}, [isOpen])

		useEffect(() => {
			if (!isDrawer && dialogRef.current) {
				dialogRef.current.style.translate = ''
				dialogRef.current.classList.remove('is-dragging')
				dragStart.current = null
				dragDelta.current = 0
			}
		}, [isDrawer])

		const close = () => setIsOpen(false)

		const accessibleName = useAccessibleName()

		// Require both press and release outside the panel so a text-selection drag
		// that ends on the backdrop does not dismiss the dialog. Keep synthetic
		// dialog.click() (detail === 0, clientX/Y === 0) working when e.target === dialog.
		const onDialogPointerDown = (e: PointerEvent) => {
			const dialog = dialogRef.current
			if (!dialog || props.isStatic) {
				pressedOutside.current = false
				return
			}
			pressedOutside.current = e.target === dialog && isOutsideDialog(e, dialog)
		}

		const onDialogClick = (e: MouseEvent) => {
			const dialog = dialogRef.current
			if (!dialog || props.isStatic || e.target !== dialog) {
				pressedOutside.current = false
				return
			}
			const isSyntheticClick = e.detail === 0 && e.clientX === 0 && e.clientY === 0
			const shouldClose = isSyntheticClick || (pressedOutside.current && isOutsideDialog(e, dialog))
			pressedOutside.current = false
			if (shouldClose) close()
		}

		const onHandlePointerDown = (e: PointerEvent) => {
			if (!isDrawer) return
			dragStart.current = e.clientY
			dragDelta.current = 0
			const dialog = dialogRef.current
			if (dialog) dialog.classList.add('is-dragging')
			;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
		}

		const onHandlePointerMove = (e: PointerEvent) => {
			if (dragStart.current == null) return
			const dialog = dialogRef.current
			if (!dialog) return
			dragDelta.current = Math.max(0, e.clientY - dragStart.current)
			dialog.style.translate = `0 ${dragDelta.current}px`
		}

		const onHandlePointerUp = () => {
			const dialog = dialogRef.current
			if (dragStart.current == null || !dialog) return
			dragStart.current = null
			dialog.classList.remove('is-dragging')
			const threshold = Math.min(160, dialog.offsetHeight * 0.4)
			dialog.style.translate = ''
			if (!props.isStatic && (dragDelta.current ?? 0) > threshold) close()
		}

		const dialogClass = hasFooter ? 'dialog has-footer' : 'dialog'

		return (
			<host shadowDom data-drawer={isDrawer ? '' : null}>
				<div class="trigger" onclick={() => !props.isDisabled && setIsOpen(true)}>
					<slot name="trigger" />
				</div>

				<dialog
					class={dialogClass}
					part="base panel"
					data-layout={isDrawer ? 'drawer' : 'dialog'}
					ref={dialogRef}
					onpointerdown={onDialogPointerDown}
					onclick={onDialogClick}
					onkeydown={(e: KeyboardEvent) => trapModalTab(e, dialogRef.current)}
					oncancel={(cancelEvent: Event) => interceptCancel(cancelEvent, close, props.isStatic)}
					aria-labelledby={props.heading ? 'dialog-title' : undefined}
					aria-label={props.heading ? undefined : accessibleName}
					aria-describedby={props.description ? 'dialog-description' : undefined}
				>
					<div
						class="handle-area"
						hidden={!isDrawer}
						onpointerdown={onHandlePointerDown}
						onpointermove={onHandlePointerMove}
						onpointerup={onHandlePointerUp}
						onpointercancel={onHandlePointerUp}
					>
						<span class="handle" part="handle" aria-hidden="true" />
					</div>
					<div class="body" part="body">
						{(props.heading || !props.isCloseHidden) && (
							<div class="header" part="header">
								{props.heading ? <h2 id="dialog-title" class="title" part="title">{props.heading}</h2> : <span />}
								{!props.isCloseHidden && (
									<button type="button" class="close" part="close" aria-label={t('close')} onclick={close}>
										<svg viewBox="0 0 24 24">
											<line x1="6" y1="6" x2="18" y2="18" />
											<line x1="18" y1="6" x2="6" y2="18" />
										</svg>
									</button>
								)}
							</div>
						)}
						{props.description && <p id="dialog-description" class="description" part="description">{props.description}</p>}
						<slot />
					</div>
					<div class="footer" part="footer" style={hasFooter ? '' : 'display: none'}>
						<slot
							name="footer"
							onslotchange={(e: Event) => setHasFooter((e.target as HTMLSlotElement).assignedNodes().length > 0)}
						/>
					</div>
				</dialog>
			</host>
		)
	},
	{
		props: {
			isOpen: { type: Boolean, reflect: true },
			heading: String,
			description: String,
			size: { type: oneOf('sm', 'md', 'lg', 'xl', 'full'), reflect: true },
			drawerBelow: { type: oneOf('small', 'medium', 'large', 'extra-large'), reflect: true },
			isCloseHidden: { type: Boolean, reflect: true },
			isStatic: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			open: event<void>({ bubbles: true, composed: true }),
			close: event<void>({ bubbles: true, composed: true })
		},
		styles: [dialogSurfaceStyles, styles, interactionStyles]
	}
)

defineElement('z-dialog', ZDialog)
