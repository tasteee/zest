import { defineElement } from '../shared/define-element'
import { c, css, event, useEffect, useHost, useRef } from 'atomico'
import { objectOf } from '../shared/prop-types'

/*
 * z-resizable-panels — production-grade resizable split-pane layout coordinator.
 *
 * Features:
 *   - Horizontal or vertical (`is-vertical`) split panes with arbitrary nesting
 *   - `%` and `px` constraints (`default-size`, `min-size`, `max-size`, `collapsed-size`, `collapse-threshold`)
 *   - Cumulative-delta drag engine with multi-panel push/pull redistribution and
 *     crisp hysteresis-based collapse/expand snapping
 *   - Live `ResizeObserver` constraint enforcement for `px`-constrained panes
 *   - Dynamic / conditional panels with `order` and `panel-id` layout preservation
 *   - Persistent layouts via `auto-save-id` + pluggable `storage` (safe `localStorage` default)
 *   - Full WAI-ARIA Window Splitter keyboard navigation, double-click collapse/reset, and RTL support
 */

export type PanelStorageT = {
	getItem: (key: string) => string | null
	setItem: (key: string, value: string) => void
	removeItem?: (key: string) => void
}

export type PanelHandleAriaT = {
	isVertical: boolean
	isDisabled: boolean
	valueNow: number
	valueMin: number
	valueMax: number
	controlsId?: string
}

export type PanelGroupEngineT = {
	isVertical: () => boolean
	isDisabled: () => boolean
	isRtl: () => boolean
	extent: () => number
	keyboardStep: () => number
	panelIndex: (panel: Element) => number
	panelIndexOfHandle: (handle: Element) => number
	startDrag: (handleIndex: number) => void
	dragTo: (handleIndex: number, totalDeltaPx: number) => void
	endDrag: (handleIndex: number) => void
	stepResize: (handleIndex: number, deltaPct: number) => void
	collapseToMin: (handleIndex: number) => void
	expandToMax: (handleIndex: number) => void
	handleDoubleClick: (handleIndex: number) => void
	collapsePanel: (panelIndex: number) => void
	expandPanel: (panelIndex: number) => void
	togglePanel: (panelIndex: number) => void
	resizePanel: (panelIndex: number, size: number | string) => void
	getPanelSize: (panelIndex: number) => number
	getPanelPixelSize: (panelIndex: number) => number
	isPanelCollapsed: (panelIndex: number) => boolean
	getHandleAria: (handle: Element) => PanelHandleAriaT
}

export const PANEL_GROUP_ENGINE = Symbol.for('zest/panel-group-engine')

type PanelConstraintsT = {
	defaultPct: number | null
	min: number
	max: number
	collapsible: boolean
	collapsed: number
	threshold: number
	defaultCollapsed: boolean
}

type SavedLayoutT = {
	sizes: number[]
	collapsed: boolean[]
}

const EPSILON = 0.001

const styles = css`
	:host {
		display: flex;
		width: 100%;
		height: 100%;
		overflow: hidden;
		gap: var(--z-resizable-panels-gap, 0px);
	}
	:host([is-hidden]) {
		display: none;
	}
	:host([is-vertical]) {
		flex-direction: column;
	}
	.base {
		display: contents;
	}
	::slotted(z-panel) {
		overflow: hidden;
		min-width: 0;
		min-height: 0;
	}
`

const parseSizeToPct = (raw: string | null, groupPx: number, fallback: number): number => {
	if (!raw) return fallback
	const trimmed = raw.trim()
	if (!trimmed) return fallback
	if (trimmed.endsWith('%')) {
		const n = parseFloat(trimmed)
		return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : fallback
	}
	if (trimmed.endsWith('px')) {
		const px = parseFloat(trimmed)
		if (!Number.isFinite(px)) return fallback
		return groupPx > 0 ? Math.max(0, Math.min(100, (px / groupPx) * 100)) : fallback
	}
	const n = parseFloat(trimmed)
	return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : fallback
}

const getSafeLocalStorage = (): PanelStorageT | null => {
	try {
		if (typeof window !== 'undefined' && window.localStorage) {
			return window.localStorage
		}
	} catch {
		// Private browsing / sandboxed iframes can throw on localStorage access.
	}
	return null
}

