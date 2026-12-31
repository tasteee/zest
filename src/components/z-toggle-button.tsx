import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import { resolveControlDisabled, useGroupContext } from '../shared/group-context'
import { c, css, event, useHost, useProp } from 'atomico'
import { oneOf } from '../shared/prop-types'

const styles = css`
	:host {
		display: inline-flex;
		user-select: none;
		-webkit-user-select: none;
	}

	:host([is-hidden]) {
		display: none;
	}

	button {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		font-family: inherit;
		font-weight: var(--font-weight-medium);
		white-space: nowrap;
		cursor: pointer;
		line-height: var(--line-height-none);
		box-sizing: border-box;
		background: var(--z-toggle-button-bg, transparent);
		border: var(--control-border-width) solid var(--z-toggle-button-border, var(--toggle-border, transparent));
		color: var(--z-toggle-button-color, var(--tone-text, var(--text-primary)));
		border-radius: var(--z-toggle-button-radius, var(--z-button-group-control-radius, var(--radius-md)));
		height: var(--toggle-height, var(--control-height-md));
		padding-inline: var(--z-toggle-button-padding-inline, var(--toggle-padding-inline, var(--space-4)));
		min-width: var(--toggle-height, var(--control-height-md));
		font-size: var(--toggle-font-size, var(--font-size-sm));
		transition:
			opacity var(--motion-instant) var(--ease-enter),
			border-color var(--motion-instant) var(--ease-enter),
			background-color var(--motion-instant) var(--ease-enter),
			color var(--motion-instant) var(--ease-enter);
	}

	button:hover {
		background: var(--z-toggle-button-hover-bg, color-mix(in oklch, var(--tone) 10%, transparent));
		border-color: var(--z-toggle-button-hover-border, var(--z-toggle-button-border, var(--toggle-border, transparent)));
	}

	button[data-state='on'] {
		background: var(--z-toggle-button-on-bg, var(--tone));
		border-color: var(--z-toggle-button-on-border, transparent);
		color: var(--z-toggle-button-on-color, var(--tone-on-foreground, var(--on-accent)));
	}

	button:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	button:disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	/* sizes: each sets the dimension vars the base button consumes, so is-icon
	   (width: var(--toggle-height)) tracks whichever size is active. */

	button.is-xs {
		--toggle-height: var(--control-height-xs);
		--toggle-padding-inline: var(--space-2-5);
		--toggle-font-size: var(--font-size-xs);
		--toggle-icon-size: 0.75rem;
	}

	button.is-sm {
		--toggle-height: var(--control-height-sm);
		--toggle-padding-inline: var(--space-3);
		--toggle-font-size: var(--font-size-sm);
		--toggle-icon-size: var(--control-icon-size-sm, 0.875rem);
	}

	button.is-md {
		--toggle-height: var(--control-height-md);
		--toggle-padding-inline: var(--space-4);
		--toggle-font-size: var(--font-size-sm);
		--toggle-icon-size: 1rem;
	}

	button.is-lg {
		--toggle-height: var(--control-height-lg);
		--toggle-padding-inline: var(--space-5);
		--toggle-font-size: var(--font-size-md);
		--toggle-icon-size: 1.125rem;
	}

	button.is-icon {
		padding-inline: 0;
		width: var(--toggle-height, var(--control-height-md));
	}

	/* tones: each one sets --tone, the single accent every kind paints
	   with, plus the resting text color (--tone-text) and the foreground used
	   when pressed (--tone-on-foreground). Mirrors z-button's tone model. */

	button.is-neutral {
		--tone: var(--text-primary);
		--tone-text: var(--text-primary);
		--tone-on-foreground: var(--on-neutral, var(--on-accent));
	}

	button.is-primary {
		--tone: var(--accent-primary);
		--tone-text: var(--accent-primary);
		--tone-on-foreground: var(--on-accent);
	}

	button.is-secondary {
		--tone: var(--accent-secondary);
		--tone-text: var(--accent-secondary);
		--tone-on-foreground: var(--on-accent);
	}

	button.is-tertiary {
		--tone: var(--accent-tertiary);
		--tone-text: var(--accent-tertiary);
		--tone-on-foreground: var(--on-accent);
	}

	/* --on-accent is tuned for the primary fill; the other accents derive
	   their own label colour, as z-button does. */
	button.is-secondary {
		--tone-on-foreground: var(--on-secondary, oklch(from var(--tone) var(--on-tone-lightness) calc(c * var(--on-tone-chroma)) h));
	}

	button.is-tertiary {
		--tone-on-foreground: oklch(from var(--tone) var(--on-tone-lightness) calc(c * var(--on-tone-chroma)) h);
	}

	button.is-success { --tone: var(--status-success); --tone-text: var(--status-success); }
	button.is-warning { --tone: var(--status-warning); --tone-text: var(--status-warning); }
	button.is-danger { --tone: var(--status-danger); --tone-text: var(--status-danger); }

	.label {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		transform: translateY(calc(var(--space-1) / 4));
	}

	/* kinds: paint using --tone */

	button.is-ghost {
		--toggle-border: transparent;
	}

	/* off: tone-colored text + a dimmed tone border (border and text agree).
	   on: solid tone fill (inherits the base on-state) with a solid tone border. */
	button.is-outline {
		--toggle-border: color-mix(in oklch, var(--tone) 50%, transparent);
	}

	button.is-outline[data-state='on'] {
		border-color: var(--z-toggle-button-on-border, var(--tone));
	}

	::slotted(svg) {
		width: var(--toggle-icon-size, 1rem);
		height: var(--toggle-icon-size, 1rem);
		flex-shrink: 0;
		pointer-events: none;
	}

	@media (pointer: coarse) {
		button.is-xs::after,
		button.is-sm::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
`

