import { defineElement } from '../shared/define-element'
import { interactionStyles } from '../shared/interaction-styles'
import { srOnlyStyles, useAccessibleName } from '../shared/accessible'
import { c, css, event, useEffect, useHost, useProp, useRef, useState } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { useLocale } from '../shared/locale'
import { listOf, oneOf } from '../shared/prop-types'
import {
	TableContext,
	compareTableValues,
	serializeTableKeys,
	type TableSelectionModeT,
	type TableSortDirectionT,
	type TableSortTypeT
} from '../shared/table-context'

/*
 * z-table v2 — supports both:
 *   1. Data-driven mode via `columns` and `rows` JS properties (with optional
 *      custom `col.render(value, row, index)` returning text or DOM Nodes).
 *   2. Declarative composable mode via <z-table-head>, <z-table-row>, and
 *      <z-table-cell> with arbitrary slotted content (badges, avatars, links,
 *      action menus, and expandable `[slot="detail"]` panels).
 *
 * Both modes share column sorting (`aria-sort` on active columnheader only +
 * polite status announcement), single/multi row selection, sticky headers,
 * loading skeleton rows, expandable rows, and column visibility.
 */
const styles = css`
	:host {
		display: block;
		width: 100%;
	}

	:host([is-hidden]) {
		display: none;
	}

	.wrap {
		width: 100%;
		overflow: auto;
		max-height: var(--z-table-max-height, none);
		border: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
		border-radius: var(--z-table-radius, var(--radius-lg));
		box-sizing: border-box;
	}

	.wrap:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	/* ── Data-driven native <table> mode ── */

	table {
		width: 100%;
		border-collapse: separate;
		border-spacing: 0;
		font-family: inherit;
	}

	thead {
		background: var(--z-table-header-bg, transparent);
	}

	:host([is-sticky-header]) thead {
		position: sticky;
		inset-block-start: 0;
		z-index: 2;
		background: var(--z-table-header-bg, var(--surface-default));
	}

	thead th {
		text-align: start;
		padding: var(--z-table-cell-padding, var(--space-3-5) var(--space-5));
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-secondary);
		border-bottom: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
		white-space: nowrap;
		background: inherit;
	}

	thead th.is-sortable {
		padding: 0;
	}

	.sort-btn {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		width: 100%;
		min-block-size: 24px;
		box-sizing: border-box;
		padding: var(--z-table-cell-padding, var(--space-3-5) var(--space-5));
		border: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		letter-spacing: inherit;
		text-transform: inherit;
		text-align: inherit;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	thead th.align-center .sort-btn {
		justify-content: center;
	}

	thead th.align-end .sort-btn {
		justify-content: flex-end;
	}

	.sort-btn:hover,
	thead th[aria-sort] .sort-btn {
		color: var(--text-primary);
	}

	.sort-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
	}

	.sort-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 0.875rem;
		height: 0.875rem;
		opacity: 0.45;
		transition: opacity var(--motion-fast) var(--ease-enter);
	}

	thead th[aria-sort] .sort-icon {
		opacity: 1;
		color: var(--accent-primary);
	}

	.sort-icon svg {
		width: 100%;
		height: 100%;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.sort-icon .asc,
	.sort-icon .desc {
		opacity: 0.35;
	}

	thead th[aria-sort='ascending'] .sort-icon .asc {
		opacity: 1;
	}

	thead th[aria-sort='descending'] .sort-icon .desc {
		opacity: 1;
	}

	tbody td {
		padding: var(--z-table-cell-padding, var(--space-4) var(--space-5));
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		border-bottom: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
		vertical-align: middle;
	}

	tbody tr:last-child td {
		border-bottom: none;
	}

	:host([is-clickable]) tbody tr.data-row:not(.is-disabled) {
		cursor: pointer;
	}

	tbody tr.data-row {
		transition: background-color var(--motion-instant) var(--ease-enter);
	}

	tbody tr.data-row:not(.is-disabled):hover {
		background: var(--z-table-row-hover-bg, color-mix(in oklch, var(--text-primary) 4%, transparent));
	}

	tbody tr.data-row.is-selected {
		background: var(--z-table-row-selected-bg, color-mix(in oklch, var(--accent-primary) 8%, transparent));
	}

	tbody tr.data-row.is-disabled {
		opacity: var(--control-disabled-opacity);
	}

	:host([is-striped]) tbody tr.data-row.is-even:not(.is-selected) {
		background: var(--z-table-row-stripe-bg, color-mix(in oklch, var(--text-primary) 3%, transparent));
	}

	.aux-col {
		width: 2.5rem;
		padding: var(--space-2) var(--space-2-5);
		text-align: center;
	}

	.detail-row td {
		padding: var(--space-3-5) var(--space-5);
		background: color-mix(in oklch, var(--text-primary) 2%, transparent);
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}

	.align-end {
		text-align: end;
	}
	.align-center {
		text-align: center;
	}
	.is-mono {
		font-family: var(--font-mono);
		font-size: var(--font-size-sm);
	}

	tbody tr.data-row:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -3px;
	}

	.empty {
		padding: var(--space-10);
		text-align: center;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}

	/* ── Checkbox & expand button (data mode) ── */

	.check-wrap {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		vertical-align: middle;
	}

	.check-input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		margin: 0;
	}

	.check-box {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1rem;
		height: 1rem;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-sm);
		background: var(--control-surface);
		color: var(--on-accent);
		box-sizing: border-box;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.check-wrap:hover .check-box {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}

	.check-box.is-checked,
	.check-box.is-indeterminate {
		background: var(--accent-primary);
		border-color: var(--accent-primary);
	}

	.check-input:focus-visible + .check-box {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.check-box svg {
		width: 0.7rem;
		height: 0.7rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.check-dash {
		width: 60%;
		height: 2px;
		border-radius: var(--radius-xs);
		background: var(--on-accent);
	}

	.expand-btn {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.expand-btn:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.expand-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.expand-btn svg {
		width: 0.875rem;
		height: 0.875rem;
		fill: none;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.expand-btn[aria-expanded='true'] svg {
		transform: rotate(90deg);
	}

	@media (pointer: coarse) {
		.check-wrap::after,
		.expand-btn::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}

	/* ── Loading skeleton rows ── */

	.skeleton-bar {
		display: block;
		height: 0.875rem;
		width: 70%;
		border-radius: var(--radius-sm);
		background: linear-gradient(
			90deg,
			color-mix(in oklch, var(--text-primary) 7%, transparent) 0%,
			color-mix(in oklch, var(--text-primary) 13%, transparent) 50%,
			color-mix(in oklch, var(--text-primary) 7%, transparent) 100%
		);
		background-size: 200% 100%;
		animation: z-table-shimmer 1.4s ease-in-out infinite;
	}

	@keyframes z-table-shimmer {
		from {
			background-position: 200% 0;
		}
		to {
			background-position: -200% 0;
		}
	}

	/* ── Declarative composable mode (CSS Subgrid) ── */

	.grid-table {
		display: grid;
		grid-template-columns: var(--_table-columns, minmax(0, 1fr));
		width: 100%;
		min-width: max-content;
	}

	:host([is-striped]) .grid-table ::slotted(z-table-row:nth-of-type(even)) {
		background: var(--z-table-row-stripe-bg, color-mix(in oklch, var(--text-primary) 3%, transparent));
	}

	:host([is-loading]) .grid-table ::slotted(z-table-row) {
		display: none;
	}

	.grid-skeleton-row {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		border-bottom: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
	}

	.grid-skeleton-row:last-child {
		border-bottom: none;
	}

	.grid-skeleton-cell {
		display: flex;
		align-items: center;
		padding: var(--z-table-cell-padding, var(--space-4) var(--space-5));
	}

	.grid-empty {
		grid-column: 1 / -1;
		padding: var(--space-10);
		text-align: center;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}

	.slot-probe {
		display: none;
	}

	.rendered-node {
		display: contents;
	}
`

