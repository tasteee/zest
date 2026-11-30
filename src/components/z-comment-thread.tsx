import { c, css, event, useHost, useEffect, useState } from 'atomico'
import { floatingIconButtonStyles } from '../shared/editor-overlay-styles'
import { AnyProp } from '../shared/overlay'
import { useVisibilityPhase } from '../shared/transition'

/*
 * Comment/annotation UI, three small elements that stay in sync through your
 * own decoration mapping (ProseMirror decorations, a CodeMirror mark, etc.),
 * never raw character offsets, since offsets shift under concurrent edits:
 *
 *  - z-comment-mark: wraps commented text inline (put it around the marked
 *    range in your rendered doc). Fires `activate` with { threadId } on click.
 *  - z-comment-gutter-icon: a teleporting singleton (same shape as
 *    z-gutter-handle) that shows a comment-count badge next to whichever line
 *    currently has one under the cursor/hover. Fires `open` with { threadId }.
 *  - z-comment-thread-panel: a docked right-side panel listing threads and
 *    their messages. Fires `select` { threadId }, `reply` { threadId, text },
 *    `resolve` { threadId }, `close`.
 */
const markStyles = css`
	:host {
		display: inline;
		background: color-mix(in oklch, var(--status-warning) 22%, transparent);
		border-bottom: 2px solid color-mix(in oklch, var(--status-warning) 55%, transparent);
		border-radius: var(--radius-xs);
		cursor: pointer;
		transition: background-color var(--motion-fast) var(--ease-enter);
	}

	:host(:hover) {
		background: color-mix(in oklch, var(--status-warning) 32%, transparent);
	}

	:host([is-active]) {
		background: color-mix(in oklch, var(--tone) 26%, transparent);
		border-bottom-color: var(--tone);
	}

	:host([is-resolved]) {
		background: transparent;
		border-bottom-color: var(--border-default);
		opacity: 0.6;
	}
`

export const ZCommentMark = c(
	(props) => (
		<host shadowDom onclick={() => props.activate({ threadId: props.threadId || '' })}>
			<slot />
		</host>
	),
	{
		props: {
			threadId: { type: String, reflect: true },
			isActive: { type: Boolean, reflect: true },
			isResolved: { type: Boolean, reflect: true },
			activate: event<{ threadId: string }>({ bubbles: true, composed: true })
		},
		styles: markStyles
	}
)


const gutterIconStyles = css`
	:host {
		position: fixed;
		left: 0;
		top: 0;
		z-index: var(--layer-toolbar, 40);
		display: inline-flex;
		opacity: 0;
		transform: translateX(4px);
		pointer-events: none;
	}

	:host(.is-open) {
		opacity: 1;
		transform: translateX(0);
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			transform var(--motion-fast) var(--ease-enter);
		pointer-events: auto;
	}

	:host(.is-closing) {
		opacity: 0;
		transform: translateX(0);
		transition: opacity var(--motion-instant) var(--ease-enter);
		pointer-events: none;
	}

	.badge {
		position: absolute;
		top: -0.25rem;
		right: -0.25rem;
		min-width: 0.9rem;
		height: 0.9rem;
		padding: 0 var(--space-1);
		border-radius: var(--radius-full);
		background: var(--status-warning);
		color: var(--surface-page);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-bold);
		line-height: var(--line-height-tight);
		text-align: center;
	}

	.icon-button {
		position: relative;
	}
`

export const ZCommentGutterIcon = c(
	(props) => {
		const host = useHost()
		const isOpen = Boolean(props.isOpen)
		const phase = useVisibilityPhase(isOpen)
		const count = Number(props.count) || 0

		useEffect(() => {
			const el = host.current as HTMLElement
			if (!el || !props.anchorRect) return
			const rect = props.anchorRect as { x: number; y: number; width: number; height: number }
			el.style.left = `${rect.x}px`
			el.style.top = `${rect.y}px`
		}, [props.anchorRect])

		useEffect(() => {
			const el = host.current as HTMLElement
			el.classList.toggle('is-open', phase === 'open')
			el.classList.toggle('is-closing', phase === 'closing')
		}, [phase])

		return (
			<host shadowDom>
				<button
					type="button"
					class={['icon-button'].concat(props.isActive ? ['is-active'] : []).join(' ')}
					aria-label={count > 1 ? `${count} comments` : 'Comment'}
					onclick={() => props.open({ threadId: props.threadId || '' })}
				>
					<svg viewBox="0 0 24 24">
						<path d="M21 11.5a8.38 8.38 0 0 1-8.8 8.4 8.5 8.5 0 0 1-4-1L3 20l1.3-3.9a8.38 8.38 0 0 1-1-4A8.5 8.5 0 0 1 12 3.6a8.38 8.38 0 0 1 9 7.9Z" />
					</svg>
					{count > 0 && <span class="badge">{count}</span>}
				</button>
			</host>
		)
	},
	{
		props: {
			threadId: { type: String, reflect: true },
			anchorRect: AnyProp,
			count: { type: Number },
			isActive: { type: Boolean, reflect: true },
			isOpen: { type: Boolean, reflect: true },
			open: event<{ threadId: string }>({ bubbles: true, composed: true })
		},
		styles: [floatingIconButtonStyles, gutterIconStyles]
	}
)


