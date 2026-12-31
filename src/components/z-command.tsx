import { c, css, event, useRef, useProp, useState, useEffect } from 'atomico'
import { useChildItems, hasFlag } from '../shared/child-items'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { openModal, closeModal, interceptCancel, trapModalTab } from '../shared/modal'
import { useLocale } from '../shared/locale'
import { listOf, oneOf } from '../shared/prop-types'

/*
 * z-command, a command palette (cmdk-style) on the native <dialog> foundation,
 * so focus trapping, Esc, and the backdrop are free. Commands come from either
 * declarative children or an `items` array (both may be combined):
 *   <z-command-item value="new" group="File" shortcut="⌘N">New file</z-command-item>
 *   el.items = [{ value, label, group?, shortcut?, keywords?, isDisabled? }]
 * A child item renders its own light-DOM content as the row (icons, hints,
 * badges, anything), while filtering uses its `label` attribute or text.
 * [slot="empty"] replaces the no-results message; [slot="footer"] adds a
 * strip under the list for hints or extra actions. Typing filters by label +
 * keywords; results stay grouped. Keyboard: ↑/↓ move (skipping disabled),
 * Enter runs, Esc closes. Open via `is-open` or a [slot="trigger"].
 * Fires `select` with { value }.
 */
const styles = css`
	.trigger {
		display: inline-flex;
	}

	.command {
		box-sizing: border-box;
		width: min(var(--z-command-width, 36rem), calc(100vw - 2rem));
		max-height: var(--z-command-max-height, 60vh);
		inset: 0;
		margin: 12vh auto auto;
		padding: 0;
		background: var(--z-command-bg, var(--surface-overlay));
		color: var(--text-primary);
		border: var(--control-border-width) solid var(--z-command-border-color, var(--border-default));
		border-radius: var(--z-command-radius, var(--radius-lg));
		box-shadow: var(--shadow-modal);
		overflow: hidden;
	}

	.command[open] {
		display: flex;
		flex-direction: column;
	}

	/* motion, same choreography as the dialog family (shared/modal.ts) */
	.command {
		opacity: 0;
		scale: var(--motion-scale-from);
		translate: 0 calc(var(--motion-distance-sm) * -1 * var(--motion-travel));
		transition:
			opacity var(--motion-exit-base) var(--ease-exit),
			scale var(--motion-exit-base) var(--ease-exit),
			translate var(--motion-exit-base) var(--ease-exit);
	}

	.command[data-state='open'] {
		opacity: 1;
		scale: 1;
		translate: 0 0;
		transition:
			opacity var(--motion-base) var(--ease-enter),
			scale var(--motion-base) var(--ease-enter),
			translate var(--motion-base) var(--ease-enter);
	}

	.command::backdrop {
		background: var(--surface-scrim);
		backdrop-filter: blur(3px);
		opacity: 0;
		transition: opacity var(--motion-exit-base) var(--ease-exit);
	}

	.command[data-state='open']::backdrop {
		opacity: 1;
		transition: opacity var(--motion-base) var(--ease-enter);
	}

	.footer {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-2) var(--space-3-5);
		border-top: var(--control-border-width) solid var(--border-default);
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
	}

	.footer.is-empty {
		display: none;
	}

	.search {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-3-5) var(--space-4);
		border-bottom: var(--control-border-width) solid var(--border-default);
	}

	.search svg {
		width: 1.125rem;
		height: 1.125rem;
		flex-shrink: 0;
		color: var(--text-secondary);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.search input {
		flex: 1;
		min-width: 0;
		background: transparent;
		border: 0;
		outline: none;
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-md);
	}

	.search input::placeholder {
		color: var(--text-secondary);
		user-select: none;
		-webkit-user-select: none;
	}

	.list {
		overflow-y: auto;
		padding: var(--space-1-5);
	}

	.group-label {
		padding: var(--space-2) var(--space-2-5) var(--space-1);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text-secondary);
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
		background: transparent;
		border: 0;
		font-family: inherit;
		text-align: start;
		width: 100%;
		box-sizing: border-box;
	}

	.item.is-active {
		background: color-mix(in oklch, var(--tone, var(--accent-primary)) 14%, transparent);
		color: var(--tone, var(--accent-primary-text, var(--accent-primary)));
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

	.empty {
		padding: var(--space-6);
		text-align: center;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}

	.page-pill {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		padding: 2px var(--space-2);
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--accent-primary) 12%, transparent);
		color: var(--accent-primary-text, var(--accent-primary));
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		border: 0;
		cursor: pointer;
		flex-shrink: 0;
	}

	mark {
		background: color-mix(in oklch, var(--accent-primary) 22%, transparent);
		color: inherit;
		border-radius: var(--radius-sm);
		padding: 0 1px;
	}
`

