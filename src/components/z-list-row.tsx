import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'

/*
 * z-list-row, one row inside z-list. Lays its slotted children out on a
 * horizontal flex line: the second child grows to fill the row (typical pattern
 * is leading icon/avatar, then a growing title/subtitle block, then trailing
 * actions). `slot` is default `display: contents`, so the slotted elements
 * become flex items of the host directly. Give any child `class="is-grow"` to
 * make it grow too, or `class="is-wrap"` to drop it onto its own full-width
 * line below (the line wraps because the host is `flex-wrap: wrap`).
 */
const styles = css`
	:host {
		display: block;
		width: 100%;
		box-sizing: border-box;
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: flex;
		width: 100%;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--z-list-row-gap, var(--space-1) var(--space-3-5));
		padding: var(--z-list-row-padding, var(--space-3) var(--space-4));
		box-sizing: border-box;
	}

	slot {
		display: contents;
	}

	:host([is-clickable]) .base {
		cursor: pointer;
		transition: background-color var(--motion-fast) var(--ease-enter);
	}
	:host([is-clickable]:hover) .base {
		background: var(--z-list-row-hover-bg, color-mix(in oklch, var(--text-primary) 6%, transparent));
	}

	/* The second child grows to fill the row by default. */
	::slotted(:nth-child(2)) {
		flex: 1;
		min-width: 0;
	}

	::slotted(:first-child:last-child) {
		flex: 1;
		min-width: 0;
	}

	/* Opt an additional child into growing. */
	::slotted(.is-grow) {
		flex: 1;
		min-width: 0;
	}

	/* Drop a child onto its own full-width line beneath the rest. */
	::slotted(.is-wrap) {
		flex-basis: 100%;
		min-width: 0;
	}

	::slotted(svg),
	::slotted(img) {
		flex-shrink: 0;
	}
`

export const ZListRow = c(
	() => (
		<host shadowDom>
			<div class="base" part="base">
				<slot />
			</div>
		</host>
	),
	{
		props: {
			isClickable: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-list-row', ZListRow)
