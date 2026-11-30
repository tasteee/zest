import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { boxModelVarNames, boxModelVars, boxProps } from '../shared/box-schema'
import { boxModelStyles } from '../shared/box-styles'
import { baseStyles, resetInheritedVars } from '../shared/layout-schema'

/*
 * z-box, the single-purpose box-model base primitive (Rule 30). Owns only
 * spacing (padding, margin) and sizing (width, height, min/max bounds,
 * is-inline, is-full-width, is-full-height, does-wrap-text). For flex rows,
 * vertical stacks, or CSS grids, compose with z-row, z-column, or z-grid.
 */
const displayStyles = css`
	:host {
		display: block;
	}

	:host([is-inline]) {
		display: inline-block;
	}
`

export const ZBox = c(
	(props) => (
		<host shadowDom style={boxModelVars(props, '--z-box')}>
			<slot />
		</host>
	),
	{
		props: boxProps,
		styles: [baseStyles, resetInheritedVars(boxModelVarNames('--z-box')), boxModelStyles('--z-box'), displayStyles]
	}
)

defineElement('z-box', ZBox)
