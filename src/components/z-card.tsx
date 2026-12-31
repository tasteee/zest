import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { coerceSize, sizeProp } from '../shared/layout-schema'
import { oneOf } from '../shared/prop-types'
import { warnLegacyOrientation } from '../shared/deprecate'

/*
 * z-card — a surface, and optionally a titled one. `heading` and `description`
 * render the same header the dialog family renders, which is the point: a card
 * title, a sheet title, and a dialog title are the same object at three sizes
 * of surface, and hand-sizing a z-heading in every card is how they drift
 * apart. Leave both unset and the card is exactly what it always was: a border
 * around a slot.
 *
 * The heading renders an h3 — deep enough not to fight a page title, shallow
 * enough to be a real landmark. A card whose title needs a different level
 * should skip the attribute and slot its own z-heading.
 */
const styles = css`
	/* A card is a flex column by default; is-horizontal lays its
	   children in a row, and gap spaces them on the spacing scale. */
	:host {
		display: flex;
		flex-direction: column;
		gap: var(--z-card-gap, 0);
		box-sizing: border-box;
		border-radius: var(--z-card-radius, var(--radius-lg));
		padding: var(--z-card-padding, var(--space-6));
		transition: border-color var(--motion-instant) linear, background-color var(--motion-instant) linear, box-shadow var(--motion-instant) linear;
		border: var(--control-border-width) solid var(--z-card-border-color, var(--border-default));
		color: var(--text-primary);
		background: var(--z-card-bg, var(--card-surface));
		box-shadow: var(--z-card-shadow, var(--card-shadow));
	}

	:host([kind='filled']) {
		background: var(--z-card-bg, var(--surface-default));
	}

	:host([kind='subtle']) {
		background: var(--z-card-bg, var(--surface-subtle));
		border-color: var(--z-card-border-color, transparent);
	}

	:host([kind='elevated']) {
		background: var(--z-card-bg, var(--surface-overlay));
		box-shadow: var(--z-card-shadow, var(--shadow-card));
	}

	:host([is-horizontal]),
	:host([direction='horizontal']) {
		flex-direction: row;
		align-items: center;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-reactive]:hover),
	:host([is-reactive]:focus-within) {
		border-color: color-mix(in oklch, var(--text-primary) 50%, transparent);
	}

	.base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		gap: inherit;
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
	}

	/* Same title treatment as z-dialog, z-sheet, and z-drawer, from the same
	   tokens: every surface that can carry a title should title itself the same
	   way, and that consistency is the whole reason this lives in the component
	   instead of being retyped as a z-heading in every card. */
	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		/* Unconditional, because knowing whether anything was slotted below
		   would mean observing the slot — too much machinery for a card whose
		   header is nearly always followed by content. A heading-only card just
		   reads as slightly deeper bottom padding. */
		margin-bottom: var(--space-3);
	}

	.title {
		margin: 0;
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-heading, var(--line-height-snug));
		letter-spacing: var(--font-heading-tracking, inherit);
		color: var(--text-primary);
	}

	.description {
		margin: 0;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}
`

export const ZCard = c(
	(props) => {
		warnLegacyOrientation({ tag: 'z-card', attribute: 'direction', value: props.direction, flag: 'is-horizontal', flagValue: 'horizontal' })
		const hasHeader = Boolean(props.heading) || Boolean(props.description)
		const gap = coerceSize(props.gap)
		const hostStyle = gap ? { '--z-card-gap': gap } : {}

		return (
			<host shadowDom style={hostStyle}>
				<div class="base" part="base">
					{hasHeader && (
						<div class="header" part="header">
							{props.heading && <h3 class="title" part="title">{props.heading}</h3>}
							{props.description && <p class="description" part="description">{props.description}</p>}
						</div>
					)}
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			heading: String,
			description: String,
			kind: { type: oneOf('outline', 'filled', 'subtle', 'elevated'), reflect: true },
			gap: sizeProp,
			isHorizontal: { type: Boolean, reflect: true },
			/** @deprecated use is-horizontal */
			direction: { type: oneOf('vertical', 'horizontal'), reflect: true },
			isReactive: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-card', ZCard)
