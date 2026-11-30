import { defineElement } from '../shared/define-element'
import { c, css, useHost, useEffect, useRef, useState } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { interactionStyles } from '../shared/interaction-styles'
import { srOnlyStyles } from '../shared/accessible'
import { oneOf } from '../shared/prop-types'
import { warnLegacyOrientation } from '../shared/deprecate'
import { useLocale } from '../shared/locale'
import { hasSlottedContent } from '../shared/slot'
import { applyPosition, autoUpdate, computePosition, hideFloating, showFloating } from '../shared/overlay'

/*
 * z-toolbar, a horizontal (or `is-vertical`) action strip with real toolbar
 * semantics: role="toolbar" + roving tabindex, so the whole bar is a single tab
 * stop and arrow keys (Home/End) move focus across its controls. Holds slotted
 * z-button / z-toggle-button / z-toolbar-group, divided by z-separator.
 *
 *   <z-toolbar overflow="menu" aria-label="Formatting">
 *     <z-button kind="ghost">Bold</z-button>
 *     <z-button kind="ghost">Italic</z-button>
 *   </z-toolbar>
 *
 * `overflow` handles a too-narrow bar:
 *  - `scroll`: horizontal scrolling strip without a visible scrollbar
 *  - `wrap`: wraps controls onto multiple lines
 *  - `menu`: measures slotted controls via ResizeObserver and collapses items
 *    that do not fit into a trailing accessible overflow menu popover (without
 *    mutating any child public props or moving consumer DOM nodes).
 */
const styles = css`
	:host {
		display: flex;
		align-items: center;
		gap: var(--z-toolbar-gap, var(--space-2));
		min-width: 0;
		background: var(--z-toolbar-bg, transparent);
		padding: var(--z-toolbar-padding, 0);
		border-radius: var(--z-toolbar-radius, 0);
	}
	:host([is-vertical]),
	:host([direction='vertical']) {
		flex-direction: column;
		align-items: stretch;
	}
	:host(:not([is-vertical]):not([direction='vertical'])) ::slotted(z-separator[is-vertical]) {
		height: var(--toolbar-divider-height, auto);
		align-self: var(--toolbar-divider-align, stretch);
	}
	:host([size='sm']) {
		gap: var(--z-toolbar-gap, var(--space-1));
	}
	:host([size='lg']) {
		gap: var(--z-toolbar-gap, var(--space-3));
	}
	:host([overflow='scroll']) {
		overflow: auto;
		scrollbar-width: none;
		scroll-snap-type: x proximity;
	}
	:host([overflow='scroll'])::-webkit-scrollbar {
		display: none;
	}
	:host([overflow='wrap']) {
		flex-wrap: wrap;
	}
	:host([is-disabled]) {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}
	.base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		flex-wrap: inherit;
		gap: inherit;
		flex: 1 1 auto;
		min-width: 0;
	}
	:host([overflow='scroll']) .base {
		min-width: max-content;
	}
	:host([overflow='menu']:not([is-vertical]):not([direction='vertical'])) .base {
		flex-wrap: nowrap;
		overflow: hidden;
	}
	.items {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		flex-wrap: inherit;
		gap: inherit;
		flex: 0 1 auto;
		min-width: 0;
	}
	:host([overflow='menu']:not([is-vertical]):not([direction='vertical'])) .items {
		flex: 1 1 auto;
		flex-wrap: nowrap;
	}
	::slotted([data-z-overflow]) {
		display: none !important;
	}
	.overflow {
		margin-inline-start: auto;
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}
	.overflow[hidden] {
		display: none;
	}
	.overflow-trigger {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--control-height-md);
		height: var(--control-height-md);
		padding: 0;
		border: var(--control-border-width) solid transparent;
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-primary);
		font-family: inherit;
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}
	:host([size='sm']) .overflow-trigger {
		width: var(--control-height-sm);
		height: var(--control-height-sm);
	}
	:host([size='lg']) .overflow-trigger {
		width: var(--control-height-lg);
		height: var(--control-height-lg);
	}
	@media (hover: hover) {
		.overflow-trigger:hover {
			background: color-mix(in oklch, var(--text-primary) 10%, transparent);
		}
	}
	.overflow-trigger[aria-expanded='true'],
	.overflow-trigger:active {
		background: color-mix(in oklch, var(--text-primary) 16%, transparent);
	}
	.overflow-trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
	.overflow-trigger svg {
		width: 1rem;
		height: 1rem;
		fill: currentColor;
	}

	@media (pointer: coarse) {
		.overflow-trigger::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}

	.overflow-panel {
		position: fixed;
		left: 0;
		top: 0;
		right: auto;
		bottom: auto;
		margin: 0;
		z-index: var(--layer-menu);
		min-width: 11rem;
		max-width: min(20rem, calc(100vw - 1rem));
		padding: var(--space-1);
		box-sizing: border-box;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		background: var(--surface-overlay);
		color: var(--text-primary);
		box-shadow: var(--shadow-overlay);
		--travel: calc(var(--motion-distance-sm) * var(--motion-travel));
		opacity: 0;
		scale: var(--motion-scale-from);
		translate: 0 var(--travel);
		transition:
			opacity var(--motion-exit-fast) var(--ease-exit),
			scale var(--motion-exit-fast) var(--ease-exit),
			translate var(--motion-exit-fast) var(--ease-exit);
	}
	.overflow-panel[data-side='top'] {
		translate: 0 calc(var(--travel) * -1);
		transform-origin: bottom center;
	}
	.overflow-panel[data-side='bottom'] {
		transform-origin: top center;
	}
	.overflow-panel[data-state='open'] {
		opacity: 1;
		scale: 1;
		translate: 0 0;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			scale var(--motion-fast) var(--ease-enter),
			translate var(--motion-fast) var(--ease-enter);
	}
	.overflow-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
	}
	.menu-item {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		width: 100%;
		min-height: var(--control-height-sm);
		padding: var(--space-1-5) var(--space-2-5);
		box-sizing: border-box;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-align: start;
		cursor: pointer;
		transition: background-color var(--motion-instant) var(--ease-enter);
	}
	@media (hover: hover) {
		.menu-item:hover:not(:disabled) {
			background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		}
	}
	.menu-item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}
	.menu-item:disabled {
		opacity: var(--control-disabled-opacity);
		cursor: not-allowed;
	}
	.menu-check {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--accent-primary);
	}
	.menu-check svg {
		width: 0.875rem;
		height: 0.875rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.menu-label {
		flex: 1 1 auto;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.menu-sep {
		height: 0;
		margin: var(--space-1) var(--space-1);
		border: 0;
		border-top: var(--control-border-width) solid var(--border-default);
	}
	.slotted-overflow {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}
	.slotted-overflow[hidden] {
		display: none;
	}
`

