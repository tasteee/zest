import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import './z-collapsible'
import './z-markdown'

/*
 * z-thinking, a collapsible reasoning / chain-of-thought block. While
 * `is-active` the label shimmers (the model is still reasoning); when done, pass
 * a `duration` like "Thought for 4s". Composes z-collapsible for the disclosure.
 * Reasoning goes in the default slot, or pass `content` to render via z-markdown.
 *
 *   <z-thinking is-active label="Thinking">
 *     Let me work through the constraints…
 *   </z-thinking>
 */
const styles = css`
	:host {
		display: block;
	}
	:host([is-hidden]) {
		display: none;
	}
	z-collapsible {
		--tone: var(--text-secondary);
	}
	.head {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
	}
	.spark {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--text-secondary);
	}
	:host([is-active]) .spark {
		color: var(--text-primary);
	}
	.label {
		font-weight: var(--font-weight-medium);
	}
	:host([is-active]) .label {
		background: linear-gradient(
			90deg,
			var(--text-secondary) 20%,
			var(--text-primary) 50%,
			var(--text-secondary) 80%
		);
		background-size: 200% 100%;
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		animation: shimmer 1.6s linear infinite;
	}
	@keyframes shimmer {
		to {
			background-position: -200% 0;
		}
	}
	.dur {
		font-size: var(--font-size-sm);
		opacity: 0.75;
	}
	.body {
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
		white-space: pre-wrap;
	}
`

export const ZThinking = c(
	(props) => {
		return (
			<host shadowDom>
				<z-collapsible is-open={props.isExpanded}>
					<div slot="trigger" class="head">
						<svg class="spark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z" />
						</svg>
						<span class="label">{props.label || 'Thinking'}</span>
						{!props.isActive && props.duration && <span class="dur">{props.duration}</span>}
					</div>
					<div class="body">
						{props.content ? <z-markdown content={props.content} /> : <slot />}
					</div>
				</z-collapsible>
			</host>
		)
	},
	{
		props: {
			label: { type: String, reflect: true },
			duration: { type: String, reflect: true },
			content: { type: String },
			isActive: { type: Boolean, reflect: true },
			isExpanded: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-thinking', ZThinking)
