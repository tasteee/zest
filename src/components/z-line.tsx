import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'

/*
 * z-line, a bare hairline rule. `is-vertical` stands it up
 * between items in a row; it stretches to the row's height.
 */
const styles = css`
	:host {
		display: flex;
		flex-shrink: 0;
		height: var(--z-line-thickness, var(--control-border-width));
		width: 100%;
	}

	:host([is-vertical]) {
		align-self: stretch;
		height: auto;
		min-height: var(--font-size-sm);
		width: var(--z-line-thickness, var(--control-border-width));
	}

	.base {
		flex: 1 1 auto;
		align-self: stretch;
		background: var(--z-line-color, var(--border-default));
	}
`

export const ZLine = c(
	(props) => {
		const isVertical = props.isVertical
		const orientation = isVertical ? 'vertical' : 'horizontal'

		return (
			<host shadowDom role="separator" aria-orientation={orientation}>
				<div class="base" part="base" aria-hidden="true"></div>
			</host>
		)
	},
	{
		props: {
			isVertical: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-line', ZLine)
