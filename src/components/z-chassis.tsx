import { defineElement } from '../shared/define-element'
import { c, css, event, useEffect, useHost, useProp, useRef } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { oneOf } from '../shared/prop-types'
import { useCompactBreakpoint } from '../shared/responsive'
import { useLocale } from '../shared/locale'
import { trapModalTab } from '../shared/modal'

/*
 * z-chassis, a device-like application chassis. The outer body (bezel + rail)
 * is a lighter surface, like the shell of a device; the main content sits in a
 * darker, inset "screen" with its own border, the display where a routed view
 * renders. Compose it with any rail content and any screen content:
 *
 *   <z-chassis rail-width="14rem" does-expand-on-hover collapse-below="medium">
 *     <div slot="sidebar">…logo + nav rows…</div>
 *     <div slot="sidebar-footer">…avatar…</div>
 *     …main / routed content (the screen)…
 *   </z-chassis>
 *
 * Slots: `sidebar-header` (rail, pinned top) · `sidebar` (rail, scrolls) ·
 * `sidebar-footer` (rail, pinned bottom) · default (the screen) · `top-bar` (above screen) · `right-bar` (beside screen) · `bottom-bar` (below screen). Only the
 * middle region scrolls, so a logo above and an account row below stay put.
 * `rail-side="right"` flips the rail to the right.
 *
 * `collapse-below="small | medium | large | extra-large"` watches the chassis
 * container width (via ResizeObserver / media fallback) and automatically moves
 * the rail into a slide-out modal drawer with a built-in mobile toggle button
 * (`is-drawer-open` controls open state, `toggle` reports changes).
 *
 * Methods: scrollScreenTo(options) · getScreen(). The screen is the scroll
 * container, so a routed view that wants to land at the top needs these.
 */
