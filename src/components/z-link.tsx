import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-link, an inline text link. Accent-colored (purple/pink/neutral),
 * with an animated underline that grows from the start on hover. No shadows,
 * no fills, emphasis comes from color and the underline motion alone.
 */
const styles = css`
	:host {
		display: inline-flex;
		user-select: none;
		-webkit-user-select: none;
	}

	:host([is-full-width]) {
		display: flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	a {
		display: inline-flex;
		align-items: center;
		gap: var(--z-link-gap, 0.375em);
		font-family: inherit;
		font-weight: var(--font-weight-medium);
		text-decoration: none;
		cursor: pointer;
		line-height: var(--line-height-snug);
		color: var(--z-link-color, var(--tone));
		transition:
			color var(--motion-fast) var(--ease-enter),
			opacity var(--motion-fast) var(--ease-enter);
		position: relative;
	}

	/* sizes */
	a.is-sm {
		font-size: var(--font-size-sm);
	}
	a.is-md {
		font-size: var(--font-size-md);
	}
	a.is-lg {
		font-size: var(--font-size-xl);
	}

	/* tones */
	a.is-secondary {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}
	a.is-tertiary {
		--tone: var(--accent-tertiary);
	}
	a.is-primary {
		--tone: var(--text-primary);
	}

	/* animated underline, grows from the leading edge on hover */
	a.is-underline-hover::after,
	a.is-underline-always::after {
		content: '';
		position: absolute;
		inset-inline-start: 0;
		bottom: -1px;
		height: 1px;
		width: 100%;
		background: currentColor;
		transform: scaleX(0);
		transform-origin: left center;
		transition: transform var(--motion-base) var(--ease-enter);
	}

	:host(:dir(rtl)) a.is-underline-hover::after,
	:host(:dir(rtl)) a.is-underline-always::after {
		transform-origin: right center;
	}

	a.is-underline-always::after {
		transform: scaleX(1);
	}

	a.is-underline-hover:hover::after,
	a.is-underline-hover:focus-visible::after,
	a.is-underline-always:hover::after {
		transform: scaleX(1);
	}

	a.is-underline-none:hover {
		opacity: 0.78;
	}

	a:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-xs);
	}

	:host([is-disabled]) a {
		color: var(--text-secondary);
		pointer-events: none;
		opacity: 0.6;
	}

	::slotted(svg) {
		width: 1em;
		height: 1em;
		flex-shrink: 0;
	}

	.external-icon {
		width: 0.82em;
		height: 0.82em;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: 1.9;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
`

const resolveSizeClass = (props: any): string => {
	if (props.size === 'sm') return 'is-sm'
	if (props.size === 'lg') return 'is-lg'
	return 'is-md'
}

const resolveAccentClass = (props: any): string => {
	if (props.tone === 'tertiary') return 'is-tertiary'
	if (props.tone === 'primary') return 'is-primary'
	return 'is-secondary'
}

const resolveUnderlineClass = (props: any): string => {
	if (props.underline === 'always') return 'is-underline-always'
	if (props.underline === 'none') return 'is-underline-none'
	return 'is-underline-hover'
}

export const ZLink = c(
	(props) => {
		const linkClass = [resolveAccentClass(props), resolveSizeClass(props), resolveUnderlineClass(props)].join(' ')
		const isExternal = props.isExternal || props.target === '_blank'

		return (
			<host shadowDom>
				<a
					class={linkClass}
					part="base control"
					href={props.isDisabled ? undefined : props.href}
					target={props.target || (props.isExternal ? '_blank' : undefined)}
					rel={isExternal ? 'noopener noreferrer' : undefined}
					aria-disabled={props.isDisabled ? 'true' : undefined}
				>
					{props.label ? props.label : <slot />}
					{isExternal && (
						<svg class="external-icon" part="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
							<path d="M9 2h5v5" />
							<path d="m14 2-7 7" />
							<path d="M7 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V9" />
						</svg>
					)}
				</a>
			</host>
		)
	},
	{
		props: {
			href: String,
			target: String,
			label: String,
			size: { type: oneOf('sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			underline: { type: oneOf('hover', 'always', 'none'), reflect: true },
			isExternal: { type: Boolean, reflect: true },
			isFullWidth: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-link', ZLink)
