import { defineElement } from '../shared/define-element'
import { c, css, event, useRef, useState, useEffect, useHost } from 'atomico'
import { useChildItems } from '../shared/child-items'
import { MENU_ROW_ATTRIBUTES, MENU_ROW_TAGS, descriptionId, groupMenuRows, hasCheckableRows, headingId, isSelectableRow, menuItemChecked, menuItemRole, menuRowStyles, readMenuRow, renderCheck, renderRowText, reportMenuRowMisuse, type MenuEntryT, type MenuRowT } from '../shared/menu-rows'
import { flashThen } from '../shared/menu-nav'
import { showFloating, hideFloating } from '../shared/overlay'
import { listOf, oneOf } from '../shared/prop-types'

/*
 * z-context-menu, a right-click menu. Wrap the target in the default slot; a
 * contextmenu gesture opens a top-layer ([popover=manual]) menu at the cursor,
 * clamped to the viewport (and opening leftward/upward when it would overflow).
 * Rich controls can be supplied in the `controls` slot. Items are the same
 * declarative <z-menu-item> / <z-menu-separator> children z-menu takes, or an
 * `items` array of the same shape:
 *   el.items = [{ value, label, shortcut?, isDisabled?, isSeparator?, isDanger? }]
 * Keyboard: ↑/↓ move, Enter picks, Esc closes; outside-click and scroll close.
 * A pick double-flashes the row, then fires `select` with { value } as the
 * panel transitions out.
 */
const styles = css`
	:host {
		display: contents;
		--tone: var(--accent-primary-text, var(--accent-primary));
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}
	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	.target {
		display: contents;
	}

	.panel {
		position: fixed;
		left: 0;
		top: 0;
		margin: 0;
		z-index: var(--layer-menu);
		min-width: var(--z-context-menu-min-width, 12rem);
		max-height: var(--z-context-menu-max-height, none);
		overflow-y: auto;
		background: var(--z-context-menu-bg, var(--surface-overlay));
		border: var(--control-border-width) solid var(--z-context-menu-border-color, var(--border-default));
		border-radius: var(--z-context-menu-radius, var(--radius-md));
		box-shadow: var(--shadow-overlay);
		padding: var(--z-context-menu-padding, var(--space-1-5));
		transform-origin: top left;
		opacity: 0;
		scale: var(--motion-scale-from);
		transition:
			opacity var(--motion-exit-fast) var(--ease-exit),
			scale var(--motion-exit-fast) var(--ease-exit);
	}

	.panel[data-state='open'] {
		opacity: 1;
		scale: 1;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			scale var(--motion-fast) var(--ease-enter);
	}

	.panel.is-committing {
		pointer-events: none;
	}

	.item.is-flashing {
		animation: z-menu-flash 200ms step-end;
	}

	@keyframes z-menu-flash {
		0%,
		50% {
			background: color-mix(in oklch, var(--tone) 14%, transparent);
		}
		25%,
		75% {
			background: transparent;
		}
	}

	/* The Popover API hides a closed popover via a UA display:none rule; setting
	   an author display value would override it and keep the panel always visible,
	   so the flex layout is only applied once the popover is actually open. */
	.panel:focus {
		outline: none;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.item {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-sm);
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		cursor: pointer;
		user-select: none;
		white-space: nowrap;
		background: transparent;
		border: 0;
		font-family: inherit;
		text-align: start;
		width: 100%;
		box-sizing: border-box;
	}

	.item.is-active {
		background: color-mix(in oklch, var(--tone) 14%, transparent);
		color: var(--tone);
	}

	.item.is-error {
		color: var(--status-danger);
	}
	.item.is-error.is-active {
		background: color-mix(in oklch, var(--status-danger) 14%, transparent);
	}

	.item.is-disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.label {
		flex: 1;
	}

	.shortcut {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
	}

	.sep {
		height: var(--control-border-width);
		margin: var(--space-1-5) 0;
		background: var(--border-default);
	}

	.controls {
		display: contents;
	}

	::slotted([slot='controls']) {
		display: flex;
		flex-direction: column;
		gap: var(--space-2-5);
		min-width: 15rem;
		padding: var(--space-2);
	}

	::slotted([slot='controls']:not(:only-child)) {
		margin-bottom: var(--space-1-5);
	}
`

type MenuItemT = MenuRowT

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(v, max))

