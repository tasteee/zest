import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { c, css, event, useRef, useProp, useEffect } from 'atomico'
import { dialogSurfaceStyles } from '../shared/overlay-styles'
import { openModal, closeModal, trapModalTab } from '../shared/modal'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import './z-button'

/*
 * z-alert-dialog, a confirmation modal for destructive or consequential
 * choices. Same native-<dialog> foundation and chrome as z-dialog, but it owns
 * its two actions (cancel + confirm) instead of a free-form footer, and it is
 * intentionally non-light-dismissable: clicking the backdrop does nothing, and
 * Esc resolves as an explicit cancel. `tone="danger"` paints the confirm button
 * with the destructive color. Fires `confirm` and `cancel`.
 */
const styles = css`
	.trigger {
		display: inline-flex;
	}

	.dialog {
		width: min(var(--z-alert-dialog-width, var(--z-dialog-width, 26rem)), calc(100vw - 2rem));
		background: var(--z-alert-dialog-bg, var(--z-dialog-bg, var(--surface-overlay)));
		border-color: var(--z-alert-dialog-border-color, var(--z-dialog-border-color, var(--border-default)));
		border-radius: var(--z-alert-dialog-radius, var(--z-dialog-radius, var(--radius-lg)));
	}

	.footer {
		padding-top: var(--space-3);
	}
`

export const ZAlertDialog = c(
	(props) => {
		const t = useLocale()
		const dialogRef = useRef<HTMLDialogElement>()
		const [isOpen, setIsOpen] = useProp<boolean>('isOpen')

		useEffect(() => {
			const dialog = dialogRef.current
			if (!dialog) return
			if (isOpen) openModal(dialog)
			else closeModal(dialog)
		}, [isOpen])

		const resolve = (confirmed: boolean) => {
			setIsOpen(false)
			if (confirmed) props.confirm()
			else props.cancel()
		}

		// The dialog and its confirm button now share one accent vocabulary, so
		// the value passes straight through instead of being remapped.
		const confirmAccent = props.tone || 'primary'

		return (
			<host shadowDom>
				<div class="trigger" onclick={() => setIsOpen(true)}>
					<slot name="trigger" />
				</div>

				<dialog
					class="dialog"
					part="base panel"
					ref={dialogRef}
					role="alertdialog"
					aria-labelledby={props.heading ? 'alert-dialog-title' : undefined}
					aria-describedby={props.description ? 'alert-dialog-description' : undefined}
					onkeydown={(e: KeyboardEvent) => trapModalTab(e, dialogRef.current)}
					oncancel={(e: Event) => {
						e.preventDefault()
						resolve(false)
					}}
				>
					<div class="body" part="body">
						{props.heading && <h2 id="alert-dialog-title" class="title" part="title">{props.heading}</h2>}
						{props.description && <p id="alert-dialog-description" class="description" part="description">{props.description}</p>}
						<slot />
					</div>
					<div class="footer" part="footer">
						<z-button kind="outline" tone="primary" onclick={() => resolve(false)}>
							{props.cancelLabel || t('cancel')}
						</z-button>
						<z-button kind="solid" tone={confirmAccent} onclick={() => resolve(true)}>
							{props.confirmLabel || t('confirm')}
						</z-button>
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
			confirmLabel: String,
			cancelLabel: String,
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'danger'), reflect: true },
			confirm: event<void>({ bubbles: true, composed: true }),
			cancel: event<void>({ bubbles: true, composed: true })
		},
		styles: [dialogSurfaceStyles, styles, interactionStyles]
	}
)

defineElement('z-alert-dialog', ZAlertDialog)
