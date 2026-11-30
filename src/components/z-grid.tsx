import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { boxModelVarNames, boxModelVars, boxProps } from '../shared/box-schema'
import type { BoxModelPropsT } from '../shared/box-schema'
import { boxModelStyles } from '../shared/box-styles'
import { baseStyles, coerceSize, resetInheritedVars, resolveGridAlign, sizeProp } from '../shared/layout-schema'
import { oneOf } from '../shared/prop-types'

/*
 * z-grid, a CSS grid primitive extending the shared box-model base (`boxProps`
 * + `gridProps`, Rule 30). Use `columns` (and optional responsive
 * `small-columns` / `medium-columns` / `large-columns` / `extra-large-columns`)
 * for explicit track counts or templates, or `min-column-width` for an
 * auto-fit responsive grid (which wins when both are set).
 */
const isPureNumber = (value: string): boolean => /^\d+$/.test(value)

const resolveGridTemplate = (value?: string): string | undefined => {
	if (value == null || value === '') return undefined
	const trimmed = value.trim()
	if (!trimmed) return undefined
	return isPureNumber(trimmed) ? `repeat(${trimmed}, minmax(0, 1fr))` : trimmed
}

const styles = css`
	:host {
		display: block;
		gap: var(--z-grid-gap, 0);
		row-gap: var(--z-grid-row-gap, var(--z-grid-gap, 0));
		column-gap: var(--z-grid-column-gap, var(--z-grid-gap, 0));
	}

	:host([is-inline]) {
		display: inline-block;
	}

	.base {
		display: grid;
		gap: inherit;
		row-gap: inherit;
		column-gap: inherit;
		grid-template-columns: var(--z-grid-columns, none);
		grid-template-rows: var(--z-grid-rows, none);
		justify-items: var(--z-grid-justify, stretch);
		align-items: var(--z-grid-align, stretch);
		width: 100%;
		height: 100%;
	}

	:host([is-inline]) .base {
		display: inline-grid;
		width: auto;
		height: auto;
	}

	@media (min-width: 40rem) {
		.base {
			grid-template-columns: var(--z-grid-small-columns, var(--z-grid-columns, none));
		}
	}

	@media (min-width: 48rem) {
		.base {
			grid-template-columns: var(
				--z-grid-medium-columns,
				var(--z-grid-small-columns, var(--z-grid-columns, none))
			);
		}
	}

	@media (min-width: 64rem) {
		.base {
			grid-template-columns: var(
				--z-grid-large-columns,
				var(--z-grid-medium-columns, var(--z-grid-small-columns, var(--z-grid-columns, none)))
			);
		}
	}

	@media (min-width: 80rem) {
		.base {
			grid-template-columns: var(
				--z-grid-extra-large-columns,
				var(
					--z-grid-large-columns,
					var(--z-grid-medium-columns, var(--z-grid-small-columns, var(--z-grid-columns, none)))
				)
			);
		}
	}
`

export const gridProps = {
	columns: String,
	rows: String,
	smallColumns: String,
	mediumColumns: String,
	largeColumns: String,
	extraLargeColumns: String,
	minColumnWidth: String,
	gap: sizeProp,
	gapX: sizeProp,
	gapY: sizeProp,
	alignsX: { type: oneOf('start', 'center', 'end', 'stretch') },
	alignsY: { type: oneOf('start', 'center', 'end', 'stretch') }
} as const

type GridHostPropsT = BoxModelPropsT & {
	columns?: string
	rows?: string
	smallColumns?: string
	mediumColumns?: string
	largeColumns?: string
	extraLargeColumns?: string
	minColumnWidth?: string
	gap?: string | number
	gapX?: string | number
	gapY?: string | number
	alignsX?: string
	alignsY?: string
}

const getHostStyle = (props: GridHostPropsT): Record<string, string> => {
	const style: Record<string, string> = { ...boxModelVars(props, '--z-grid') }

	if (props.minColumnWidth) {
		// min(…, 100%) lets a column shrink to a container narrower than the minimum,
		// so the grid never scrolls the page sideways on a phone.
		style['--z-grid-columns'] = `repeat(auto-fit, minmax(min(${props.minColumnWidth}, 100%), 1fr))`
	} else {
		const columns = resolveGridTemplate(props.columns)
		const smallColumns = resolveGridTemplate(props.smallColumns)
		const mediumColumns = resolveGridTemplate(props.mediumColumns)
		const largeColumns = resolveGridTemplate(props.largeColumns)
		const extraLargeColumns = resolveGridTemplate(props.extraLargeColumns)
		if (columns) style['--z-grid-columns'] = columns
		if (smallColumns) style['--z-grid-small-columns'] = smallColumns
		if (mediumColumns) style['--z-grid-medium-columns'] = mediumColumns
		if (largeColumns) style['--z-grid-large-columns'] = largeColumns
		if (extraLargeColumns) style['--z-grid-extra-large-columns'] = extraLargeColumns
	}

	const rows = resolveGridTemplate(props.rows)
	if (rows) style['--z-grid-rows'] = rows

	const gap = coerceSize(props.gap)
	const gapX = coerceSize(props.gapX)
	const gapY = coerceSize(props.gapY)
	if (gap) style['--z-grid-gap'] = gap
	if (gapX) style['--z-grid-column-gap'] = gapX
	if (gapY) style['--z-grid-row-gap'] = gapY

	const justify = resolveGridAlign(props.alignsX)
	const align = resolveGridAlign(props.alignsY)
	if (justify) style['--z-grid-justify'] = justify
	if (align) style['--z-grid-align'] = align
	return style
}

export const ZGrid = c(
	(props) => (
		<host shadowDom style={getHostStyle(props)}>
			<div class="base" part="base">
				<slot />
			</div>
		</host>
	),
	{
		props: {
			...boxProps,
			...gridProps
		},
		styles: [
			baseStyles,
			resetInheritedVars([
				...boxModelVarNames('--z-grid'),
				'--z-grid-gap',
				'--z-grid-row-gap',
				'--z-grid-column-gap',
				'--z-grid-columns',
				'--z-grid-small-columns',
				'--z-grid-medium-columns',
				'--z-grid-large-columns',
				'--z-grid-extra-large-columns',
				'--z-grid-rows',
				'--z-grid-justify',
				'--z-grid-align'
			]),
			boxModelStyles('--z-grid'),
			styles
		]
	}
)

defineElement('z-grid', ZGrid)
