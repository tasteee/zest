import { defineElement } from '../shared/define-element'
import { c } from 'atomico'
import { boxProps } from '../shared/box-schema'
import { baseStyles } from '../shared/layout-schema'
import { flexLineResetStyles, flexLineStyles, flexLineVars, flexProps } from '../shared/flex-line'

/*
 * z-column, a vertical flex stack extending the shared box-model base
 * (`boxProps` + `flexProps`, Rule 30). `aligns-y` aligns along the column and
 * `aligns-x` across it.
 */
export const ZColumn = c(
	(props) => (
		<host shadowDom style={flexLineVars(props, '--z-column', 'column')}>
			<div class="base" part="base">
				<slot />
			</div>
		</host>
	),
	{
		props: {
			...boxProps,
			...flexProps
		},
		styles: [baseStyles, flexLineResetStyles('--z-column'), ...flexLineStyles('--z-column', 'column')]
	}
)

defineElement('z-column', ZColumn)
