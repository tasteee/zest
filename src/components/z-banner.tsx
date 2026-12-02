import { defineElement } from '../shared/define-element'
import { oneOf } from '../shared/prop-types'
import { useAccessibleName } from '../shared/accessible'
import { useLocale } from '../shared/locale'
import { hasSlottedContent } from '../shared/slot'
import { c, css, event, useEffect, useProp, useRef, useState } from 'atomico'

/*
 * z-banner, a full-width page-level announcement, status, or cookie bar
 * (Rule 29 feedback taxonomy). Supports sticky top/bottom placement, semantic
 * tones, optional `icon` and `actions` slots, and `is-dismissable`.
 */
const styles = css`
	:host {
		display: block;
		width: 100%;
		--tone: var(--accent-primary);
	}

	:host([is-hidden]),
	:host([is-dismissed]) {
		display: none;
	}

	:host([position='top']) {
		position: sticky;
		inset-block-start: 0;
		z-index: var(--layer-toolbar, 100);
	}

	:host([position='bottom']) {
		position: sticky;
		inset-block-end: 0;
		z-index: var(--layer-toolbar, 100);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([tone='success']) {
		--tone: var(--status-success);
	}

	:host([tone='warning']) {
		--tone: var(--status-warning);
	}

	:host([tone='danger']) {
		--tone: var(--status-danger);
	}

	.banner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		width: 100%;
		box-sizing: border-box;
		padding: var(--z-banner-padding, var(--space-2-5) var(--space-4));
		background: var(--z-banner-bg, color-mix(in oklch, var(--tone) 12%, transparent));
		border-block-end: var(--control-border-width) solid var(--z-banner-border-color, color-mix(in oklch, var(--tone) 28%, transparent));
		color: var(--z-banner-color, var(--text-primary));
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}

	:host([position='bottom']) .banner {
		border-block-end: none;
		border-block-start: var(--control-border-width) solid var(--z-banner-border-color, color-mix(in oklch, var(--tone) 28%, transparent));
	}

	:host([tone='neutral']) .banner {
		background: var(--z-banner-bg, var(--surface-subtle));
		border-color: var(--z-banner-border-color, var(--border-default));
	}

	.lead {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		min-width: 0;
		flex: 1 1 auto;
	}

	.icon-slot {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
		color: var(--tone);
	}

	:host([tone='neutral']) .icon-slot {
		color: var(--text-secondary);
	}

	.icon-slot.is-empty {
		display: none;
	}

	.body {
		min-width: 0;
		flex: 1 1 auto;
	}

	.trail {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		flex-shrink: 0;
	}

	.actions {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
	}

	.actions.is-empty {
		display: none;
	}

	.close {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 1.75rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
		transition: background-color var(--motion-fast) var(--ease-enter), color var(--motion-fast) var(--ease-enter);
	}

	.close:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-primary);
	}

	.close:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.close svg {
		width: 0.875rem;
		height: 0.875rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
`

export const ZBanner = c(
	(props) => {
		const t = useLocale()
		const accessibleName = useAccessibleName()
		const [isDismissed, setIsDismissed] = useProp<boolean>('isDismissed')
		const iconRef = useRef<HTMLSlotElement>()
		const actionsRef = useRef<HTMLSlotElement>()
		const [hasIcon, setHasIcon] = useState(false)
		const [hasActions, setHasActions] = useState(false)

		const sync = () => {
			setHasIcon(hasSlottedContent(iconRef.current))
			setHasActions(hasSlottedContent(actionsRef.current))
		}
		useEffect(sync, [])

		const role =
			props.tone === 'warning' || props.tone === 'danger'
				? 'alert'
				: props.tone === 'success'
					? 'status'
					: 'region'

		const onDismiss = () => {
			setIsDismissed(true)
			props.dismiss()
		}

		return (
			<host shadowDom>
				<div
					part="base"
					class="banner"
					role={role}
					aria-label={accessibleName || undefined}
					hidden={Boolean(isDismissed)}
				>
					<div class="lead">
						<span class={hasIcon ? 'icon-slot' : 'icon-slot is-empty'}>
							<slot ref={iconRef} name="icon" onslotchange={sync} />
						</span>
						<div part="body" class="body">
							<slot />
						</div>
					</div>
					<div class="trail">
						<div class={hasActions ? 'actions' : 'actions is-empty'}>
							<slot ref={actionsRef} name="actions" onslotchange={sync} />
						</div>
						{props.isDismissable && (
							<button
								type="button"
								part="close"
								class="close"
								aria-label={t('dismiss')}
								onclick={onDismiss}
							>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<line x1="18" y1="6" x2="6" y2="18" />
									<line x1="6" y1="6" x2="18" y2="18" />
								</svg>
							</button>
						)}
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			tone: { type: oneOf('neutral', 'primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			position: { type: oneOf('static', 'top', 'bottom'), reflect: true },
			isDismissable: { type: Boolean, reflect: true },
			isDismissed: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			dismiss: event<void>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-banner', ZBanner)
