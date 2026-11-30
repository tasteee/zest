import { oneOf } from './prop-types'
/*
 * Shared overlay positioning + lifecycle helpers, used by every floating
 * z component (z-popover, z-tooltip, z-hover-card, and the dialog family).
 * The goal is one consistent anchoring strategy so all overlays flip, shift,
 * and reposition identically, the floating counterpart to the shared
 * box-schema / toggle-styles modules.
 *
 * Strategy:
 *  - Top layer is delegated to the platform: floating panels use the Popover
 *    API ([popover]) and modal surfaces use <dialog>.showModal(). That gives
 *    us free stacking-context escape, light-dismiss, Esc handling, and (for
 *    dialogs) focus trapping without re-implementing any of it.
 *  - Anchored positioning is done in JS here (computePosition + autoUpdate),
 *    because the CSS Anchor API isn't broadly available yet. The math mirrors
 *    a tiny subset of Floating UI: place on a side, align on the cross axis,
 *    flip when the preferred side overflows, then shift to stay on screen.
 */

import { runEnter, runExit, cancelExit } from './presence'

export type Side = 'top' | 'bottom' | 'left' | 'right'
export type Align = 'start' | 'center' | 'end'
export type Placement = Side | `${Side}-${Align}`

/**
 * A positionable thing that isn't a real DOM element, a selection Range's
 * rect, a table cell's last-known bounds, etc. Anywhere an Element is accepted
 * below, a VirtualAnchorT works too, since only getBoundingClientRect is used.
 */
export interface VirtualAnchorT {
	getBoundingClientRect(): DOMRect
}
export type AnchorT = Element | VirtualAnchorT

/** Wrap a plain {x,y,width,height} (e.g. from Selection.getRangeAt(0).getBoundingClientRect())
 *  as a VirtualAnchorT so it can be passed straight into computePosition/autoUpdate. */
export const rectAnchor = (rect: { x: number; y: number; width: number; height: number }): VirtualAnchorT => ({
	getBoundingClientRect: () => new DOMRect(rect.x, rect.y, rect.width, rect.height)
})

/**
 * Atomico's `{ type: Object }` prop validator requires the value's internal
 * tag to be the literal `[object Object]` (see atomico/src/element/set-prototype.js
 * filterValue), it throws for anything else, including DOMRect instances and
 * functions. anchorRect props across the text-editor family are routinely set
 * from `Element.getBoundingClientRect()`/`Range.getBoundingClientRect()`
 * (a DOMRect), and z-mention-popover's `source` prop holds a function, so
 * neither can use `{ type: Object }`. Use this (Atomico's own `Any`/no-op
 * validator, `null`) for any prop that must accept an arbitrary value as-is.
 */
export const AnyProp = null

export interface PositionOptions {
	placement?: Placement
	/** gap in px between the anchor edge and the floating element */
	offset?: number
	/** min distance in px the floating element keeps from the viewport edges */
	padding?: number
}

export interface PositionResult {
	x: number
	y: number
	side: Side
	placement: Placement
	/** set only when the panel is taller than the room left on screen */
	maxHeight?: number
}

const OPPOSITE: Record<Side, Side> = {
	top: 'bottom',
	bottom: 'top',
	left: 'right',
	right: 'left'
}

const parsePlacement = (placement: Placement): { side: Side; align: Align } => {
	const [requestedSide, requestedAlign] = String(placement).split('-')
	const side: Side = ['top', 'bottom', 'left', 'right'].includes(requestedSide) ? requestedSide as Side : 'bottom'
	const align: Align = requestedAlign === 'start' || requestedAlign === 'end' ? requestedAlign : 'center'
	return { side, align }
}

/** Coordinate of the floating box for a given side, before cross-axis alignment. */
const coordsForSide = (side: Side, anchor: DOMRect, fw: number, fh: number, offset: number) => {
	switch (side) {
		case 'top':
			return { x: anchor.left, y: anchor.top - fh - offset }
		case 'bottom':
			return { x: anchor.left, y: anchor.bottom + offset }
		case 'left':
			return { x: anchor.left - fw - offset, y: anchor.top }
		case 'right':
			return { x: anchor.right + offset, y: anchor.top }
	}
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max))

