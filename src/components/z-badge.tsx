import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { hasSlottedContent } from '../shared/slot'
import { c, css, useEffect, useRef, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-badge, a strictly read-only pill for status, counts, and metadata (Rule 28).
 * Three kinds (soft tint, solid fill, outline) across the full tone set, in two
 * sizes, plus an `is-dot` inline-status mode (a leading colored dot + uppercase
 * tracked text, e.g. • ONLINE), and `start`/`end` slots (Rule 26). No shadows.
 *
 * For interactive toggles, filters, or removable tags, use z-chip.
 */
const styles = css`
	:host {
		display: inline-flex;
		vertical-align: middle;
		user-select: none;
		-webkit-user-select: none;
	}

	:host([is-hidden]) {
		display: none;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		font-family: inherit;
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-none);
		white-space: nowrap;
		border: var(--control-border-width) solid var(--z-badge-border-color, transparent);
		border-radius: var(--z-badge-radius, var(--radius-full));
		--tone: var(--accent-primary);
	}

	/* tones set --tone */
	.badge.is-secondary { --tone: var(--accent-secondary); }
	.badge.is-tertiary { --tone: var(--accent-tertiary); }
	.badge.is-primary { --tone: var(--accent-primary); }
	.badge.is-primary:not(.is-solid) { --tone: var(--accent-primary-text, var(--accent-primary)); }
	.badge.is-secondary:not(.is-solid) { --tone: var(--accent-secondary-text, var(--accent-secondary)); }
	.badge.is-success { --tone: var(--status-success); }
	.badge.is-warning { --tone: var(--status-warning); }
	.badge.is-error { --tone: var(--status-danger); }

	/* Trim to cap height where supported; line-height-none keeps centering clean elsewhere. */
	.label {
		line-height: var(--line-height-none);
	}
	@supports (text-box: trim-both cap alphabetic) {
		.label {
			text-box: trim-both cap alphabetic;
		}
	}

	/* sizes: a fixed height, so trimming the text never changes the size */
	.badge.is-sm {
		box-sizing: border-box;
		height: 1.3125rem;
		font-size: var(--font-size-2xs);
		padding: 0 var(--space-2);
		letter-spacing: 0.01em;
	}
	.badge.is-md {
		box-sizing: border-box;
		height: 1.625rem;
		font-size: var(--font-size-xs);
		padding: 0 var(--space-2-5);
	}

	/* kinds */
	.badge.is-soft {
		background: var(--z-badge-bg, color-mix(in oklch, var(--tone) 18%, transparent));
		color: var(--z-badge-color, color-mix(in oklab, var(--tone) 70%, var(--text-primary)));
	}
	.badge.is-solid {
		background: var(--z-badge-bg, var(--tone));
		color: var(--z-badge-color, var(--on-accent));
	}
	.badge.is-solid.is-primary { color: var(--z-badge-color, var(--on-accent)); }
	.badge.is-solid.is-secondary { color: var(--z-badge-color, var(--on-secondary, var(--on-accent))); }
	.badge.is-solid.is-neutral { color: var(--z-badge-color, var(--on-neutral, var(--on-accent))); }

	.badge.is-outline {
		background: var(--z-badge-bg, transparent);
		border-color: var(--z-badge-border-color, color-mix(in oklab, var(--tone) 45%, var(--border-default)));
		color: var(--z-badge-color, var(--tone));
	}
	.badge.is-primary.is-outline {
		color: var(--z-badge-color, var(--text-secondary));
		border-color: var(--z-badge-border-color, var(--border-default));
	}

	/* inline status: dot + uppercase tracked text */
	.badge.is-dot {
		background: var(--z-badge-bg, transparent);
		border-color: var(--z-badge-border-color, transparent);
		padding: var(--space-1) var(--space-1-5);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-size: var(--font-size-2xs);
		color: var(--z-badge-color, var(--tone));
		gap: var(--space-1-5);
	}
	.dot {
		width: 0.4375rem;
		height: 0.4375rem;
		border-radius: var(--radius-full);
		background: var(--tone);
		flex-shrink: 0;
	}

	.adornment {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		flex-shrink: 0;
		max-height: 100%;
	}
	.adornment[hidden] {
		display: none;
	}

	::slotted(svg) {
		width: 0.875em;
		height: 0.875em;
	}
	.adornment.is-start ::slotted(img) {
		width: 1.125rem;
		height: 1.125rem;
		border-radius: var(--radius-full);
		margin-inline-start: -0.25rem;
		object-fit: cover;
	}
	.adornment.is-end ::slotted(img) {
		width: 1.125rem;
		height: 1.125rem;
		border-radius: var(--radius-full);
		margin-inline-end: -0.25rem;
		object-fit: cover;
	}
`

const resolveAccentClass = (props: any): string => {
	if (props.tone === 'secondary') return 'is-secondary'
	if (props.tone === 'tertiary') return 'is-tertiary'
	if (props.tone === 'success') return 'is-success'
	if (props.tone === 'warning') return 'is-warning'
	if (props.tone === 'danger') return 'is-error'
	return 'is-primary'
}

const resolveKindClass = (props: any): string => {
	if (props.kind === 'solid') return 'is-solid'
	if (props.kind === 'outline') return 'is-outline'
	return 'is-soft'
}

export const ZBadge = c(
	(props) => {
		const startSlotRef = useRef<HTMLSlotElement>()
		const endSlotRef = useRef<HTMLSlotElement>()
		const [hasStart, setHasStart] = useState(false)
		const [hasEnd, setHasEnd] = useState(false)
		const syncSlots = () => {
			const nextStart = hasSlottedContent(startSlotRef.current)
			const nextEnd = hasSlottedContent(endSlotRef.current)
			setHasStart((prev) => (prev === nextStart ? prev : nextStart))
			setHasEnd((prev) => (prev === nextEnd ? prev : nextEnd))
		}
		useEffect(syncSlots, [])
		const sizeClass = props.size === 'sm' ? 'is-sm' : 'is-md'

		const badgeClass = [
			'badge',
			resolveAccentClass(props),
			props.isDot ? 'is-dot' : resolveKindClass(props),
			sizeClass
		].join(' ')

		return (
			<host shadowDom>
				<span class={badgeClass} part="base">
					{props.isDot && <span class="dot" part="dot" aria-hidden="true"></span>}
					<span class="adornment is-start" hidden={!hasStart}>
						<slot ref={startSlotRef} name="start" onslotchange={syncSlots} />
					</span>
					<span class="label" part="label">{props.label ? props.label : <slot />}</span>
					<span class="adornment is-end" hidden={!hasEnd}>
						<slot ref={endSlotRef} name="end" onslotchange={syncSlots} />
					</span>
				</span>
			</host>
		)
	},
	{
		props: {
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			kind: { type: oneOf('soft', 'solid', 'outline'), reflect: true },
			size: { type: oneOf('sm', 'md'), reflect: true },
			label: String,
			isDot: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-badge', ZBadge)