const styles = css`
	:host {
		display: flex;
		box-sizing: border-box;
		width: 100%;
		height: 100%;
		container-type: inline-size;
		gap: var(--z-chassis-bezel, var(--chassis-bezel, var(--space-3)));
		padding-top: var(--z-chassis-frame, var(--chassis-frame, var(--space-1-5)));
		padding-inline-end: var(--z-chassis-frame, var(--chassis-frame, var(--space-1-5)));
		padding-bottom: var(--z-chassis-frame, var(--chassis-frame, var(--space-1-5)));
		padding-inline-start: var(--z-chassis-bezel, var(--chassis-bezel, var(--space-3)));
		background: var(--z-chassis-bg, var(--chassis-body, var(--surface-default)));
		border: var(--control-border-width) solid var(--z-chassis-border-color, var(--chassis-border, var(--border-default)));
		border-radius: var(--z-chassis-radius, var(--chassis-radius, var(--radius-xl)));
		color: var(--text-primary);
	}
	:host([rail-side='right']) {
		flex-direction: row-reverse;
		padding-inline-start: var(--z-chassis-frame, var(--chassis-frame, var(--space-1-5)));
		padding-inline-end: var(--z-chassis-bezel, var(--chassis-bezel, var(--space-3)));
	}
	:host([is-hidden]) {
		display: none;
	}

	.base {
		position: relative;
		display: flex;
		flex-direction: inherit;
		gap: inherit;
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
	}

	.base.is-compact {
		flex-direction: column;
		gap: var(--space-1-5);
	}

	.mobile-bar {
		display: none;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-1) var(--space-1-5);
		flex: 0 0 auto;
	}

	.base.is-compact .mobile-bar {
		display: flex;
	}

	:host([rail-side='right']) .base.is-compact .mobile-bar {
		flex-direction: row-reverse;
	}

	.drawer-trigger,
	.drawer-close {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--control-height-sm, 2rem);
		height: var(--control-height-sm, 2rem);
		padding: 0;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-primary);
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter);
	}

	.drawer-trigger:hover,
	.drawer-close:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.drawer-trigger:focus-visible,
	.drawer-close:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.drawer-trigger svg,
	.drawer-close svg {
		width: 1rem;
		height: 1rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.drawer-close-row {
		display: none;
		justify-content: flex-end;
		padding: var(--space-1) var(--space-1) 0;
	}

	.backdrop {
		display: none;
		position: absolute;
		inset: 0;
		z-index: calc(var(--layer-overlay, 300) - 1);
		background: color-mix(in oklch, var(--surface-page) 65%, transparent);
		border-radius: inherit;
	}

	.base.is-compact.is-drawer-open .backdrop {
		display: block;
	}

	/* the rail is part of the lighter body, no surface of its own */
	.rail {
		flex: 0 0 var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		width: var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		min-height: 0;
		box-sizing: border-box;
		padding: var(--space-0-5);
		overflow: hidden;
		transition:
			flex-basis var(--chassis-duration, 420ms) var(--chassis-ease, var(--ease-enter)),
			width var(--chassis-duration, 420ms) var(--chassis-ease, var(--ease-enter)),
			translate var(--motion-slow) var(--ease-enter);
	}
	:host([does-expand-on-hover]) .base:not(.is-compact) .rail {
		flex-basis: var(--z-chassis-rail-collapsed-width, var(--chassis-rail-collapsed, 3.5rem));
		width: var(--z-chassis-rail-collapsed-width, var(--chassis-rail-collapsed, 3.5rem));
		--chassis-label-opacity: 0;
	}
	:host([does-expand-on-hover]) .base:not(.is-compact) .rail:hover,
	:host([does-expand-on-hover]) .base:not(.is-compact) .rail:focus-within {
		flex-basis: var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		width: var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		--chassis-label-opacity: 1;
	}

	/* Compact drawer mode: off-canvas slide-over panel scoped to the chassis. */
	.base.is-compact .rail {
		position: absolute;
		inset-block: 0;
		inset-inline-start: 0;
		z-index: var(--layer-overlay, 300);
		width: min(var(--z-chassis-rail-width, var(--chassis-rail-width, 16rem)), 82%);
		max-width: 20rem;
		padding: var(--space-2);
		background: var(--z-chassis-bg, var(--chassis-body, var(--surface-overlay)));
		border-inline-end: var(--control-border-width) solid var(--z-chassis-border-color, var(--chassis-border, var(--border-default)));
		border-radius: var(--z-chassis-screen-radius, var(--chassis-screen-radius, var(--radius-lg)));
		box-shadow: var(--shadow-overlay);
		--chassis-label-opacity: 1;
		visibility: hidden;
		pointer-events: none;
		translate: -105% 0;
	}

	:host([rail-side='right']) .base.is-compact .rail {
		inset-inline-start: auto;
		inset-inline-end: 0;
		border-inline-end: none;
		border-inline-start: var(--control-border-width) solid var(--z-chassis-border-color, var(--chassis-border, var(--border-default)));
		translate: 105% 0;
	}

	.base.is-compact.is-drawer-open .rail {
		visibility: visible;
		pointer-events: auto;
		translate: 0 0;
	}

	.base.is-compact .drawer-close-row {
		display: flex;
	}

	.rail-head {
		flex: 0 0 auto;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: var(--space-2);
		padding-top: var(--space-2);
		overflow: hidden;
	}

	.rail-main {
		flex: 1 1 auto;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: var(--space-2);
		min-height: 0;
		padding-top: var(--space-2);
		overflow-y: auto;
		overflow-x: hidden;
		overscroll-behavior: contain;
	}
	.rail-foot {
		flex: 0 0 auto;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: var(--space-2);
		padding-bottom: var(--space-2);
		overflow: hidden;
	}

	.body {
		flex: 1 1 auto;
		display: flex;
		flex-direction: column;
		min-width: 0;
		min-height: 0;
	}
	.middle {
		flex: 1 1 auto;
		display: flex;
		flex-direction: row;
		min-width: 0;
		min-height: 0;
	}
	.top-bar,
	.bottom-bar {
		flex: 0 0 auto;
	}
	.right-bar {
		flex: 0 0 auto;
		min-height: 0;
	}

	/* the screen, the darker, inset display */
	.screen {
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
		overflow: auto;
		overscroll-behavior: contain;
		position: relative;
		background: var(--z-chassis-screen-bg, var(--chassis-screen, var(--surface-page)));
		border: var(--control-border-width) solid var(--z-chassis-screen-border-color, var(--chassis-screen-border, var(--border-default)));
		border-radius: var(--z-chassis-screen-radius, var(--chassis-screen-radius, var(--radius-lg)));
	}
	.screen::-webkit-scrollbar {
		width: 10px;
		height: 10px;
	}
	.screen::-webkit-scrollbar-track {
		background: transparent;
	}
	.screen::-webkit-scrollbar-thumb {
		background: var(--border-default);
		border: 2px solid transparent;
		border-radius: var(--radius-full);
		background-clip: padding-box;
	}
	.screen::-webkit-scrollbar-thumb:hover {
		background: var(--border-strong);
		background-clip: padding-box;
	}

	@media (prefers-reduced-motion: reduce) {
		.rail {
			transition: none;
		}
	}
`

