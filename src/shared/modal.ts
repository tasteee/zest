/*
 * Shared open/close choreography for every native-<dialog> surface (z-dialog,
 * z-alert-dialog, z-sheet, z-drawer, z-command).
 *
 * The platform's own exit path (`overlay` / `display` allow-discrete
 * transitions) isn't supported everywhere, and where it isn't the dialog
 * vanishes the instant close() runs. So the exit is driven here instead:
 *
 *   open   showModal() → reflow → data-state="open"   (CSS transitions in)
 *   close  data-state="closing" → wait for the exit transition → close()
 *
 * The dialog stays in the top layer (with its backdrop and shadow) for the
 * whole exit, so the surface and backdrop leave together, however it was
 * dismissed. Reopening mid-exit cancels the pending close and reverses from
 * wherever the transition currently is.
 */

import { useEffect, useProp, useRef } from 'atomico'
import { runExit, cancelExit } from './presence'
import { getDeepActiveElement, getTabbables } from './focus'

/** Show the dialog modally and transition it in. Returns true when it actually opened. */
export const openModal = (dialog: HTMLDialogElement): boolean => {
	if (!dialog.isConnected) return false
	cancelExit(dialog)
	const wasOpen = dialog.open
	if (!wasOpen) {
		delete dialog.dataset.state
		dialog.showModal()
		// commit the hidden starting style before flipping to open, otherwise the
		// browser batches both and nothing transitions.
		void dialog.offsetWidth
	}
	dialog.dataset.state = 'open'
	return !wasOpen
}

/** Transition the dialog out, then close() it once the exit has finished. */
export const closeModal = (dialog: HTMLDialogElement, onClosed?: () => void): void => {
	if (!dialog.open || dialog.dataset.state === 'closing') return
	runExit(dialog, () => {
		if (dialog.open) dialog.close()
		onClosed?.()
	})
}

/**
 * Keep Tab cycling inside a modal dialog (platform showModal() makes the page
 * inert behind it, but does not wrap Tab at the dialog edges).
 */
export const trapModalTab = (e: KeyboardEvent, container: HTMLElement | null | undefined): void => {
	if (e.key !== 'Tab' || !container) return
	const tabbables = getTabbables(container)
	if (tabbables.length === 0) return
	const index = tabbables.indexOf(getDeepActiveElement() as HTMLElement)
	if (e.shiftKey && index <= 0) {
		e.preventDefault()
		tabbables[tabbables.length - 1].focus()
	} else if (!e.shiftKey && (index < 0 || index === tabbables.length - 1)) {
		e.preventDefault()
		tabbables[0].focus()
	}
}

/**
 * Route Esc through the animated close: the native `cancel` event would
 * otherwise close the dialog immediately. Attach as the dialog's oncancel.
 * When `isStatic` is true, Esc is suppressed so the modal stays open.
 */
export const interceptCancel = (e: Event, requestClose: () => void, isStatic?: boolean): void => {
	e.preventDefault()
	if (!isStatic) requestClose()
}

const isOutsideDialog = (e: PointerEvent | MouseEvent, dialog: HTMLDialogElement): boolean => {
	const r = dialog.getBoundingClientRect()
	if (r.width === 0 && r.height === 0) return false
	return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
}

/** One dismissal contract for dialog, sheet and alert dialog. The owner
 * decides what a dismissal means (e.g. cancelling a confirmation). */
export const useModal = (props: { isStatic?: boolean; open: () => void; close: () => void }, onDismiss?: () => void) => {
	const dialogRef = useRef<HTMLDialogElement>()
	const pressedOutside = useRef(false)
	const [isOpen, setIsOpen] = useProp<boolean>('isOpen')
	const close = () => setIsOpen(false)
	const dismiss = onDismiss ?? close

	useEffect(() => {
		const dialog = dialogRef.current
		if (!dialog) return
		pressedOutside.current = false
		const onClose = () => {
			if (dialog.open) return
			if (isOpen) close()
			props.close()
		}
		dialog.addEventListener('close', onClose)
		if (isOpen) {
			if (openModal(dialog)) props.open()
		} else {
			closeModal(dialog)
		}
		return () => dialog.removeEventListener('close', onClose)
	}, [isOpen])

	// A selection drag from the panel to the backdrop must not dismiss it.
	const onpointerdown = (e: PointerEvent) => {
		const dialog = dialogRef.current
		pressedOutside.current = !!dialog && !props.isStatic && e.target === dialog && isOutsideDialog(e, dialog)
	}
	const onclick = (e: MouseEvent) => {
		const dialog = dialogRef.current
		const startedOutside = pressedOutside.current
		pressedOutside.current = false
		if (!dialog || props.isStatic || e.target !== dialog || !isOpen) return
		const synthetic = e.detail === 0 && e.clientX === 0 && e.clientY === 0
		if (synthetic || (startedOutside && isOutsideDialog(e, dialog))) dismiss()
	}
	const oncancel = (e: Event) => interceptCancel(e, dismiss, props.isStatic || !isOpen)
	const onkeydown = (e: KeyboardEvent) => trapModalTab(e, dialogRef.current)
	return { dialogRef, setIsOpen, close, handlers: { onpointerdown, onclick, oncancel, onkeydown } }
}