export type TableCellContentT = string | number | boolean | HTMLElement | null | undefined

export type TableColumnT = {
	key: string
	label: string
	align?: 'start' | 'center' | 'end'
	width?: string
	isMono?: boolean
	isSortable?: boolean
	sortType?: TableSortTypeT
	render?: (value: unknown, row: TableRowT, index: number) => TableCellContentT
}

export type TableRowT = Record<string, unknown> & {
	id?: string | number
	details?: string
	isDisabled?: boolean
}

type ColumnT = TableColumnT
type RowT = TableRowT

const INTERACTIVE_SELECTOR = 'a[href], button, input, select, textarea, summary, z-button, z-link, z-checkbox, z-switch, z-menu, z-popover'

const isClickFromControl = (e: Event, rowEl: HTMLElement): boolean => {
	for (const node of e.composedPath()) {
		if (node === rowEl) break
		if (node instanceof HTMLElement && node.matches(INTERACTIVE_SELECTOR)) return true
	}
	return false
}

const getRowKey = (row: RowT, index: number): string =>
	row.id != null && String(row.id) !== '' ? String(row.id) : String(index)

const SKELETON_WIDTHS = ['65%', '82%', '52%', '74%', '60%', '45%']

const moveElementToEnd = (parent: Element, child: Element) => {
	const moveBefore = (parent as Element & { moveBefore?: (node: Node, ref: Node | null) => void }).moveBefore
	if (typeof moveBefore === 'function') {
		try {
			moveBefore.call(parent, child, null)
			return
		} catch {
			// Fall back to appendChild when moveBefore rejects
		}
	}
	parent.appendChild(child)
}

