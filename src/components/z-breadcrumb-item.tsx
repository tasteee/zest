import { defineElement } from '../shared/define-element'
import { BreadcrumbContext, hasSlottedLink } from '../shared/nav-context'
import { c, css, useEffect, useHost, useState } from 'atomico'

/*
 * z-breadcrumb-item, a declarative crumb inside <z-breadcrumbs>.
 * Supports `href` for standard links, slotted <a> / SPA router <Link>
 * elements for client-side routing without nested anchors, or button
 * activation that fires the parent's `navigate` event.
 */
const styles = css`
	:host {
		display: inline-flex;
		align-items: center;
		gap: var(--z-breadcrumbs-gap, var(--space-2));
		font-size: var(--font-size-sm);
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: inline-flex;
		align-items: center;
		gap: var(--z-breadcrumbs-gap, var(--space-2));
	}

	.crumb,
	::slotted(a),
	::slotted(z-link) {
		color: var(--z-breadcrumbs-color, var(--text-secondary));
		text-decoration: none;
		background: transparent;
		border: 0;
		padding: 0;
		font-family: inherit;
		font-size: inherit;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.crumb:hover,
	::slotted(a:hover) {
		color: var(--tone, var(--accent-primary));
	}

	.crumb:focus-visible,
	::slotted(a:focus-visible) {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.crumb.is-current,
	:host([is-current]) ::slotted(a) {
		color: var(--z-breadcrumbs-current-color, var(--text-primary));
		font-weight: var(--font-weight-medium);
		cursor: default;
		pointer-events: none;
	}

	.sep {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		color: var(--z-breadcrumbs-separator-color, var(--text-secondary));
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	:host(:last-of-type) .sep,
	:host([is-current]) .sep {
		display: none;
	}
`

export const ZBreadcrumbItem = c(
	(props) => {
		const host = useHost()
		const ctx = BreadcrumbContext.useConsumer()
		const [hasLink, setHasLink] = useState(false)

		const syncLink = () => setHasLink(hasSlottedLink(host.current))
		useEffect(syncLink, [])

		const isCurrent = Boolean(props.isCurrent)
		const cls = isCurrent ? 'crumb is-current' : 'crumb'

		const onActivate = () => {
			if (isCurrent) return
			const siblings = Array.from(host.current.parentElement?.querySelectorAll(':scope > z-breadcrumb-item') ?? [])
			const index = Math.max(0, siblings.indexOf(host.current))
			const label = props.value || host.current.textContent?.trim() || ''
			ctx.navigate?.(label, index)
		}

		return (
			<host shadowDom role="listitem">
				<span part="base" class="base">
					{hasLink ? (
						<span class={cls} part="control" aria-current={isCurrent ? 'page' : undefined}>
							<slot onslotchange={syncLink} />
						</span>
					) : props.href && !isCurrent ? (
						<a class={cls} part="control" href={props.href}>
							<slot onslotchange={syncLink} />
						</a>
					) : isCurrent ? (
						<span class={cls} part="control" aria-current="page">
							<slot onslotchange={syncLink} />
						</span>
					) : (
						<button type="button" class={cls} part="control" onclick={onActivate}>
							<slot onslotchange={syncLink} />
						</button>
					)}
					<svg class="sep" part="icon" viewBox="0 0 24 24" aria-hidden="true">
						<polyline points="9 6 15 12 9 18" />
					</svg>
				</span>
			</host>
		)
	},
	{
		props: {
			href: String,
			value: String,
			isCurrent: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-breadcrumb-item', ZBreadcrumbItem)
