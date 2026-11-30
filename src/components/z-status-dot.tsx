import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-status-dot, a small presence indicator: a colored dot, optionally with a
 * live pulse and a trailing label. Sits on avatars (position the exposed
 * `part="dot"` from the consumer), chat headers, and member lists.
 *
 *   <z-status-dot status="online"></z-status-dot>
 *   <z-status-dot status="dnd" label="Do not disturb"></z-status-dot>
 *   <z-status-dot status="online" pulse></z-status-dot>
 *
 * Colors come from the ink tone tokens; `--color` can be overridden per instance
 * for custom statuses.
 */
const styles = css`
	:host {
		display: inline-flex;
		align-items: center;
		vertical-align: middle;
		--dot: 0.5rem;
		--color: var(--text-secondary);
	}
	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: inline-flex;
		align-items: center;
		gap: var(--z-status-dot-gap, var(--space-1));
	}

	:host([size='md']) {
		--dot: 0.625rem;
	}
	:host([size='lg']) {
		--dot: 0.75rem;
	}

	:host([status='online']) {
		--color: var(--status-success);
	}
	:host([status='away']) {
		--color: var(--status-warning);
	}
	:host([status='dnd']),
	:host([status='busy']) {
		--color: var(--status-danger);
	}
	:host([status='offline']) {
		--color: var(--text-secondary);
	}

	.dot {
		width: var(--z-status-dot-size, var(--dot));
		height: var(--z-status-dot-size, var(--dot));
		border-radius: var(--radius-full);
		background: var(--z-status-dot-color, var(--color));
		position: relative;
		flex-shrink: 0;
	}

	:host([does-pulse]) .dot::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: var(--radius-full);
		background: var(--z-status-dot-color, var(--color));
		animation: ping 1.6s var(--ease-enter) infinite;
	}

	@keyframes ping {
		0% {
			opacity: 0.6;
			transform: scale(1);
		}
		100% {
			opacity: 0;
			transform: scale(2.4);
		}
	}

	.label {
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
		line-height: var(--line-height-none);
	}
`

export const ZStatusDot = c(
	(props) => {
		return (
			<host shadowDom role="status" aria-label={props.status || 'status'}>
				<span class="base" part="base">
					<span class="dot" part="dot" aria-hidden="true"></span>
					{props.label && <span class="label" part="label">{props.label}</span>}
				</span>
			</host>
		)
	},
	{
		props: {
			status: { type: String, reflect: true },
			size: { type: oneOf('md', 'lg'), reflect: true },
			doesPulse: { type: Boolean, reflect: true },
			label: { type: String, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-status-dot', ZStatusDot)