type CommentMessageT = { author?: string; text?: string; time?: string }
type CommentThreadT = { id: string; messages?: CommentMessageT[]; isResolved?: boolean }

const panelStyles = css`
	:host {
		display: flex;
		flex-direction: column;
		width: 20rem;
		max-width: 100%;
		box-sizing: border-box;
		height: 100%;
		background: var(--surface-overlay);
		border-inline-start: 1px solid var(--border-default);
	}

	:host([is-hidden]) {
		display: none;
	}

	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-3) var(--space-4);
		border-bottom: 1px solid var(--border-default);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		color: var(--text-primary);
	}

	.list {
		flex: 1;
		overflow-y: auto;
		padding: var(--space-2);
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.thread {
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		padding: var(--space-2-5);
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		cursor: pointer;
	}

	.thread.is-active {
		border-color: var(--tone);
	}

	.thread.is-resolved {
		opacity: 0.55;
	}

	.message {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
	}

	.message .meta {
		display: flex;
		gap: var(--space-1-5);
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
	}

	.message .text {
		font-size: var(--font-size-sm);
		color: var(--text-primary);
	}

	.actions {
		display: flex;
		align-items: center;
		gap: var(--space-1-5);
	}

	.reply {
		flex: 1;
		resize: none;
		min-height: 2rem;
		background: transparent;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		padding: var(--space-1-5) var(--space-2);
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-sm);
	}

	.resolve {
		flex-shrink: 0;
		height: 1.75rem;
		padding: 0 var(--space-2-5);
		background: transparent;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-xs);
		cursor: pointer;
	}

	.close {
		background: transparent;
		border: 0;
		color: var(--text-secondary);
		cursor: pointer;
	}
`

export const ZCommentThreadPanel = c(
	(props) => {
		const [draft, setDraft] = useState('')
		const threads: CommentThreadT[] = Array.isArray(props.threads) ? (props.threads as CommentThreadT[]) : []

		const submitReply = (threadId: string) => {
			if (!draft.trim()) return
			props.reply({ threadId, text: draft })
			setDraft('')
		}

		return (
			<host shadowDom role="complementary" aria-label="Comments">
				<div class="header">
					<span>Comments</span>
					<button type="button" class="close" aria-label="Close comments" onclick={() => props.close()}>
						✕
					</button>
				</div>
				<div class="list">
					{threads.map((thread) => {
						const threadClass = ['thread']
							.concat(thread.id === props.activeThreadId ? ['is-active'] : [])
							.concat(thread.isResolved ? ['is-resolved'] : [])
							.join(' ')
						const messages: CommentMessageT[] = Array.isArray(thread.messages) ? thread.messages : []
						return (
							<div key={thread.id} class={threadClass} onclick={() => props.select({ threadId: thread.id })}>
								{messages.map((message, index) => (
									<div key={index} class="message">
										<div class="meta">
											<span>{message.author || 'Anonymous'}</span>
											<span>{message.time || ''}</span>
										</div>
										<div class="text">{message.text}</div>
									</div>
								))}
								{thread.id === props.activeThreadId && !thread.isResolved && (
									<div class="actions" onclick={(clickEvent: MouseEvent) => clickEvent.stopPropagation()}>
										<textarea
											class="reply"
											placeholder="Reply…"
											value={draft}
											oninput={(inputEvent: any) => setDraft(inputEvent.target.value)}
										/>
										<button type="button" class="resolve" onclick={() => submitReply(thread.id)}>
											Reply
										</button>
										<button type="button" class="resolve" onclick={() => props.resolve({ threadId: thread.id })}>
											Resolve
										</button>
									</div>
								)}
							</div>
						)
					})}
				</div>
			</host>
		)
	},
	{
		props: {
			threads: { type: Array },
			activeThreadId: { type: String, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			select: event<{ threadId: string }>({ bubbles: true, composed: true }),
			reply: event<{ threadId: string; text: string }>({ bubbles: true, composed: true }),
			resolve: event<{ threadId: string }>({ bubbles: true, composed: true }),
			close: event<void>({ bubbles: true, composed: true })
		},
		styles: panelStyles
	}
)