export type CommandItemT = {
	value?: string
	label: string
	group?: string
	shortcut?: string
	keywords?: string
	isDisabled?: boolean
	/** nested sub-page commands shown on drill-down */
	children?: CommandItemT[]
	/** slot name carrying a z-command-item's own content */
	slot?: string
}
type CommandT = CommandItemT

const fuzzyScore = (text: string, query: string): { score: number; indices: number[] } | null => {
	const t = text.toLowerCase()
	const q = query.toLowerCase()
	if (!q) return { score: 0, indices: [] }
	const direct = t.indexOf(q)
	if (direct >= 0) {
		const indices = Array.from({ length: q.length }, (_, i) => direct + i)
		return { score: (direct === 0 ? 200 : 120) - direct, indices }
	}
	const indices: number[] = []
	let ti = 0
	let score = 0
	for (let qi = 0; qi < q.length; qi++) {
		const found = t.indexOf(q[qi], ti)
		if (found < 0) return null
		score += found === ti ? 15 : 5
		if (found === 0 || t[found - 1] === ' ') score += 10
		indices.push(found)
		ti = found + 1
	}
	return { score, indices }
}

const highlightLabel = (label: string, indices: number[]) => {
	if (!indices.length) return label
	const set = new Set(indices)
	const parts: Array<{ text: string; hit: boolean }> = []
	for (let i = 0; i < label.length; i++) {
		const hit = set.has(i)
		const last = parts[parts.length - 1]
		if (last && last.hit === hit) last.text += label[i]
		else parts.push({ text: label[i], hit })
	}
	return parts.map((p, idx) => (p.hit ? <mark key={idx}>{p.text}</mark> : p.text))
}

