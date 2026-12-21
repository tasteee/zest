import { defineElement } from '../shared/define-element'
import { c, css, event, useEffect, useHost, useRef } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { fnOf, listOf } from '../shared/prop-types'

/*
 * z-virtual-list — production-grade virtualized list & grid container.
 *
 * Features:
 *   - Fixed fast path (`item-height`) and true dynamic measurement (`estimate-size`)
 *     with per-row `ResizeObserver` so expanding accordions, loading images, and
 *     container resizes never overlap or break scroll offsets
 *   - Scroll anchoring when measured heights above the viewport change
 *   - Multi-column virtual grid via `lanes` (e.g. `lanes="3"` with `gap`)
 *   - Horizontal virtualization (`is-horizontal`)
 *   - Stable DOM node reuse via `keyFn` (preserving focus, media playback, inner state)
 *   - Infinite scroll `endreached` event with configurable `end-reached-threshold`
 *   - `empty` slot when `items` is empty, plus `padding-start` / `padding-end`
 *   - Full imperative API: `scrollToIndex(i, alignOrOpts)`, `scrollToOffset(px, behavior)`,
 *     `scrollToTop(behavior)`, `scrollToBottom(behavior)`, `getVisibleRange()`,
 *     `getTotalSize()`, `measure()`
 */

export type VirtualListItemT = any
export type VirtualListRenderFnT = (item: any, index: number) => Node | string | null | undefined
export type VirtualListKeyFnT = (item: any, index: number) => string | number
export type VirtualListAlignT = 'start' | 'center' | 'end' | 'auto'
export type VirtualListScrollOptionsT = {
	align?: VirtualListAlignT
	behavior?: ScrollBehavior
}

const styles = css`
	:host {
		display: block;
		width: 100%;
		overflow: auto;
		position: relative;
		contain: strict;
		height: var(--z-virtual-list-height, 100%);
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		position: relative;
		min-width: 100%;
		min-height: 100%;
		box-sizing: border-box;
		padding: var(--z-virtual-list-padding, 0px);
	}
	.sizer {
		position: relative;
		min-width: 100%;
	}
	.window {
		position: absolute;
		top: 0;
		left: 0;
		will-change: transform;
		box-sizing: border-box;
	}
	.empty {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 100%;
		width: 100%;
	}
	.empty[hidden] {
		display: none;
	}
`

