import { defineElement } from '../shared/define-element'
import { c, css, event, useState, useEffect, useHost, useProp, useRef } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { listOf, oneOf } from '../shared/prop-types'
import { useCompactBreakpoint } from '../shared/responsive'
import { useLocale } from '../shared/locale'
import { trapModalTab } from '../shared/modal'
import { SidebarContext } from '../shared/nav-context'
import { isIconSource } from '../shared/icon-registry'
import './z-icon'

/*
 * z-sidebar, a vertical navigation rail driven by an `items` array property.
 * Entries are either links or groups:
 *   el.items = [
 *     { value, label, icon?, badge? },                     // top-level link
 *     { label: 'Workspace', items: [ { value, label, icon? } ] }  // group
 *   ]
 * Groups may nest one level (a group's items can include sub-groups, shown as
 * quieter sub-headings). Items render in the order given, and a group's label
 * doubles as a disclosure trigger, clicking it collapses/expands that group
 * (open by default). The entry whose value matches the `value` property is
 * marked active with an accent tint and rule. A `header` slot and `footer`
 * slot bracket the nav, put a logo up top, a settings/account row at the
 * bottom, so this can double as a full site nav bar; their reserved
 * padding/border only appears once something is actually slotted in.
 *
 * `collapse-below="small | medium | large | extra-large"` adds built-in narrow
 * viewport responsiveness: `collapse-mode="drawer"` (default) collapses the
 * sidebar into a toggle button + slide-over modal drawer (`is-drawer-open`,
 * `toggle` event), while `collapse-mode="rail"` collapses to an icon rail
 * without mutating the consumer's `is-collapsed` prop.
 */