const readStorage = (storage: PanelStorageT | null, key: string): SavedLayoutT | null => {
	if (!storage) return null
	try {
		const raw = storage.getItem(key)
		if (!raw) return null
		const parsed = JSON.parse(raw)
		if (Array.isArray(parsed) && parsed.every((n) => typeof n === 'number' && Number.isFinite(n))) {
			return { sizes: parsed, collapsed: parsed.map(() => false) }
		}
		if (
			parsed &&
			Array.isArray(parsed.sizes) &&
			parsed.sizes.every((n: unknown) => typeof n === 'number' && Number.isFinite(n))
		) {
			return {
				sizes: parsed.sizes,
				collapsed: Array.isArray(parsed.collapsed)
					? parsed.collapsed.map(Boolean)
					: parsed.sizes.map(() => false)
			}
		}
	} catch {
		// Ignore corrupted or inaccessible storage.
	}
	return null
}

const writeStorage = (storage: PanelStorageT | null, key: string, value: SavedLayoutT): void => {
	if (!storage) return
	try {
		storage.setItem(key, JSON.stringify(value))
	} catch {
		// Ignore quota or security errors.
	}
}

const removeStorage = (storage: PanelStorageT | null, key: string): void => {
	if (!storage) return
	try {
		storage.removeItem?.(key)
	} catch {
		// Ignore security errors.
	}
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

export const ZResizablePanels = c(
	(props) => {
		const host = useHost()
		const state = useRef({
			layout: [] as number[],
			collapsed: [] as boolean[],
			sizeOf: new WeakMap<Element, number>(),
			collapsedOf: new WeakMap<Element, boolean>(),
			expandedOf: new WeakMap<Element, number>(),
			initedSignature: '',
			dragStartLayout: null as number[] | null,
			dragStartCollapsed: null as boolean[] | null
		}).current!

		const getEl = () => host.current as HTMLElement
		const isVertical = Boolean(props.isVertical)
		const getIsRtl = () => !isVertical && getComputedStyle(getEl()).direction === 'rtl'
		const getStorage = (): PanelStorageT | null => (props.storage as PanelStorageT | undefined) ?? getSafeLocalStorage()

		const getPanels = (): HTMLElement[] => {
			const list = [...getEl().querySelectorAll(':scope > z-panel')] as HTMLElement[]
			const hasOrder = list.some((p) => p.hasAttribute('order'))
			if (!hasOrder) return list
			return list
				.map((panel, domIndex) => ({
					panel,
					domIndex,
					order: panel.hasAttribute('order') ? Number(panel.getAttribute('order')) : domIndex
				}))
				.sort((a, b) => (a.order !== b.order ? a.order - b.order : a.domIndex - b.domIndex))
				.map((entry) => entry.panel)
		}

		const getHandles = (): HTMLElement[] =>
			[...getEl().querySelectorAll(':scope > z-panel-handle')] as HTMLElement[]

		const getHandleExtent = (): number =>
			getHandles().reduce((sum, handle) => sum + (isVertical ? handle.offsetHeight : handle.offsetWidth), 0)

		const getExtent = (): number => {
			const el = getEl()
			const raw = isVertical ? el.clientHeight : el.clientWidth
			const usable = raw - getHandleExtent()
			return usable > 0 ? usable : raw
		}

		const getPanelSignature = (ps: HTMLElement[]): string =>
			ps.map((p, i) => p.getAttribute('panel-id') || p.id || `#${i}`).join('|')

		const getSaveKey = (ps: HTMLElement[]): string | null =>
			props.autoSaveId ? `z-panels:${props.autoSaveId}:${getPanelSignature(ps)}` : null

		const getConstraints = (panel: HTMLElement, groupPx: number): PanelConstraintsT => {
			const hasDefault = panel.hasAttribute('default-size')
			const min = parseSizeToPct(panel.getAttribute('min-size'), groupPx, 0)
			const max = Math.max(min, parseSizeToPct(panel.getAttribute('max-size'), groupPx, 100))
			const collapsible = panel.hasAttribute('is-collapsible')
			const collapsed = Math.min(min, parseSizeToPct(panel.getAttribute('collapsed-size'), groupPx, 0))
			const defaultThreshold = collapsible ? collapsed + (min - collapsed) * 0.5 : min
			const threshold = panel.hasAttribute('collapse-threshold')
				? parseSizeToPct(panel.getAttribute('collapse-threshold'), groupPx, defaultThreshold)
				: defaultThreshold
			return {
				defaultPct: hasDefault ? parseSizeToPct(panel.getAttribute('default-size'), groupPx, 0) : null,
				min,
				max,
				collapsible,
				collapsed,
				threshold,
				defaultCollapsed: collapsible && panel.hasAttribute('is-default-collapsed')
			}
		}

		const syncHandles = (ps: HTMLElement[], groupPx: number) => {
			const handles = getHandles()
			for (const handle of handles) {
				const idx = engine.panelIndexOfHandle(handle)
				const panel = ps[idx]
				const c0 = panel ? getConstraints(panel, groupPx) : null
				const aria: PanelHandleAriaT = {
					isVertical,
					isDisabled: Boolean(props.isDisabled),
					valueNow: Math.round(state.layout[idx] ?? 0),
					valueMin: Math.round(c0 ? (c0.collapsible ? c0.collapsed : c0.min) : 0),
					valueMax: Math.round(c0 ? c0.max : 100),
					controlsId: panel?.id || undefined
				}
				;(handle as any).__syncFromGroup?.(aria)
			}
		}

		const applyLayout = (emitEvents = true, persist = true) => {
			const ps = getPanels()
			const groupPx = getExtent()
			if (!ps.length) return

			// Normalize sum to 100% cleanly.
			const sum = state.layout.reduce((acc, v) => acc + v, 0)
			if (sum > EPSILON && Math.abs(sum - 100) > EPSILON) {
				state.layout = state.layout.map((v) => (v / sum) * 100)
			}

			ps.forEach((panel, i) => {
				const pct = state.layout[i] ?? 0
				const prevPct = state.sizeOf.get(panel)
				const isCol = Boolean(state.collapsed[i])
				const prevCol = Boolean(state.collapsedOf.get(panel))

				panel.style.flex = `1 1 0%`
				panel.style.flexGrow = String(pct)
				panel.style.flexShrink = '1'
				panel.style.flexBasis = '0%'
				if (panel.hasAttribute('order')) {
					panel.style.order = panel.getAttribute('order') || ''
				}

				state.sizeOf.set(panel, pct)
				state.collapsedOf.set(panel, isCol)
				;(panel as any).__syncCollapsed?.(isCol)

				if (emitEvents) {
					if (prevPct !== undefined && Math.abs(prevPct - pct) > EPSILON) {
						const pixelSize = groupPx > 0 ? Math.round((pct / 100) * groupPx) : 0
						;(panel as any).__emitSizeChange?.(pct, pixelSize)
					}
					if (prevCol !== isCol) {
						;(panel as any).__emitCollapseChange?.(isCol)
					}
				}
			})

			syncHandles(ps, groupPx)

			if (emitEvents) {
				props.layout({ sizes: [...state.layout] })
			}

			if (persist) {
				const key = getSaveKey(ps)
				if (key) writeStorage(getStorage(), key, { sizes: [...state.layout], collapsed: [...state.collapsed] })
			}
		}

		// Clamp layout against current px/% constraints (e.g. after window resize or setLayout).
		const enforceConstraints = (sizes: number[], collapsed: boolean[], ps: HTMLElement[], groupPx: number): number[] => {
			const consList = ps.map((p) => getConstraints(p, groupPx))
			const next = [...sizes]
			let deficit = 0

			for (let i = 0; i < ps.length; i++) {
				const c = consList[i]
				if (collapsed[i] && c.collapsible) {
					deficit += next[i] - c.collapsed
					next[i] = c.collapsed
				} else {
					const clamped = clamp(next[i], c.min, c.max)
					deficit += next[i] - clamped
					next[i] = clamped
				}
			}

			// Redistribute any deficit across panels that still have slack.
			if (Math.abs(deficit) > EPSILON) {
				for (let pass = 0; pass < 3 && Math.abs(deficit) > EPSILON; pass++) {
					const flexible: number[] = []
					for (let i = 0; i < ps.length; i++) {
						if (collapsed[i] && consList[i].collapsible) continue
						if (deficit > 0 && next[i] < consList[i].max - EPSILON) flexible.push(i)
						if (deficit < 0 && next[i] > consList[i].min + EPSILON) flexible.push(i)
					}
					if (!flexible.length) break
					const share = deficit / flexible.length
					let applied = 0
					for (const i of flexible) {
						const target = clamp(next[i] + share, consList[i].min, consList[i].max)
						applied += target - next[i]
						next[i] = target
					}
					deficit -= applied
					if (Math.abs(applied) < EPSILON) break
				}
			}

			const total = next.reduce((a, b) => a + b, 0)
			if (total > EPSILON && Math.abs(total - 100) > EPSILON) {
				return next.map((v) => (v / total) * 100)
			}
			return next
		}

		const computeDefaultLayout = (ps: HTMLElement[], groupPx: number): { sizes: number[]; collapsed: boolean[] } => {
			const consList = ps.map((p) => getConstraints(p, groupPx))
			let specifiedSum = 0
			let unspecifiedCount = 0

			const collapsed = consList.map((c) => c.defaultCollapsed)
			const rawSizes = consList.map((c, i) => {
				if (collapsed[i]) {
					specifiedSum += c.collapsed
					return c.collapsed
				}
				if (c.defaultPct !== null) {
					specifiedSum += c.defaultPct
					return c.defaultPct
				}
				unspecifiedCount++
				return -1
			})

			const remaining = Math.max(0, 100 - specifiedSum)
			const fallbackShare = unspecifiedCount > 0 ? remaining / unspecifiedCount : 0
			const filled = rawSizes.map((v, i) => {
				if (v >= 0) return v
				return clamp(fallbackShare, consList[i].min, consList[i].max)
			})

			return {
				sizes: enforceConstraints(filled, collapsed, ps, groupPx),
				collapsed
			}
		}

		const initLayout = (forceReset = false) => {
			const ps = getPanels()
			if (!ps.length) return
			const groupPx = getExtent()
			const sig = getPanelSignature(ps)
			const key = getSaveKey(ps)
			const saved = !forceReset && key ? readStorage(getStorage(), key) : null

			let sizes: number[]
			let collapsed: boolean[]

			if (saved && saved.sizes.length === ps.length) {
				collapsed = saved.collapsed
				sizes = enforceConstraints(saved.sizes, collapsed, ps, groupPx)
			} else if (!forceReset && state.initedSignature && state.initedSignature !== sig) {
				// Conditional panel added or removed: preserve surviving panels' sizes.
				const consList = ps.map((p) => getConstraints(p, groupPx))
				collapsed = ps.map((p, i) =>
					state.collapsedOf.has(p) ? Boolean(state.collapsedOf.get(p)) : consList[i].defaultCollapsed
				)
				sizes = ps.map((p, i) => {
					if (collapsed[i]) return consList[i].collapsed
					if (state.sizeOf.has(p)) return state.sizeOf.get(p) as number
					if (consList[i].defaultPct !== null) return consList[i].defaultPct as number
					return 100 / ps.length
				})
				sizes = enforceConstraints(sizes, collapsed, ps, groupPx)
			} else {
				const def = computeDefaultLayout(ps, groupPx)
				sizes = def.sizes
				collapsed = def.collapsed
			}

			state.layout = sizes
			state.collapsed = collapsed
			state.initedSignature = sig
			applyLayout(false, false)
		}

		// Core multi-panel redistribution engine: moves boundary between `handleIndex` and `handleIndex + 1`
		// by `deltaPct` from a base snapshot, cascading into further panels if an adjacent panel hits min/max,
		// and handling hysteresis-based collapse/expand snapping.
		const computeResizedLayout = (
			baseLayout: number[],
			baseCollapsed: boolean[],
			handleIndex: number,
			deltaPct: number,
			ps: HTMLElement[],
			groupPx: number
		): { sizes: number[]; collapsed: boolean[] } => {
			const sizes = [...baseLayout]
			const collapsed = [...baseCollapsed]
			if (handleIndex < 0 || handleIndex >= ps.length - 1) return { sizes, collapsed }

			const consList = ps.map((p) => getConstraints(p, groupPx))
			const leftIdx = handleIndex
			const rightIdx = handleIndex + 1
			const leftC = consList[leftIdx]
			const rightC = consList[rightIdx]

			// Handle dragging a collapsed panel back open or snapping a collapsible panel closed.
			if (deltaPct < 0) {
				// Shrinking left side, growing right side.
				const virtualLeft = sizes[leftIdx] + deltaPct
				if (leftC.collapsible && !collapsed[leftIdx] && virtualLeft < leftC.threshold) {
					const freed = sizes[leftIdx] - leftC.collapsed
					state.expandedOf.set(ps[leftIdx], Math.max(leftC.min, sizes[leftIdx]))
					sizes[leftIdx] = leftC.collapsed
					collapsed[leftIdx] = true
					// Give freed space to right side (respecting max, cascading right).
					let give = freed
					for (let k = rightIdx; k < ps.length && give > EPSILON; k++) {
						if (collapsed[k] && consList[k].collapsible) continue
						const room = Math.max(0, consList[k].max - sizes[k])
						const add = Math.min(give, room)
						sizes[k] += add
						give -= add
					}
					return { sizes, collapsed }
				}
				if (rightC.collapsible && collapsed[rightIdx]) {
					const virtualRight = sizes[rightIdx] - deltaPct
					if (virtualRight < rightC.threshold) {
						return { sizes, collapsed }
					}
					// Snap right panel open to at least min-size (or virtualRight if larger).
					const targetRight = clamp(Math.max(rightC.min, virtualRight), rightC.min, rightC.max)
					const needed = targetRight - sizes[rightIdx]
					let available = 0
					for (let k = leftIdx; k >= 0; k--) {
						if (collapsed[k] && consList[k].collapsible) continue
						available += Math.max(0, sizes[k] - consList[k].min)
					}
					if (available >= rightC.min - sizes[rightIdx] - EPSILON) {
						let take = Math.min(needed, available)
						sizes[rightIdx] += take
						collapsed[rightIdx] = false
						for (let k = leftIdx; k >= 0 && take > EPSILON; k--) {
							if (collapsed[k] && consList[k].collapsible) continue
							const canTake = Math.max(0, sizes[k] - consList[k].min)
							const sub = Math.min(take, canTake)
							sizes[k] -= sub
							take -= sub
						}
					}
					return { sizes, collapsed }
				}
			} else if (deltaPct > 0) {
				// Growing left side, shrinking right side.
				const virtualRight = sizes[rightIdx] - deltaPct
				if (rightC.collapsible && !collapsed[rightIdx] && virtualRight < rightC.threshold) {
					const freed = sizes[rightIdx] - rightC.collapsed
					state.expandedOf.set(ps[rightIdx], Math.max(rightC.min, sizes[rightIdx]))
					sizes[rightIdx] = rightC.collapsed
					collapsed[rightIdx] = true
					let give = freed
					for (let k = leftIdx; k >= 0 && give > EPSILON; k--) {
						if (collapsed[k] && consList[k].collapsible) continue
						const room = Math.max(0, consList[k].max - sizes[k])
						const add = Math.min(give, room)
						sizes[k] += add
						give -= add
					}
					return { sizes, collapsed }
				}
				if (leftC.collapsible && collapsed[leftIdx]) {
					const virtualLeft = sizes[leftIdx] + deltaPct
					if (virtualLeft < leftC.threshold) {
						return { sizes, collapsed }
					}
					const targetLeft = clamp(Math.max(leftC.min, virtualLeft), leftC.min, leftC.max)
					const needed = targetLeft - sizes[leftIdx]
					let available = 0
					for (let k = rightIdx; k < ps.length; k++) {
						if (collapsed[k] && consList[k].collapsible) continue
						available += Math.max(0, sizes[k] - consList[k].min)
					}
					if (available >= leftC.min - sizes[leftIdx] - EPSILON) {
						let take = Math.min(needed, available)
						sizes[leftIdx] += take
						collapsed[leftIdx] = false
						for (let k = rightIdx; k < ps.length && take > EPSILON; k++) {
							if (collapsed[k] && consList[k].collapsible) continue
							const canTake = Math.max(0, sizes[k] - consList[k].min)
							const sub = Math.min(take, canTake)
							sizes[k] -= sub
							take -= sub
						}
					}
					return { sizes, collapsed }
				}
			}

			// Standard multi-panel push/pull redistribution.
			const growIndices: number[] = []
			const shrinkIndices: number[] = []

			if (deltaPct > 0) {
				for (let k = leftIdx; k >= 0; k--) {
					if (!collapsed[k]) growIndices.push(k)
				}
				for (let k = rightIdx; k < ps.length; k++) {
					if (!collapsed[k]) shrinkIndices.push(k)
				}
			} else if (deltaPct < 0) {
				for (let k = rightIdx; k < ps.length; k++) {
					if (!collapsed[k]) growIndices.push(k)
				}
				for (let k = leftIdx; k >= 0; k--) {
					if (!collapsed[k]) shrinkIndices.push(k)
				}
			} else {
				return { sizes, collapsed }
			}

			const want = Math.abs(deltaPct)
			const maxGrow = growIndices.reduce((acc, k) => acc + Math.max(0, consList[k].max - sizes[k]), 0)
			const maxShrink = shrinkIndices.reduce((acc, k) => acc + Math.max(0, sizes[k] - consList[k].min), 0)
			const actual = Math.min(want, maxGrow, maxShrink)
			if (actual <= EPSILON) return { sizes, collapsed }

			let remGrow = actual
			for (const k of growIndices) {
				const room = Math.max(0, consList[k].max - sizes[k])
				const add = Math.min(remGrow, room)
				sizes[k] += add
				remGrow -= add
				if (remGrow <= EPSILON) break
			}

			let remShrink = actual
			for (const k of shrinkIndices) {
				const room = Math.max(0, sizes[k] - consList[k].min)
				const sub = Math.min(remShrink, room)
				sizes[k] -= sub
				remShrink -= sub
				if (remShrink <= EPSILON) break
			}

			return { sizes, collapsed }
		}

		const collapsePanel = (index: number) => {
			const ps = getPanels()
			const panel = ps[index]
			if (!panel || state.collapsed[index]) return
			const groupPx = getExtent()
			const cons = getConstraints(panel, groupPx)
			if (!cons.collapsible) return

			state.expandedOf.set(panel, Math.max(cons.min, state.layout[index]))
			const freed = state.layout[index] - cons.collapsed
			state.layout[index] = cons.collapsed
			state.collapsed[index] = true

			// Give freed space to adjacent non-collapsed neighbor (or cascade).
			const neighborOrder: number[] = []
			if (index + 1 < ps.length) {
				for (let k = index + 1; k < ps.length; k++) neighborOrder.push(k)
			}
			for (let k = index - 1; k >= 0; k--) neighborOrder.push(k)

			let give = freed
			for (const k of neighborOrder) {
				if (state.collapsed[k]) continue
				const kc = getConstraints(ps[k], groupPx)
				const room = Math.max(0, kc.max - state.layout[k])
				const add = Math.min(give, room)
				state.layout[k] += add
				give -= add
				if (give <= EPSILON) break
			}

			applyLayout(true, true)
		}

		const expandPanel = (index: number) => {
			const ps = getPanels()
			const panel = ps[index]
			if (!panel || !state.collapsed[index]) return
			const groupPx = getExtent()
			const cons = getConstraints(panel, groupPx)
			const fallback = cons.defaultPct ?? Math.max(cons.min, 20)
			const want = clamp(state.expandedOf.get(panel) ?? fallback, cons.min, cons.max)
			const needed = Math.max(0, want - state.layout[index])

			const neighborOrder: number[] = []
			if (index + 1 < ps.length) {
				for (let k = index + 1; k < ps.length; k++) neighborOrder.push(k)
			}
			for (let k = index - 1; k >= 0; k--) neighborOrder.push(k)

			let taken = 0
			for (const k of neighborOrder) {
				if (state.collapsed[k]) continue
				const kc = getConstraints(ps[k], groupPx)
				const avail = Math.max(0, state.layout[k] - kc.min)
				const sub = Math.min(needed - taken, avail)
				state.layout[k] -= sub
				taken += sub
				if (taken >= needed - EPSILON) break
			}

			state.layout[index] += taken
			state.collapsed[index] = false
			applyLayout(true, true)
		}

		const togglePanel = (index: number) => {
			if (state.collapsed[index]) expandPanel(index)
			else collapsePanel(index)
		}

		const resizePanel = (index: number, rawSize: number | string) => {
			const ps = getPanels()
			if (index < 0 || index >= ps.length) return
			const groupPx = getExtent()
			const targetPct =
				typeof rawSize === 'number'
					? clamp(rawSize, 0, 100)
					: parseSizeToPct(rawSize, groupPx, state.layout[index])
			const cons = getConstraints(ps[index], groupPx)

			if (cons.collapsible && targetPct <= cons.collapsed + EPSILON) {
				collapsePanel(index)
				return
			}
			if (state.collapsed[index] && targetPct > cons.collapsed + EPSILON) {
				state.collapsed[index] = false
			}

			const clampedTarget = clamp(targetPct, cons.min, cons.max)
			const delta = clampedTarget - state.layout[index]
			if (Math.abs(delta) <= EPSILON) return

			const handleIdx = index < ps.length - 1 ? index : index - 1
			const signedDelta = index < ps.length - 1 ? delta : -delta
			const next = computeResizedLayout(state.layout, state.collapsed, handleIdx, signedDelta, ps, groupPx)
			state.layout = next.sizes
			state.collapsed = next.collapsed
			applyLayout(true, true)
		}

		const engine: PanelGroupEngineT = {
			isVertical: () => isVertical,
			isDisabled: () => Boolean(props.isDisabled),
			isRtl: getIsRtl,
			extent: getExtent,
			keyboardStep: () => props.keyboardStep ?? 5,
			panelIndex: (panel) => getPanels().indexOf(panel as HTMLElement),
			panelIndexOfHandle: (handle) => {
				let idx = -1
				let node: Element | null = handle
				while ((node = node.previousElementSibling)) {
					if (node.tagName.toLowerCase() === 'z-panel') idx++
				}
				return idx
			},
			startDrag: () => {
				state.dragStartLayout = [...state.layout]
				state.dragStartCollapsed = [...state.collapsed]
			},
			dragTo: (handleIndex, totalDeltaPx) => {
				const ps = getPanels()
				const groupPx = getExtent()
				if (!ps.length || groupPx <= 0 || !state.dragStartLayout || !state.dragStartCollapsed) return
				const signedPx = getIsRtl() ? -totalDeltaPx : totalDeltaPx
				const deltaPct = (signedPx / groupPx) * 100
				const next = computeResizedLayout(
					state.dragStartLayout,
					state.dragStartCollapsed,
					handleIndex,
					deltaPct,
					ps,
					groupPx
				)
				state.layout = next.sizes
				state.collapsed = next.collapsed
				applyLayout(true, false)
			},
			endDrag: () => {
				state.dragStartLayout = null
				state.dragStartCollapsed = null
				const ps = getPanels()
				const key = getSaveKey(ps)
				if (key) writeStorage(getStorage(), key, { sizes: [...state.layout], collapsed: [...state.collapsed] })
			},
			stepResize: (handleIndex, deltaPct) => {
				const ps = getPanels()
				const groupPx = getExtent()
				if (!ps.length) return
				const next = computeResizedLayout(state.layout, state.collapsed, handleIndex, deltaPct, ps, groupPx)
				state.layout = next.sizes
				state.collapsed = next.collapsed
				applyLayout(true, true)
			},
			collapseToMin: (handleIndex) => {
				const ps = getPanels()
				const panel = ps[handleIndex]
				if (!panel) return
				const groupPx = getExtent()
				const cons = getConstraints(panel, groupPx)
				if (cons.collapsible && state.layout[handleIndex] <= cons.min + EPSILON) {
					collapsePanel(handleIndex)
				} else {
					resizePanel(handleIndex, cons.min)
				}
			},
			expandToMax: (handleIndex) => {
				const ps = getPanels()
				const panel = ps[handleIndex]
				if (!panel) return
				const groupPx = getExtent()
				const cons = getConstraints(panel, groupPx)
				resizePanel(handleIndex, cons.max)
			},
			handleDoubleClick: (handleIndex) => {
				const ps = getPanels()
				const left = ps[handleIndex]
				const right = ps[handleIndex + 1]
				if (!left || !right) return
				const leftCollapsible = left.hasAttribute('is-collapsible')
				const rightCollapsible = right.hasAttribute('is-collapsible')
				if (leftCollapsible && !rightCollapsible) {
					togglePanel(handleIndex)
					return
				}
				if (rightCollapsible && !leftCollapsible) {
					togglePanel(handleIndex + 1)
					return
				}
				// Reset the adjacent pair to their proportional default sizes.
				const groupPx = getExtent()
				const def = computeDefaultLayout(ps, groupPx)
				const pairTotal = state.layout[handleIndex] + state.layout[handleIndex + 1]
				const defPairTotal = def.sizes[handleIndex] + def.sizes[handleIndex + 1] || 1
				state.collapsed[handleIndex] = false
				state.collapsed[handleIndex + 1] = false
				state.layout[handleIndex] = (def.sizes[handleIndex] / defPairTotal) * pairTotal
				state.layout[handleIndex + 1] = (def.sizes[handleIndex + 1] / defPairTotal) * pairTotal
				state.layout = enforceConstraints(state.layout, state.collapsed, ps, groupPx)
				applyLayout(true, true)
			},
			collapsePanel,
			expandPanel,
			togglePanel,
			resizePanel,
			getPanelSize: (index) => state.layout[index] ?? 0,
			getPanelPixelSize: (index) => {
				const groupPx = getExtent()
				return groupPx > 0 ? Math.round(((state.layout[index] ?? 0) / 100) * groupPx) : 0
			},
			isPanelCollapsed: (index) => Boolean(state.collapsed[index]),
			getHandleAria: (handle) => {
				const ps = getPanels()
				const groupPx = getExtent()
				const idx = engine.panelIndexOfHandle(handle)
				const panel = ps[idx]
				const c0 = panel ? getConstraints(panel, groupPx) : null
				return {
					isVertical,
					isDisabled: Boolean(props.isDisabled),
					valueNow: Math.round(state.layout[idx] ?? 0),
					valueMin: Math.round(c0 ? (c0.collapsible ? c0.collapsed : c0.min) : 0),
					valueMax: Math.round(c0 ? c0.max : 100),
					controlsId: panel?.id || undefined
				}
			}
		}

		useEffect(() => {
			const el = host.current as any
			el[PANEL_GROUP_ENGINE] = engine

			el.getLayout = () => [...state.layout]
			el.setLayout = (sizes: (number | string)[]) => {
				const ps = getPanels()
				if (!ps.length || !Array.isArray(sizes) || sizes.length !== ps.length) return
				const groupPx = getExtent()
				const parsed = sizes.map((v, i) =>
					typeof v === 'number' ? clamp(v, 0, 100) : parseSizeToPct(v, groupPx, state.layout[i] ?? 0)
				)
				const consList = ps.map((p) => getConstraints(p, groupPx))
				const nextCollapsed = parsed.map((pct, i) => consList[i].collapsible && pct <= consList[i].collapsed + EPSILON)
				state.collapsed = nextCollapsed
				state.layout = enforceConstraints(parsed, nextCollapsed, ps, groupPx)
				applyLayout(true, true)
			}
			el.reset = () => {
				const ps = getPanels()
				const key = getSaveKey(ps)
				if (key) removeStorage(getStorage(), key)
				state.sizeOf = new WeakMap()
				state.collapsedOf = new WeakMap()
				state.expandedOf = new WeakMap()
				state.initedSignature = ''
				initLayout(true)
				props.layout({ sizes: [...state.layout] })
			}
			el.getPanel = (id: string) =>
				getPanels().find((p) => p.getAttribute('panel-id') === id || p.id === id) ?? null

			initLayout()

			const mo = new MutationObserver(() => initLayout())
			mo.observe(getEl(), { childList: true })

			const ro = new ResizeObserver(() => {
				const ps = getPanels()
				const groupPx = getExtent()
				if (!ps.length || groupPx <= 0 || !state.layout.length) return
				state.layout = enforceConstraints(state.layout, state.collapsed, ps, groupPx)
				applyLayout(false, false)
			})
			ro.observe(getEl())

			return () => {
				mo.disconnect()
				ro.disconnect()
			}
		}, [isVertical, props.autoSaveId, props.isDisabled, props.keyboardStep, props.storage])

		return (
			<host shadowDom>
				<div class="base" part="base">
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			isVertical: { type: Boolean, reflect: true },
			autoSaveId: { type: String, reflect: true },
			storage: { type: objectOf<PanelStorageT>() },
			keyboardStep: { type: Number, reflect: true, value: () => 5 },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			layout: event<{ sizes: number[] }>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-resizable-panels', ZResizablePanels)