export const ZChassis = c(
	(props) => {
		const host = useHost()
		const t = useLocale()
		const screenRef = useRef<HTMLElement>()
		const railRef = useRef<HTMLElement>()
		const triggerRef = useRef<HTMLButtonElement>()
		const [isDrawerOpen, setIsDrawerOpen] = useProp<boolean>('isDrawerOpen')
		const isCompact = useCompactBreakpoint(host as unknown as { current: HTMLElement | null }, props.collapseBelow as string | undefined, 'container')

		const setDrawer = (next: boolean) => {
			if (Boolean(isDrawerOpen) === next) return
			setIsDrawerOpen(next)
			props.toggle({ isOpen: next })
			if (!next && isCompact) {
				triggerRef.current?.focus()
			}
		}

		// Close the mobile drawer automatically when expanding back to wide mode.
		useEffect(() => {
			if (!isCompact && isDrawerOpen) {
				setIsDrawerOpen(false)
				props.toggle({ isOpen: false })
			}
		}, [isCompact])

		// Escape closes the open mobile drawer and restores focus to the trigger.
		useEffect(() => {
			if (!isCompact || !isDrawerOpen) return
			const onKeyDown = (e: KeyboardEvent) => {
				if (e.key === 'Escape') {
					e.preventDefault()
					setDrawer(false)
				}
			}
			document.addEventListener('keydown', onKeyDown)
			return () => document.removeEventListener('keydown', onKeyDown)
		}, [isCompact, isDrawerOpen])

		const style: Record<string, string> = {}
		if (props.railWidth) style['--z-chassis-rail-width'] = props.railWidth as string
		if (props.railCollapsedWidth) style['--z-chassis-rail-collapsed-width'] = props.railCollapsedWidth as string
		if (props.bezel) style['--z-chassis-bezel'] = props.bezel as string
		if (props.frame) style['--z-chassis-frame'] = props.frame as string

		useEffect(() => {
			const element = host.current as any
			element.scrollScreenTo = (options: ScrollToOptions) => screenRef.current?.scrollTo(options)
			element.getScreen = () => screenRef.current ?? null
		}, [])

		const baseClass = ['base', isCompact ? 'is-compact' : '', isCompact && isDrawerOpen ? 'is-drawer-open' : '']
			.filter(Boolean)
			.join(' ')

		return (
			<host shadowDom style={style}>
				<div class={baseClass} part="base">
					<div class="mobile-bar">
						<button
							ref={triggerRef}
							type="button"
							class="drawer-trigger"
							part="trigger"
							aria-expanded={isDrawerOpen ? 'true' : 'false'}
							aria-label={isDrawerOpen ? t('closeNavigation') : t('openNavigation')}
							onclick={() => setDrawer(!isDrawerOpen)}
						>
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<line x1="4" y1="6" x2="20" y2="6" />
								<line x1="4" y1="12" x2="20" y2="12" />
								<line x1="4" y1="18" x2="20" y2="18" />
							</svg>
						</button>
					</div>
					<div class="backdrop" aria-hidden="true" onclick={() => setDrawer(false)} />
					<div
						ref={railRef}
						class="rail"
						part={isCompact ? 'rail panel' : 'rail'}
						role={isCompact && isDrawerOpen ? 'dialog' : undefined}
						aria-modal={isCompact && isDrawerOpen ? 'true' : undefined}
						aria-label={isCompact && isDrawerOpen ? t('navigation') : undefined}
						onkeydown={(e: KeyboardEvent) => {
							if (isCompact && isDrawerOpen) trapModalTab(e, railRef.current)
						}}
					>
						<div class="drawer-close-row">
							<button
								type="button"
								class="drawer-close"
								part="close"
								aria-label={t('closeNavigation')}
								onclick={() => setDrawer(false)}
							>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<line x1="18" y1="6" x2="6" y2="18" />
									<line x1="6" y1="6" x2="18" y2="18" />
								</svg>
							</button>
						</div>
						<div class="rail-head">
							<slot name="sidebar-header" />
						</div>
						<div class="rail-main">
							<slot name="sidebar" />
						</div>
						<div class="rail-foot">
							<slot name="sidebar-footer" />
						</div>
					</div>
					<div class="body">
						<div class="top-bar" part="top-bar">
							<slot name="top-bar" />
						</div>
						<div class="middle">
							<div class="screen" part="screen" ref={screenRef}>
								<slot />
							</div>
							<div class="right-bar" part="right-bar">
								<slot name="right-bar" />
							</div>
						</div>
						<div class="bottom-bar" part="bottom-bar">
							<slot name="bottom-bar" />
						</div>
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			railWidth: { type: String, reflect: true },
			railCollapsedWidth: { type: String, reflect: true },
			bezel: { type: String, reflect: true },
			frame: { type: String, reflect: true },
			railSide: { type: oneOf('left', 'right'), reflect: true },
			doesExpandOnHover: { type: Boolean, reflect: true },
			collapseBelow: { type: oneOf('small', 'medium', 'large', 'extra-large'), reflect: true },
			isDrawerOpen: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			toggle: event<{ isOpen: boolean }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, styles]
	}
)

defineElement('z-chassis', ZChassis)