const resolveSizeClass = (props: any): string => {
	if (props.size === 'xs') return 'is-xs'
	if (props.size === 'sm') return 'is-sm'
	if (props.size === 'lg') return 'is-lg'
	return 'is-md'
}

const resolveKindClass = (props: any): string => {
	if (props.kind === 'ghost') return 'is-ghost'
	return 'is-outline'
}

const resolveAccentClass = (props: any): string => {
	if (props.tone === 'primary') return 'is-primary'
	if (props.tone === 'secondary') return 'is-secondary'
	if (props.tone === 'tertiary') return 'is-tertiary'
	if (props.tone === 'success') return 'is-success'
	if (props.tone === 'warning') return 'is-warning'
	if (props.tone === 'danger') return 'is-danger'
	return 'is-neutral'
}

export const ZToggleButton = c(
	(props) => {
		const host = useHost()
		const [isPressed, setIsPressed] = useProp<boolean>('isPressed')
		const inherited = useGroupContext()
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited)
		// An icon-only toggle is named by aria-label / aria-labelledby on the
		// host; the inner button is what a screen reader reads, so it goes there.
		const accessibleName = useAccessibleName()

		const kindClass = resolveKindClass(props)
		const toneClass = resolveAccentClass(props)
		const sizeClass = resolveSizeClass(props)

		const buttonClass = [kindClass, toneClass, sizeClass].concat(props.isIcon ? ['is-icon'] : []).join(' ')
		const handleToggle = () => {
			if (isDisabled) return
			const nextPressed = !isPressed
			setIsPressed(nextPressed)
			props.press({ pressed: nextPressed })
		}

		return (
			<host
				shadowDom
				onclick={(e: MouseEvent) => {
					// Preserve host.click() (e.g. from toolbar overflow proxies) without double-firing on inner button clicks.
					if (e.composedPath()[0] === host.current) handleToggle()
				}}
			>
				<button
					type="button"
					class={buttonClass}
					part="base control"
					data-state={isPressed ? 'on' : 'off'}
					aria-pressed={isPressed ? 'true' : 'false'}
					aria-label={accessibleName}
					disabled={isDisabled}
					onclick={handleToggle}
				>
					<span class="label" part="label"><slot /></span>
				</button>
			</host>
		)
	},
	{
		props: {
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			kind: { type: oneOf('solid', 'outline', 'ghost', 'soft', 'plain'), reflect: true },
			tone: { type: oneOf('neutral', 'primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			isIcon: { type: Boolean, reflect: true },
			isPressed: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			press: event<{ pressed: boolean }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-toggle-button', ZToggleButton)
