import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import { floatingSurfaceStyles } from '../shared/overlay-styles'
import { computePosition, autoUpdate, applyPosition, showFloating, hideFloating } from '../shared/overlay'
import { c, css, event, useState, useHost, useEffect, useRef } from 'atomico'
import { listOf, oneOf } from '../shared/prop-types'

/*
 * z-nav-menu, a horizontal navigation bar driven by an `items` array property:
 *   el.items = [
 *     { value, label, href? },
 *     { value, label, children: [{ value, label, href?, description? }] }
 *   ]
 * Top-level items with `children` open a top-layer Popover panel anchored to
 * the trigger (escaping overflow/stacking contexts). Keyboard: ArrowLeft /
 * ArrowRight / Home / End move across the top bar (RTL-aware); ArrowDown /
 * ArrowUp open a submenu and navigate items; Escape closes and restores focus
 * to the trigger. Fires `select` with { value } when a non-link item is chosen.
 */
const styles = css`
	:host {
		display: block;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	nav {
		display: flex;
		align-items: center;
		gap: var(--z-nav-menu-gap, var(--space-1));
	}

	.top {
		position: relative;
	}

	.trigger {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		background: transparent;
		border: 0;
		padding: var(--space-2) var(--space-3);
		border-radius: var(--radius-md);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-secondary);
		text-decoration: none;
		cursor: pointer;
		white-space: nowrap;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.trigger:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
	}

	.trigger.is-active {
		color: var(--text-strong);
	}

	.trigger.is-open {
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 8%, transparent);
	}

	.trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.caret {
		width: 0.75rem;
		height: 0.75rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.trigger.is-open .caret {
		transform: rotate(180deg);
	}

	.panel {
		min-width: var(--z-nav-menu-panel-min-width, 16rem);
		background: var(--z-nav-menu-bg, var(--z-overlay-bg, var(--surface-overlay)));
		border-color: var(--z-nav-menu-border-color, var(--z-overlay-border-color, var(--border-default)));
		border-radius: var(--z-nav-menu-radius, var(--z-overlay-radius, var(--radius-md)));
		padding: var(--z-nav-menu-panel-padding, var(--space-1-5));
		pointer-events: auto;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.child {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		text-decoration: none;
		background: transparent;
		border: 0;
		font-family: inherit;
		text-align: start;
		cursor: pointer;
	}

	.child:hover,
	.child:focus-visible {
		background: color-mix(in oklch, var(--tone) 12%, transparent);
		outline: none;
	}

	.child:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
	}

	.child .child-label {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
	}

	.child .child-desc {
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
	}
`

export type NavMenuChildT = { value?: string; label: string; href?: string; description?: string }
export type NavMenuItemT = { value?: string; label: string; href?: string; children?: NavMenuChildT[] }
type ChildT = NavMenuChildT
type NavItemT = NavMenuItemT

const getDeclarativeItems = (host: HTMLElement): NavItemT[] => {
	const elements = Array.from(host.children)
	const entries = elements.filter((element) => {
		return element.matches('[data-nav-item]')
	})
	return entries.map((element) => {
		const childElements = Array.from(element.querySelectorAll(':scope > [data-nav-item]'))
		const children = childElements.map((child) => {
			return {
				label: child.getAttribute('label') || '',
				value: child.getAttribute('value') || undefined,
				href: child.getAttribute('href') || undefined,
				description: child.getAttribute('description') || undefined
			}
		})
		return {
			label: element.getAttribute('label') || '',
			value: element.getAttribute('value') || undefined,
			href: element.getAttribute('href') || undefined,
			children
		}
	})
}