const styles = css`
	:host {
		display: flex;
		flex-direction: column;
		width: var(--z-sidebar-width, 16rem);
		box-sizing: border-box;
		height: 100%;
		min-height: 0;
		max-height: 100%;
		background: var(--z-sidebar-bg, var(--surface-page));
		border: var(--control-border-width) solid var(--z-sidebar-border-color, var(--border-default));
		border-radius: var(--z-sidebar-radius, var(--radius-lg));
		padding: var(--space-2) var(--space-3) var(--space-3);
		color: var(--text-primary);
		--tone: var(--accent-primary-text, var(--accent-primary));
		transition: width var(--motion-fast) var(--ease-enter);
		user-select: none;
		-webkit-user-select: none;
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-collapsed]),
	:host([data-compact-mode='rail']) {
		width: var(--z-sidebar-collapsed-width, 4rem);
	}

	:host([data-compact-mode='drawer']) {
		width: auto;
		height: auto;
		max-height: none;
		padding: 0;
		border: none;
		background: transparent;
		border-radius: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-docked]) {
		background: var(--z-sidebar-bg, transparent);
		border: none;
		border-inline-end: var(--control-border-width) solid var(--z-sidebar-border-color, var(--border-default));
		border-radius: 0;
		padding: var(--space-2) 0 var(--space-3);
	}

	:host([is-docked][data-compact-mode='drawer']) {
		border-inline-end: none;
		padding: 0;
	}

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

	.backdrop {
		position: fixed;
		inset: 0;
		z-index: calc(var(--layer-overlay, 300) - 1);
		background: color-mix(in oklch, var(--surface-page) 65%, transparent);
	}

	.drawer-close-row {
		display: flex;
		justify-content: flex-end;
		padding-bottom: var(--space-2);
	}

	.base {
		display: flex;
		flex-direction: column;
		flex: 1 1 auto;
		min-height: 0;
		width: 100%;
	}

	.base.is-drawer-panel {
		position: fixed;
		inset-block: 0;
		inset-inline-start: 0;
		z-index: var(--layer-overlay, 300);
		width: min(var(--z-sidebar-width, 16rem), 85vw);
		max-width: 20rem;
		box-sizing: border-box;
		padding: var(--space-3);
		background: var(--z-sidebar-bg, var(--surface-overlay));
		border-inline-end: var(--control-border-width) solid var(--z-sidebar-border-color, var(--border-default));
		box-shadow: var(--shadow-overlay);
		transition: translate var(--motion-slow) var(--ease-enter);
	}

	.base.is-drawer-panel.is-closed {
		visibility: hidden;
		pointer-events: none;
		translate: -105% 0;
	}

	.base.is-drawer-panel.is-open {
		visibility: visible;
		pointer-events: auto;
		translate: 0 0;
	}

	.head.has-content {
		padding: var(--space-1) var(--space-2) var(--space-3);
	}

	.foot.has-content {
		margin-top: auto;
		padding-top: var(--space-3);
		border-top: var(--control-border-width) solid var(--border-default);
	}

	nav {
		display: flex;
		flex-direction: column;
		flex: 1 1 auto;
		min-height: 0;
		gap: var(--z-sidebar-gap, var(--space-1));
		overflow-y: auto;
		padding-inline-end: var(--space-2);
	}

	@supports not selector(::-webkit-scrollbar) {
		nav {
			scrollbar-width: thin;
			scrollbar-color: var(--border-default) transparent;
		}
	}

	nav::-webkit-scrollbar {
		width: 6px;
	}
	nav::-webkit-scrollbar-track {
		background: transparent;
	}
	nav::-webkit-scrollbar-thumb {
		background: var(--border-default);
		border-radius: var(--radius-full);
	}
	nav::-webkit-scrollbar-thumb:hover {
		background: var(--border-strong);
	}
	nav::-webkit-scrollbar-button {
		display: none;
		width: 0;
		height: 0;
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: var(--z-sidebar-gap, var(--space-1));
	}

	.group-label {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-1-5) var(--space-2-5) var(--space-2-5);
		font-family: inherit;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-secondary);
		background: transparent;
		border: 0;
		text-align: start;
		cursor: pointer;
		white-space: nowrap;
		overflow: hidden;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.group:first-child > .group-label {
		padding-top: var(--space-2);
	}

	.group .group .group-label {
		padding: var(--space-2) var(--space-2-5) var(--space-0-5) var(--space-5);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0;
		text-transform: none;
	}

	.group .group .group-chevron {
		display: none;
	}

	.group-label:hover {
		color: var(--text-primary);
	}

	.group-label:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.group-label > span {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.group-chevron {
		width: 0.75rem;
		height: 0.75rem;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		transform: rotate(180deg);
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.group.is-closed .group-chevron {
		transform: rotate(0deg);
	}

	.base.is-rail .group-label {
		visibility: hidden;
		height: 0.5rem;
		padding: 0;
	}

	.link {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-md);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		text-decoration: none;
		background: transparent;
		border: 0;
		text-align: start;
		width: 100%;
		box-sizing: border-box;
		cursor: pointer;
		white-space: nowrap;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.link:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
	}

	.link.is-active {
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
	}

	.base:not(.is-rail) .group .link {
		margin-inline-start: var(--space-2);
		width: calc(100% - 0.5rem);
	}

	.group > .link:last-child,
	.group > .group:last-child {
		margin-bottom: var(--space-4);
	}

	.group .group > .link:last-child {
		margin-bottom: var(--space-2);
	}

	.base:not(.is-rail) .group .group .link {
		margin-inline-start: var(--space-4);
		width: calc(100% - 1rem);
	}

	.link:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.icon,
	.initial {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.125rem;
		height: 1.125rem;
		flex-shrink: 0;
	}

	.initial {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
	}

	.base:not(.is-rail) .initial {
		display: none;
	}

	.link-label {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			max-width var(--motion-fast) var(--ease-enter);
	}

	.base.is-rail .link-label {
		opacity: 0;
		max-width: 0;
		pointer-events: none;
	}
	.base.is-rail .badge {
		display: none;
	}

	.base.is-rail .link {
		justify-content: center;
		gap: 0;
		padding-inline: 0;
	}

	.badge {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		padding: 0.0625rem var(--space-1-5);
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--tone) 18%, transparent);
		color: var(--tone);
	}

	@media (prefers-reduced-motion: reduce) {
		:host,
		.base.is-drawer-panel {
			transition: none;
		}
	}
`

export type SidebarLinkT = { value?: string; label: string; href?: string; icon?: string; badge?: string }
export type SidebarGroupT = { label?: string; items: SidebarEntryT[] }
export type SidebarEntryT = SidebarLinkT | SidebarGroupT
type LinkT = SidebarLinkT
type GroupT = SidebarGroupT
type EntryT = SidebarEntryT

const isGroup = (entry: EntryT): entry is GroupT => Array.isArray((entry as GroupT).items)

