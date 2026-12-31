import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import { useLocale } from '../shared/locale'
import { BreadcrumbContext } from '../shared/nav-context'
import { c, css, event } from 'atomico'
import { listOf, oneOf } from '../shared/prop-types'

/*
 * z-breadcrumbs, a trail driven by an `items` array property:
 *   el.items = [{ label, href?, isCurrent? }]
 * Non-current items render as muted links that lift to the accent on hover; the
 * last (or any isCurrent) item is plain foreground text. A chevron separator
 * sits between crumbs. When an item has no href, clicking it fires `navigate`
 * with { value, index } so the host can route imperatively. Long trails can be
 * collapsed to a leading ellipsis with the `max` property.
 */
const styles = css`
	:host {
		display: block;
		--tone: var(--accent-primary-text, var(--accent-primary));
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	ol {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--z-breadcrumbs-gap, var(--space-2));
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: var(--font-size-sm);
	}

	li {
		display: inline-flex;
		align-items: center;
		gap: var(--z-breadcrumbs-gap, var(--space-2));
	}

	.crumb {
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

	.crumb:hover {
		color: var(--tone);
	}

	.crumb:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.crumb.is-current {
		color: var(--z-breadcrumbs-current-color, var(--text-primary));
		font-weight: var(--font-weight-medium);
		cursor: default;
		pointer-events: none;
	}

	.ellipsis {
		color: var(--text-secondary);
		user-select: none;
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
`

export type BreadcrumbItemT = { label: string; href?: string; isCurrent?: boolean }
type CrumbT = BreadcrumbItemT

const Separator = () => (
	<svg class="sep" part="icon" viewBox="0 0 24 24" aria-hidden="true">
		<polyline points="9 6 15 12 9 18" />
	</svg>
)

export const ZBreadcrumbs = c(
	(props) => {
		const t = useLocale()
		const accessibleName = useAccessibleName()
		BreadcrumbContext.useProvider({
			inBreadcrumbs: true,
			navigate: (value, index) => props.navigate({ value, index })
		})
		const all: CrumbT[] = Array.isArray(props.items) ? (props.items as CrumbT[]) : []
		const max = typeof props.max === 'number' && props.max > 0 ? props.max : 0

		// when collapsed, always keep the first crumb and the trailing (max - 1)
		const collapsed = max > 0 && all.length > max
		const visible: (CrumbT | null)[] = collapsed ? [all[0], null, ...all.slice(all.length - (max - 1))] : all

		const indexOf = (crumb: CrumbT) => all.indexOf(crumb)

		const renderCrumb = (crumb: CrumbT) => {
			const isCurrent = crumb.isCurrent || indexOf(crumb) === all.length - 1
			const cls = isCurrent ? 'crumb is-current' : 'crumb'
			if (crumb.href && !isCurrent) {
				return (
					<a class={cls} part="control" href={crumb.href} aria-current={isCurrent ? 'page' : undefined}>
						{crumb.label}
					</a>
				)
			}
			return (
				<button
					type="button"
					class={cls}
					part="control"
					aria-current={isCurrent ? 'page' : undefined}
					onclick={() => !isCurrent && props.navigate({ value: crumb.label, index: indexOf(crumb) })}
				>
					{crumb.label}
				</button>
			)
		}

		return (
			<host shadowDom>
				<nav part="base" aria-label={accessibleName || t('breadcrumbs')}>
					<ol>
						<slot />
						{visible.map((crumb, i) => (
							<li key={crumb ? crumb.label + i : 'ellipsis'}>
								{crumb ? renderCrumb(crumb) : <span class="ellipsis">…</span>}
								{i < visible.length - 1 && <Separator />}
							</li>
						))}
					</ol>
				</nav>
			</host>
		)
	},
	{
		props: {
			items: { type: listOf<BreadcrumbItemT>() },
			max: { type: Number },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isHidden: { type: Boolean, reflect: true },
			navigate: event<{ value: string; index: number }>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-breadcrumbs', ZBreadcrumbs)