// Controls that participate in roving tabindex (light-DOM slotted children).
const FOCUSABLE = 'z-button, z-toggle-button, z-toggle-button-group-item, z-tool-button, [role="button"], button, a[href]'

type OverflowEntryT =
	| { kind: 'separator'; key: string }
	| {
			kind: 'action'
			key: string
			label: string
			isToggle: boolean
			isChecked: boolean
			isDisabled: boolean
			source: HTMLElement
	  }

const isElementDisabled = (el: HTMLElement): boolean =>
	el.hasAttribute('disabled') || el.hasAttribute('is-disabled') || el.getAttribute('aria-disabled') === 'true'

const isSeparatorElement = (el: Element): boolean =>
	el.localName === 'z-separator' || el.getAttribute('role') === 'separator'

const readControlLabel = (el: HTMLElement): string => {
	const ariaLabel = el.getAttribute('aria-label')?.trim()
	if (ariaLabel) return ariaLabel
	const propLabel = (el as HTMLElement & { label?: string }).label?.trim()
	if (propLabel) return propLabel
	const text = el.textContent?.replace(/\s+/g, ' ').trim()
	if (text) return text
	return el.getAttribute('title')?.trim() || el.localName
}

const isToggleControl = (el: HTMLElement): boolean =>
	el.localName === 'z-toggle-button' ||
	el.localName === 'z-toggle-button-group-item' ||
	el.hasAttribute('aria-pressed') ||
	el.hasAttribute('is-pressed')

const isToggleChecked = (el: HTMLElement): boolean => {
	if (el.getAttribute('aria-pressed') === 'true') return true
	if (el.hasAttribute('is-pressed')) return true
	return Boolean((el as HTMLElement & { isPressed?: boolean }).isPressed)
}