const renderCellContent = (
	col: ColumnT,
	row: RowT,
	rowId: string,
	index: number,
	renderedNodes: Map<string, HTMLElement>
) => {
	const raw = row[col.key]
	if (typeof col.render !== 'function') {
		return String(raw ?? '')
	}
	const rendered = col.render(raw, row, index)
	if (rendered == null || rendered === false) return ''
	if (typeof HTMLElement !== 'undefined' && rendered instanceof HTMLElement) {
		const renderKey = `${rowId}::${col.key}`
		renderedNodes.set(renderKey, rendered)
		return <span class="rendered-node" data-render-key={renderKey} staticNode />
	}
	return String(rendered)
}

const hasDeclarativeChildren = (el: HTMLElement | null | undefined): boolean => {
	if (!el) return false
	for (const child of el.children) {
		if (child.localName === 'z-table-head' || child.localName === 'z-table-row') return true
	}
	return false
}

export const ZTable = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const wrapRef = useRef<HTMLDivElement>()
		const accessibleName = useAccessibleName()

		const [sortBy, setSortBy] = useProp<string | undefined>('sortBy')
		const [sortDirection, setSortDirection] = useProp<TableSortDirectionT | undefined>('sortDirection')
		const [selectedRows, setSelectedRows] = useProp<string[] | undefined>('selectedRows')
		const [expandedRows, setExpandedRows] = useProp<string[] | undefined>('expandedRows')
		const [hiddenColumns] = useProp<string[] | undefined>('hiddenColumns')

		const [declarativeState, setIsDeclarative] = useState(false)
		const isDeclarative = declarativeState || hasDeclarativeChildren(host.current as HTMLElement)
		const [gridTemplate, setGridTemplate] = useState('minmax(0, 1fr)')
		const [declarativeColumnCount, setDeclarativeColumnCount] = useState(1)
		const [declarativeBodyRowIds, setDeclarativeBodyRowIds] = useState<string[]>([])
		const [statusText, setStatusText] = useState('')
		const [domRevision, setDomRevision] = useState(0)
		const [isScrollable, setIsScrollable] = useState(false)

		const selectionMode: TableSelectionModeT = props.selectionMode || 'none'
		const isSelectable = selectionMode !== 'none'
		const isExpandable = Boolean(props.isExpandable)
		const isLoading = Boolean(props.isLoading)
		const skeletonCount = Number(props.loadingRows) > 0 ? Math.min(20, Math.floor(Number(props.loadingRows))) : 5

		const hiddenList: string[] = Array.isArray(hiddenColumns) ? hiddenColumns : []
		const selectedList: string[] = Array.isArray(selectedRows) ? selectedRows : []
		const expandedList: string[] = Array.isArray(expandedRows) ? expandedRows : []
		const hiddenSet = new Set(hiddenList)
		const selectedSet = new Set(selectedList)
		const expandedSet = new Set(expandedList)

		// Detect declarative <z-table-head> / <z-table-row> children and compute subgrid tracks
		const scanDeclarativeStructure = () => {
			const el = host.current as HTMLElement
			const directChildren = [...el.children]
			const headEl = directChildren.find((child) => child.localName === 'z-table-head')
			const bodyRows = directChildren.filter((child) => child.localName === 'z-table-row')
			const declarative = Boolean(headEl || bodyRows.length > 0)
			setIsDeclarative((prev) => (prev === declarative ? prev : declarative))
			if (!declarative) return

			const ids = bodyRows
				.filter((row) => !row.hasAttribute('is-disabled') && !row.hasAttribute('is-hidden'))
				.map((row, idx) => row.getAttribute('row-id') || String(idx))
			const nextIdsKey = ids.join('\0')
			setDeclarativeBodyRowIds((prev) => (prev.join('\0') === nextIdsKey ? prev : ids))

			const headerRow = headEl?.querySelector('z-table-row') ?? bodyRows[0]
			const cells = headerRow ? [...headerRow.children].filter((child) => child.localName === 'z-table-cell') : []
			const visibleCells = cells.filter((cell) => {
				if (cell.hasAttribute('is-hidden')) return false
				const colKey = cell.getAttribute('column')
				return !colKey || !hiddenSet.has(colKey)
			})

			const tracks: string[] = []
			if (isExpandable) tracks.push('2.5rem')
			if (isSelectable) tracks.push('2.75rem')
			const dataTracks = visibleCells.map((cell) => cell.getAttribute('width')?.trim() || 'minmax(min-content, 1fr)')
			if (dataTracks.length === 0) tracks.push('minmax(0, 1fr)')
			else tracks.push(...dataTracks)

			const nextColCount = Math.max(1, visibleCells.length)
			const nextTemplate = tracks.join(' ')
			setDeclarativeColumnCount((prev) => (prev === nextColCount ? prev : nextColCount))
			setGridTemplate((prev) => (prev === nextTemplate ? prev : nextTemplate))
		}

		useEffect(() => {
			scanDeclarativeStructure()
			const el = host.current as HTMLElement
			const mo = new MutationObserver(() => {
				scanDeclarativeStructure()
				setDomRevision((r) => r + 1)
			})
			mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['column', 'width', 'row-id', 'is-hidden', 'is-disabled'] })
			return () => mo.disconnect()
		}, [isExpandable, isSelectable, serializeTableKeys(hiddenList)])

		// Sort declarative <z-table-row> nodes in place (moveBefore / appendChild) when sortBy changes
		useEffect(() => {
			if (!isDeclarative || !sortBy || props.isSortManual) return
			const el = host.current as HTMLElement
			const headEl = [...el.children].find((child) => child.localName === 'z-table-head')
			const headerCells = headEl
				? [...(headEl.querySelector('z-table-row')?.children ?? [])].filter((c) => c.localName === 'z-table-cell')
				: []
			const headerCell = headerCells.find((c) => c.getAttribute('column') === sortBy)
			const colIndex = headerCells.indexOf(headerCell!)
			const sortType = (headerCell?.getAttribute('sort-type') as TableSortTypeT | null) ?? 'text'
			const dir: TableSortDirectionT = sortDirection === 'descending' ? 'descending' : 'ascending'

			const bodyRows = [...el.children].filter((child) => child.localName === 'z-table-row')
			if (bodyRows.length < 2) return

			const readRowSortValue = (row: Element): string => {
				const cells = [...row.children].filter((c) => c.localName === 'z-table-cell')
				const cell =
					cells.find((c) => c.getAttribute('column') === sortBy) ??
					(colIndex >= 0 ? cells[colIndex] : undefined)
				if (!cell) return ''
				return cell.getAttribute('sort-value') ?? cell.textContent?.trim() ?? ''
			}

			const keyed = bodyRows.map((row, idx) => ({ row, idx, val: readRowSortValue(row) }))
			keyed.sort((a, b) => {
				const cmp = compareTableValues(a.val, b.val, sortType, dir)
				return cmp !== 0 ? cmp : a.idx - b.idx
			})

			const alreadyOrdered = keyed.every((item, i) => item.row === bodyRows[i])
			if (alreadyOrdered) return

			for (const item of keyed) moveElementToEnd(el, item.row)
		}, [isDeclarative, sortBy, sortDirection, props.isSortManual, domRevision])

		const columns: ColumnT[] = Array.isArray(props.columns) ? (props.columns as ColumnT[]) : []
		const rows: RowT[] = Array.isArray(props.rows) ? (props.rows as RowT[]) : []
		const visibleColumns = columns.filter((col) => !hiddenSet.has(col.key))

		const sortedRows = (() => {
			if (!sortBy || props.isSortManual) return rows
			const col = columns.find((c) => c.key === sortBy)
			if (!col) return rows
			const dir: TableSortDirectionT = sortDirection === 'descending' ? 'descending' : 'ascending'
			return rows
				.map((row, idx) => ({ row, idx }))
				.sort((a, b) => {
					const cmp = compareTableValues(a.row[col.key], b.row[col.key], col.sortType ?? 'text', dir)
					return cmp !== 0 ? cmp : a.idx - b.idx
				})
				.map((item) => item.row)
		})()

		const selectableRowIds = isDeclarative
			? declarativeBodyRowIds
			: sortedRows.filter((r) => !r.isDisabled).map((r, i) => getRowKey(r, i))

		const selectedSelectableCount = selectableRowIds.filter((id) => selectedSet.has(id)).length
		const allSelected = selectableRowIds.length > 0 && selectedSelectableCount === selectableRowIds.length
		const someSelected = selectedSelectableCount > 0 && !allSelected

		const announceSort = (label: string, direction: TableSortDirectionT) => {
			const directionLabel = t(direction)
			const msg = t('sortedBy', { column: label, direction: directionLabel })
			setStatusText('')
			requestAnimationFrame(() => setStatusText(msg))
		}

		const requestSort = (column: string, label: string) => {
			const nextDir: TableSortDirectionT =
				sortBy === column && sortDirection === 'ascending' ? 'descending' : 'ascending'
			setSortBy(column)
			setSortDirection(nextDir)
			props.sort({ column, direction: nextDir })
			announceSort(label, nextDir)
		}

		const toggleRowSelect = (rowId: string) => {
			if (!isSelectable) return
			let next: string[]
			if (selectionMode === 'single') {
				next = selectedSet.has(rowId) ? [] : [rowId]
			} else {
				next = selectedSet.has(rowId) ? selectedList.filter((id) => id !== rowId) : [...selectedList, rowId]
			}
			setSelectedRows(next)
			props.selectionchange({ selected: next })
		}

		const toggleSelectAll = () => {
			if (selectionMode !== 'multiple') return
			const next = allSelected ? [] : [...selectableRowIds]
			setSelectedRows(next)
			props.selectionchange({ selected: next })
		}

		const toggleRowExpand = (rowId: string) => {
			if (!isExpandable) return
			const nextExpanded = !expandedSet.has(rowId)
			const next = nextExpanded ? [...expandedList, rowId] : expandedList.filter((id) => id !== rowId)
			setExpandedRows(next)
			props.rowexpand({ rowId, isExpanded: nextExpanded, expanded: next })
		}

		const activateDeclarativeRow = (rowId: string, rowEl: HTMLElement) => {
			const el = host.current as HTMLElement
			const bodyRows = [...el.children].filter((child) => child.localName === 'z-table-row')
			const index = bodyRows.indexOf(rowEl)
			props.rowclick({ rowId, index: index >= 0 ? index : 0 })
		}

		TableContext.useProvider({
			inTable: true,
			sortBy,
			sortDirection: sortBy ? (sortDirection || 'ascending') : undefined,
			selectionMode,
			selectedRowsKey: serializeTableKeys(selectedList),
			expandedRowsKey: serializeTableKeys(expandedList),
			hiddenColumnsKey: serializeTableKeys(hiddenList),
			isStickyHeader: Boolean(props.isStickyHeader),
			isStriped: Boolean(props.isStriped),
			isClickable: Boolean(props.isClickable),
			isExpandable,
			isLoading,
			allSelected,
			someSelected,
			hasGridRole: isSelectable,
			requestSort,
			toggleRowSelect,
			toggleSelectAll,
			toggleRowExpand,
			activateRow: activateDeclarativeRow
		})

		const cellClass = (col: ColumnT) =>
			[col.align ? `align-${col.align}` : '', col.isMono ? 'is-mono' : ''].filter(Boolean).join(' ') || undefined

		const totalDataColSpan = visibleColumns.length + (isSelectable ? 1 : 0) + (isExpandable ? 1 : 0) || 1
		const regionLabel = props.caption || accessibleName || t('table')
		const gridTotalCols = declarativeColumnCount + (isSelectable ? 1 : 0) + (isExpandable ? 1 : 0)
		const renderedNodes = new Map<string, HTMLElement>()
		const pendingNodesRef = useRef<Map<string, HTMLElement>>(renderedNodes)
		pendingNodesRef.current = renderedNodes

		useEffect(() => {
			const shadow = host.current?.shadowRoot
			if (!shadow) return
			const containers = shadow.querySelectorAll<HTMLSpanElement>('[data-render-key]')
			for (const container of containers) {
				const key = container.getAttribute('data-render-key')
				const node = key ? pendingNodesRef.current.get(key) : undefined
				if (node && container.firstChild !== node) {
					container.replaceChildren(node)
				}
			}
		})

		useEffect(() => {
			const wrap = wrapRef.current
			if (!wrap) return
			let raf = 0
			const check = () => {
				const scrollable =
					wrap.scrollWidth > wrap.clientWidth + 1 || wrap.scrollHeight > wrap.clientHeight + 1
				setIsScrollable((prev) => (prev === scrollable ? prev : scrollable))
			}
			const schedule = () => {
				if (raf) return
				raf = requestAnimationFrame(() => {
					raf = 0
					check()
				})
			}
			schedule()
			let ro: ResizeObserver | undefined
			if (typeof ResizeObserver !== 'undefined') {
				ro = new ResizeObserver(schedule)
				ro.observe(wrap)
				if (wrap.firstElementChild) ro.observe(wrap.firstElementChild)
			}
			return () => {
				if (raf) cancelAnimationFrame(raf)
				ro?.disconnect()
			}
		}, [isDeclarative, domRevision, props.rows, props.columns, props.isStickyHeader])

		return (
			<host shadowDom>
				<div
					ref={wrapRef}
					class="wrap"
					part="base"
					tabindex={isScrollable ? '0' : undefined}
					role={isScrollable ? 'region' : undefined}
					aria-label={isScrollable ? regionLabel : undefined}
				>
					{isDeclarative ? (
						<div
							class="grid-table"
							role={isSelectable ? 'grid' : 'table'}
							aria-label={props.caption || accessibleName || undefined}
							aria-multiselectable={selectionMode === 'multiple' ? 'true' : undefined}
							aria-busy={isLoading ? 'true' : undefined}
							style={`--_table-columns: ${gridTemplate}`}
						>
							<slot onslotchange={scanDeclarativeStructure} />

							{isLoading &&
								Array.from({ length: skeletonCount }).map((_, rowIdx) => (
									<div key={`skel-${rowIdx}`} class="grid-skeleton-row" role="row" part="row" aria-hidden="true">
										{Array.from({ length: gridTotalCols }).map((__, colIdx) => (
											<div key={`sc-${colIdx}`} class="grid-skeleton-cell" role="cell" part="cell">
												<span
													class="skeleton-bar"
													style={`width: ${SKELETON_WIDTHS[(rowIdx + colIdx) % SKELETON_WIDTHS.length]}`}
												/>
											</div>
										))}
									</div>
								))}

							{!isLoading && declarativeBodyRowIds.length === 0 && (
								<div class="grid-empty" role="row" part="row">
									<span role="cell" part="cell">
										{props.emptyLabel || t('noData')}
									</span>
								</div>
							)}
						</div>
					) : (
						<table aria-busy={isLoading ? 'true' : undefined}>
							{props.caption && <caption class="sr-only">{props.caption}</caption>}
							<thead part="header">
								<tr part="row">
									{isExpandable && (
										<th scope="col" class="aux-col" part="cell">
											<span class="sr-only">{t('expandRow')}</span>
										</th>
									)}
									{isSelectable && (
										<th scope="col" class="aux-col" part="cell">
											{selectionMode === 'multiple' ? (
												<label class="check-wrap">
													<input
														type="checkbox"
														class="check-input"
														part="control"
														checked={allSelected}
														indeterminate={someSelected && !allSelected}
														aria-label={t('selectAll')}
														aria-checked={someSelected && !allSelected ? 'mixed' : allSelected ? 'true' : 'false'}
														onchange={(e: Event) => {
															e.stopPropagation()
															toggleSelectAll()
														}}
													/>
													<span
														class={`check-box${someSelected && !allSelected ? ' is-indeterminate' : allSelected ? ' is-checked' : ''}`}
														aria-hidden="true"
													>
														{someSelected && !allSelected ? (
															<span class="check-dash" />
														) : (
															allSelected && (
																<svg viewBox="0 0 24 24">
																	<polyline points="4 12 10 18 20 6" />
																</svg>
															)
														)}
													</span>
												</label>
											) : (
												<span class="sr-only">{t('selectRow')}</span>
											)}
										</th>
									)}
									{visibleColumns.map((col) => {
										const isSorted = Boolean(col.isSortable) && sortBy === col.key
										const ariaSort = isSorted ? (sortDirection || 'ascending') : undefined
										const thClass = [col.align ? `align-${col.align}` : '', col.isSortable ? 'is-sortable' : '']
											.filter(Boolean)
											.join(' ') || undefined
										return (
											<th
												key={col.key}
												scope="col"
												part="cell"
												class={thClass}
												style={col.width ? `width: ${col.width}` : undefined}
												aria-sort={ariaSort}
											>
												{col.isSortable ? (
													<button
														type="button"
														class="sort-btn"
														part="trigger"
														onclick={() => requestSort(col.key, col.label)}
													>
														<span>{col.label}</span>
														<span class="sort-icon" aria-hidden="true">
															<svg viewBox="0 0 16 16">
																<polyline class="asc" points="5 6 8 3 11 6" />
																<polyline class="desc" points="5 10 8 13 11 10" />
															</svg>
														</span>
													</button>
												) : (
													col.label
												)}
											</th>
										)
									})}
								</tr>
							</thead>
							<tbody part="body">
								{isLoading ? (
									Array.from({ length: skeletonCount }).map((_, rowIdx) => (
										<tr key={`skel-${rowIdx}`} part="row" aria-hidden="true">
											{isExpandable && <td part="cell" class="aux-col" />}
											{isSelectable && <td part="cell" class="aux-col" />}
											{visibleColumns.map((col, colIdx) => (
												<td key={col.key} part="cell">
													<span
														class="skeleton-bar"
														style={`width: ${SKELETON_WIDTHS[(rowIdx + colIdx) % SKELETON_WIDTHS.length]}`}
													/>
												</td>
											))}
										</tr>
									))
								) : sortedRows.length === 0 ? (
									<tr part="row">
										<td part="cell" class="empty" colspan={String(totalDataColSpan)}>
											{props.emptyLabel || t('noData')}
										</td>
									</tr>
								) : (
									sortedRows.flatMap((row, index) => {
										const rowId = getRowKey(row, index)
										const isDisabled = Boolean(row.isDisabled)
										const isSelected = isSelectable && selectedSet.has(rowId)
										const isExpanded = isExpandable && expandedSet.has(rowId)
										const hasDetail = Boolean(row.details)
										const rowClass = [
											'data-row',
											index % 2 === 1 ? 'is-even' : '',
											isSelected ? 'is-selected' : '',
											isDisabled ? 'is-disabled' : ''
										]
											.filter(Boolean)
											.join(' ')

										const mainRow = (
											<tr
												key={rowId}
												part="row"
												class={rowClass}
												aria-selected={isSelectable ? (isSelected ? 'true' : 'false') : undefined}
												tabindex={props.isClickable && !isDisabled ? '0' : undefined}
												onclick={(e: MouseEvent) => {
													if (!props.isClickable || isDisabled) return
													if (isClickFromControl(e, e.currentTarget as HTMLElement)) return
													props.rowclick({ row, rowId, index })
												}}
												onkeydown={(e: KeyboardEvent) => {
													if (!props.isClickable || isDisabled || (e.key !== 'Enter' && e.key !== ' ')) return
													if (isClickFromControl(e, e.currentTarget as HTMLElement)) return
													e.preventDefault()
													props.rowclick({ row, rowId, index })
												}}
											>
												{isExpandable && (
													<td part="cell" class="aux-col">
														{hasDetail && (
															<button
																type="button"
																class="expand-btn"
																part="trigger"
																aria-expanded={isExpanded ? 'true' : 'false'}
																aria-label={isExpanded ? t('collapseRow') : t('expandRow')}
																onclick={(e: MouseEvent) => {
																	e.stopPropagation()
																	toggleRowExpand(rowId)
																}}
															>
																<svg viewBox="0 0 24 24" aria-hidden="true">
																	<polyline points="9 6 15 12 9 18" />
																</svg>
															</button>
														)}
													</td>
												)}
												{isSelectable && (
													<td part="cell" class="aux-col">
														<label class="check-wrap" onclick={(e: MouseEvent) => e.stopPropagation()}>
															<input
																type="checkbox"
																class="check-input"
																part="control"
																checked={isSelected}
																disabled={isDisabled}
																aria-label={t('selectRow')}
																aria-checked={isSelected ? 'true' : 'false'}
																onchange={(e: Event) => {
																	e.stopPropagation()
																	if (!isDisabled) toggleRowSelect(rowId)
																}}
															/>
															<span class={`check-box${isSelected ? ' is-checked' : ''}`} aria-hidden="true">
																{isSelected && (
																	<svg viewBox="0 0 24 24">
																		<polyline points="4 12 10 18 20 6" />
																	</svg>
																)}
															</span>
														</label>
													</td>
												)}
												{visibleColumns.map((col) => (
													<td key={col.key} part="cell" class={cellClass(col)}>
														{renderCellContent(col, row, rowId, index, renderedNodes)}
													</td>
												))}
											</tr>
										)

										if (isExpanded && hasDetail) {
											return [
												mainRow,
												<tr key={`${rowId}-detail`} part="row" class="detail-row">
													<td part="cell" colspan={String(totalDataColSpan)}>
														{row.details}
													</td>
												</tr>
											]
										}
										return [mainRow]
									})
								)}
							</tbody>
						</table>
					)}
					{!isDeclarative && (
						<div class="slot-probe">
							<slot onslotchange={scanDeclarativeStructure} />
						</div>
					)}
				</div>
				<span class="sr-only" role="status" aria-live="polite">
					{statusText}
				</span>
			</host>
		)
	},
	{
		props: {
			columns: { type: listOf<TableColumnT>() },
			rows: { type: listOf<TableRowT>() },
			caption: String,
			emptyLabel: String,
			isStriped: { type: Boolean, reflect: true },
			isClickable: { type: Boolean, reflect: true },
			isStickyHeader: { type: Boolean, reflect: true },
			isLoading: { type: Boolean, reflect: true },
			loadingRows: { type: Number, reflect: true },
			selectionMode: { type: oneOf('none', 'single', 'multiple'), reflect: true },
			selectedRows: { type: listOf<string>() },
			isExpandable: { type: Boolean, reflect: true },
			expandedRows: { type: listOf<string>() },
			sortBy: { type: String, reflect: true },
			sortDirection: { type: oneOf('ascending', 'descending'), reflect: true },
			isSortManual: { type: Boolean, reflect: true },
			hiddenColumns: { type: listOf<string>() },
			isHidden: { type: Boolean, reflect: true },
			rowclick: event<{ row?: TableRowT; rowId?: string; index: number }>({ bubbles: true, composed: true }),
			sort: event<{ column: string; direction: TableSortDirectionT }>({ bubbles: true, composed: true }),
			selectionchange: event<{ selected: string[] }>({ bubbles: true, composed: true }),
			rowexpand: event<{ rowId: string; isExpanded: boolean; expanded: string[] }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, styles, interactionStyles, srOnlyStyles]
	}
)

defineElement('z-table', ZTable)