export const ZSidebar = c(
	(props) => {
		const entries: EntryT[] = Array.isArray(props.items) ? (props.items as EntryT[]) : []
		const [hasHeader, setHasHeader] = useState(false)
		const [hasFooter, setHasFooter] = useState(false)
		const [closedGroups, setClosedGroups] = useState<string[]>([])
		const [isDrawerOpen, setIsDrawerOpen] = useProp<boolean>('isDrawerOpen')
		const host = useHost()
		const t = useLocale()
		const panelRef = useRef<HTMLDivElement>()
		const triggerRef = useRef<HTMLButtonElement>()

		const isCompact = useCompactBreakpoint(
			host as unknown as { current: HTMLElement | null },
			props.collapseBelow as string | undefined,
			'viewport'
		)
		const compactMode = isCompact ? ((props.collapseMode as string) === 'rail' ? 'rail' : 'drawer') : undefined
		const isDrawerMode = compactMode === 'drawer'
		const isEffectiveRail = Boolean(props.isCollapsed) || compactMode === 'rail'

		const setDrawer = (next: boolean) => {
			if (Boolean(isDrawerOpen) === next) return
			setIsDrawerOpen(next)
			props.toggle({ isOpen: next })
			if (!next && isDrawerMode) {
				triggerRef.current?.focus()
			}
		}

		useEffect(() => {
			const el = host.current as HTMLElement | null
			if (!el) return
			if (compactMode) el.dataset.compactMode = compactMode
			else delete el.dataset.compactMode
		}, [compactMode])

		useEffect(() => {
			if (!isDrawerMode && isDrawerOpen) {
				setIsDrawerOpen(false)
				props.toggle({ isOpen: false })
			}
		}, [isDrawerMode])

		useEffect(() => {
			if (!isDrawerMode || !isDrawerOpen) return
			const onKeyDown = (e: KeyboardEvent) => {
				if (e.key === 'Escape') {
					e.preventDefault()
					setDrawer(false)
				}
			}
			document.addEventListener('keydown', onKeyDown)
			return () => document.removeEventListener('keydown', onKeyDown)
		}, [isDrawerMode, isDrawerOpen])

		// Keeps the active link in view. A changed value nudges the list the
		// least distance; a list that was hidden and is now shown (a closed
		// drawer or sheet opening) centers the link, since nothing scrolled it
		// while it had no size.
		const revealActive = (isCentered: boolean) => {
			const root = (host.current as HTMLElement).shadowRoot
			const nav = root?.querySelector('nav')
			const active = root?.querySelector('.is-active')
			if (!nav || !active) return
			const bounds = nav.getBoundingClientRect()
			const rect = active.getBoundingClientRect()
			if (bounds.height === 0) return
			const isAbove = rect.top < bounds.top
			const isBelow = rect.bottom > bounds.bottom
			if (!isAbove && !isBelow) return
			if (isCentered) nav.scrollTop += rect.top + rect.height / 2 - (bounds.top + bounds.height / 2)
			else if (isAbove) nav.scrollTop -= bounds.top - rect.top + 12
			else nav.scrollTop += rect.bottom - bounds.bottom + 12
		}

		useEffect(() => revealActive(false), [props.value])

		useEffect(() => {
			const nav = (host.current as HTMLElement).shadowRoot?.querySelector('nav')
			if (!nav || typeof ResizeObserver === 'undefined') return
			let wasShown = nav.getBoundingClientRect().height > 0
			const observer = new ResizeObserver(() => {
				const isShown = nav.getBoundingClientRect().height > 0
				if (isShown && !wasShown) revealActive(true)
				wasShown = isShown
			})
			observer.observe(nav)
			return () => observer.disconnect()
		}, [])

		const toggleGroup = (key: string) => {
			setClosedGroups((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
		}

		const pick = (link: LinkT) => {
			if (isDrawerMode && isDrawerOpen) setDrawer(false)
			if (!link.href) props.select({ value: link.value || link.label })
		}

		const renderLink = (link: LinkT, key: string) => {
			const isActive = props.value != null && link.value === props.value
			const cls = isActive ? 'link is-active' : 'link'
			const inner = (
				<>
					{link.icon ? (
						<span class="icon" part="icon">
							{isIconSource(link.icon) ? <z-icon src={link.icon} /> : <z-icon name={link.icon} />}
						</span>
					) : (
						<span class="initial" aria-hidden="true">
							{(link.label || '').charAt(0)}
						</span>
					)}
					<span class="link-label" part="label">{link.label}</span>
					{link.badge && <span class="badge">{link.badge}</span>}
				</>
			)
			return link.href ? (
				<a
					key={key}
					part="option"
					class={cls}
					href={link.href}
					aria-current={isActive ? 'page' : undefined}
					title={link.label}
					onclick={() => {
						if (isDrawerMode && isDrawerOpen) setDrawer(false)
					}}
				>
					{inner}
				</a>
			) : (
				<button
					key={key}
					type="button"
					part="option"
					class={cls}
					aria-current={isActive ? 'page' : undefined}
					title={link.label}
					onclick={() => pick(link)}
				>
					{inner}
				</button>
			)
		}

		const renderEntry = (entry: EntryT, key: string): unknown => {
			if (!isGroup(entry)) return renderLink(entry, `l-${key}`)
			const isClosed = closedGroups.includes(key)
			return (
				<div key={`g-${key}`} class={isClosed ? 'group is-closed' : 'group'}>
					{entry.label && (
						<button
							type="button"
							part="trigger"
							class="group-label"
							aria-expanded={isClosed ? 'false' : 'true'}
							onclick={() => toggleGroup(key)}
						>
							<span>{entry.label}</span>
							<svg class="group-chevron" part="icon" viewBox="0 0 24 24" aria-hidden="true">
								<polyline points="6 9 12 15 18 9" />
							</svg>
						</button>
					)}
					{!isClosed && entry.items.map((child, ci) => renderEntry(child, `${key}-${ci}`))}
				</div>
			)
		}

		const baseClass = [
			'base',
			isEffectiveRail && !isDrawerMode ? 'is-rail' : '',
			isDrawerMode ? 'is-drawer-panel' : '',
			isDrawerMode ? (isDrawerOpen ? 'is-open' : 'is-closed') : ''
		]
			.filter(Boolean)
			.join(' ')

		SidebarContext.useProvider({
			inSidebar: true,
			value: props.value,
			isCollapsed: Boolean(isEffectiveRail && !isDrawerMode),
			select: (val: string) => {
				props.select({ value: val })
				if (isDrawerMode && isDrawerOpen) setDrawer(false)
			}
		})

		return (
			<host shadowDom>
				{isDrawerMode && (
					<button
						ref={triggerRef}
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
				)}
				{isDrawerMode && isDrawerOpen && (
					<div class="backdrop" aria-hidden="true" onclick={() => setDrawer(false)} />
				)}
				<div
					ref={panelRef}
					class={baseClass}
					part={isDrawerMode ? 'base panel' : 'base'}
					role={isDrawerMode && isDrawerOpen ? 'dialog' : undefined}
					aria-modal={isDrawerMode && isDrawerOpen ? 'true' : undefined}
					aria-label={isDrawerMode && isDrawerOpen ? t('navigation') : undefined}
					onkeydown={(e: KeyboardEvent) => {
						if (isDrawerMode && isDrawerOpen) trapModalTab(e, panelRef.current)
					}}
				>
					{isDrawerMode && (
						<div class="drawer-close-row">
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
					)}
					<div class={hasHeader ? 'head has-content' : 'head'} part="header">
						<slot
							name="header"
							onslotchange={(e: Event) => setHasHeader((e.target as HTMLSlotElement).assignedNodes().length > 0)}
						/>
					</div>
					<nav part="body">
						<slot />
						{entries.map((entry, index) => renderEntry(entry, `${index}`))}
					</nav>
					<div class={hasFooter ? 'foot has-content' : 'foot'} part="footer">
						<slot
							name="footer"
							onslotchange={(e: Event) => setHasFooter((e.target as HTMLSlotElement).assignedNodes().length > 0)}
						/>
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			items: { type: listOf<SidebarEntryT>() },
			value: { type: String, reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isCollapsed: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			isDocked: { type: Boolean, reflect: true },
			collapseBelow: { type: oneOf('small', 'medium', 'large', 'extra-large'), reflect: true },
			collapseMode: { type: oneOf('drawer', 'rail'), reflect: true },
			isDrawerOpen: { type: Boolean, reflect: true },
			select: event<{ value: string }>({ bubbles: true, composed: true }),
			toggle: event<{ isOpen: boolean }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, styles]
	}
)

defineElement('z-sidebar', ZSidebar)
