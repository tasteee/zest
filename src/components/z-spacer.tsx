import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { baseStyles, coerceSize } from '../shared/layout-schema'

/*
 * z-spacer, an empty, non-semantic spacing element. Give it a fixed `size`
 * on both axes, or use `can-grow` when its parent layout distributes free space.
 */
const styles = css`
	:host {
		display: block;
		position: relative;
		flex: none;
		width: var(--z-spacer-size, 0);
		height: var(--z-spacer-size, 0);
	}

	:host([can-grow]) {
		flex: 1 1 0;
		align-self: stretch;
		width: auto;
		height: auto;
	}

	.base {
		position: absolute;
		inset: 0;
		pointer-events: none;
		opacity: var(--z-spacer-debug, 0);
		color: var(--accent-secondary, #8461e7);
		outline: 1px dashed currentColor;
		outline-offset: -1px;
		border-radius: var(--radius-xs);
		background: repeating-linear-gradient(
			-45deg,
			color-mix(in oklch, currentColor 22%, transparent) 0 1px,
			color-mix(in oklch, currentColor 6%, transparent) 1px 5px
		);
	}
`

const getHostStyle = (props: { size?: string }): Record<string, string> => {
	const style: Record<string, string> = {}
	const size = coerceSize((props as any).size)
	if (size) style['--z-spacer-size'] = size
	return style
}

export const ZSpacer = c(
	(props) => (
		<host shadowDom style={getHostStyle(props)}>
			<div class="base" part="base" aria-hidden="true"></div>
		</host>
	),
	{
	props: {
		size: String,
		canGrow: { type: Boolean, reflect: true }
	},
	styles: [baseStyles, styles]
})

defineElement('z-spacer', ZSpacer)
