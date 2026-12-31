import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { coerceSize, sizeProp } from '../shared/layout-schema'

/*
 * z-bento-grid, a fixed-row-height CSS grid for slotted z-bento-item cells.
 * Items opt into a footprint via `col-span`/`row-span`; the grid just sets
 * the column count and the height of one row unit.
 */
const styles = css`
	:host {
		display: block;
		gap: var(--z-bento-grid-gap, var(--space-4));
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: grid;
		background: var(--z-bento-grid-bg, transparent);
		grid-template-columns: repeat(var(--z-bento-grid-columns, 3), minmax(0, 1fr));
		grid-auto-rows: var(--z-bento-grid-row-height, 14rem);
		gap: inherit;
		width: 100%;
		height: 100%;
	}
`

export const ZBentoGrid = c(
	(props) => {
		const hostStyle: Record<string, string> = {}
		if (props.columns) hostStyle['--z-bento-grid-columns'] = String(props.columns)
		if (props.rowHeight) hostStyle['--z-bento-grid-row-height'] = props.rowHeight
		const gap = coerceSize((props as any).gap)
		if (gap) hostStyle['--z-bento-grid-gap'] = gap

		return (
			<host shadowDom style={hostStyle}>
				<div class="base" part="base">
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			columns: Number,
			rowHeight: String,
			gap: sizeProp,
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-bento-grid', ZBentoGrid)
