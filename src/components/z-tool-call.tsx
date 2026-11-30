import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import './z-collapsible'
import './z-code-block'

/*
 * z-tool-call, an expandable card for an agent tool invocation: the tool name,
 * a run status (running / success / error), the call arguments, and the result.
 * Composes z-collapsible for disclosure and z-code-block for args/result.
 *
 *   <z-tool-call name="search_web" status="success"
 *     args='{ "query": "zest web components" }'
 *     result="3 results found">
 *   </z-tool-call>
 *
 * `args` renders as JSON; pass `result` (string) or slot [slot="result"] for
 * richer output. `status` drives the indicator.
 */
const styles = css`
	:host {
		display: block;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		background: color-mix(in oklch, var(--text-primary) 3%, var(--surface-default));
		overflow: hidden;
	}
	:host([is-hidden]) {
		display: none;
	}
	z-collapsible {
		padding: 0 var(--space-3);
	}
	.head {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		min-width: 0;
		font-size: var(--font-size-sm);
	}
	.tool {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--text-secondary);
	}
	.name {
		font-family: var(--font-mono);
		font-weight: var(--font-weight-semibold);
		color: var(--text-primary);
	}
	.status {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		font-size: var(--font-size-xs);
		text-transform: capitalize;
		color: var(--text-secondary);
	}
	.dot {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: var(--radius-full);
		background: var(--text-secondary);
	}
	.status.is-running .dot {
		background: var(--status-warning);
		animation: pulse 1.2s ease-in-out infinite;
	}
	.status.is-success .dot {
		background: var(--status-success);
	}
	.status.is-error .dot {
		background: var(--status-danger);
	}
	.status.is-error {
		color: var(--status-danger);
	}
	@keyframes pulse {
		50% {
			opacity: 0.35;
		}
	}
	.body {
		padding-bottom: var(--space-3);
		display: flex;
		flex-direction: column;
		gap: var(--space-2-5);
	}
	.section-label {
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--text-secondary);
		margin-bottom: var(--space-1);
	}
`

export const ZToolCall = c(
	(props) => {
		const status = (props.status as string) || 'running'

		return (
			<host shadowDom>
				<z-collapsible is-open={props.isExpanded}>
					<div slot="trigger" class="head">
						<svg class="tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<path d="M14.7 6.3a4 4 0 0 1-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 1 5.4-5.4l-2.6 2.6-2-2 2.6-2.6z" />
						</svg>
						<span class="name">{props.name || 'tool'}</span>
						<span class={`status is-${status}`}>
							<span class="dot" aria-hidden="true"></span>
							{status}
						</span>
					</div>
					<div class="body">
						{props.args && (
							<div>
								<div class="section-label">Arguments</div>
								<z-code-block code={props.args} language="json" is-copy-hidden />
							</div>
						)}
						<div>
							<div class="section-label">Result</div>
							{props.result ? (
								<z-code-block code={props.result} language={props.resultLanguage} is-copy-hidden />
							) : (
								<slot name="result" />
							)}
						</div>
					</div>
				</z-collapsible>
			</host>
		)
	},
	{
		props: {
			name: { type: String, reflect: true },
			status: { type: String, reflect: true },
			args: { type: String },
			result: { type: String },
			resultLanguage: { type: String, reflect: true },
			isExpanded: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-tool-call', ZToolCall)
