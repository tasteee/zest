import { defineElement } from '../shared/define-element'
import { interactionStyles } from '../shared/interaction-styles'
import { TableContext, TableHeadContext, hasTableKey } from '../shared/table-context'
import { oneOf } from '../shared/prop-types'
import { c, css, useHost } from 'atomico'

/*
 * z-table-cell, a single header or data cell inside a <z-table-row>.
 * Inherits header status from <z-table-head> (or explicit `is-header`),
 * sort state and column visibility from <z-table> via TableContext.
 *
 * When `is-sortable` is set on a header cell, renders a native <button>
 * filling the cell and sets `aria-sort` on the columnheader host only while
 * active (never `aria-sort="none"`).
 */
const styles = css`
	:host {
		display: flex;
		align-items: center;
		min-width: 0;
		box-sizing: border-box;
	}

	:host([is-hidden]),
	:host([data-column-hidden]) {
		display: none;
	}

	.cell {
		display: flex;
		align-items: center;
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
		padding: var(--z-table-cell-padding, var(--space-4) var(--space-5));
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		text-align: start;
	}

	.cell.is-header {
		padding: var(--z-table-cell-padding, var(--space-3-5) var(--space-5));
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-secondary);
		white-space: nowrap;
	}

	.cell.is-sortable {
		padding: 0;
	}

	.cell.align-center {
		justify-content: center;
		text-align: center;
	}

	.cell.align-end {
		justify-content: flex-end;
		text-align: end;
	}

	.cell.is-mono {
		font-family: var(--font-mono);
		font-size: var(--font-size-sm);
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

	.cell.align-center .sort-btn {
		justify-content: center;
	}

	.cell.align-end .sort-btn {
		justify-content: flex-end;
	}

	.sort-btn:hover {
		color: var(--text-primary);
	}

	.sort-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
	}

	:host([aria-sort]) .sort-btn {
		color: var(--text-primary);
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

	:host([aria-sort]) .sort-icon {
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

	:host([aria-sort='ascending']) .sort-icon .asc {
		opacity: 1;
	}

	:host([aria-sort='descending']) .sort-icon .desc {
		opacity: 1;
	}
`

export const ZTableCell = c(
	(props) => {
		const host = useHost()
		const table = TableContext.useConsumer()
		const head = TableHeadContext.useConsumer()

		const isHeader = Boolean(props.isHeader) || head.inHead
		const isColumnHidden = Boolean(props.column) && hasTableKey(table.hiddenColumnsKey, props.column!)
		const isSortable = isHeader && Boolean(props.isSortable) && Boolean(props.column)
		const isSorted = isSortable && table.sortBy === props.column
		const ariaSort = isSorted ? (table.sortDirection || 'ascending') : undefined
		const role = isHeader ? 'columnheader' : table.hasGridRole ? 'gridcell' : 'cell'

		const cellClass = [
			'cell',
			isHeader ? 'is-header' : '',
			isSortable ? 'is-sortable' : '',
			props.align && props.align !== 'start' ? `align-${props.align}` : '',
			props.isMono ? 'is-mono' : ''
		]
			.filter(Boolean)
			.join(' ')

		const onSortClick = () => {
			if (!props.column) return
			const label = (host.current.textContent || props.column).replace(/\s+/g, ' ').trim()
			table.requestSort?.(props.column, label)
		}

		return (
			<host
				shadowDom
				role={role}
				aria-sort={ariaSort}
				data-header={isHeader ? '' : null}
				data-column-hidden={isColumnHidden ? '' : null}
			>
				<div class={cellClass} part="base cell">
					{isSortable ? (
						<button type="button" class="sort-btn" part="trigger" onclick={onSortClick}>
							<span class="sort-label">
								<slot />
							</span>
							<span class="sort-icon" part="icon" aria-hidden="true">
								<svg viewBox="0 0 16 16">
									<polyline class="asc" points="5 6 8 3 11 6" />
									<polyline class="desc" points="5 10 8 13 11 10" />
								</svg>
							</span>
						</button>
					) : (
						<slot />
					)}
				</div>
			</host>
		)
	},
	{
		props: {
			column: { type: String, reflect: true },
			align: { type: oneOf('start', 'center', 'end'), reflect: true },
			width: { type: String, reflect: true },
			isHeader: { type: Boolean, reflect: true },
			isSortable: { type: Boolean, reflect: true },
			sortType: { type: oneOf('text', 'number', 'date'), reflect: true },
			sortValue: { type: String, reflect: true },
			isMono: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-table-cell', ZTableCell)
