import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import { baseStyles, padVarNames, paddingProps, paddingVars, resetInheritedVars } from '../shared/layout-schema'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { oneOf } from '../shared/prop-types'

/*
 * z-scroll-area, an overflow container with the design system's slim themed
 * scrollbars. `direction` picks the scrolling axis (vertical default,
 * horizontal, or both), `max-height` / `max-width` constrain it, `scrollbar`
 * tunes the bar (auto / thin / hidden) and `overscroll` sets the
 * overscroll-behavior. `padding` pads the inner viewport.
 */
const styles = css`
	:host {
		display: block;
		min-height: 0;
		/* A scroll container must not widen the grid or flex parent that holds it. */
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.viewport {
		box-sizing: border-box;
		/* Without a max-height the viewport grows with its content and never
		   scrolls inside a height-constrained parent (a flex or grid item).
		   100% resolves against the host: it caps a constrained host, and is
		   ignored (treated as none) when the host's height is auto. */
		height: var(--z-scroll-area-height, auto);
		max-height: var(--z-scroll-area-max-height, 100%);
		max-width: var(--z-scroll-area-max-width, none);
		padding-top: var(--z-scroll-area-pad-top, 0);
		padding-bottom: var(--z-scroll-area-pad-bottom, 0);
		padding-inline-start: var(--z-scroll-area-pad-left, 0);
		padding-inline-end: var(--z-scroll-area-pad-right, 0);
		overflow-x: hidden;
		overflow-y: auto;
	}

	/* Firefox only (no ::-webkit-scrollbar). Chromium must not get scrollbar-width
	   or it falls back to the OS bar with its stepper arrows; it uses the custom
	   ::-webkit-scrollbar rules below instead. */
	@supports not selector(::-webkit-scrollbar) {
		.viewport {
			scrollbar-width: thin;
			scrollbar-color: var(--z-scroll-area-thumb-color, var(--border-default)) transparent;
		}
	}

	:host([direction='horizontal']) .viewport {
		overflow-x: auto;
		overflow-y: hidden;
	}
	:host([direction='both']) .viewport {
		overflow: auto;
	}

	:host([scrollbar='auto']) .viewport {
		scrollbar-width: auto;
	}
	:host([scrollbar='hidden']) .viewport {
		scrollbar-width: none;
	}
	:host([scrollbar='hidden']) .viewport::-webkit-scrollbar {
		display: none;
	}

	:host([overscroll='auto']) .viewport {
		overscroll-behavior: auto;
	}
	:host([overscroll='contain']) .viewport {
		overscroll-behavior: contain;
	}
	:host([overscroll='none']) .viewport {
		overscroll-behavior: none;
	}

	/* WebKit / Chromium */
	.viewport::-webkit-scrollbar {
		width: 8px;
		height: 8px;
	}
	.viewport::-webkit-scrollbar-track {
		background: transparent;
	}
	.viewport::-webkit-scrollbar-thumb {
		background: var(--z-scroll-area-thumb-color, var(--border-default));
		border-radius: var(--radius-full);
	}
	.viewport::-webkit-scrollbar-thumb:hover {
		background: var(--z-scroll-area-thumb-hover-color, var(--border-strong));
	}
	.viewport::-webkit-scrollbar-button {
		display: none;
		width: 0;
		height: 0;
	}
	.viewport::-webkit-scrollbar-corner {
		background: transparent;
	}
`

const getHostStyle = (props: {
	maxHeight?: string
	maxWidth?: string
	height?: string
} & Parameters<typeof paddingVars>[0]): Record<string, string> => {
	const style: Record<string, string> = { ...paddingVars(props, '--z-scroll-area') }
	if (props.height) style['--z-scroll-area-height'] = props.height
	if (props.maxHeight) style['--z-scroll-area-max-height'] = props.maxHeight
	if (props.maxWidth) style['--z-scroll-area-max-width'] = props.maxWidth
	return style
}

// Translate only a plain vertical wheel gesture. Leave trackpads, zoom,
// modified gestures and nested vertical scrollers to the browser.
const scrollOnWheel = (event: WheelEvent) => {
	if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
	const mode = event.deltaMode
	if (event.deltaX || !event.deltaY) return
	const viewport = event.currentTarget as HTMLElement
	if (viewport.scrollWidth <= viewport.clientWidth) return
	for (const node of event.composedPath()) {
		if (node === viewport) break
		if (!(node instanceof HTMLElement) || node.scrollHeight <= node.clientHeight) continue
		if (/^(auto|scroll)$/.test(getComputedStyle(node).overflowY)) return
	}
	const style = getComputedStyle(viewport)
	const unit = mode === WheelEvent.DOM_DELTA_PAGE ? viewport.clientWidth
		: mode === WheelEvent.DOM_DELTA_LINE ? parseFloat(style.lineHeight) || 16 : 1
	const before = viewport.scrollLeft
	const delta = event.deltaY * unit * (style.direction === 'rtl' ? -1 : 1)
	viewport.scrollBy({ left: delta, behavior: 'instant' })
	// At either end let the page continue scrolling.
	if (viewport.scrollLeft !== before) event.preventDefault()
}

export const ZScrollArea = c(
	(props) => (
		<host shadowDom style={getHostStyle(props)}>
			<div
				class="viewport"
				part="base viewport"
				tabindex="0"
				onwheel={props.direction === 'horizontal' && props.isWheelHorizontal ? scrollOnWheel : undefined}
			>
				<slot />
			</div>
		</host>
	),
	{
		props: {
			direction: { type: oneOf('vertical', 'horizontal', 'both'), reflect: true },
			isWheelHorizontal: { type: Boolean, reflect: true },
			maxHeight: String,
			height: String,
			isHidden: { type: Boolean, reflect: true },
			maxWidth: String,
			overscroll: { type: oneOf('auto', 'contain', 'none'), reflect: true },
			scrollbar: { type: oneOf('auto', 'thin', 'hidden'), reflect: true },
			...paddingProps
		},
		styles: [
			baseStyles,
			resetInheritedVars([...padVarNames('--z-scroll-area'), '--z-scroll-area-max-height', '--z-scroll-area-max-width', '--z-scroll-area-height']),
			themedScrollbarStyles,
			styles
		]
	}
)

defineElement('z-scroll-area', ZScrollArea)