export const ZContextMenu = c(
	(props) => {
		const host = useHost()
		const floatRef = useRef<HTMLDivElement>()
		// point is state (not a ref) so re-right-clicking while already open
		// changes a dep and re-runs the positioning effect.
		const [point, setPoint] = useState({ x: 0, y: 0 })
		const [isOpen, setIsOpen] = useState(false)
		const [activeIndex, setActiveIndex] = useState(-1)

		const [flashIndex, setFlashIndex] = useState(-1)
		const isCommitting = flashIndex >= 0
		const children = useChildItems(MENU_ROW_TAGS, MENU_ROW_ATTRIBUTES)
		const childItems: MenuItemT[] = children.map(readMenuRow)
		const items: MenuItemT[] = [...childItems, ...(Array.isArray(props.items) ? (props.items as MenuItemT[]) : [])]
		const selectable = (i: number) => isSelectableRow(items[i])
		const rawTypes = children.map((child) => child.attributes.type)
		useEffect(() => reportMenuRowMisuse(host.current, items, rawTypes), [items.length, rawTypes.join('|'), items.map((item) => `${item.type}:${item.isChecked}`).join('|')])

		useEffect(() => {
			const floating = floatRef.current
			if (!floating || !isOpen) {
				if (floating) hideFloating(floating)
				return
			}
			showFloating(floating)
			const pad = 8
			const fw = floating.offsetWidth
			const fh = floating.offsetHeight
			const vw = document.documentElement.clientWidth
			const vh = document.documentElement.clientHeight
			let { x, y } = point
			if (x + fw > vw - pad) x = Math.max(pad, x - fw)
			if (y + fh > vh - pad) y = Math.max(pad, y - fh)
			floating.style.left = `${clamp(x, pad, vw - fw - pad)}px`
			floating.style.top = `${clamp(y, pad, vh - fh - pad)}px`

			// A menu opened from the keyboard (the contextmenu key, Shift+F10)
			// would otherwise leave focus on the target, and the arrow keys
			// would go nowhere. Focus moves into the menu and comes back on close.
			const returnFocusTo = document.activeElement as HTMLElement | null
			floating.focus({ preventScroll: true })

			// Dismiss on any pointer/scroll/Esc outside the menu panel. composedPath
			// pierces the shadow boundary, so item clicks (inside the panel) keep it
			// open, while clicks on the trigger or anywhere else close it. The right
			// button is ignored here, reopening at a new spot is handled by openAt.
			const onDocDown = (e: Event) => {
				if ((e as MouseEvent).button === 2) return
				if (!e.composedPath().includes(floating)) setIsOpen(false)
			}
			const onKey = (e: KeyboardEvent) => {
				if (e.key === 'Escape') setIsOpen(false)
			}
			const onScroll = () => setIsOpen(false)
			document.addEventListener('pointerdown', onDocDown)
			document.addEventListener('keydown', onKey)
			window.addEventListener('scroll', onScroll, true)
			return () => {
				document.removeEventListener('pointerdown', onDocDown)
				document.removeEventListener('keydown', onKey)
				window.removeEventListener('scroll', onScroll, true)
				const isFocusInMenu = floating.matches(':focus-within')
				if (isFocusInMenu) returnFocusTo?.focus({ preventScroll: true })
			}
		}, [isOpen, point])

		const openAt = (e: MouseEvent) => {
			if (props.isDisabled) return
			e.preventDefault()
			setPoint({ x: e.clientX, y: e.clientY })
			setActiveIndex(-1)
			setIsOpen(true)
		}

		const commit = (item: MenuItemT, index: number) => {
			if (item.isSeparator || item.isHeading || item.isDisabled || isCommitting) return
			setActiveIndex(index)
			setFlashIndex(index)
			flashThen(() => {
				setFlashIndex(-1)
				setIsOpen(false)
				props.select({ value: item.value || item.label || '' })
			})
		}

		const onMenuKeyDown = (e: KeyboardEvent) => {
			if (isCommitting) return
			if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
				e.preventDefault()
				const dir = e.key === 'ArrowDown' ? 1 : -1
				let next = activeIndex
				for (let i = 0; i < items.length; i++) {
					next = (next + dir + items.length) % items.length
					if (selectable(next)) break
				}
				setActiveIndex(next)
			} else if ((e.key === 'Enter' || e.key === ' ') && activeIndex >= 0 && items[activeIndex]) {
				e.preventDefault()
				commit(items[activeIndex], activeIndex)
			}
		}

		const shouldReserveCheck = hasCheckableRows(items)

		const renderEntry = (entry: MenuEntryT) => {
			const item = entry.row
			const index = entry.index
			const cls = ['item']
				.concat(index === activeIndex ? ['is-active'] : [])
				.concat(item.isDanger ? ['is-error'] : [])
				.concat(item.isDisabled ? ['is-disabled'] : [])
				.concat(index === flashIndex ? ['is-flashing'] : [])
				.join(' ')
			const describedBy = item.description ? descriptionId(index) : undefined
			return (
				<button
					key={item.slot || item.value || item.label || index}
					type="button"
					part="option"
					class={cls}
					role={menuItemRole(item)}
					aria-checked={menuItemChecked(item)}
					aria-describedby={describedBy}
					data-index={index}
					disabled={item.isDisabled}
					onmouseenter={() => !isCommitting && setActiveIndex(index)}
					onclick={() => commit(item, index)}
				>
					{renderCheck(item, shouldReserveCheck)}
					{renderRowText(item, index)}
					{item.shortcut && <span class="shortcut">{item.shortcut}</span>}
				</button>
			)
		}

		return (
			<host shadowDom>
				<div class="target" oncontextmenu={openAt}>
					<slot />
				</div>
				<div
					ref={floatRef}
					part="base panel"
					class={isCommitting ? 'panel is-committing' : 'panel'}
					popover="manual"
					role="menu"
					tabindex="-1"
					onmousedown={(event) => event.stopPropagation()}
					onclick={(event) => event.stopPropagation()}
					onkeydown={onMenuKeyDown}
				>
					<div class="controls">
						<slot name="controls" />
					</div>
					{groupMenuRows(items).map((section) => {
						if (section.type === 'separator') return <div key={`sep-${section.index}`} class="sep" role="separator" />
						const rows = section.entries.map(renderEntry)
						if (!section.heading) return rows
						const sectionHeadingId = headingId(section.heading.index)
						return (
							<div key={sectionHeadingId} role="group" aria-labelledby={sectionHeadingId}>
								<div class="heading" part="header" id={sectionHeadingId} role="presentation">{section.heading.row.label}</div>
								{rows}
							</div>
						)
					})}
				</div>
			</host>
		)
	},
	{
		props: {
			items: { type: listOf<MenuRowT>() },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			select: event<{ value: string }>({ bubbles: true, composed: true })
		},
		styles: [styles, menuRowStyles]
	}
)

defineElement('z-context-menu', ZContextMenu)
