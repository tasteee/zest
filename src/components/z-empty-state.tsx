import { defineElement } from '../shared/define-element'
import { c, css, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-empty-state, the centered placeholder shown when a list, search, or page
 * has nothing to display. An optional [slot="icon"] sits above a `heading` and
 * `description`, with the default slot reserved for actions (buttons). Borders
 * only; the icon carries a soft tonal tint. Keep the copy short and the action
 * singular.
 */
const styles = css`
	:host {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: var(--z-empty-state-gap, var(--space-3));
		padding: var(--z-empty-state-padding, var(--space-12) var(--space-6));
		--tone: var(--text-secondary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}
	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}
	:host([tone='primary']) {
		--tone: var(--text-secondary);
	}
	:host([tone='success']) {
		--tone: var(--status-success);
	}
	:host([tone='warning']) {
		--tone: var(--status-warning);
	}
	:host([tone='danger']) {
		--tone: var(--status-danger);
	}

	:host([is-bordered]) {
		border: var(--control-border-width) dashed var(--z-empty-state-border-color, var(--border-default));
		border-radius: var(--z-empty-state-radius, var(--radius-lg));
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		text-align: inherit;
		gap: inherit;
		width: 100%;
	}

	.icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 3rem;
		height: 3rem;
		margin-bottom: var(--space-1);
		border-radius: var(--radius-lg);
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
	}

	.icon.is-empty {
		display: none;
	}

	::slotted([slot='icon']) {
		width: 1.5rem;
		height: 1.5rem;
	}

	.heading {
		margin: 0;
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-semibold);
		color: var(--text-primary);
		line-height: var(--line-height-snug);
	}

	.description {
		margin: 0;
		max-width: 42ch;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}

	.actions {
		display: flex;
		gap: var(--space-2-5);
		margin-top: var(--space-4);
	}

	.actions.is-empty {
		display: none;
	}
`

const slotHas = (e: Event) => (e.target as HTMLSlotElement).assignedNodes().length > 0

export const ZEmptyState = c(
	(props) => {
		const [hasIcon, setHasIcon] = useState(false)
		const [hasActions, setHasActions] = useState(false)

		return (
			<host shadowDom>
				<div class="base" part="base">
					<span class={hasIcon ? 'icon' : 'icon is-empty'}>
						<slot name="icon" onslotchange={(e: Event) => setHasIcon(slotHas(e))} />
					</span>
					{props.heading && <p class="heading" part="title">{props.heading}</p>}
					{props.description && <p class="description" part="description">{props.description}</p>}
					<div class={hasActions ? 'actions' : 'actions is-empty'}>
						<slot onslotchange={(e: Event) => setHasActions(slotHas(e))} />
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			heading: String,
			description: String,
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			isBordered: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-empty-state', ZEmptyState)