export const computePosition = (anchor: AnchorT, floating: HTMLElement, opts: PositionOptions = {}): PositionResult => {
	const { placement = 'bottom', offset = 8, padding = 8 } = opts
	const { side: prefSide, align } = parsePlacement(placement)

	// drop the cap from the previous pass so we measure the natural height
	floating.style.maxHeight = ''
	const a = anchor.getBoundingClientRect()
	const fw = floating.offsetWidth
	const fh = floating.offsetHeight
	const vw = document.documentElement.clientWidth
	const vh = document.documentElement.clientHeight

	// flip to the opposite side when the preferred side has no room but the
	// opposite one does.
	let side = prefSide
	const fits = (s: Side): boolean => {
		const { x, y } = coordsForSide(s, a, fw, fh, offset)
		if (s === 'top') return y >= padding
		if (s === 'bottom') return y + fh <= vh - padding
		if (s === 'left') return x >= padding
		return x + fw <= vw - padding
	}
	if (!fits(prefSide) && fits(OPPOSITE[prefSide])) side = OPPOSITE[prefSide]

	// room left on screen for the panel's height on a given side
	const roomFor = (s: Side): number => {
		if (s === 'bottom') return vh - a.bottom - offset - padding
		if (s === 'top') return a.top - offset - padding
		return vh - padding * 2
	}

	// neither vertical side fits it whole: take the roomier one
	const isVertical = prefSide === 'top' || prefSide === 'bottom'
	const doesNeitherFit = !fits(prefSide) && !fits(OPPOSITE[prefSide])
	if (isVertical && doesNeitherFit) side = roomFor(prefSide) >= roomFor(OPPOSITE[prefSide]) ? prefSide : OPPOSITE[prefSide]

	// cap the height to the room, so it can never run off screen
	const room = Math.max(roomFor(side), 0)
	const isTooTall = fh > room
	const height = isTooTall ? room : fh
	const maxHeight = isTooTall ? Math.floor(room) : undefined

	let { x, y } = coordsForSide(side, a, fw, height, offset)

	// cross-axis alignment
	if (side === 'top' || side === 'bottom') {
		if (align === 'center') x = a.left + (a.width - fw) / 2
		else if (align === 'end') x = a.right - fw
	} else {
		if (align === 'center') y = a.top + (a.height - height) / 2
		else if (align === 'end') y = a.bottom - height
	}

	// shift along the cross axis to keep the panel within the viewport
	if (side === 'top' || side === 'bottom') x = clamp(x, padding, Math.max(padding, vw - fw - padding))
	else y = clamp(y, padding, Math.max(padding, vh - height - padding))

	return {
		x: Math.round(x),
		y: Math.round(y),
		side,
		placement: align === 'center' ? side : (`${side}-${align}` as Placement),
		maxHeight
	}
}

// panels already wired by containScroll, so we attach once
const containedPanels = new WeakSet<HTMLElement>()

/** Can anything between the event target and the panel scroll this way? */
const canScrollInside = (event: WheelEvent, panel: HTMLElement): boolean => {
	const path = event.composedPath()
	for (const node of path) {
		if (node === panel.parentNode) return false
		if (!(node instanceof HTMLElement)) continue
		const style = getComputedStyle(node)
		const isScrollable = /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight
		if (!isScrollable) continue
		const isScrollingUp = event.deltaY < 0
		const canScrollUp = node.scrollTop > 0
		const canScrollDown = node.scrollTop + node.clientHeight < node.scrollHeight - 1
		const canScroll = isScrollingUp ? canScrollUp : canScrollDown
		if (canScroll) return true
	}
	return false
}

/**
 * A wheel over an open overlay never scrolls the page behind it. The panel
 * scrolls itself when it can; at either end (or when it has nothing to scroll)
 * the wheel is swallowed instead of chaining to the document.
 */
export const containScroll = (panel: HTMLElement): void => {
	if (containedPanels.has(panel)) return
	containedPanels.add(panel)
	panel.style.overscrollBehavior = 'contain'
	panel.addEventListener(
		'wheel',
		(event) => {
			if (event.ctrlKey) return
			if (canScrollInside(event, panel)) return
			event.preventDefault()
		},
		{ passive: false }
	)
}

/**
 * Keep `update` in sync while the overlay is open: reposition on scroll
 * (capture, so nested scrollers count), resize, and any size change of the
 * anchor or floating element. Returns a teardown to call when it closes.
 */
