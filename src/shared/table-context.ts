import { createInheritedChannel } from './group-context'

/*
 * Shared state channels and sorting helpers for composable z-table v2
 * (z-table, z-table-head, z-table-row, z-table-cell).
 *
 * Per Rule 1 & Rule 20, z-table owns sort, selection, expansion, and column
 * visibility state and publishes them downward over TableContext. Child rows
 * and cells observe the channel and never have their public props overwritten
 * by the parent table.
 */

export type TableSortDirectionT = 'ascending' | 'descending'
export type TableSortTypeT = 'text' | 'number' | 'date'
export type TableSelectionModeT = 'none' | 'single' | 'multiple'

export type TableChannelT = {
	inTable: boolean
	sortBy?: string
	sortDirection?: TableSortDirectionT
	selectionMode: TableSelectionModeT
	selectedRowsKey: string
	expandedRowsKey: string
	hiddenColumnsKey: string
	isStickyHeader: boolean
	isStriped: boolean
	isClickable: boolean
	isExpandable: boolean
	isLoading: boolean
	allSelected: boolean
	someSelected: boolean
	hasGridRole: boolean
	requestSort?: (column: string, label: string) => void
	toggleRowSelect?: (rowId: string) => void
	toggleSelectAll?: () => void
	toggleRowExpand?: (rowId: string) => void
	activateRow?: (rowId: string, rowEl: HTMLElement) => void
}

export const TableContext = createInheritedChannel<TableChannelT>('table', {
	inTable: false,
	sortBy: undefined,
	sortDirection: undefined,
	selectionMode: 'none',
	selectedRowsKey: '[]',
	expandedRowsKey: '[]',
	hiddenColumnsKey: '[]',
	isStickyHeader: false,
	isStriped: false,
	isClickable: false,
	isExpandable: false,
	isLoading: false,
	allSelected: false,
	someSelected: false,
	hasGridRole: false
})

export type TableHeadChannelT = {
	inHead: boolean
}

export const TableHeadContext = createInheritedChannel<TableHeadChannelT>('table-head', {
	inHead: false
})

export const serializeTableKeys = (keys: readonly string[]): string => JSON.stringify(keys)

export const hasTableKey = (serialized: string, key: string): boolean => {
	if (!key || !serialized || serialized === '[]') return false
	try {
		const parsed = JSON.parse(serialized) as unknown
		return Array.isArray(parsed) && parsed.includes(key)
	} catch {
		return false
	}
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

const toNumeric = (value: unknown): number => {
	if (typeof value === 'number') return value
	const cleaned = String(value ?? '').replace(/[^0-9eE.+-]/g, '')
	const num = Number(cleaned)
	return Number.isFinite(num) ? num : Number.NEGATIVE_INFINITY
}

const toTimestamp = (value: unknown): number => {
	if (value instanceof Date) return value.getTime()
	if (typeof value === 'number') return value
	const parsed = Date.parse(String(value ?? ''))
	return Number.isFinite(parsed) ? parsed : Number.NEGATIVE_INFINITY
}

export const compareTableValues = (
	a: unknown,
	b: unknown,
	sortType: TableSortTypeT = 'text',
	direction: TableSortDirectionT = 'ascending'
): number => {
	const factor = direction === 'ascending' ? 1 : -1
	if (sortType === 'number') return factor * (toNumeric(a) - toNumeric(b))
	if (sortType === 'date') return factor * (toTimestamp(a) - toTimestamp(b))
	return factor * collator.compare(String(a ?? '').trim(), String(b ?? '').trim())
}
