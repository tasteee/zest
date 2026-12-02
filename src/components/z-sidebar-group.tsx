import { defineElement } from '../shared/define-element'
import { SidebarContext } from '../shared/nav-context'
import { c, css, useProp } from 'atomico'

/*
 * z-sidebar-group, a collapsible section of <z-sidebar-item> elements
 * inside <z-sidebar>.
 */
const styles = css`
	:host {
		display: block;
	}

	:host([is-hidden]) {
		display: none;
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: var(--z-sidebar-gap, var(--space-1));
	}

	.heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-1-5) var(--space-2-5) var(--space-1);
		font-family: inherit;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-secondary);
		background: transparent;
		border: 0;
		text-align: start;
		cursor: pointer;
		white-space: nowrap;
		overflow: hidden;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.heading:hover {
		color: var(--text-primary);
	}

	.heading:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.chevron {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.group.is-collapsed .chevron {
		transform: rotate(-90deg);
	}

	.items {
		display: flex;
		flex-direction: column;
		gap: var(--z-sidebar-gap, var(--space-1));
	}

	.group.is-collapsed .items {
		display: none;
	}

	:host([data-rail]) .heading {
		display: none;
	}
`

export const ZSidebarGroup = c(
	(props) => {
		const sidebar = SidebarContext.useConsumer()
		const [isCollapsed, setIsCollapsed] = useProp<boolean>('isCollapsed')
		const isRail = Boolean(sidebar.inSidebar && sidebar.isCollapsed)

		return (
			<host shadowDom data-rail={isRail ? '' : null}>
				<div part="base" class={isCollapsed ? 'group is-collapsed' : 'group'}>
					{props.label && (
						<button
							type="button"
							part="trigger"
							class="heading"
							aria-expanded={isCollapsed ? 'false' : 'true'}
							onclick={() => setIsCollapsed(!isCollapsed)}
						>
							<span part="label">{props.label}</span>
							<svg part="icon" class="chevron" viewBox="0 0 24 24" aria-hidden="true">
								<polyline points="6 9 12 15 18 9" />
							</svg>
						</button>
					)}
					<div part="body" class="items">
						<slot />
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			label: { type: String, reflect: true },
			isCollapsed: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-sidebar-group', ZSidebarGroup)
