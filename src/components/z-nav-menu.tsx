import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import { floatingSurfaceStyles } from '../shared/overlay-styles'
import { computePosition, autoUpdate, applyPosition, showFloating, hideFloating } from '../shared/overlay'
import { c, css, event, useState, useHost, useEffect, useProp, useRef } from 'atomico'
import { listOf, oneOf } from '../shared/prop-types'
import { useCompactBreakpoint } from '../shared/responsive'
import { useLocale } from '../shared/locale'
import { trapModalTab } from '../shared/modal'
import { NavMenuContext } from '../shared/nav-context'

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
 * to the trigger.
 *
 * `collapse-below="small | medium | large | extra-large"` collapses the bar on
 * narrow viewports into a menu toggle button + slide-over mobile drawer
 * (`is-drawer-open`, `toggle` event) with accordion submenus.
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

	/* Compact mobile menu trigger + drawer */
	.mobile-trigger,
	.drawer-close {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--control-height-sm, 2rem);
		height: var(--control-height-sm, 2rem);
		padding: 0;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		background: var(--control-surface, transparent);
		color: var(--text-primary);
		cursor: pointer;
		transition: background-color var(--motion-fast) var(--ease-enter);
	}

	.mobile-trigger:hover,
	.drawer-close:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.mobile-trigger:focus-visible,
	.drawer-close:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.mobile-trigger svg,
	.drawer-close svg {
		width: 1rem;
		height: 1rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.mobile-backdrop {
		position: fixed;
		inset: 0;
		z-index: calc(var(--layer-overlay, 300) - 1);
		background: color-mix(in oklch, var(--surface-page) 65%, transparent);
	}

	.mobile-drawer {
		position: fixed;
		inset-block: 0;
		inset-inline-end: 0;
		z-index: var(--layer-overlay, 300);
		width: min(20rem, 85vw);
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		padding: var(--space-3);
		background: var(--z-nav-menu-bg, var(--z-overlay-bg, var(--surface-overlay)));
		border-inline-start: var(--control-border-width) solid var(--z-nav-menu-border-color, var(--border-default));
		box-shadow: var(--shadow-overlay);
		overflow-y: auto;
	}

	.mobile-drawer-head {
		display: flex;
		justify-content: flex-end;
		padding-bottom: var(--space-2);
	}

	.mobile-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-2) var(--space-2-5);
		border: 0;
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-decoration: none;
		text-align: start;
		cursor: pointer;
	}

	.mobile-item:hover {
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
	}

	.mobile-item.is-active {
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
	}

	.mobile-item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.mobile-group {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
		padding-inline-start: var(--space-3);
		margin-bottom: var(--space-1);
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
		const t = useLocale()
		const navRef = useRef<HTMLElement>()
		const floatRef = useRef<HTMLDivElement>()
		const drawerRef = useRef<HTMLDivElement>()
		const mobileTriggerRef = useRef<HTMLButtonElement>()
		const pendingMenuFocus = useRef<'first' | 'last' | null>(null)
		const [openValue, setOpenValue] = useState<string | null>(null)
		const [expandedMobile, setExpandedMobile] = useState<string[]>([])
		const [isDrawerOpen, setIsDrawerOpen] = useProp<boolean>('isDrawerOpen')
		const accessibleName = useAccessibleName()

		const isCompact = useCompactBreakpoint(
			host as unknown as { current: HTMLElement | null },
			props.collapseBelow as string | undefined,
			'viewport'
		)

		const [declarativeItems, setDeclarativeItems] = useState<NavItemT[]>([])
		const items: NavItemT[] = Array.isArray(props.items) ? (props.items as NavItemT[]) : declarativeItems

		const setDrawer = (next: boolean) => {
			if (Boolean(isDrawerOpen) === next) return
			setIsDrawerOpen(next)
			props.toggle({ isOpen: next })
			if (!next && isCompact) {
				mobileTriggerRef.current?.focus()
			}
		}

		useEffect(() => {
			if (!isCompact && isDrawerOpen) {
				setIsDrawerOpen(false)
				props.toggle({ isOpen: false })
			}
			if (isCompact && openValue) {
				setOpenValue(null)
			}
		}, [isCompact])

		useEffect(() => {
			if (!isCompact || !isDrawerOpen) return
			const onKey = (e: KeyboardEvent) => {
				if (e.key === 'Escape') {
					e.preventDefault()
					setDrawer(false)
				}
			}
			document.addEventListener('keydown', onKey)
			return () => document.removeEventListener('keydown', onKey)
		}, [isCompact, isDrawerOpen])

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
			if (!floating || !openValue || !openItem || isCompact) {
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
		}, [openValue, items.length, isCompact])

		const pick = (value: string) => {
			setOpenValue(null)
			if (isCompact && isDrawerOpen) setDrawer(false)
			props.select({ value })
		}

		const toggleMobileGroup = (key: string) => {
			setExpandedMobile((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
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

		NavMenuContext.useProvider({
			inNavMenu: true,
			value: props.value,
			openKey: openValue,
			isCompact,
			select: (val: string) => pick(val),
			setOpenKey: (key: string | null) => setOpenValue(key)
		})

		return (
			<host shadowDom>
				<nav ref={navRef} part="base" aria-label={accessibleName || undefined}>
					{isCompact ? (
						<button
							ref={mobileTriggerRef}
							type="button"
							class="mobile-trigger"
							part="trigger"
							aria-expanded={isDrawerOpen ? 'true' : 'false'}
							aria-label={isDrawerOpen ? t('closeNavigation') : t('openNavigation')}
							onclick={() => setDrawer(!isDrawerOpen)}
						>
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<line x1="4" y1="6" x2="20" y2="6" />
								<line x1="4" y1="12" x2="20" y2="12" />
								<line x1="4" y1="18" x2="20" y2="18" />
							</svg>
						</button>
					) : (
						<>
							<slot />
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
						</>
					)}
				</nav>

				{isCompact && isDrawerOpen && (
					<>
						<div class="mobile-backdrop" aria-hidden="true" onclick={() => setDrawer(false)} />
						<div
							ref={drawerRef}
							class="mobile-drawer"
							part="panel"
							role="dialog"
							aria-modal="true"
							aria-label={accessibleName || t('navigation')}
							onkeydown={(e: KeyboardEvent) => trapModalTab(e, drawerRef.current)}
						>
							<div class="mobile-drawer-head">
								<button
									type="button"
									class="drawer-close"
									part="close"
									aria-label={t('closeNavigation')}
									onclick={() => setDrawer(false)}
								>
									<svg viewBox="0 0 24 24" aria-hidden="true">
										<line x1="18" y1="6" x2="6" y2="18" />
										<line x1="6" y1="6" x2="18" y2="18" />
									</svg>
								</button>
							</div>
							{items.map((item, index) => {
								const key = item.value || item.label || String(index)
								const isActive = props.value != null && item.value === props.value
								if (item.children && item.children.length) {
									const isExpanded = expandedMobile.includes(key)
									return (
										<div key={key}>
											<button
												type="button"
												part="trigger"
												class={isActive ? 'mobile-item is-active' : 'mobile-item'}
												aria-expanded={isExpanded ? 'true' : 'false'}
												onclick={() => toggleMobileGroup(key)}
											>
												<span>{item.label}</span>
												<svg
													class="caret"
													part="icon"
													viewBox="0 0 24 24"
													aria-hidden="true"
													style={isExpanded ? 'transform: rotate(180deg)' : ''}
												>
													<polyline points="6 9 12 15 18 9" />
												</svg>
											</button>
											{isExpanded && (
												<div class="mobile-group">
													{item.children.map((child, ci) => {
														const ckey = child.value || child.label || String(ci)
														const content = (
															<>
																<span class="child-label" part="label">{child.label}</span>
																{child.description && <span class="child-desc" part="description">{child.description}</span>}
															</>
														)
														return child.href ? (
															<a
																key={ckey}
																class="child"
																part="option"
																href={child.href}
																onclick={() => setDrawer(false)}
															>
																{content}
															</a>
														) : (
															<button
																key={ckey}
																type="button"
																class="child"
																part="option"
																onclick={() => pick(child.value || child.label)}
															>
																{content}
															</button>
														)
													})}
												</div>
											)}
										</div>
									)
								}
								return item.href ? (
									<a
										key={key}
										part="option"
										class={isActive ? 'mobile-item is-active' : 'mobile-item'}
										href={item.href}
										onclick={() => setDrawer(false)}
									>
										{item.label}
									</a>
								) : (
									<button
										key={key}
										type="button"
										part="option"
										class={isActive ? 'mobile-item is-active' : 'mobile-item'}
										onclick={() => pick(item.value || item.label)}
									>
										{item.label}
									</button>
								)
							})}
						</div>
					</>
				)}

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
			collapseBelow: { type: oneOf('small', 'medium', 'large', 'extra-large'), reflect: true },
			isDrawerOpen: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			select: event<{ value: string }>({ bubbles: true, composed: true }),
			toggle: event<{ isOpen: boolean }>({ bubbles: true, composed: true })
		},
		styles: [floatingSurfaceStyles, styles]
	}
)

defineElement('z-nav-menu', ZNavMenu)
