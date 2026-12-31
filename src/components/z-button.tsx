import { interactionStyles } from '../shared/interaction-styles'
import { defineFormElement, useFormControl } from '../shared/form-control'
import { resolveAccessibleName, useAccessibleName } from '../shared/accessible'
import { resolveControlDisabled, useGroupContext } from '../shared/group-context'
import { reportMisuse } from '../shared/misuse'
import { enablePopupTrigger, usePopupTrigger } from '../shared/popup-trigger'
import { hasSlottedContent } from '../shared/slot'
import { c, css, useEffect, useHost, useRef, useState } from 'atomico'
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

	:host([is-full-width]) {
		display: flex;
		width: 100%;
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
		border: var(--control-border-width) solid var(--z-button-border-color, transparent);
		cursor: pointer;
		line-height: var(--line-height-none);
		box-sizing: border-box;
		/* Fill the host. The host is inline-flex, so it still shrink-wraps to the
		   button's content when standalone, but when a parent stretches the host
		   (full-width, or a z-button-group column), the button fills it instead of
		   staying content-width. */
		width: 100%;
		transition:
			opacity var(--motion-fast),
			border-color var(--motion-fast),
			background-color var(--motion-fast),
			color var(--motion-fast),
			scale var(--motion-fast) var(--ease-enter),
			border-radius var(--motion-fast) var(--ease-move);
	}

	button.is-full-width {
		width: 100%;
	}

	button:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	/* sizes: each sets --button-height, which both the height and the
	   square is-icon width read, so is-icon tracks whichever size is active. */

	button {
		--button-radius: var(--z-button-radius, var(--radius-md));
		border-radius: var(--button-radius);
	}

	button.is-xs {
		--button-height: var(--control-height-xs);
		--button-radius: var(--z-button-radius, var(--radius-sm));
		height: var(--button-height);
		padding-inline: var(--z-button-padding-inline, var(--space-2-5));
		font-size: var(--font-size-xs);
	}

	button.is-sm {
		--button-height: var(--control-height-sm);
		height: var(--button-height);
		padding-inline: var(--z-button-padding-inline, var(--space-3-5));
		font-size: var(--font-size-sm);
	}

	button.is-md {
		--button-height: var(--control-height-md);
		height: var(--button-height);
		padding-inline: var(--z-button-padding-inline, var(--space-4));
		font-size: var(--font-size-sm);
	}

	button.is-lg {
		--button-height: var(--control-height-lg);
		height: var(--button-height);
		padding-inline: var(--z-button-padding-inline, var(--space-6));
		font-size: var(--font-size-md);
	}

	/* is-icon: a square, icon-only button. A shape modifier that composes with
	   every size, kind and tone, matching z-toggle-button's is-icon. */
	button.is-icon {
		width: var(--button-height);
		padding-inline: 0;
		gap: 0;
	}

	button.is-icon.is-loading .label {
		display: none;
	}

	button.is-neutral {
		--tone: var(--text-primary);
	}

	button.is-primary {
		--tone: var(--accent-primary);
	}

	button.is-primary:not(.is-solid) {
		--tone: var(--accent-primary-text, var(--accent-primary));
	}

	button.is-secondary {
		--tone: var(--accent-secondary);
	}

	button.is-secondary:not(.is-solid) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}

	button.is-tertiary {
		--tone: var(--accent-tertiary);
	}

	button.is-success {
		--tone: var(--status-success);
	}

	button.is-warning {
		--tone: var(--status-warning);
	}

	button.is-error {
		--tone: var(--status-danger);
	}

	/* kinds: paint using --tone */

	button.is-solid {
		background: var(--z-button-bg, var(--tone));
		border-color: var(--z-button-border-color, var(--tone));
		color: var(--z-button-color, var(--tone-on-color));
		font-weight: var(--font-weight-semibold);
	}

	/* A mid-tone fill has no good plain black or white label. The label is
	   the tone's own hue pulled very dark, so it stays legible and still
	   reads as part of the same colour family. The theme sets how dark
	   (light themes keep a plain white label). Neutral overrides this below. */
	button.is-solid {
		--tone-on-color: oklch(from var(--tone) var(--on-tone-lightness) calc(c * var(--on-tone-chroma)) h);
	}


	/* A brand may pair a light neutral fill with a saturated primary. */
	button.is-solid.is-neutral {
		color: var(--z-button-color, var(--on-neutral, var(--on-accent)));
	}

	button.is-solid.is-secondary {
		color: var(--z-button-color, var(--on-secondary, var(--tone-on-color)));
	}

	button.is-solid.is-primary {
		color: var(--z-button-color, var(--on-accent));
	}

	button.is-solid:hover {
		opacity: 0.9;
	}

	button.is-solid:active {
		opacity: 0.8;
	}

	button.is-outline {
		background: var(--z-button-bg, transparent);
		border-color: var(--z-button-border-color, var(--tone));
		color: var(--z-button-color, var(--tone));
	}

	button.is-outline:hover {
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	button.is-outline:active,
	button.is-outline[aria-expanded='true'] {
		background: color-mix(in oklch, var(--tone) 16%, transparent);
	}

	button.is-ghost {
		background: var(--z-button-bg, transparent);
		border-color: var(--z-button-border-color, transparent);
		color: var(--z-button-color, var(--tone));
	}

	button.is-ghost:hover {
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	button.is-ghost:active,
	button.is-ghost[aria-expanded='true'] {
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	button.is-soft {
		background: var(--z-button-bg, color-mix(in oklch, var(--tone) 15%, transparent));
		border-color: var(--z-button-border-color, transparent);
		/* The tone on its own tint measured 3.7–4.3:1 in the light themes.
		   Pulling the text a quarter of the way to the foreground clears 4.5:1
		   in every theme — darker on paper, lighter on ink — as z-badge does. */
		color: var(--z-button-color, color-mix(in oklab, var(--tone) 72%, var(--text-primary)));
		font-weight: var(--font-weight-semibold);
	}

	button.is-soft:hover {
		background: color-mix(in oklch, var(--tone) 24%, transparent);
	}

	button.is-soft:active,
	button.is-soft[aria-expanded='true'] {
		background: color-mix(in oklch, var(--tone) 32%, transparent);
	}

	button.is-plain {
		background: var(--z-button-bg, transparent);
		border-color: var(--z-button-border-color, transparent);
		color: var(--z-button-color, var(--tone));
	}

	button.is-plain:hover {
		text-decoration: underline;
		text-underline-offset: 0.25em;
		text-decoration-thickness: 1px;
	}

	button.is-plain:active {
		opacity: 0.8;
	}

	button:is(.is-solid, .is-outline) {
		box-shadow: var(--z-button-shadow, none);
	}

	button:is(.is-solid, .is-outline):active {
		box-shadow: none;
	}

	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		button:enabled:hover:not(:active) {
			scale: var(--z-button-hover-scale, none);
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		button:enabled:active {
			border-radius: var(--z-button-press-radius, var(--button-radius));
		}

		button:is(.is-solid, .is-outline):active {
			translate: var(--z-button-press-offset, none);
		}
	}

	/* states */

	button.is-disabled,
	button:disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	button.is-loading {
		cursor: progress;
	}

	.spinner {
		width: 0.875em;
		height: 0.875em;
		border: 2px solid currentColor;
		border-top-color: transparent;
		border-radius: var(--radius-full);
		animation: z-button-spin 0.7s linear infinite;
	}

	::slotted(svg) {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
	}

	button.is-xs ::slotted(svg) {
		width: 0.75rem;
		height: 0.75rem;
	}

	button.is-sm ::slotted(svg) {
		width: var(--control-icon-size-sm, 0.875rem);
		height: var(--control-icon-size-sm, 0.875rem);
	}

	button.is-lg ::slotted(svg) {
		width: 1.125rem;
		height: 1.125rem;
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

	button.is-outline.is-neutral {
		border-color: var(--border-default);
		color: var(--text-primary);
	}

	button.is-outline.is-neutral:hover,
	button.is-outline.is-neutral[aria-expanded='true'] {
		border-color: var(--border-strong);
	}

	.label {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
	}

	/* Trim to cap height where supported; line-height-none centers cleanly elsewhere. */
	.label.is-text {
		display: block;
		line-height: var(--line-height-none);
	}
	@supports (text-box: trim-both cap alphabetic) {
		.label.is-text {
			text-box: trim-both cap alphabetic;
		}
	}

	@media (pointer: coarse) {
		button.is-xs::after,
		button.is-sm::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}

	@keyframes z-button-spin {
		to {
			transform: rotate(360deg);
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
	if (props.kind === 'outline') return 'is-outline'
	if (props.kind === 'ghost') return 'is-ghost'
	if (props.kind === 'soft') return 'is-soft'
	if (props.kind === 'plain') return 'is-plain'
	return 'is-solid'
}

const resolveAccentClass = (props: any): string => {
	if (props.tone === 'primary') return 'is-primary'
	if (props.tone === 'secondary') return 'is-secondary'
	if (props.tone === 'tertiary') return 'is-tertiary'
	if (props.tone === 'success') return 'is-success'
	if (props.tone === 'warning') return 'is-warning'
	if (props.tone === 'danger') return 'is-error'
	return 'is-neutral'
}

export const ZButton = c(
	(props) => {
		const buttonType = (props.type as any) || 'button'
		// An icon-only button is named by aria-label / aria-labelledby on the
		// host; the inner button is what a screen reader reads, so it goes there.
		// `label` is visible text, so it is not part of this.
		const accessibleName = useAccessibleName()

		// The inner <button> has no form owner from inside the shadow root, so a
		// submit or reset is relayed to the owning form through ElementInternals.
		// A named submit button contributes its name/value for the duration of
		// the submission, as the native submitter would.
		const inherited = useGroupContext()
		const { internals, isFormDisabled } = useFormControl({
			value: null,
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			onReset: () => {}
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const relayToForm = () => {
			const form = internals?.form
			if (!form) return
			if (buttonType === 'reset') { form.reset(); return }
			if (buttonType !== 'submit') return
			const isNamed = Boolean(props.name)
			if (isNamed) internals!.setFormValue(props.value ?? '')
			try { form.requestSubmit() } finally { if (isNamed) internals!.setFormValue(null) }
		}

		const kindClass = resolveKindClass(props)
		const toneClass = resolveAccentClass(props)
		const sizeClass = resolveSizeClass(props)
		const isButtonDisabled = isDisabled || props.isLoading

		const host = useHost()
		const buttonRef = useRef<HTMLButtonElement>()
		const startSlotRef = useRef<HTMLSlotElement>()
		const endSlotRef = useRef<HTMLSlotElement>()
		const [hasStart, setHasStart] = useState(false)
		const [hasEnd, setHasEnd] = useState(false)
		const { ariaHasPopup, ariaExpanded } = usePopupTrigger()
		const syncSlots = () => {
			const nextStart = hasSlottedContent(startSlotRef.current)
			const nextEnd = hasSlottedContent(endSlotRef.current)
			setHasStart((prev) => (prev === nextStart ? prev : nextStart))
			setHasEnd((prev) => (prev === nextEnd ? prev : nextEnd))
		}
		useEffect(syncSlots, [])
		useEffect(() => {
			if (!props.isIcon) return
			const element = host.current as HTMLElement
			const hasVisibleText = Boolean(props.label) || Boolean(element.textContent?.trim())
			const hasName = Boolean(resolveAccessibleName(element)) || hasVisibleText
			if (hasName) return
			reportMisuse(element, 'icon-name', 'z-button: an is-icon button has no accessible name. Add aria-label or aria-labelledby.')
		}, [props.isIcon, props.label, accessibleName])

		// Text alone (no slotted icons) gets a cap-trimmed label, so the capitals
		// sit in the exact middle on every platform.
		const hostElement = host.current as HTMLElement
		const hasSlottedElements = !props.label && Array.from(hostElement.children).some((child) => !child.getAttribute('slot'))
		const isTextOnly = !props.isIcon && !hasSlottedElements
		const labelClass = isTextOnly ? 'label is-text' : 'label'

		const buttonClass = [kindClass, toneClass, sizeClass]
			.concat(props.isIcon ? ['is-icon'] : [])
			.concat(props.isLoading ? ['is-loading'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.concat(props.isFullWidth ? ['is-full-width'] : [])
			.join(' ')

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<button ref={buttonRef} part="base control" class={buttonClass} type={buttonType} disabled={isButtonDisabled} aria-busy={props.isLoading ? 'true' : undefined} aria-label={accessibleName} aria-haspopup={ariaHasPopup as any} aria-expanded={ariaExpanded} onclick={relayToForm}>
					{props.isLoading && <span class="spinner" part="icon" aria-hidden="true"></span>}
					<span class="adornment is-start" hidden={!hasStart} inert={isButtonDisabled || undefined}>
						<slot ref={startSlotRef} name="start" onslotchange={syncSlots} />
					</span>
					<span class={labelClass} part="label">{props.label ? props.label : <slot />}</span>
					<span class="adornment is-end" hidden={!hasEnd} inert={isButtonDisabled || undefined}>
						<slot ref={endSlotRef} name="end" onslotchange={syncSlots} />
					</span>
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
			isHidden: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isLoading: { type: Boolean, reflect: true },
			isFullWidth: { type: Boolean, reflect: true },
			label: String,
			type: oneOf('button', 'submit', 'reset'),
			name: { type: String, reflect: true },
			value: String
		},
		styles: [styles, interactionStyles],
		form: true
	}
)

enablePopupTrigger(ZButton)
defineFormElement('z-button', ZButton)