export const ZNavMenu = c(
	(props) => {
		const host = useHost()
		const navRef = useRef<HTMLElement>()
		const floatRef = useRef<HTMLDivElement>()
		const pendingMenuFocus = useRef<'first' | 'last' | null>(null)
		const [openValue, setOpenValue] = useState<string | null>(null)
		const accessibleName = useAccessibleName()

		const [declarativeItems, setDeclarativeItems] = useState<NavItemT[]>([])
		const items: NavItemT[] = Array.isArray(props.items) ? (props.items as NavItemT[]) : declarativeItems

		useEffect(() => {
			const element = host.current as HTMLElement
			const updateItems = () => {
				setDeclarativeItems(getDeclarativeItems(element))
			}
			updateItems()
			const observer = new MutationObserver(updateItems)
			observer.observe(element, { childList: true, subtree: true, attributes: true })
			return () => {
				observer.disconnect()
			}
		}, [])

		const getTopTriggers = (): HTMLElement[] =>
			Array.from(navRef.current?.querySelectorAll<HTMLElement>('.trigger') ?? [])

		const getMenuItems = (): HTMLElement[] =>
			Array.from(floatRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])

		const findTriggerByKey = (key: string): HTMLElement | undefined =>
			getTopTriggers().find((el) => el.dataset.navKey === key)

		const openItem = items.find((item, index) => {
			const key = item.value || item.label || String(index)
			return key === openValue && item.children && item.children.length > 0
		})

		useEffect(() => {
			const floating = floatRef.current
			if (!floating || !openValue || !openItem) {
				if (floating) hideFloating(floating)
				return
			}
			const anchor = findTriggerByKey(openValue)
			if (!anchor) {
				hideFloating(floating)
				return
			}
			showFloating(floating)
			const update = () =>
				applyPosition(
					floating,
					computePosition(anchor, floating, {
						placement: 'bottom-start',
						offset: 6
					})
				)
			const cleanup = autoUpdate(anchor, floating, update)

			if (pendingMenuFocus.current) {
				const target = pendingMenuFocus.current
				pendingMenuFocus.current = null
				requestAnimationFrame(() => {
					const menuItems = getMenuItems()
					if (menuItems.length === 0) return
					;(target === 'last' ? menuItems[menuItems.length - 1] : menuItems[0]).focus()
				})
			}

			const onDocumentPointerDown = (e: Event) => {
				if (!e.composedPath().includes(host.current as EventTarget)) setOpenValue(null)
			}
			const onKey = (e: KeyboardEvent) => {
				if (e.key !== 'Escape') return
				e.preventDefault()
				const keyToFocus = openValue
				setOpenValue(null)
				findTriggerByKey(keyToFocus)?.focus()
			}
			document.addEventListener('pointerdown', onDocumentPointerDown)
			document.addEventListener('keydown', onKey)
			return () => {
				cleanup()
				document.removeEventListener('pointerdown', onDocumentPointerDown)
				document.removeEventListener('keydown', onKey)
				hideFloating(floating)
			}
		}, [openValue, items.length])

		const pick = (value: string) => {
			setOpenValue(null)
			props.select({ value })
		}

		const moveTopFocus = (fromIndex: number, delta: number) => {
			const triggers = getTopTriggers()
			if (triggers.length === 0) return
			const next = (fromIndex + delta + triggers.length) % triggers.length
			setOpenValue(null)
			triggers[next]?.focus()
		}

		const onTopKeyDown = (e: KeyboardEvent, index: number, key: string, hasChildren: boolean) => {
			const isRtl = getComputedStyle(host.current as HTMLElement).direction === 'rtl'
			const forward = isRtl ? 'ArrowLeft' : 'ArrowRight'
			const backward = isRtl ? 'ArrowRight' : 'ArrowLeft'

			if (e.key === forward) {
				e.preventDefault()
				moveTopFocus(index, 1)
			} else if (e.key === backward) {
				e.preventDefault()
				moveTopFocus(index, -1)
			} else if (e.key === 'Home') {
				e.preventDefault()
				setOpenValue(null)
				getTopTriggers()[0]?.focus()
			} else if (e.key === 'End') {
				e.preventDefault()
				const triggers = getTopTriggers()
				setOpenValue(null)
				triggers[triggers.length - 1]?.focus()
			} else if (hasChildren && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
				e.preventDefault()
				pendingMenuFocus.current = e.key === 'ArrowUp' ? 'last' : 'first'
				setOpenValue(key)
			}
		}

		const onPanelKeyDown = (e: KeyboardEvent) => {
			const menuItems = getMenuItems()
			if (menuItems.length === 0) return
			const active = (host.current.shadowRoot?.activeElement as HTMLElement | null) ?? null
			const currentIndex = active ? menuItems.indexOf(active) : -1
			const isRtl = getComputedStyle(host.current as HTMLElement).direction === 'rtl'
			const forward = isRtl ? 'ArrowLeft' : 'ArrowRight'
			const backward = isRtl ? 'ArrowRight' : 'ArrowLeft'

			if (e.key === 'ArrowDown') {
				e.preventDefault()
				const next = currentIndex < 0 ? 0 : (currentIndex + 1) % menuItems.length
				menuItems[next]?.focus()
			} else if (e.key === 'ArrowUp') {
				e.preventDefault()
				const prev = currentIndex <= 0 ? menuItems.length - 1 : currentIndex - 1
				menuItems[prev]?.focus()
			} else if (e.key === 'Home') {
				e.preventDefault()
				menuItems[0]?.focus()
			} else if (e.key === 'End') {
				e.preventDefault()
				menuItems[menuItems.length - 1]?.focus()
			} else if (e.key === forward || e.key === backward) {
				e.preventDefault()
				const triggers = getTopTriggers()
				const topIndex = openValue ? triggers.findIndex((el) => el.dataset.navKey === openValue) : -1
				if (topIndex >= 0) moveTopFocus(topIndex, e.key === forward ? 1 : -1)
			}
		}

		return (
			<host shadowDom>
				<nav ref={navRef} part="base" aria-label={accessibleName || undefined}>
					{items.map((item, index) => {
						const key = item.value || item.label || String(index)
						const isActive = props.value != null && item.value === props.value
						if (item.children && item.children.length) {
							const isOpen = openValue === key
							const triggerClass = ['trigger']
								.concat(isActive ? ['is-active'] : [])
								.concat(isOpen ? ['is-open'] : [])
								.join(' ')
							return (
								<div key={key} class="top">
									<button
										type="button"
										part="trigger"
										class={triggerClass}
										data-nav-key={key}
										aria-haspopup="menu"
										aria-expanded={isOpen ? 'true' : 'false'}
										onclick={() => setOpenValue(isOpen ? null : key)}
										onkeydown={(e: KeyboardEvent) => onTopKeyDown(e, index, key, true)}
									>
										{item.label}
										<svg class="caret" part="icon" viewBox="0 0 24 24" aria-hidden="true">
											<polyline points="6 9 12 15 18 9" />
										</svg>
									</button>
								</div>
							)
						}

						const triggerClass = isActive ? 'trigger is-active' : 'trigger'
						return item.href ? (
							<a
								key={key}
								part="trigger"
								class={triggerClass}
								data-nav-key={key}
								href={item.href}
								onkeydown={(e: KeyboardEvent) => onTopKeyDown(e, index, key, false)}
							>
								{item.label}
							</a>
						) : (
							<button
								key={key}
								type="button"
								part="trigger"
								class={triggerClass}
								data-nav-key={key}
								onclick={() => pick(item.value || item.label)}
								onkeydown={(e: KeyboardEvent) => onTopKeyDown(e, index, key, false)}
							>
								{item.label}
							</button>
						)
					})}
				</nav>

				<div ref={floatRef} class="surface panel" part="panel" popover="manual" role="menu" onkeydown={onPanelKeyDown}>
					{openItem?.children?.map((child, ci) => {
						const ckey = child.value || child.label || String(ci)
						const content = (
							<>
								<span class="child-label" part="label">{child.label}</span>
								{child.description && <span class="child-desc" part="description">{child.description}</span>}
							</>
						)
						return child.href ? (
							<a key={ckey} class="child" part="option" href={child.href} role="menuitem" onclick={() => setOpenValue(null)}>
								{content}
							</a>
						) : (
							<button
								key={ckey}
								type="button"
								class="child"
								part="option"
								role="menuitem"
								onclick={() => pick(child.value || child.label)}
							>
								{content}
							</button>
						)
					})}
				</div>
			</host>
		)
	},
	{
		props: {
			items: { type: listOf<NavMenuItemT>() },
			value: { type: String, reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isHidden: { type: Boolean, reflect: true },
			select: event<{ value: string }>({ bubbles: true, composed: true })
		},
		styles: [floatingSurfaceStyles, styles]
	}
)

defineElement('z-nav-menu', ZNavMenu)