const buildOverflowEntries = (overflowedElements: HTMLElement[]): OverflowEntryT[] => {
	const entries: OverflowEntryT[] = []
	let index = 0
	const pushSeparator = () => {
		if (entries.length === 0 || entries[entries.length - 1].kind === 'separator') return
		entries.push({ kind: 'separator', key: `sep-${index++}` })
	}
	const pushAction = (el: HTMLElement) => {
		if (el.hasAttribute('hidden') || el.hasAttribute('is-hidden')) return
		entries.push({
			kind: 'action',
			key: `act-${index++}`,
			label: readControlLabel(el),
			isToggle: isToggleControl(el),
			isChecked: isToggleChecked(el),
			isDisabled: isElementDisabled(el),
			source: el
		})
	}

	for (const el of overflowedElements) {
		if (el.hasAttribute('hidden') || el.hasAttribute('is-hidden')) continue
		if (isSeparatorElement(el)) {
			pushSeparator()
			continue
		}
		if (el.matches(FOCUSABLE)) {
			pushAction(el)
			continue
		}
		const nested = [...el.querySelectorAll<HTMLElement>(FOCUSABLE)]
		if (nested.length > 0) {
			pushSeparator()
			for (const child of nested) pushAction(child)
			pushSeparator()
		}
	}

	while (entries.length > 0 && entries[entries.length - 1].kind === 'separator') {
		entries.pop()
	}
	return entries
}

const OVERFLOW_TRIGGER_RESERVE_PX = 44

const areOverflowEntriesEqual = (a: OverflowEntryT[], b: OverflowEntryT[]): boolean => {
	if (a.length !== b.length) return false
	for (let i = 0; i < a.length; i += 1) {
		const left = a[i]
		const right = b[i]
		if (left.kind !== right.kind) return false
		if (left.kind === 'action' && right.kind === 'action') {
			if (
				left.source !== right.source ||
				left.label !== right.label ||
				left.isToggle !== right.isToggle ||
				left.isChecked !== right.isChecked ||
				left.isDisabled !== right.isDisabled
			) {
				return false
			}
		}
	}
	return true
}

