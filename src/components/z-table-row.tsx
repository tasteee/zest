import { defineElement } from '../shared/define-element'
import { interactionStyles } from '../shared/interaction-styles'
import { srOnlyStyles } from '../shared/accessible'
import { TableContext, TableHeadContext, hasTableKey } from '../shared/table-context'
import { hasSlottedContent } from '../shared/slot'
import { useLocale } from '../shared/locale'
import { c, css, useEffect, useHost, useRef, useState } from 'atomico'

/*
 * z-table-row, a declarative row inside <z-table> or <z-table-head>.
 * Observes TableContext for selection, expansion, striped, and clickable
 * state (Rule 20). Supports an optional `[slot="detail"]` panel rendered
 * full-width underneath the row when expanded.
 */
const styles = css`
	:host {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		transition: background-color var(--motion-instant) var(--ease-enter);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([data-disabled]) {
		opacity: var(--control-disabled-opacity);
	}

	.base {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		border-bottom: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
	}

	:host(:not([data-header]):last-of-type) .base {
		border-bottom: none;
	}

	.row {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		align-items: stretch;
	}

	:host([data-clickable]:not([data-header]):not([data-disabled])) .row {
		cursor: pointer;
	}

	:host(:not([data-header]):not([data-disabled])) .row:hover {
		background: var(--z-table-row-hover-bg, color-mix(in oklch, var(--text-primary) 4%, transparent));
	}

	:host([data-selected]:not([data-header])) .base {
		background: var(--z-table-row-selected-bg, color-mix(in oklch, var(--accent-primary) 8%, transparent));
	}

	:host([data-clickable]:not([data-header]):not([data-disabled])) .row:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -3px;
	}

	.aux-cell {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-2) var(--space-2-5);
		box-sizing: border-box;
	}

	.aux-cell.is-header {
		padding-block: var(--space-3);
	}

	.check-wrap {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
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

	.expand-btn[hidden] {
		visibility: hidden;
		pointer-events: none;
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

	.detail {
		grid-column: 1 / -1;
		padding: var(--space-3-5) var(--space-5);
		border-top: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
		background: color-mix(in oklch, var(--text-primary) 2%, transparent);
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
	}

	.detail[hidden] {
		display: none;
	}

	@media (pointer: coarse) {
		.check-wrap::after,
		.expand-btn::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
`

const INTERACTIVE_SELECTOR =
	'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"]), z-button, z-link, z-checkbox, z-switch, z-radio, z-input, z-select, z-combobox, z-menu, z-popover, z-toggle-button, z-chip'

const isEventFromInteractive = (e: Event, boundary: HTMLElement): boolean => {
	for (const node of e.composedPath()) {
		if (node === boundary) break
		if (node instanceof HTMLElement && node.matches(INTERACTIVE_SELECTOR)) return true
	}
	return false
}

const resolveBodyRowId = (host: HTMLElement, explicitId?: string): string => {
	if (explicitId) return explicitId
	const parent = host.parentElement
	if (!parent) return '0'
	const siblings = [...parent.children].filter((el) => el.localName === 'z-table-row')
	const idx = siblings.indexOf(host)
	return String(idx >= 0 ? idx : 0)
}

