import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'

/*
 * z-toolbar-group, a labeled cluster of related controls inside a z-toolbar.
 * Keeps its buttons visually tight and exposes an accessible group name.
 *
 *   <z-toolbar>
 *     <z-toolbar-group aria-label="Text style">
 *       <z-button kind="ghost">B</z-button>
 *       <z-button kind="ghost">I</z-button>
 *     </z-toolbar-group>
 *   </z-toolbar>
 */
const styles = css`
	:host {
		display: inline-flex;
		align-items: center;
		gap: var(--z-toolbar-group-gap, var(--space-0-5));
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		display: inline-flex;
		align-items: center;
		gap: inherit;
	}
`

export const ZToolbarGroup = c(
	() => {
		return (
			<host shadowDom role='group'>
				<div class='base' part='base'>
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-toolbar-group', ZToolbarGroup)