export const autoUpdate = (anchor: AnchorT, floating: HTMLElement, update: () => void): (() => void) => {
	update()
	const onChange = () => update()
	window.addEventListener('scroll', onChange, true)
	window.addEventListener('resize', onChange)

	let previousBounds = anchor.getBoundingClientRect()
	let animationFrame = 0
	const checkAnchorPosition = () => {
		const currentBounds = anchor.getBoundingClientRect()
		const hasMoved = currentBounds.left !== previousBounds.left || currentBounds.top !== previousBounds.top
		const hasResized = currentBounds.width !== previousBounds.width || currentBounds.height !== previousBounds.height
		previousBounds = currentBounds
		if (hasMoved || hasResized) update()
		animationFrame = requestAnimationFrame(checkAnchorPosition)
	}
	animationFrame = requestAnimationFrame(checkAnchorPosition)

	let ro: ResizeObserver | undefined
	if (typeof ResizeObserver !== 'undefined') {
		ro = new ResizeObserver(onChange)
		// a virtual anchor (rectAnchor) has no real box to observe, only the
		// floating element's own size changes matter for it.
		if (anchor instanceof Element) ro.observe(anchor)
		ro.observe(floating)
	}

	return () => {
		window.removeEventListener('scroll', onChange, true)
		window.removeEventListener('resize', onChange)
		cancelAnimationFrame(animationFrame)
		ro?.disconnect()
	}
}

const isPopoverOpen = (el: HTMLElement): boolean => {
	try {
		return el.matches(':popover-open')
	} catch {
		return false
	}
}

/**
 * Guarded Popover API toggles: showPopover/hidePopover throw if the element is
 * detached or already in the requested state (especially across Safari/Firefox
 * mid-exit unmounts). Centralize those guards here.
 */
export const showFloating = (el: HTMLElement): void => {
	if (!el.isConnected || typeof el.showPopover !== 'function') return
	cancelExit(el)
	if (!isPopoverOpen(el)) {
		delete el.dataset.state
		el.showPopover()
	}
	// wait a frame so the caller's first applyPosition (and data-side) lands
	// before the entrance starts, the travel direction depends on the side.
	requestAnimationFrame(() => {
		if (el.isConnected && isPopoverOpen(el) && el.dataset.state !== 'closing') runEnter(el)
	})
}
/** Transition out (shared/presence.ts), then leave the top layer. */
export const hideFloating = (el: HTMLElement): void => {
	if (!isPopoverOpen(el) || typeof el.hidePopover !== 'function') return
	runExit(el, () => {
		if (el.isConnected && isPopoverOpen(el)) el.hidePopover()
	})
}

/** Apply a PositionResult to a fixed-positioned floating element. */
export const applyPosition = (floating: HTMLElement, pos: PositionResult): void => {
	floating.style.left = `${pos.x}px`
	floating.style.top = `${pos.y}px`
	floating.dataset.side = pos.side
	containScroll(floating)

	const isClamped = pos.maxHeight !== undefined
	floating.style.maxHeight = isClamped ? `${pos.maxHeight}px` : ''
	floating.style.overflowY = isClamped ? 'auto' : ''
}

/**
 * Point an arrow at the anchor's centre along whichever edge the panel ended
 * up on. Writes `--arrow-x` / `--arrow-y` in the floating element's own
 * coordinates; the component's CSS reads whichever one its current side uses,
 * so the two never have to agree about which axis is live.
 *
 * The result stops `arrowSize` short of both ends, because a panel that has
 * been shifted along its cross axis can leave the anchor's centre outside the
 * panel entirely — unclamped, the arrow walks off the corner.
 */
export const applyArrowPosition = (
	floating: HTMLElement,
	anchor: AnchorT,
	position: PositionResult,
	arrowSize: number
): void => {
	const anchorRect = anchor.getBoundingClientRect()
	const isVerticalSide = position.side === 'top' || position.side === 'bottom'

	const anchorCenter = isVerticalSide ? anchorRect.left + anchorRect.width / 2 : anchorRect.top + anchorRect.height / 2
	const floatingStart = isVerticalSide ? position.x : position.y
	const floatingExtent = isVerticalSide ? floating.offsetWidth : floating.offsetHeight

	const furthest = Math.max(arrowSize, floatingExtent - arrowSize)
	const offset = clamp(anchorCenter - floatingStart, arrowSize, furthest)

	floating.style.setProperty(isVerticalSide ? '--arrow-x' : '--arrow-y', `${Math.round(offset)}px`)
}

/** Shared prop surface for anchored overlays (placement / offset / tone). */
export const overlayPositionProps = {
	placement: {
		type: oneOf(
			'top', 'bottom', 'left', 'right',
			'top-start', 'top-center', 'top-end', 'bottom-start', 'bottom-center', 'bottom-end',
			'left-start', 'left-center', 'left-end', 'right-start', 'right-center', 'right-end'
		),
		reflect: true
	},
	offset: { type: Number },
	tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
	isHidden: { type: Boolean, reflect: true }
}
