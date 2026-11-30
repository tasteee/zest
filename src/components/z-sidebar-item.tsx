import { defineElement } from '../shared/define-element'
import { SidebarContext, hasSlottedLink } from '../shared/nav-context'
import { hasSlottedContent } from '../shared/slot'
import { c, css, useEffect, useHost, useRef, useState } from 'atomico'

/*
 * z-sidebar-item, a declarative navigation item inside <z-sidebar> or
 * <z-sidebar-group>. Supports `href`, slotted <a> / SPA router <Link>
 * elements, `start` icon slot, and `end` badge slot. Observes SidebarContext
 * for active state and collapsed rail mode (Rule 20).
 */
const styles = css`
	:host {
		display: block;
	}

	:host([is-hidden]) {
		display: none;
	}

	.item {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-2) var(--space-2-5);
		border: 0;
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-secondary);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-decoration: none;
		text-align: start;
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}

	.item:hover {
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
		color: var(--text-primary);
	}

	.item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	:host([data-active]) .item {
		background: color-mix(in oklch, var(--tone, var(--accent-primary)) 12%, transparent);
		color: var(--tone, var(--accent-primary));
		font-weight: var(--font-weight-semibold);
	}

	:host([is-disabled]) .item {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
		cursor: default;
	}

	:host([data-collapsed]) .item {
		justify-content: center;
		padding-inline: var(--space-2);
	}

	:host([data-collapsed]) .label,
	:host([data-collapsed]) .badge,
	:host([data-collapsed]) .end {
		display: none;
	}

	.start,
	.end {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}

	.start.is-empty,
	.end.is-empty {
		display: none;
	}

	.label {
		flex: 1 1 auto;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.label ::slotted(a),
	.label ::slotted(z-link) {
		color: inherit;
		text-decoration: none;
		display: block;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.badge {
		margin-inline-start: auto;
		padding: 0 var(--space-1-5);
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		flex-shrink: 0;
	}
`

export const ZSidebarItem = c(
	(props) => {
		const host = useHost()
		const sidebar = SidebarContext.useConsumer()
		const startRef = useRef<HTMLSlotElement>()
		const endRef = useRef<HTMLSlotElement>()
		const [hasStart, setHasStart] = useState(false)
		const [hasEnd, setHasEnd] = useState(false)
		const [hasLink, setHasLink] = useState(false)

		const sync = () => {
			setHasStart(hasSlottedContent(startRef.current))
			setHasEnd(hasSlottedContent(endRef.current))
			setHasLink(hasSlottedLink(host.current))
		}
		useEffect(sync, [])

		const value = props.value ?? ''
		const isActive = Boolean(sidebar.inSidebar && sidebar.value && value && sidebar.value === value)
		const isCollapsed = Boolean(sidebar.inSidebar && sidebar.isCollapsed)

		const onSelect = () => {
			if (props.isDisabled) return
			if (value) sidebar.select?.(value)
		}

		const content = (
			<>
				<span class={hasStart ? 'start' : 'start is-empty'}>
					<slot ref={startRef} name="start" onslotchange={sync} />
				</span>
				<span part="label" class="label">
					<slot onslotchange={sync} />
					{props.label && !host.current.textContent?.trim() ? props.label : null}
				</span>
				{props.badge && <span class="badge">{props.badge}</span>}
				<span class={hasEnd ? 'end' : 'end is-empty'}>
					<slot ref={endRef} name="end" onslotchange={sync} />
				</span>
			</>
		)

		return (
			<host
				shadowDom
				data-active={isActive ? '' : null}
				data-collapsed={isCollapsed ? '' : null}
			>
				{hasLink ? (
					<div
						part="base control"
						class="item"
						aria-current={isActive ? 'page' : undefined}
						onclick={onSelect}
					>
						{content}
					</div>
				) : props.href ? (
					<a
						part="base control"
						class="item"
						href={props.href}
						aria-current={isActive ? 'page' : undefined}
						aria-disabled={props.isDisabled ? 'true' : undefined}
						onclick={onSelect}
					>
						{content}
					</a>
				) : (
					<button
						type="button"
						part="base control"
						class="item"
						disabled={props.isDisabled}
						aria-current={isActive ? 'page' : undefined}
						onclick={onSelect}
					>
						{content}
					</button>
				)}
			</host>
		)
	},
	{
		props: {
			value: { type: String, reflect: true },
			href: String,
			label: String,
			badge: String,
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-sidebar-item', ZSidebarItem)
