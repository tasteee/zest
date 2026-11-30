import { defineElement } from '../shared/define-element'
import { interactionStyles } from '../shared/interaction-styles'
import { TableContext, TableHeadContext } from '../shared/table-context'
import { c, css } from 'atomico'

/*
 * z-table-head, the declarative header group for a composable <z-table>.
 * Publishes TableHeadContext so nested <z-table-row> and <z-table-cell>
 * elements automatically adopt columnheader semantics, header typography,
 * select-all controls, and sticky positioning without prop mutation.
 */
const styles = css`
	:host {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		background: var(--z-table-header-bg, transparent);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([data-sticky]) {
		position: sticky;
		inset-block-start: 0;
		z-index: 2;
		background: var(--z-table-header-bg, var(--surface-default));
	}

	.base {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
	}
`

export const ZTableHead = c(
	() => {
		const table = TableContext.useConsumer()
		TableHeadContext.useProvider({ inHead: true })

		return (
			<host shadowDom role="rowgroup" data-sticky={table.isStickyHeader ? '' : null}>
				<div class="base" part="base header">
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-table-head', ZTableHead)
