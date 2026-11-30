import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'

/*
 * z-list, a vertical stack of rows on a card surface, hairline-divided. Slot in
 * z-list-row items (and optional header text); an optional `label` renders a
 * mono uppercase section caption at the top. Rounds and clips its rows so the
 * first/last sit flush with the card corners. Pair with z-list-row for the
 * per-row grid layout.
 */
const styles = css`
	:host {
		display: block;
		background: var(--z-list-bg, var(--surface-default));
		border: var(--control-border-width) solid var(--z-list-border-color, var(--border-default));
		border-radius: var(--z-list-radius, var(--radius-lg));
		overflow: hidden;
	}

	:host([is-plain]) {
		background: transparent;
		border: none;
		border-radius: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: flex;
		flex-direction: column;
		gap: var(--z-list-gap, 0);
	}

	.label {
		display: block;
		padding: var(--space-3-5) var(--space-4) var(--space-2);
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-medium);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-secondary);
	}

	/* Hairline dividers between rows. ::slotted() only accepts a compound
	   selector (no sibling combinators), so draw a top border on every row but
	   the first. The label lives in the shadow DOM, so :first-child here is the
	   first slotted light-DOM row. */
	::slotted(z-list-row:not(:first-child)) {
		border-top: var(--control-border-width) solid var(--z-list-border-color, var(--border-default));
	}
`

export const ZList = c(
	(props) => (
		<host shadowDom>
			<div class="base" part="base">
				{props.label && <span class="label" part="label">{props.label}</span>}
				<slot />
			</div>
		</host>
	),
	{
		props: {
			label: String,
			isPlain: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-list', ZList)