export const ZCommand = c(
	(props) => {
		const t = useLocale()
		const dialogRef = useRef<HTMLDialogElement>()
		const inputRef = useRef<HTMLInputElement>()
		const listRef = useRef<HTMLDivElement>()
		const [isOpen, setIsOpen] = useProp<boolean>('isOpen')
		const [query, setQuery] = useState('')
		const [activeIndex, setActiveIndex] = useState(0)
		const [pageStack, setPageStack] = useState<CommandT[]>([])

		useEffect(() => {
			if (!props.hasHotkey) return
			const onGlobalKeyDown = (e: KeyboardEvent) => {
				if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
					e.preventDefault()
					setIsOpen(!isOpen)
				}
			}
			window.addEventListener('keydown', onGlobalKeyDown)
			return () => window.removeEventListener('keydown', onGlobalKeyDown)
		}, [props.hasHotkey, isOpen])

		const [hasFooter, setHasFooter] = useState(false)
		const childItems: CommandT[] = useChildItems('z-command-item', ['group', 'shortcut', 'keywords', 'is-disabled']).map(
			(child) => ({
				value: child.value,
				label: child.label,
				group: child.attributes.group || undefined,
				shortcut: child.attributes.shortcut || undefined,
				keywords: child.attributes.keywords || undefined,
				isDisabled: hasFlag(child, 'is-disabled'),
				slot: child.slot
			})
		)

		const rootItems: CommandT[] = [...childItems, ...(Array.isArray(props.items) ? (props.items as CommandT[]) : [])]
		const activePage = pageStack[pageStack.length - 1]
		const items: CommandT[] = activePage?.children?.length ? activePage.children : rootItems
		const q = query.trim()
		const disableFilter = props.filter === 'none'
		const scored = q && !disableFilter
			? items
				.map((it) => {
					const labelMatch = fuzzyScore(it.label, q)
					const kwMatch = it.keywords ? fuzzyScore(it.keywords, q) : null
					if (!labelMatch && !kwMatch) return null
					return {
						item: it,
						score: Math.max(labelMatch?.score ?? 0, (kwMatch?.score ?? 0) * 0.8),
						indices: labelMatch?.indices ?? []
					}
				})
				.filter((x): x is { item: CommandT; score: number; indices: number[] } => Boolean(x))
				.sort((a, b) => b.score - a.score)
			: items.map((item) => ({ item, score: 0, indices: [] as number[] }))
		const filtered = scored.map((s) => s.item)
		const matchMap = new Map(scored.map((s) => [s.item, s.indices]))

		// ordered unique groups for rendering
		const groups: string[] = []
		filtered.forEach((it) => {
			const g = it.group || ''
			if (!groups.includes(g)) groups.push(g)
		})

		useEffect(() => {
			const dialog = dialogRef.current
			if (!dialog) return
			if (isOpen) {
				if (!openModal(dialog)) return
				setQuery('')
				setActiveIndex(0)
				setPageStack([])
				inputRef.current?.focus()
				props.open()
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

		// keep the active row in view
		useEffect(() => {
			const node = listRef.current?.querySelector(`[data-index="${activeIndex}"]`)
			node?.scrollIntoView({ block: 'nearest' })
		}, [activeIndex])

		const selectable = (i: number) => filtered[i] && !filtered[i].isDisabled

		const commit = (item: CommandT) => {
			if (item.isDisabled) return
			if (item.children?.length) {
				setPageStack((prev) => [...prev, item])
				setQuery('')
				setActiveIndex(0)
				inputRef.current?.focus()
				return
			}
			setIsOpen(false)
			props.select({ value: item.value || item.label })
		}

		const onInput = (e: Event) => {
			const nextQuery = (e.target as HTMLInputElement).value
			setQuery(nextQuery)
			setActiveIndex(0)
			props.search({ query: nextQuery })
		}

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Backspace' && !query && pageStack.length > 0) {
				e.preventDefault()
				setPageStack((prev) => prev.slice(0, -1))
				setActiveIndex(0)
				return
			}
			if (filtered.length === 0) return
			if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
				e.preventDefault()
				const dir = e.key === 'ArrowDown' ? 1 : -1
				let next = activeIndex
				for (let i = 0; i < filtered.length; i++) {
					next = (next + dir + filtered.length) % filtered.length
					if (selectable(next)) break
				}
				setActiveIndex(next)
			} else if (e.key === 'Home' || e.key === 'End') {
				e.preventDefault()
				const start = e.key === 'Home' ? 0 : filtered.length - 1
				const step = e.key === 'Home' ? 1 : -1
				for (let i = start; i >= 0 && i < filtered.length; i += step) {
					if (selectable(i)) {
						setActiveIndex(i)
						break
					}
				}
			} else if (e.key === 'Enter') {
				e.preventDefault()
				if (filtered[activeIndex]) commit(filtered[activeIndex])
			}
		}

		const activeOptionId =
			isOpen && filtered[activeIndex] && !filtered[activeIndex].isDisabled ? `command-opt-${activeIndex}` : undefined

		return (
			<host shadowDom>
				<div class="trigger" onclick={() => setIsOpen(true)}>
					<slot name="trigger" />
				</div>

				<dialog
					class="command"
					part="base panel"
					ref={dialogRef}
					onclick={(e: MouseEvent) => {
						if (e.target === dialogRef.current) setIsOpen(false)
					}}
					onkeydown={(e: KeyboardEvent) => trapModalTab(e, dialogRef.current)}
					oncancel={(e: Event) => interceptCancel(e, () => setIsOpen(false))}
				>
					<div class="search" part="header">
						<svg part="icon" viewBox="0 0 24 24" aria-hidden="true">
							<circle cx="11" cy="11" r="7" />
							<line x1="21" y1="21" x2="16.5" y2="16.5" />
						</svg>
						{pageStack.map((page, pi) => (
							<button
								key={`${page.label}-${pi}`}
								type="button"
								class="page-pill"
								onclick={() => {
									setPageStack((prev) => prev.slice(0, pi))
									setActiveIndex(0)
									inputRef.current?.focus()
								}}
							>
								‹ {page.label}
							</button>
						))}
						<input
							ref={inputRef}
							part="control"
							type="text"
							role="combobox"
							aria-autocomplete="list"
							aria-controls="command-list"
							aria-expanded={isOpen ? 'true' : 'false'}
							aria-activedescendant={activeOptionId}
							placeholder={props.placeholder || t('commandPlaceholder')}
							value={query}
							oninput={onInput}
							onkeydown={onKeyDown}
							aria-label={t('commandSearch')}
						/>
					</div>
					<div id="command-list" class="list" part="body" ref={listRef} role="listbox" aria-label={t('commandResults')}>
						{props.isLoading && <div class="empty" role="status">{t('loading')}…</div>}
						{!props.isLoading && filtered.length === 0 && (
							<div class="empty">
								<slot name="empty">{props.emptyText || t('commandEmpty')}</slot>
							</div>
						)}
						{!props.isLoading && groups.map((group) => (
							<div key={group || '_'} role="group">
								{group && <div class="group-label">{group}</div>}
								{filtered.map((item, index) => {
									if ((item.group || '') !== group) return null
									const cls = ['item']
										.concat(index === activeIndex ? ['is-active'] : [])
										.concat(item.isDisabled ? ['is-disabled'] : [])
										.join(' ')
									return (
										<button
											key={item.slot || item.value || item.label}
											id={`command-opt-${index}`}
											type="button"
											part="option"
											tabindex="-1"
											class={cls}
											role="option"
											aria-selected={index === activeIndex ? 'true' : 'false'}
											data-index={index}
											disabled={item.isDisabled}
											onmousemove={() => setActiveIndex(index)}
											onclick={() => commit(item)}
										>
											{item.slot ? (
												<span class="label" part="label">
													<slot name={item.slot} />
												</span>
											) : (
												<span class="label" part="label">{highlightLabel(item.label, matchMap.get(item) ?? [])}</span>
											)}
											{item.shortcut && <span class="shortcut">{item.shortcut}</span>}
											{item.children?.length ? <span class="shortcut" aria-hidden="true">›</span> : null}
										</button>
									)
								})}
							</div>
						))}
					</div>
					<div class={hasFooter ? 'footer' : 'footer is-empty'} part="footer">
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
			isLoading: { type: Boolean, reflect: true },
			hasHotkey: { type: Boolean, reflect: true },
			filter: { type: oneOf('fuzzy', 'none'), reflect: true },
			items: { type: listOf<CommandItemT>() },
			placeholder: String,
			emptyText: String,
			select: event<{ value: string }>({ bubbles: true, composed: true }),
			search: event<{ query: string }>({ bubbles: true, composed: true }),
			open: event<void>({ bubbles: true, composed: true }),
			close: event<void>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, styles]
	}
)


/*
 * z-command-item, one declarative z-command row. Attributes mirror the
 * `items` entries (value, label, group, shortcut, keywords, is-disabled);
 * its children are the row's visible content.
 */
export const ZCommandItem = c(
	() => (
		<host shadowDom>
			<span class="base" part="base">
				<slot />
			</span>
		</host>
	),
	{
		props: {
			value: { type: String, reflect: true },
			label: { type: String, reflect: true },
			group: { type: String, reflect: true },
			shortcut: { type: String, reflect: true },
			keywords: { type: String, reflect: true },
			isDisabled: { type: Boolean, reflect: true }
		},
		styles: css`
			:host {
				display: inline-flex;
				align-items: center;
				gap: var(--space-2-5);
				min-width: 0;
			}

			.base {
				display: inline-flex;
				align-items: center;
				gap: inherit;
				min-width: 0;
			}
		`
	}
)

