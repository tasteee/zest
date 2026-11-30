import { css } from 'atomico'
import { boxModelVarNames, boxModelVars } from './box-schema'
import { boxModelStyles } from './box-styles'
import type { BoxModelPropsT } from './box-schema'
import { coerceSize, resetInheritedVars, resolveAlign, resolveJustify, sizeProp } from './layout-schema'
import { oneOf } from './prop-types'

/*
 * Shared flex engine behind z-row and z-column (Rule 30). Extends `boxProps`
 * with `flexProps` (`gap`, `gap-x`, `gap-y`, `aligns-x`, `aligns-y`,
 * `does-wrap`). `aligns-x` is always horizontal and `aligns-y` is always
 * vertical, whichever way the line flows.
 *
 * z-row also supports `stack-below="small|medium|large|extra-large"`, turning
 * into a column below that viewport width while keeping `aligns-x`/`aligns-y`
 * meaning on the new axis.
 */

export const flexProps = {
	gap: sizeProp,
	gapX: sizeProp,
	gapY: sizeProp,
	alignsX: { type: oneOf('start', 'center', 'end', 'between', 'around', 'evenly', 'stretch') },
	alignsY: { type: oneOf('start', 'center', 'end', 'between', 'around', 'evenly', 'stretch') },
	doesWrap: { type: Boolean, reflect: true }
} as const

export type FlexLinePropsT = BoxModelPropsT & {
	gap?: string | number
	gapX?: string | number
	gapY?: string | number
	alignsX?: string
	alignsY?: string
	doesWrap?: boolean
}

const BREAKPOINTS: Record<string, string> = {
	small: '40rem',
	medium: '48rem',
	large: '64rem',
	'extra-large': '80rem'
}

export const flexLineResetStyles = (prefix: string) =>
	resetInheritedVars([
		...boxModelVarNames(prefix),
		`${prefix}-gap`,
		`${prefix}-row-gap`,
		`${prefix}-column-gap`,
		`${prefix}-justify`,
		`${prefix}-align`,
		`${prefix}-stacked-justify`,
		`${prefix}-stacked-align`
	])

export const flexLineStyles = (prefix: string, direction: 'row' | 'column') => [
	boxModelStyles(prefix),
	css`
		:host {
			display: flex;
			flex-direction: ${direction};
			gap: var(${prefix}-gap, 0);
			row-gap: var(${prefix}-row-gap, var(${prefix}-gap, 0));
			column-gap: var(${prefix}-column-gap, var(${prefix}-gap, 0));
			justify-content: var(${prefix}-justify, flex-start);
			align-items: var(${prefix}-align, stretch);
		}

		:host([is-inline]) {
			display: inline-flex;
		}

		:host([does-wrap]) {
			flex-wrap: wrap;
		}

		.base {
			display: flex;
			flex-direction: inherit;
			align-items: inherit;
			justify-content: inherit;
			flex-wrap: inherit;
			gap: inherit;
			row-gap: inherit;
			column-gap: inherit;
			flex: 1 1 auto;
			min-width: 0;
			min-height: 0;
		}
	`
]

const buildStackBelowRule = (prefix: string, name: string, width: string): string => {
	const query = '@media (max-width: calc(' + width + ' - 0.02px))'
	const selector = ":host([stack-below='" + name + "'])"
	const justify = 'justify-content: var(' + prefix + '-stacked-justify, flex-start);'
	const align = 'align-items: var(' + prefix + '-stacked-align, stretch);'
	return query + ' { ' + selector + ' { flex-direction: column; flex-wrap: nowrap; ' + justify + ' ' + align + ' } }'
}

const buildStackBelowRules = (prefix: string): string =>
	Object.entries(BREAKPOINTS)
		.map(([name, width]) => buildStackBelowRule(prefix, name, width))
		.join('\n')

export const stackBelowStyles = (prefix: string) => css`
	${buildStackBelowRules(prefix)}
`

export const flexLineVars = (
	props: FlexLinePropsT,
	prefix: string,
	direction: 'row' | 'column'
): Record<string, string> => {
	const style: Record<string, string> = { ...boxModelVars(props, prefix) }
	const gap = coerceSize(props.gap)
	const gapX = coerceSize(props.gapX)
	const gapY = coerceSize(props.gapY)
	const main = direction === 'row' ? props.alignsX : props.alignsY
	const cross = direction === 'row' ? props.alignsY : props.alignsX
	const justify = resolveJustify(main)
	const align = resolveAlign(cross)

	if (gap) style[`${prefix}-gap`] = gap
	if (gapX) style[`${prefix}-column-gap`] = gapX
	if (gapY) style[`${prefix}-row-gap`] = gapY
	if (justify) style[`${prefix}-justify`] = justify
	if (align) style[`${prefix}-align`] = align

	// The same intent, mapped for the opposite axis (used by stack-below).
	const stackedJustify = resolveJustify(cross)
	const stackedAlign = resolveAlign(main)
	if (stackedJustify) style[`${prefix}-stacked-justify`] = stackedJustify
	if (stackedAlign) style[`${prefix}-stacked-align`] = stackedAlign
	return style
}