export const ZTableRow = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const rowRef = useRef<HTMLDivElement>()
		const detailSlotRef = useRef<HTMLSlotElement>()
		const [hasDetail, setHasDetail] = useState(false)

		const table = TableContext.useConsumer()
		const head = TableHeadContext.useConsumer()
		const isHeader = head.inHead

		const syncDetail = () => {
			const next = hasSlottedContent(detailSlotRef.current)
			setHasDetail((prev) => (prev === next ? prev : next))
		}
		useEffect(syncDetail, [])

		const rowId = isHeader ? '' : resolveBodyRowId(host.current as HTMLElement, props.rowId)
		const isDisabled = Boolean(props.isDisabled)
		const isSelectable = table.selectionMode !== 'none'
		const isSelected = !isHeader && isSelectable && hasTableKey(table.selectedRowsKey, rowId)
		const isExpanded = !isHeader && table.isExpandable && hasTableKey(table.expandedRowsKey, rowId)
		const isClickable = !isHeader && table.isClickable && !isDisabled

		const onRowClick = (e: MouseEvent) => {
			if (!isClickable || !rowRef.current) return
			if (isEventFromInteractive(e, rowRef.current)) return
			table.activateRow?.(rowId, host.current as HTMLElement)
		}

		const onRowKeyDown = (e: KeyboardEvent) => {
			if (!isClickable || !rowRef.current) return
			if (e.key !== 'Enter' && e.key !== ' ') return
			if (isEventFromInteractive(e, rowRef.current)) return
			e.preventDefault()
			table.activateRow?.(rowId, host.current as HTMLElement)
		}

		const headerIndeterminate = table.someSelected && !table.allSelected

		return (
			<host
				shadowDom
				role="row"
				aria-selected={!isHeader && isSelectable ? (isSelected ? 'true' : 'false') : undefined}
				aria-disabled={isDisabled ? 'true' : undefined}
				data-header={isHeader ? '' : null}
				data-selected={isSelected ? '' : null}
				data-expanded={isExpanded ? '' : null}
				data-clickable={isClickable ? '' : null}
				data-disabled={isDisabled ? '' : null}
			>
				<div class="base" part="base">
					<div
						ref={rowRef}
						class="row"
						part="row"
						tabindex={isClickable ? '0' : undefined}
						onclick={onRowClick}
						onkeydown={onRowKeyDown}
					>
						{table.isExpandable && (
							<div
								class={isHeader ? 'aux-cell is-header' : 'aux-cell'}
								role={isHeader ? 'columnheader' : table.hasGridRole ? 'gridcell' : 'cell'}
								part="cell"
							>
								{isHeader ? (
									<span class="sr-only">{t('expandRow')}</span>
								) : (
									<button
										type="button"
										class="expand-btn"
										part="trigger"
										hidden={!hasDetail}
										aria-expanded={isExpanded ? 'true' : 'false'}
										aria-label={isExpanded ? t('collapseRow') : t('expandRow')}
										onclick={(e: MouseEvent) => {
											e.stopPropagation()
											table.toggleRowExpand?.(rowId)
										}}
									>
										<svg viewBox="0 0 24 24" aria-hidden="true">
											<polyline points="9 6 15 12 9 18" />
										</svg>
									</button>
								)}
							</div>
						)}

						{isSelectable && (
							<div
								class={isHeader ? 'aux-cell is-header' : 'aux-cell'}
								role={isHeader ? 'columnheader' : table.hasGridRole ? 'gridcell' : 'cell'}
								part="cell"
							>
								{isHeader ? (
									table.selectionMode === 'multiple' ? (
										<label class="check-wrap" onclick={(e: MouseEvent) => e.stopPropagation()}>
											<input
												type="checkbox"
												class="check-input"
												part="control"
												checked={table.allSelected}
												indeterminate={headerIndeterminate}
												aria-label={t('selectAll')}
												aria-checked={headerIndeterminate ? 'mixed' : table.allSelected ? 'true' : 'false'}
												onchange={(e: Event) => {
													e.stopPropagation()
													table.toggleSelectAll?.()
												}}
											/>
											<span
												class={`check-box${headerIndeterminate ? ' is-indeterminate' : table.allSelected ? ' is-checked' : ''}`}
												aria-hidden="true"
											>
												{headerIndeterminate ? (
													<span class="check-dash" />
												) : (
													table.allSelected && (
														<svg viewBox="0 0 24 24">
															<polyline points="4 12 10 18 20 6" />
														</svg>
													)
												)}
											</span>
										</label>
									) : (
										<span class="sr-only">{t('selectRow')}</span>
									)
								) : (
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
												if (!isDisabled) table.toggleRowSelect?.(rowId)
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
								)}
							</div>
						)}

						<slot />
					</div>

					<div
						class="detail"
						part="body"
						role={table.hasGridRole ? 'gridcell' : 'cell'}
						hidden={!isExpanded || !hasDetail}
					>
						<slot ref={detailSlotRef} name="detail" onslotchange={syncDetail} />
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			rowId: { type: String, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles, srOnlyStyles]
	}
)

defineElement('z-table-row', ZTableRow)