export const ZToolbar = c(
	(props) => {
		warnLegacyOrientation({ tag: 'z-toolbar', attribute: 'direction', value: props.direction, flag: 'is-vertical', flagValue: 'vertical' })
		const t = useLocale()
		const host = useHost()
		const baseRef = useRef<HTMLDivElement>()
		const defaultSlotRef = useRef<HTMLSlotElement>()
		const overflowSlotRef = useRef<HTMLSlotElement>()
		const triggerRef = useRef<HTMLButtonElement>()
		const panelRef = useRef<HTMLDivElement>()
		const widthCache = useRef(new WeakMap<HTMLElement, number>())
		const statusTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

		// `direction="vertical"` is the deprecated spelling of is-vertical
		const isVertical = Boolean(props.isVertical) || props.direction === 'vertical'
		const isMenuOverflow = props.overflow === 'menu' && !isVertical
		const ariaOrientation = isVertical ? 'vertical' : 'horizontal'

		const [hasSlottedOverflow, setHasSlottedOverflow] = useState(false)
		const [overflowEntries, setOverflowEntries] = useState<OverflowEntryT[]>([])
		const [isMenuOpen, setIsMenuOpen] = useState(false)
		const [statusMessage, setStatusMessage] = useState('')
		const [entryVersion, setEntryVersion] = useState(0)

		const syncOverflowSlot = () => {
			const next = hasSlottedContent(overflowSlotRef.current)
			setHasSlottedOverflow((prev) => (prev === next ? prev : next))
		}

		// Measure direct slotted controls and mark overflowing items with `data-z-overflow`.
		// Public child props are never mutated (Rule 1).
		const measureOverflow = () => {
			const el = host.current as HTMLElement
			const directChildren = [...el.children].filter(
				(child): child is HTMLElement => child instanceof HTMLElement && !child.getAttribute('slot')
			)

			if (!isMenuOverflow) {
				for (const child of directChildren) child.removeAttribute('data-z-overflow')
				setOverflowEntries((prev) => (prev.length ? [] : prev))
				setIsMenuOpen(false)
				return
			}

			const container = baseRef.current
			if (!container) return
			const available = container.clientWidth
			if (available <= 0) return

			const style = getComputedStyle(el)
			const gap = Number.parseFloat(style.columnGap || style.gap || '0') || 0
			const cache = widthCache.current

			// Measure natural widths; use cached width for currently overflowed items
			// so ResizeObserver callbacks never toggle layout back and forth.
			const visibleChildren = directChildren.filter((c) => !c.hasAttribute('hidden') && !c.hasAttribute('is-hidden'))
			const widths: number[] = []
			for (const child of visibleChildren) {
				const isOverflowed = child.hasAttribute('data-z-overflow')
				const cached = cache.get(child)
				if (isOverflowed && cached && cached > 0) {
					widths.push(cached)
					continue
				}
				if (isOverflowed) child.removeAttribute('data-z-overflow')
				const measured = Math.ceil(child.getBoundingClientRect().width)
				if (measured > 0) cache.set(child, measured)
				widths.push(measured > 0 ? measured : (cached ?? 0))
			}

			const totalWidth = widths.reduce((sum, w, i) => sum + w + (i > 0 ? gap : 0), 0)
			const needsButton = hasSlottedOverflow || totalWidth > available + 0.5

			if (!needsButton) {
				for (const child of visibleChildren) {
					if (child.hasAttribute('data-z-overflow')) child.removeAttribute('data-z-overflow')
				}
				setOverflowEntries((prev) => (prev.length ? [] : prev))
				setIsMenuOpen((prev) => (prev ? false : prev))
				return
			}

			const triggerWidth = triggerRef.current?.offsetWidth || OVERFLOW_TRIGGER_RESERVE_PX
			const budget = Math.max(0, available - triggerWidth - gap)

			let used = 0
			let cutoff = visibleChildren.length
			for (let i = 0; i < visibleChildren.length; i += 1) {
				const w = widths[i]
				const nextUsed = used + (i > 0 ? gap : 0) + w
				if (nextUsed > budget + 0.5) {
					cutoff = i
					break
				}
				used = nextUsed
			}

			// Avoid leaving a trailing separator right before the overflow button
			while (cutoff > 0 && isSeparatorElement(visibleChildren[cutoff - 1])) {
				cutoff -= 1
			}

			const overflowed: HTMLElement[] = []
			for (let i = 0; i < visibleChildren.length; i += 1) {
				if (i >= cutoff) {
					if (!visibleChildren[i].hasAttribute('data-z-overflow')) {
						visibleChildren[i].setAttribute('data-z-overflow', '')
					}
					overflowed.push(visibleChildren[i])
				} else if (visibleChildren[i].hasAttribute('data-z-overflow')) {
					visibleChildren[i].removeAttribute('data-z-overflow')
				}
			}

			const nextEntries = buildOverflowEntries(overflowed)
			setOverflowEntries((prev) => (areOverflowEntriesEqual(prev, nextEntries) ? prev : nextEntries))
			if (nextEntries.length === 0 && !hasSlottedOverflow) setIsMenuOpen((prev) => (prev ? false : prev))
		}

		useEffect(() => {
			syncOverflowSlot()
			measureOverflow()

			const el = host.current as HTMLElement
			let measureRaf = 0
			const scheduleMeasure = () => {
				if (measureRaf) return
				measureRaf = requestAnimationFrame(() => {
					measureRaf = 0
					measureOverflow()
				})
			}

			let ro: ResizeObserver | undefined
			if (typeof ResizeObserver !== 'undefined') {
				ro = new ResizeObserver(scheduleMeasure)
				ro.observe(el)
			}
			const mo = new MutationObserver(scheduleMeasure)
			mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'is-hidden', 'is-disabled', 'disabled', 'is-pressed', 'aria-pressed', 'aria-label', 'label'] })

			return () => {
				if (measureRaf) cancelAnimationFrame(measureRaf)
				ro?.disconnect()
				mo.disconnect()
			}
		}, [isMenuOverflow, hasSlottedOverflow, entryVersion])

		// Popover open/close positioning + light-dismiss sync
		useEffect(() => {
			const panel = panelRef.current
			const trigger = triggerRef.current
			if (!panel || !trigger) return

			if (!isMenuOpen) {
				hideFloating(panel)
				return
			}

			showFloating(panel)
			const stop = autoUpdate(trigger, panel, () => {
				applyPosition(panel, computePosition(trigger, panel, { placement: 'bottom-end', offset: 6 }))
			})

			// Focus first enabled menu item on open
			requestAnimationFrame(() => {
				const firstItem = panel.querySelector<HTMLButtonElement>('.menu-item:not(:disabled)')
				firstItem?.focus()
			})

			return () => stop()
		}, [isMenuOpen])

		useEffect(() => {
			const panel = panelRef.current
			if (!panel) return
			const onToggle = (e: Event) => {
				const toggleEvent = e as ToggleEvent
				if (toggleEvent.newState === 'closed') {
					setIsMenuOpen(false)
				}
			}
			panel.addEventListener('toggle', onToggle)
			return () => panel.removeEventListener('toggle', onToggle)
		}, [])

		useEffect(() => {
			return () => {
				if (statusTimer.current) clearTimeout(statusTimer.current)
			}
		}, [])

		const showOverflowTrigger = isMenuOverflow && (overflowEntries.length > 0 || hasSlottedOverflow)

		// Roving tabindex across visible light-DOM controls + shadow overflow trigger
		useEffect(() => {
			const el = host.current as HTMLElement
			const getVisibleItems = (): HTMLElement[] => {
				const lightItems = [...el.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
					(item) => !item.hasAttribute('data-z-overflow') && !item.closest('[data-z-overflow]')
				)
				if (showOverflowTrigger && triggerRef.current) {
					lightItems.push(triggerRef.current)
				}
				return lightItems
			}

			const setRoving = (activeIdx = 0) => {
				const list = getVisibleItems()
				if (!list.length) return
				const clamped = Math.max(0, Math.min(activeIdx, list.length - 1))
				list.forEach((item, i) => {
					item.tabIndex = i === clamped ? 0 : -1
				})
			}

			const resolveTargetItem = (e: Event, list: HTMLElement[]): number => {
				const path = e.composedPath()
				for (const node of path) {
					const idx = list.indexOf(node as HTMLElement)
					if (idx >= 0) return idx
				}
				return -1
			}

			const onKeyDown = (e: KeyboardEvent) => {
				// Ignore key events originating inside the open overflow menu popover
				if (panelRef.current && e.composedPath().includes(panelRef.current)) return
				const list = getVisibleItems()
				if (!list.length) return
				const cur = resolveTargetItem(e, list)
				if (cur < 0) return

				const rtl = !isVertical && getComputedStyle(el).direction === 'rtl'
				const next = isVertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight'
				const prev = isVertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft'

				let to = cur
				if (e.key === next) to = (cur + 1) % list.length
				else if (e.key === prev) to = (cur - 1 + list.length) % list.length
				else if (e.key === 'Home') to = 0
				else if (e.key === 'End') to = list.length - 1
				else return

				e.preventDefault()
				setRoving(to)
				list[to].focus()
			}

			const onFocusIn = (e: FocusEvent) => {
				if (panelRef.current && e.composedPath().includes(panelRef.current)) return
				const list = getVisibleItems()
				const idx = resolveTargetItem(e, list)
				if (idx >= 0) setRoving(idx)
			}

			const onKeyDownListener = onKeyDown as EventListener
			const onFocusInListener = onFocusIn as EventListener
			setRoving()
			el.addEventListener('keydown', onKeyDownListener)
			el.addEventListener('focusin', onFocusInListener)
			const shadow = el.shadowRoot
			shadow?.addEventListener('keydown', onKeyDownListener)
			shadow?.addEventListener('focusin', onFocusInListener)

			const mo = new MutationObserver(() => setRoving())
			mo.observe(el, { childList: true, subtree: true })

			return () => {
				el.removeEventListener('keydown', onKeyDownListener)
				el.removeEventListener('focusin', onFocusInListener)
				shadow?.removeEventListener('keydown', onKeyDownListener)
				shadow?.removeEventListener('focusin', onFocusInListener)
				mo.disconnect()
			}
		}, [isVertical, props.overflow, showOverflowTrigger, overflowEntries.length])

		const announce = (message: string, delayMs = 0) => {
			if (statusTimer.current) clearTimeout(statusTimer.current)
			const write = () => {
				setStatusMessage('')
				requestAnimationFrame(() => setStatusMessage(message))
			}
			if (delayMs > 0) statusTimer.current = setTimeout(write, delayMs)
			else write()
		}

		const activateOverflowItem = (entry: Extract<OverflowEntryT, { kind: 'action' }>, keepOpen: boolean) => {
			if (entry.isDisabled) return
			entry.source.click()
			setEntryVersion((v) => v + 1)
			const nextChecked = entry.isToggle ? !entry.isChecked : false
			const msg = entry.isToggle ? `${entry.label} ${nextChecked ? 'on' : 'off'}` : entry.label
			if (!keepOpen) {
				setIsMenuOpen(false)
				triggerRef.current?.focus()
				announce(msg, 350)
			} else {
				announce(msg, 0)
			}
		}

		const onMenuKeyDown = (e: KeyboardEvent) => {
			const panel = panelRef.current
			if (!panel) return
			const items = [...panel.querySelectorAll<HTMLButtonElement>('.menu-item:not(:disabled)')]
			if (!items.length) return
			const current = items.indexOf((e.composedPath()[0] as HTMLButtonElement) ?? null)

			if (e.key === 'ArrowDown') {
				e.preventDefault()
				items[(current + 1) % items.length].focus()
			} else if (e.key === 'ArrowUp') {
				e.preventDefault()
				items[(current - 1 + items.length) % items.length].focus()
			} else if (e.key === 'Home') {
				e.preventDefault()
				items[0].focus()
			} else if (e.key === 'End') {
				e.preventDefault()
				items[items.length - 1].focus()
			} else if (e.key === 'Escape') {
				e.preventDefault()
				setIsMenuOpen(false)
				triggerRef.current?.focus()
			} else if (e.key === 'Tab') {
				// Close popover on Tab without trapping focus
				setIsMenuOpen(false)
			}
		}

		const onTriggerKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'ArrowDown' && !isMenuOpen) {
				e.preventDefault()
				setIsMenuOpen(true)
			}
		}

		return (
			<host shadowDom role='toolbar' aria-orientation={ariaOrientation}>
				<div class='base' part='base' ref={baseRef}>
					<div class='items'>
						<slot ref={defaultSlotRef} onslotchange={measureOverflow} />
					</div>

					{!isMenuOverflow && (
						<div class='overflow' hidden={!hasSlottedOverflow}>
							<slot ref={overflowSlotRef} name='overflow' onslotchange={syncOverflowSlot} />
						</div>
					)}

					{isMenuOverflow && (
						<div class='overflow' hidden={!showOverflowTrigger}>
							<button
								ref={triggerRef}
								type='button'
								class='overflow-trigger'
								part='trigger'
								aria-label={t('moreActions')}
								aria-haspopup='menu'
								aria-expanded={isMenuOpen ? 'true' : 'false'}
								onclick={() => setIsMenuOpen((open) => !open)}
								onkeydown={onTriggerKeyDown}
							>
								<svg viewBox='0 0 24 24' aria-hidden='true'>
									<circle cx='12' cy='5' r='1.75' />
									<circle cx='12' cy='12' r='1.75' />
									<circle cx='12' cy='19' r='1.75' />
								</svg>
							</button>
							<div
								ref={panelRef}
								class='overflow-panel'
								part='panel'
								popover='auto'
								role='menu'
								aria-label={t('moreActions')}
								onkeydown={onMenuKeyDown}
							>
								<div class='overflow-list'>
									{overflowEntries.map((entry) =>
										entry.kind === 'separator' ? (
											<div key={entry.key} class='menu-sep' role='separator' />
										) : (
											<button
												key={entry.key}
												type='button'
												class='menu-item'
												part='option'
												role={entry.isToggle ? 'menuitemcheckbox' : 'menuitem'}
												aria-checked={entry.isToggle ? (entry.isChecked ? 'true' : 'false') : undefined}
												disabled={entry.isDisabled}
												tabindex='-1'
												onclick={() => activateOverflowItem(entry, false)}
												onkeydown={(e: KeyboardEvent) => {
													if (e.key === ' ' && entry.isToggle) {
														e.preventDefault()
														activateOverflowItem(entry, true)
													}
												}}
											>
												{entry.isToggle && (
													<span class='menu-check' aria-hidden='true'>
														{entry.isChecked && (
															<svg viewBox='0 0 24 24'>
																<polyline points='5 12 10 17 19 6' />
															</svg>
														)}
													</span>
												)}
												<span class='menu-label'>{entry.label}</span>
											</button>
										)
									)}
									<div class='slotted-overflow' hidden={!hasSlottedOverflow}>
										<slot ref={overflowSlotRef} name='overflow' onslotchange={syncOverflowSlot} />
									</div>
								</div>
							</div>
						</div>
					)}
				</div>
				<span class='sr-only' role='status' aria-live='polite'>
					{statusMessage}
				</span>
			</host>
		)
	},
	{
		props: {
			size: { type: oneOf('sm', 'md', 'lg'), reflect: true },
			isVertical: { type: Boolean, reflect: true },
			/** @deprecated use is-vertical */
			direction: { type: oneOf('horizontal', 'vertical'), reflect: true },
			overflow: { type: oneOf('scroll', 'wrap', 'menu'), reflect: true },
			isDisabled: { type: Boolean, reflect: true }
		},
		styles: [themedScrollbarStyles, styles, interactionStyles, srOnlyStyles]
	}
)

defineElement('z-toolbar', ZToolbar)
