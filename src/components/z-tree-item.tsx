import { defineElement } from '../shared/define-element'
import { TreeContext, hasNavKey, hasSlottedLink } from '../shared/nav-context'
import { hasSlottedContent } from '../shared/slot'
import { c, css, useEffect, useHost, useProp, useRef, useState } from 'atomico'

/*
 * z-tree-item, a declarative hierarchical node inside <z-tree>.
 * Supports nested <z-tree-item slot="children"> subtrees, `start` icon slot,
 * `href`, and slotted <a> / SPA router <Link> elements. Observes TreeContext
 * for selection and guide lines (Rule 20).
 */
const styles = css`
	:host {
		display: block;
	}

	:host([is-hidden]) {
		display: none;
	}

	.row {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--space-1-5);
		padding: var(--space-1) var(--space-2);
		border-radius: var(--z-tree-row-radius, var(--radius-sm));
		color: var(--text-primary);
		cursor: default;
		user-select: none;
		white-space: nowrap;
		outline: none;
	}

	.row:hover {
		background: var(--z-tree-row-hover-bg, color-mix(in oklch, var(--text-secondary) 8%, transparent));
	}

	:host([data-selected]) > .row {
		background: var(--z-tree-row-selected-bg, color-mix(in oklch, var(--tone, var(--accent-secondary)) 15%, transparent));
	}

	.row:focus-visible {
		box-shadow: inset 0 0 0 2px var(--border-focus);
	}

	:host([is-disabled]) > .row {
		opacity: 0.45;
		pointer-events: none;
	}

	.twisty {
		flex: 0 0 auto;
		width: 1.1rem;
		height: 1.1rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border: 0;
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		border-radius: var(--radius-sm);
		padding: 0;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.twisty.is-open {
		transform: rotate(90deg);
	}

	.twisty.is-leaf {
		visibility: hidden;
	}

	.start {
		flex: 0 0 auto;
		display: inline-flex;
		align-items: center;
	}

	.start.is-empty {
		display: none;
	}

	.label {
		overflow: hidden;
		text-overflow: ellipsis;
		color: inherit;
		text-decoration: none;
	}

	.label ::slotted(a),
	.label ::slotted(z-link) {
		color: inherit;
		text-decoration: none;
	}

	.children {
		padding-inline-start: var(--z-tree-indent, 1.1rem);
	}

	:host([data-guides]) .children {
		border-inline-start: var(--control-border-width) solid var(--z-tree-guide-color, var(--border-subtle, var(--border-default)));
		margin-inline-start: calc(var(--space-2) + 0.55rem);
		padding-inline-start: calc(var(--z-tree-indent, 1.1rem) - 0.55rem);
	}

	.children.is-collapsed {
		display: none;
	}
`

export const ZTreeItem = c(
	(props) => {
		const host = useHost()
		const tree = TreeContext.useConsumer()
		const [isExpanded, setIsExpanded] = useProp<boolean>('isExpanded')
		const startRef = useRef<HTMLSlotElement>()
		const childrenRef = useRef<HTMLSlotElement>()
		const [hasStart, setHasStart] = useState(false)
		const [hasChildren, setHasChildren] = useState(false)
		const [hasLink, setHasLink] = useState(false)

		const sync = () => {
			setHasStart(hasSlottedContent(startRef.current))
			setHasChildren(hasSlottedContent(childrenRef.current))
			setHasLink(hasSlottedLink(host.current))
		}
		useEffect(sync, [])

		const id = props.value || ''
		const isSelected = Boolean(
			props.isSelected || (tree.inTree && id && hasNavKey(tree.selectedIdsKey, id))
		)
		const effectiveExpanded = Boolean(
			isExpanded || (tree.inTree && id && hasNavKey(tree.expandedIdsKey, id))
		)

		const toggle = (e: Event) => {
			e.stopPropagation()
			if (!hasChildren) return
			setIsExpanded(!effectiveExpanded)
			if (id) tree.toggleExpand?.(id)
		}

		const labelText = props.label || host.current.textContent?.trim() || id

		const onRowClick = (e: MouseEvent) => {
			if (props.isDisabled) return
			if (id) {
				tree.selectNode?.(id, e.metaKey || e.ctrlKey, labelText)
				tree.activateNode?.(id, labelText)
			}
		}

		return (
			<host
				shadowDom
				role="treeitem"
				aria-expanded={hasChildren ? (effectiveExpanded ? 'true' : 'false') : null}
				aria-selected={tree.selectionMode !== 'none' ? (isSelected ? 'true' : 'false') : null}
				aria-disabled={props.isDisabled ? 'true' : null}
				data-selected={isSelected ? '' : null}
				data-guides={tree.doesShowGuides ? '' : null}
			>
				<div
					part="base row"
					class="row"
					tabindex={props.isDisabled ? -1 : 0}
					onclick={onRowClick}
					onkeydown={(e: KeyboardEvent) => {
						if (e.key === 'ArrowRight' && hasChildren && !effectiveExpanded) {
							e.preventDefault()
							toggle(e)
						} else if (e.key === 'ArrowLeft' && hasChildren && effectiveExpanded) {
							e.preventDefault()
							toggle(e)
						} else if (e.key === 'Enter' || e.key === ' ') {
							e.preventDefault()
							if (id) {
								tree.selectNode?.(id, e.metaKey || e.ctrlKey, labelText)
								tree.activateNode?.(id, labelText)
							}
						}
					}}
				>
					<button
						type="button"
						class={`twisty ${hasChildren ? (effectiveExpanded ? 'is-open' : '') : 'is-leaf'}`}
						tabindex={-1}
						aria-hidden="true"
						onclick={toggle}
					>
						<svg part="icon" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
							<path d="M4.5 3l3 3-3 3" />
						</svg>
					</button>
					<span class={hasStart ? 'start' : 'start is-empty'}>
						<slot ref={startRef} name="start" onslotchange={sync} />
					</span>
					{props.href && !hasLink ? (
						<a part="label" class="label" href={props.href}>
							<slot onslotchange={sync} />
							{props.label && !host.current.textContent?.trim() ? props.label : null}
						</a>
					) : (
						<span part="label" class="label">
							<slot onslotchange={sync} />
							{props.label && !host.current.textContent?.trim() ? props.label : null}
						</span>
					)}
				</div>
				<div
					part="body"
					role="group"
					class={hasChildren && effectiveExpanded ? 'children' : 'children is-collapsed'}
				>
					<slot ref={childrenRef} name="children" onslotchange={sync} />
				</div>
			</host>
		)
	},
	{
		props: {
			value: { type: String, reflect: true },
			label: String,
			href: String,
			isExpanded: { type: Boolean, reflect: true },
			isSelected: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-tree-item', ZTreeItem)