export const ZVirtualList = c(
	(props) => {
		const host = useHost()
		const sizerRef = useRef<HTMLDivElement>()
		const winRef = useRef<HTMLDivElement>()
		const emptyRef = useRef<HTMLDivElement>()

		useEffect(() => {
			const scroller = host.current as HTMLElement
			const win = winRef.current as HTMLElement
			const sizer = sizerRef.current as HTMLElement
			const emptyEl = emptyRef.current as HTMLElement
			if (!win || !sizer) return

			const items: unknown[] = Array.isArray(props.items) ? (props.items as unknown[]) : []
			const n = items.length
			const gap = Math.max(0, Number(props.gap) || 0)
			const lanes = Math.max(1, Math.floor(Number(props.lanes) || 1))
			const overscan = Math.max(0, Math.floor(props.overscan ?? 4))
			const horizontal = Boolean(props.isHorizontal)
			const padStart = Math.max(0, Number(props.paddingStart) || 0)
			const padEnd = Math.max(0, Number(props.paddingEnd) || 0)
			const endThreshold = Math.max(0, Math.floor(props.endReachedThreshold ?? 5))
			const render = props.renderItem as VirtualListRenderFnT | undefined
			const keyFn = props.keyFn as VirtualListKeyFnT | undefined

			if (emptyEl) emptyEl.hidden = n > 0
			sizer.hidden = n === 0

			// Row count (when lanes > 1, each virtual row holds up to `lanes` items).
			const rowCount = Math.ceil(n / lanes)

			// Dynamic sizing activates when `estimateSize` is set and `itemHeight` is not.
			const fixedH = props.itemHeight && props.itemHeight > 0 ? Number(props.itemHeight) : undefined
			const dynamic = !fixedH && props.estimateSize != null && Number(props.estimateSize) > 0
			const estimate = (props.estimateSize && Number(props.estimateSize) > 0 ? Number(props.estimateSize) : fixedH) || 40
			const fixedStride = (fixedH || 40) + gap

			win.style.width = horizontal ? 'auto' : '100%'
			win.style.height = horizontal ? '100%' : 'auto'
			win.style.display = lanes > 1 ? 'grid' : horizontal ? 'flex' : 'block'
			if (lanes > 1) {
				if (horizontal) {
					win.style.gridAutoFlow = 'column'
					win.style.gridTemplateRows = `repeat(${lanes}, minmax(0, 1fr))`
					win.style.gridTemplateColumns = ''
				} else {
					win.style.gridTemplateColumns = `repeat(${lanes}, minmax(0, 1fr))`
					win.style.gridTemplateRows = ''
					win.style.gridAutoFlow = ''
				}
				win.style.gap = `${gap}px`
			} else {
				win.style.gridTemplateColumns = ''
				win.style.gridTemplateRows = ''
				win.style.gridAutoFlow = ''
				win.style.gap = horizontal ? `${gap}px` : ''
			}

			const sizeOf = (el: HTMLElement) => (horizontal ? el.offsetWidth : el.offsetHeight)
			const setSizerExtent = (px: number) => {
				if (horizontal) {
					sizer.style.width = `${Math.max(0, px)}px`
					sizer.style.height = '100%'
				} else {
					sizer.style.height = `${Math.max(0, px)}px`
					sizer.style.width = ''
				}
			}
			const translate = (px: number) => {
				win.style.transform = horizontal ? `translateX(${px}px)` : `translateY(${px}px)`
			}

			// Dynamic measurement cache (indexed by virtual row 0..rowCount-1)
			const measured: number[] = new Array(rowCount).fill(-1)
			const offset: number[] = new Array(rowCount + 1)
			const rowSizeAt = (row: number) => (measured[row] >= 0 ? measured[row] : estimate) + gap
			const rebuildFrom = (from: number) => {
				if (from <= 0) offset[0] = padStart
				for (let r = Math.max(0, from); r < rowCount; r++) {
					offset[r + 1] = offset[r] + rowSizeAt(r)
				}
			}
			const totalExtent = () => {
				if (rowCount === 0) return padStart + padEnd
				const content = dynamic ? offset[rowCount] - gap : padStart + rowCount * fixedStride - gap
				return content + padEnd
			}
			if (dynamic) rebuildFrom(0)
			setSizerExtent(totalExtent())

			const findStartRow = (scroll: number) => {
				let lo = 0
				let hi = rowCount
				while (lo < hi) {
					const mid = (lo + hi + 1) >> 1
					if (offset[mid] <= scroll) lo = mid
					else hi = mid - 1
				}
				return Math.min(lo, Math.max(0, rowCount - 1))
			}

			// Keyed DOM node reuse cache
			const wrapByKey = new Map<string, HTMLElement>()
			const wrapToRow = new WeakMap<Element, number>()

			let lastStartRow = -1
			let lastEndRow = -1
			let lastStartItem = -1
			let lastEndItem = -1
			let firedEndForTotal = -1

			// Per-row ResizeObserver for dynamic mode (handles async images, expanding rows, etc.)
			const rowResizeObserver =
				dynamic && typeof ResizeObserver !== 'undefined'
					? new ResizeObserver((entries) => {
							let firstChanged = Infinity
							let scrollDelta = 0
							const scrollPos = horizontal ? scroller.scrollLeft : scroller.scrollTop

							for (const entry of entries) {
								const el = entry.target as HTMLElement
								const row = wrapToRow.get(el)
								if (row === undefined || row < 0 || row >= rowCount) continue
								const nextSize = sizeOf(el)
								if (nextSize <= 0) continue

								// For multi-lane rows, take the max across mounted items in the row.
								const prevSize = measured[row] >= 0 ? measured[row] : estimate
								if (Math.abs(nextSize - prevSize) > 0.5) {
									if (offset[row] < scrollPos) {
										scrollDelta += nextSize - prevSize
									}
									measured[row] = nextSize
									if (row < firstChanged) firstChanged = row
								}
							}

							if (firstChanged !== Infinity) {
								rebuildFrom(firstChanged)
								setSizerExtent(totalExtent())
								if (lastStartRow >= 0) translate(offset[lastStartRow])
								if (Math.abs(scrollDelta) > 0.5) {
									scroller[horizontal ? 'scrollLeft' : 'scrollTop'] = Math.max(0, scrollPos + scrollDelta)
								}
							}
						})
					: null

			const renderWindow = (force = false) => {
				if (n === 0) {
					win.replaceChildren()
					lastStartRow = lastEndRow = lastStartItem = lastEndItem = 0
					return
				}

				const vp = horizontal ? scroller.clientWidth : scroller.clientHeight
				const scroll = horizontal ? scroller.scrollLeft : scroller.scrollTop

				let startRow: number
				let endRow: number
				if (dynamic) {
					startRow = Math.max(0, findStartRow(scroll) - overscan)
					endRow = startRow
					const bottom = scroll + vp
					while (endRow < rowCount && offset[endRow] < bottom) endRow++
					endRow = Math.min(rowCount, endRow + overscan)
				} else {
					const relScroll = Math.max(0, scroll - padStart)
					startRow = Math.max(0, Math.floor(relScroll / fixedStride) - overscan)
					endRow = Math.min(rowCount, startRow + Math.ceil(vp / fixedStride) + overscan * 2 + 1)
				}

				if (!force && startRow === lastStartRow && endRow === lastEndRow) return
				lastStartRow = startRow
				lastEndRow = endRow

				const startItem = startRow * lanes
				const endItem = Math.min(n, endRow * lanes)
				lastStartItem = startItem
				lastEndItem = endItem

				translate(dynamic ? offset[startRow] : padStart + startRow * fixedStride)

				rowResizeObserver?.disconnect()

				const frag = document.createDocumentFragment()
				const nextWrapByKey = new Map<string, HTMLElement>()
				const rowWraps: { row: number; el: HTMLElement }[] = []

				for (let i = startItem; i < endItem; i++) {
					const row = Math.floor(i / lanes)
					const item = items[i]
					const key = keyFn ? String(keyFn(item, i)) : undefined
					const reused = key ? wrapByKey.get(key) : undefined
					const wrap = reused ?? document.createElement('div')

					if (!reused) {
						wrap.setAttribute('part', 'item')
						wrap.setAttribute('role', 'listitem')
						const out = render ? render(item, i) : null
						if (typeof out === 'string') wrap.innerHTML = out
						else if (out instanceof Node) wrap.appendChild(out)
					}

					wrap.setAttribute('aria-setsize', String(n))
					wrap.setAttribute('aria-posinset', String(i + 1))
					wrap.dataset.index = String(i)

					if (lanes === 1) {
						if (dynamic) {
							wrap.style.height = ''
							wrap.style.width = ''
							if (gap && !horizontal) wrap.style.marginBottom = i < n - 1 ? `${gap}px` : ''
							else wrap.style.marginBottom = ''
						} else {
							wrap.style[horizontal ? 'width' : 'height'] = `${fixedH || 40}px`
							wrap.style.flexShrink = horizontal ? '0' : ''
							if (gap && !horizontal) wrap.style.marginBottom = i < n - 1 ? `${gap}px` : ''
							else wrap.style.marginBottom = ''
						}
					} else {
						wrap.style.marginBottom = ''
						wrap.style[horizontal ? 'width' : 'height'] = dynamic ? '' : `${fixedH || 40}px`
					}

					frag.appendChild(wrap)
					rowWraps.push({ row, el: wrap })
					wrapToRow.set(wrap, row)
					if (key) nextWrapByKey.set(key, wrap)
				}

				win.replaceChildren(frag)
				wrapByKey.clear()
				nextWrapByKey.forEach((w, k) => wrapByKey.set(k, w))

				// Immediate measurement pass + attach ResizeObserver in dynamic mode.
				if (dynamic && rowWraps.length) {
					const maxByRow = new Map<number, number>()
					for (const { row, el } of rowWraps) {
						const sz = sizeOf(el)
						if (sz > 0) {
							const prev = maxByRow.get(row) ?? 0
							if (sz > prev) maxByRow.set(row, sz)
						}
						rowResizeObserver?.observe(el)
					}

					let firstChanged = Infinity
					for (const [row, sz] of maxByRow) {
						if (Math.abs(measured[row] - sz) > 0.5) {
							measured[row] = sz
							if (row < firstChanged) firstChanged = row
						}
					}
					if (firstChanged !== Infinity) {
						rebuildFrom(firstChanged)
						setSizerExtent(totalExtent())
						translate(offset[startRow])
					}
				}

				props.visiblerangechange({ start: startItem, end: endItem })

				if (n > 0 && endItem >= n - endThreshold && firedEndForTotal !== n) {
					firedEndForTotal = n
					props.endreached({ index: endItem - 1, total: n })
				}
			}

			renderWindow(true)

			let rafId = 0
			const onScroll = () => {
				if (rafId) return
				rafId = requestAnimationFrame(() => {
					rafId = 0
					renderWindow()
				})
			}
			scroller.addEventListener('scroll', onScroll, { passive: true })

			const ro =
				typeof ResizeObserver !== 'undefined'
					? new ResizeObserver(() => {
							renderWindow(true)
						})
					: null
			ro?.observe(scroller)

			// ── Imperative API ──────────────────────────────────────────────────
			const rowOfIndex = (index: number) => Math.max(0, Math.min(rowCount - 1, Math.floor(index / lanes)))
			const posOfRow = (row: number) => (dynamic ? offset[row] : padStart + row * fixedStride)
			const sizeOfRow = (row: number) => (dynamic ? rowSizeAt(row) - gap : fixedH || 40)

			const scrollToOffset = (px: number, behavior: ScrollBehavior = 'auto') => {
				const clamped = Math.max(0, px)
				if (typeof scroller.scrollTo === 'function') {
					scroller.scrollTo({ [horizontal ? 'left' : 'top']: clamped, behavior })
				} else {
					scroller[horizontal ? 'scrollLeft' : 'scrollTop'] = clamped
				}
			}

			const api = scroller as any
			api.scrollToIndex = (index: number, alignOrOpts: VirtualListAlignT | VirtualListScrollOptionsT = 'start') => {
				if (n === 0) return
				const align: VirtualListAlignT = typeof alignOrOpts === 'string' ? alignOrOpts : (alignOrOpts.align ?? 'start')
				const behavior: ScrollBehavior = typeof alignOrOpts === 'string' ? 'auto' : (alignOrOpts.behavior ?? 'auto')
				const row = rowOfIndex(index)
				const pos = posOfRow(row)
				const sz = sizeOfRow(row)
				const vp = horizontal ? scroller.clientWidth : scroller.clientHeight
				const cur = horizontal ? scroller.scrollLeft : scroller.scrollTop

				let target = pos
				if (align === 'center') target = pos - vp / 2 + sz / 2
				else if (align === 'end') target = pos - vp + sz
				else if (align === 'auto') {
					if (pos >= cur && pos + sz <= cur + vp) return
					target = pos < cur ? pos : pos - vp + sz
				}
				scrollToOffset(target, behavior)
			}
			api.scrollToOffset = scrollToOffset
			api.scrollToTop = (behavior: ScrollBehavior = 'auto') => scrollToOffset(0, behavior)
			api.scrollToBottom = (behavior: ScrollBehavior = 'auto') =>
				scrollToOffset(Math.max(horizontal ? scroller.scrollWidth : scroller.scrollHeight, totalExtent()), behavior)
			api.getVisibleRange = () => ({ start: Math.max(0, lastStartItem), end: Math.max(0, lastEndItem) })
			api.getTotalSize = () => totalExtent()
			api.measure = () => {
				if (dynamic) {
					measured.fill(-1)
					rebuildFrom(0)
					setSizerExtent(totalExtent())
				}
				renderWindow(true)
			}

			return () => {
				if (rafId) cancelAnimationFrame(rafId)
				scroller.removeEventListener('scroll', onScroll)
				ro?.disconnect()
				rowResizeObserver?.disconnect()
			}
		}, [
			props.items,
			props.itemHeight,
			props.estimateSize,
			props.gap,
			props.lanes,
			props.overscan,
			props.isHorizontal,
			props.paddingStart,
			props.paddingEnd,
			props.endReachedThreshold,
			props.renderItem,
			props.keyFn
		])

		return (
			<host shadowDom>
				<div class="base" part="base">
					<div class="sizer" part="viewport" ref={sizerRef}>
						<div class="window" part="content" role="list" ref={winRef} staticNode />
					</div>
					<div class="empty" part="empty" ref={emptyRef} hidden>
						<slot name="empty" />
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			items: { type: listOf<VirtualListItemT>() },
			itemHeight: { type: Number, reflect: true },
			estimateSize: { type: Number, reflect: true },
			overscan: { type: Number, reflect: true, value: () => 4 },
			lanes: { type: Number, reflect: true, value: () => 1 },
			gap: { type: Number, reflect: true, value: () => 0 },
			paddingStart: { type: Number, reflect: true, value: () => 0 },
			paddingEnd: { type: Number, reflect: true, value: () => 0 },
			endReachedThreshold: { type: Number, reflect: true, value: () => 5 },
			isHorizontal: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			renderItem: { type: fnOf<VirtualListRenderFnT>() },
			keyFn: { type: fnOf<VirtualListKeyFnT>() },
			visiblerangechange: event<{ start: number; end: number }>({
				bubbles: true,
				composed: true
			}),
			endreached: event<{ index: number; total: number }>({
				bubbles: true,
				composed: true
			})
		},
		styles: [themedScrollbarStyles, styles]
	}
)

defineElement('z-virtual-list', ZVirtualList)
