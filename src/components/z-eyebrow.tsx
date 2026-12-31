import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-eyebrow, the small mono kicker that sits above a page or section title
 * ("DESIGN SYSTEM ─────"). Uppercase, letter-tracked, drawn in an accent tone
 * (secondary/pink by default), with an optional trailing hairline rule via
 * `has-rule`. Label comes from the `label` prop or the default slot. Owns no
 * outer margin, space it with the surrounding layout primitive.
 */
const styles = css`
	:host {
		display: inline-flex;
		align-items: center;
		--eyebrow-tone: var(--text-secondary);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([tone='secondary']) {
		--eyebrow-tone: var(--accent-secondary-text, var(--accent-secondary));
	}
	:host([tone='tertiary']) {
		--eyebrow-tone: var(--accent-tertiary);
	}

	/* Full-width lets the trailing rule stretch to the edge instead of a fixed 5rem. */
	:host([is-full-width]) {
		display: flex;
		width: 100%;
		min-width: 0;
	}

	.base {
		display: inline-flex;
		align-items: center;
		gap: var(--z-eyebrow-gap, var(--space-4));
		min-width: 0;
	}

	:host([is-full-width]) .base {
		display: flex;
		width: 100%;
	}

	.label {
		font-family: var(--font-mono);
		font-size: var(--font-metadata-size, var(--font-size-sm));
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-none);
		letter-spacing: var(--font-metadata-tracking, 0.2em);
		text-transform: var(--font-metadata-transform, uppercase);
		white-space: nowrap;
		color: var(--z-eyebrow-color, var(--eyebrow-tone));
	}

	.rule {
		min-width: 0;
		flex-shrink: 0;
		width: var(--z-eyebrow-rule-width, var(--eyebrow-rule-width, 5rem));
		height: var(--control-border-width);
		background: var(--z-eyebrow-rule-color, var(--border-default));
	}

	:host([is-full-width]) .rule {
		flex: 1 1 auto;
		width: auto;
	}
`

export const ZEyebrow = c(
	(props) => (
		<host shadowDom>
			<span class='base' part='base'>
				<span class='label' part='label'>{props.label ? props.label : <slot />}</span>
				{props.hasRule && <span class='rule' part='line' aria-hidden='true'></span>}
			</span>
		</host>
	),
	{
		props: {
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			label: String,
			hasRule: { type: Boolean, reflect: true },
			isFullWidth: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-eyebrow', ZEyebrow)
