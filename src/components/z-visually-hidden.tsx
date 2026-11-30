import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'

/*
 * z-visually-hidden, a screen-reader-only utility element.
 * Keeps content in the accessibility tree while visually concealing it.
 * Set `is-focusable` for skip links or controls that should become visible
 * when keyboard focus enters them.
 */
const styles = css`
	:host {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		border: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-focusable]:focus),
	:host([is-focusable]:focus-within) {
		position: static;
		width: auto;
		height: auto;
		margin: 0;
		overflow: visible;
		clip-path: none;
		white-space: normal;
	}

	.base {
		display: contents;
	}
`

export const ZVisuallyHidden = c(
	() => (
		<host shadowDom>
			<span part="base" class="base">
				<slot />
			</span>
		</host>
	),
	{
		props: {
			isFocusable: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-visually-hidden', ZVisuallyHidden)
