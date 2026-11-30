import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import { c, css, event, useRef, useProp, useState, useEffect } from 'atomico'
import { dialogSurfaceStyles } from '../shared/overlay-styles'
import { openModal, closeModal, interceptCancel, trapModalTab } from '../shared/modal'
import { useLocale } from '../shared/locale'

/*
 * z-dialog, a modal built on the native <dialog> element, so focus trapping,
 * Esc-to-close, top-layer stacking, and the backdrop all come from the
 * platform rather than hand-rolled JS. An optional [slot="trigger"] opens it;
 * `heading` / `description` props (or slotted content) fill the body, and a
 * [slot="footer"] holds actions. `is-open` is reflected and two-way: set it to
 * open/close imperatively. Fires `open` and `close`. Backdrop click closes
 * unless `is-static`.
 */
const styles = css`
	.trigger {
		display: inline-flex;
	}
`

export const ZDialog = c(
	(props) => {
		const t = useLocale()
		const dialogRef = useRef<HTMLDialogElement>()
		const [isOpen, setIsOpen] = useProp<boolean>('isOpen')
		const [hasFooter, setHasFooter] = useState(false)

		useEffect(() => {
			const dialog = dialogRef.current
			if (!dialog) return
			if (isOpen) {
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

		const close = () => setIsOpen(false)

		const accessibleName = useAccessibleName()
		const onDialogClick = (e: MouseEvent) => {
			if (props.isStatic) return
			if (e.target === dialogRef.current) close()
		}

		return (
			<host shadowDom>
				<div class="trigger" onclick={() => !props.isDisabled && setIsOpen(true)}>
					<slot name="trigger" />
				</div>

				<dialog
					class="dialog"
					part="base panel"
					ref={dialogRef}
					onclick={onDialogClick}
					onkeydown={(e: KeyboardEvent) => trapModalTab(e, dialogRef.current)}
					oncancel={(cancelEvent: Event) => interceptCancel(cancelEvent, close, props.isStatic)}
					aria-labelledby={props.heading ? 'dialog-title' : undefined}
					aria-label={props.heading ? undefined : accessibleName}
					aria-describedby={props.description ? 'dialog-description' : undefined}
				>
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
