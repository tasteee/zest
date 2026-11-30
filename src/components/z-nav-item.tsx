import { defineElement } from '../shared/define-element'
import { NavMenuContext, hasSlottedLink } from '../shared/nav-context'
import { floatingSurfaceStyles } from '../shared/overlay-styles'
import { computePosition, autoUpdate, applyPosition, showFloating, hideFloating } from '../shared/overlay'
import { hasSlottedContent } from '../shared/slot'
import { c, css, useEffect, useHost, useRef, useState } from 'atomico'

/*
 * z-nav-item, a declarative item inside <z-nav-menu>.
 * Supports plain links (`href`), slotted SPA router <Link> / <a> elements,
 * button activation, and optional dropdown content via the `panel` slot.
 */
const styles = css`
	:host {
		display: inline-block;
		position: relative;
	}

	:host([is-hidden]) {
		display: none;
	}

	.trigger {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		background: transparent;
		border: 0;
		padding: var(--space-2) var(--space-3);
		border-radius: var(--radius-md);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-secondary);
		text-decoration: none;
		cursor: pointer;
		white-space: nowrap;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.trigger:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
	}

	.trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	:host([data-active]) .trigger {
		color: var(--text-strong);
	}

	:host([data-open]) .trigger {
		color: var(--tone, var(--accent-primary));
		background: color-mix(in oklch, var(--tone, var(--accent-primary)) 8%, transparent);
	}

	:host([is-disabled]) .trigger {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	.trigger ::slotted(a),
	.trigger ::slotted(z-link) {
		color: inherit;
		text-decoration: none;
	}

	.caret {
		width: 0.75rem;
		height: 0.75rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	:host([data-open]) .caret {
		transform: rotate(180deg);
	}

	.panel {
		min-width: var(--z-nav-menu-panel-min-width, 16rem);
		background: var(--z-nav-menu-bg, var(--z-overlay-bg, var(--surface-overlay)));
		border-color: var(--z-nav-menu-border-color, var(--z-overlay-border-color, var(--border-default)));
		border-radius: var(--z-nav-menu-radius, var(--z-overlay-radius, var(--radius-md)));
		padding: var(--z-nav-menu-panel-padding, var(--space-1-5));
		pointer-events: auto;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}
`

export const ZNavItem = c(
	(props) => {
		const host = useHost()
		const nav = NavMenuContext.useConsumer()
		const triggerRef = useRef<HTMLElement>()
		const panelRef = useRef<HTMLDivElement>()
		const panelSlotRef = useRef<HTMLSlotElement>()
		const [hasPanel, setHasPanel] = useState(false)
		const [hasLink, setHasLink] = useState(false)

		const sync = () => {
			setHasPanel(hasSlottedContent(panelSlotRef.current))
			setHasLink(hasSlottedLink(host.current))
		}
		useEffect(sync, [])

		const key = props.value || props.label || ''
		const isActive = Boolean(nav.inNavMenu && nav.value && key && nav.value === key)
		const isOpen = Boolean(hasPanel && nav.inNavMenu && key && nav.openKey === key)

		useEffect(() => {
			const panel = panelRef.current
			const anchor = triggerRef.current
			if (!panel || !anchor) return
			if (!isOpen) {
				hideFloating(panel)
				return
			}
			showFloating(panel)
			const cleanup = autoUpdate(anchor, panel, () => {
				applyPosition(panel, computePosition(anchor, panel, { placement: 'bottom-start', offset: 6, padding: 8 }))
			})
			return () => {
				cleanup()
				hideFloating(panel)
			}
		}, [isOpen])

		const onSelect = () => {
			if (props.isDisabled) return
			if (hasPanel) {
				nav.setOpenKey?.(isOpen ? null : key)
			} else if (key) {
				nav.select?.(key)
			}
		}

		return (
			<host
				shadowDom
				data-active={isActive ? '' : null}
				data-open={isOpen ? '' : null}
			>
				{hasPanel ? (
					<button
						ref={triggerRef as any}
						type="button"
						part="base trigger"
						class="trigger"
						disabled={props.isDisabled}
						aria-haspopup="menu"
						aria-expanded={isOpen ? 'true' : 'false'}
						onclick={onSelect}
					>
						<slot onslotchange={sync} />
						{props.label && !host.current.textContent?.trim() ? props.label : null}
						<svg part="icon" class="caret" viewBox="0 0 24 24" aria-hidden="true">
							<polyline points="6 9 12 15 18 9" />
						</svg>
					</button>
				) : hasLink ? (
					<span part="base trigger" class="trigger" onclick={onSelect}>
						<slot onslotchange={sync} />
					</span>
				) : props.href ? (
					<a
						part="base trigger"
						class="trigger"
						href={props.href}
						aria-current={isActive ? 'page' : undefined}
						onclick={onSelect}
					>
						<slot onslotchange={sync} />
						{props.label && !host.current.textContent?.trim() ? props.label : null}
					</a>
				) : (
					<button
						type="button"
						part="base trigger"
						class="trigger"
						disabled={props.isDisabled}
						aria-current={isActive ? 'page' : undefined}
						onclick={onSelect}
					>
						<slot onslotchange={sync} />
						{props.label && !host.current.textContent?.trim() ? props.label : null}
					</button>
				)}
				<div ref={panelRef} part="panel" class="surface panel" popover="manual" role="menu">
					<slot ref={panelSlotRef} name="panel" onslotchange={sync} />
				</div>
			</host>
		)
	},
	{
		props: {
			value: { type: String, reflect: true },
			href: String,
			label: String,
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [floatingSurfaceStyles, styles]
	}
)

defineElement('z-nav-item', ZNavItem)
