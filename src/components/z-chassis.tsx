import { defineElement } from '../shared/define-element'
import { c, css, useEffect, useHost, useRef } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { oneOf } from '../shared/prop-types'

/*
 * z-chassis, a device-like application chassis. The outer body (bezel + rail)
 * is a lighter surface, like the shell of a device; the main content sits in a
 * darker, inset "screen" with its own border, the display where a routed view
 * renders. Compose it with any rail content and any screen content:
 *
 *   <z-chassis rail-width="14rem" expand-on-hover>
 *     <div slot="sidebar">…logo + nav rows…</div>
 *     <div slot="sidebar-footer">…avatar…</div>
 *     …main / routed content (the screen)…
 *   </z-chassis>
 *
 * Slots: `sidebar-header` (rail, pinned top) · `sidebar` (rail, scrolls) ·
 * `sidebar-footer` (rail, pinned bottom) · default (the screen). Only the
 * middle region scrolls, so a logo above and an account row below stay put.
 * `rail-side="right"` flips the rail to the right.
 *
 * `expand-on-hover` collapses the rail to a slim width and expands it on
 * hovering the rail itself (not the whole chassis), with a fluid, premium
 * easing. Tune with `rail-width` (expanded) + `rail-collapsed-width`, or the
 * --chassis-duration / --chassis-ease tokens. While collapsed, slotted nav
 * labels can key off the inherited --chassis-label-opacity custom property
 * (0 collapsed, 1 expanded) to hide themselves. Retheme via --chassis-body /
 * --chassis-screen / --chassis-border / --chassis-radius / --chassis-rail-width /
 * --chassis-bezel (frame around the rail) / --chassis-frame (thinner frame
 * around the screen's other three edges).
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
		display: flex;
		flex-direction: inherit;
		gap: inherit;
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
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
		/* the fluid part: expand/collapse the rail and, via flex, the screen,
		   on a long premium easing (easeOutQuint). */
		transition:
			flex-basis var(--chassis-duration, 420ms) var(--chassis-ease, var(--ease-enter)),
			width var(--chassis-duration, 420ms) var(--chassis-ease, var(--ease-enter));
	}
	:host([does-expand-on-hover]) .rail {
		flex-basis: var(--z-chassis-rail-collapsed-width, var(--chassis-rail-collapsed, 3.5rem));
		width: var(--z-chassis-rail-collapsed-width, var(--chassis-rail-collapsed, 3.5rem));
		--chassis-label-opacity: 0;
	}
	:host([does-expand-on-hover]) .rail:hover,
	:host([does-expand-on-hover]) .rail:focus-within {
		flex-basis: var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		width: var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		--chassis-label-opacity: 1;
	}

	/* Pinned above the scrolling rail body — a logo or workspace switcher
	   should not scroll away with the nav beneath it. */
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
		/* Keeps a flick past the last nav row from chaining out to the
		   page or the document beneath it. */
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

	/* the screen, the darker, inset display */
	.screen {
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
		overflow: auto;
		/* Same reason as .rail-main: a page that runs to the end of its
		   scroll shouldn't drag whatever's outside the chassis up with it. */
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
		const screenRef = useRef<HTMLElement>()

		const style: Record<string, string> = {}
		if (props.railWidth) style['--z-chassis-rail-width'] = props.railWidth as string
		if (props.railCollapsedWidth) style['--z-chassis-rail-collapsed-width'] = props.railCollapsedWidth as string
		if (props.bezel) style['--z-chassis-bezel'] = props.bezel as string
		if (props.frame) style['--z-chassis-frame'] = props.frame as string

		// Imperative API. The screen is the scroll container, and it lives in
		// here — a routed view that wants to land at the top of the page has
		// no other way to reach it.
		useEffect(() => {
			const element = host.current as any
			element.scrollScreenTo = (options: ScrollToOptions) => screenRef.current?.scrollTo(options)
			element.getScreen = () => screenRef.current ?? null
		}, [])

		return (
			<host shadowDom style={style}>
				<div class="base" part="base">
					<div class="rail" part="rail">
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
					<div class="screen" part="screen" ref={screenRef}>
						<slot />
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
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [themedScrollbarStyles, styles]
	}
)

defineElement('z-chassis', ZChassis)
