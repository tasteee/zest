import { useEffect, useHost, useState } from 'atomico'

/*
 * Popup trigger <-> overlay public contract (Rule 6, Rule 11).
 *
 * A menu or popover cannot set `aria-haspopup` / `aria-expanded` on a
 * role-less custom element host like `<z-button>`: ARIA forbids those
 * attributes on generic roles (axe `aria-allowed-attr`), because the button
 * role lives on the native `<button>` inside the shadow root.
 *
 * Custom triggers opt in with `enablePopupTrigger(ctor)` + `usePopupTrigger()`,
 * receiving popup state through `setPopupTrigger()` without touching the host's
 * ARIA attributes. Native triggers (`<button>`) receive standard attributes.
 */

const POPUP_STATE = Symbol.for('zest/popup-trigger/state')
const POPUP_NOTIFY = Symbol.for('zest/popup-trigger/notify')
const POPUP_INSTALLED = Symbol.for('zest/popup-trigger/installed')
const HOST_POPUP_ATTRIBUTES = ['aria-haspopup', 'aria-expanded']

export type PopupTriggerStateT = {
	haspopup?: string
	expanded?: boolean
}

export type PopupTriggerHostT = HTMLElement & {
	setPopupTrigger: (state: PopupTriggerStateT | null) => void
	[POPUP_STATE]?: PopupTriggerStateT | null
	[POPUP_NOTIFY]?: () => void
	[POPUP_INSTALLED]?: boolean
	update?: () => Promise<void>
}

export const enablePopupTrigger = (constructor: CustomElementConstructor): void => {
	const prototype = constructor.prototype as PopupTriggerHostT
	if (prototype[POPUP_INSTALLED]) return
	prototype[POPUP_INSTALLED] = true

	Object.defineProperty(prototype, 'setPopupTrigger', {
		value(this: PopupTriggerHostT, state: PopupTriggerStateT | null) {
			const prev = this[POPUP_STATE] ?? null
			if (prev?.haspopup === state?.haspopup && prev?.expanded === state?.expanded) return
			this[POPUP_STATE] = state ? { ...state } : null
			this[POPUP_NOTIFY]?.()
			void this.update?.()
		},
		configurable: true
	})
}

export const isPopupTrigger = (node: unknown): node is PopupTriggerHostT =>
	node instanceof HTMLElement && typeof (node as Partial<PopupTriggerHostT>).setPopupTrigger === 'function'

export const syncPopupTrigger = (trigger: HTMLElement | undefined, haspopup: string, isOpen: boolean): void => {
	if (!trigger) return
	if (isPopupTrigger(trigger)) {
		trigger.setPopupTrigger({ haspopup, expanded: isOpen })
		return
	}
	trigger.setAttribute('aria-haspopup', haspopup)
	trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
}

export const usePopupTrigger = (): { ariaHasPopup?: string; ariaExpanded?: 'true' | 'false' } => {
	const host = useHost() as unknown as { current: PopupTriggerHostT }
	const [state, setState] = useState<PopupTriggerStateT | null>(() => host.current[POPUP_STATE] ?? null)
	const [, setTick] = useState(0)

	useEffect(() => {
		const element = host.current
		const sync = () => setState(element[POPUP_STATE] ?? null)
		element[POPUP_NOTIFY] = sync
		sync()
		return () => {
			if (element[POPUP_NOTIFY] === sync) delete element[POPUP_NOTIFY]
		}
	}, [])

	useEffect(() => {
		const element = host.current
		if (typeof MutationObserver === 'undefined') return
		const observer = new MutationObserver(() => setTick((tick) => tick + 1))
		observer.observe(element, { attributes: true, attributeFilter: HOST_POPUP_ATTRIBUTES })
		return () => observer.disconnect()
	}, [])

	const current = host.current[POPUP_STATE] ?? state
	const hostHasPopup = host.current.getAttribute('aria-haspopup') ?? undefined
	const hostExpanded = host.current.getAttribute('aria-expanded')

	const ariaHasPopup = current?.haspopup ?? hostHasPopup
	const ariaExpanded =
		current?.expanded !== undefined
			? (current.expanded ? 'true' : 'false')
			: (hostExpanded === 'true' || hostExpanded === 'false' ? hostExpanded : undefined)

	return { ariaHasPopup, ariaExpanded }
}
