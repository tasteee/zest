import { defineElement } from '../shared/define-element'
import { c } from 'atomico'
import { boxProps } from '../shared/box-schema'
import { baseStyles } from '../shared/layout-schema'
import { flexLineResetStyles, flexLineStyles, flexLineVars, flexProps, stackBelowStyles } from '../shared/flex-line'
import { oneOf } from '../shared/prop-types'

/*
 * z-row, a horizontal flex line extending the shared box-model base (`boxProps`
 * + `flexProps`, Rule 30). `aligns-x` aligns along the row, `aligns-y` across
 * it, `does-wrap` lets items flow onto new lines, and `stack-below` turns it
 * into a column below that breakpoint.
 */
export const ZRow = c(
	(props) => (
		<host shadowDom style={flexLineVars(props, '--z-row', 'row')}>
			<div class="base" part="base">
				<slot />
			</div>
		</host>
	),
	{
		props: {
			...boxProps,
			...flexProps,
			stackBelow: { type: oneOf('small', 'medium', 'large', 'extra-large'), reflect: true }
		},
		styles: [baseStyles, flexLineResetStyles('--z-row'), ...flexLineStyles('--z-row', 'row'), stackBelowStyles('--z-row')]
	}
)

defineElement('z-row', ZRow)
