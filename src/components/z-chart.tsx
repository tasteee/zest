import { defineElement } from '../shared/define-element'
import { c, css, event, useEffect, useHost, useState } from 'atomico'
import { fnOf, listOf, oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'

/*
 * z-chart — dependency-free, interactive, multi-series SVG chart.
 *
 * Types: `bar` | `line` | `area` | `donut` | `sparkline`
 *
 * Supports:
 *   - Effortless single-series (`data` array of numbers or `{ label, value }`)
 *   - Multi-series (`series` array + `labels`), grouped or `is-stacked`
 *   - Smooth monotone cubic, linear, or step curves (`curve="linear | smooth | step"`)
 *   - Nice auto-scaled Y-axis ticks (including negative values & zero baseline)
 *   - Floating auto-positioned tooltip with crosshair guide
 *   - Interactive toggleable legend (`does-show-legend`)
 *   - Keyboard navigation (Left/Right arrows + Enter/Space) and `pointclick` / `pointhover` events
 */

export type ChartDatumT = number | { label: string; value: number; color?: string }

export type ChartSeriesT = {
	name: string
	data: number[]
	tone?: 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger'
	color?: string
}

export type ChartFormatValueFnT = (value: number) => string

export type ChartPointClickDetailT = {
	index: number
	label: string
	seriesIndex: number
	seriesName: string
	value: number
}

export type ChartPointHoverDetailT = {
	index: number
	label: string
}

const SERIES_PALETTE = [
	'var(--chart-1)',
	'var(--chart-2)',
	'var(--chart-3)',
	'var(--chart-4)',
	'var(--chart-5)'
]

const TONE_MAP: Record<string, string> = {
	primary: 'var(--accent-primary)',
	secondary: 'var(--chart-1)',
	tertiary: 'var(--chart-2)',
	success: 'var(--status-success)',
	warning: 'var(--status-warning)',
	danger: 'var(--status-danger)'
}

const resolveSeriesColor = (series: { tone?: string; color?: string }, index: number, hostTone?: string): string => {
	if (series.color) return series.color
	if (series.tone && TONE_MAP[series.tone]) return TONE_MAP[series.tone]
	if (index === 0 && hostTone && TONE_MAP[hostTone]) return TONE_MAP[hostTone]
	return SERIES_PALETTE[index % SERIES_PALETTE.length]
}

const formatCompact = (n: number): string => {
	if (!Number.isFinite(n)) return '0'
	const abs = Math.abs(n)
	if (abs >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
	if (abs >= 10_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}k`
	return Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, '')
}

const niceStep = (range: number, tickCount = 4): number => {
	if (range <= 0) return 1
	const rough = range / tickCount
	const pow10 = Math.pow(10, Math.floor(Math.log10(rough)))
	const norm = rough / pow10
	const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10
	return step * pow10
}

const computeNiceScale = (minVal: number, maxVal: number, forceZero = true) => {
	let lo = forceZero ? Math.min(0, minVal) : minVal
	let hi = forceZero ? Math.max(0, maxVal) : maxVal
	if (lo === hi) {
		hi = lo === 0 ? 10 : lo + Math.abs(lo) * 0.25
	}
	const step = niceStep(hi - lo, 4)
	const niceMin = Math.floor(lo / step) * step
	const niceMax = Math.ceil(hi / step) * step
	const ticks: number[] = []
	for (let v = niceMin; v <= niceMax + step * 0.001; v += step) {
		ticks.push(Math.round(v * 1e6) / 1e6)
		if (ticks.length > 10) break
	}
	return { min: niceMin, max: niceMax, ticks }
}

const buildPath = (pts: { x: number; y: number }[], curve: 'linear' | 'smooth' | 'step'): string => {
	if (!pts.length) return ''
	if (pts.length === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
	if (curve === 'step') {
		let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
		for (let i = 1; i < pts.length; i++) {
			const midX = ((pts[i - 1].x + pts[i].x) / 2).toFixed(1)
			d += ` H ${midX} V ${pts[i].y.toFixed(1)} H ${pts[i].x.toFixed(1)}`
		}
		return d
	}
	if (curve === 'smooth') {
		// Monotone cubic Hermite spline (Fritsch-Carlson) — smooth without overshooting extrema.
		const n = pts.length
		const slopes: number[] = []
		for (let i = 0; i < n - 1; i++) {
			const dx = pts[i + 1].x - pts[i].x || 1
			slopes.push((pts[i + 1].y - pts[i].y) / dx)
		}
		const tangents: number[] = [slopes[0]]
		for (let i = 1; i < n - 1; i++) {
			if (slopes[i - 1] * slopes[i] <= 0) tangents.push(0)
			else tangents.push((slopes[i - 1] + slopes[i]) / 2)
		}
		tangents.push(slopes[n - 2])

		let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
		for (let i = 0; i < n - 1; i++) {
			const dx = (pts[i + 1].x - pts[i].x) / 3
			const cp1x = pts[i].x + dx
			const cp1y = pts[i].y + tangents[i] * dx
			const cp2x = pts[i + 1].x - dx
			const cp2y = pts[i + 1].y - tangents[i + 1] * dx
			d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${pts[i + 1].x.toFixed(1)} ${pts[i + 1].y.toFixed(1)}`
		}
		return d
	}
	return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
}

const describeArc = (cx: number, cy: number, r: number, startAngle: number, endAngle: number): string => {
	const sweep = Math.min(endAngle - startAngle, Math.PI * 1.9999)
	const x1 = cx + r * Math.cos(startAngle)
	const y1 = cy + r * Math.sin(startAngle)
	const x2 = cx + r * Math.cos(startAngle + sweep)
	const y2 = cy + r * Math.sin(startAngle + sweep)
	const largeArc = sweep > Math.PI ? 1 : 0
	return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`
}

const styles = css`
	:host {
		display: block;
		position: relative;
		font-family: var(--font-sans);
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		width: 100%;
	}
	.stage {
		position: relative;
		width: 100%;
		height: var(--z-chart-height, 240px);
	}
	:host([type='sparkline']) .stage {
		height: var(--z-chart-height, 48px);
	}
	svg {
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.stage:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 2px;
		border-radius: var(--radius-sm);
	}
	.grid {
		stroke: var(--border-subtle, var(--border-default));
		stroke-width: 1;
		stroke-dasharray: 2 3;
	}
	.zero-line {
		stroke: var(--border-strong, var(--border-default));
		stroke-width: 1;
	}
	.crosshair {
		stroke: var(--border-strong, var(--border-default));
		stroke-width: 1;
		stroke-dasharray: 3 3;
		pointer-events: none;
	}
	.bar {
		transition: opacity var(--motion-fast) var(--ease-enter);
		cursor: pointer;
	}
	.bar.is-dim {
		opacity: 0.35;
	}
	.area {
		opacity: 0.14;
		pointer-events: none;
	}
	.line {
		fill: none;
		stroke-width: var(--z-chart-stroke-width, 2);
		stroke-linejoin: round;
		stroke-linecap: round;
		pointer-events: none;
	}
	.point {
		fill: var(--surface-page);
		stroke-width: 2;
		transition: r var(--motion-fast) var(--ease-enter);
		pointer-events: none;
	}
	.axis-label {
		fill: var(--text-secondary);
		font-family: var(--font-sans);
		font-size: var(--font-size-2xs);
		font-variant-numeric: tabular-nums;
	}
	.x-label {
		text-anchor: middle;
	}
	.y-label {
		text-anchor: end;
		dominant-baseline: middle;
	}
	.hit {
		fill: transparent;
		cursor: pointer;
	}
	.donut-slice {
		fill: none;
		cursor: pointer;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			stroke-width var(--motion-fast) var(--ease-enter);
	}
	.donut-slice.is-dim {
		opacity: 0.35;
	}
	.donut-total {
		fill: var(--text-primary);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-semibold);
		font-variant-numeric: tabular-nums;
		text-anchor: middle;
		dominant-baseline: central;
	}
	.donut-sub {
		fill: var(--text-secondary);
		font-size: var(--font-size-2xs);
		text-anchor: middle;
		dominant-baseline: central;
	}
	.tooltip {
		position: absolute;
		top: 8px;
		z-index: 2;
		pointer-events: none;
		background: var(--surface-elevated, var(--surface-default));
		color: var(--text-primary);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-overlay);
		padding: var(--space-2) var(--space-2-5);
		font-size: var(--font-size-xs);
		min-width: 7.5rem;
		max-width: 15rem;
		transition: opacity var(--motion-fast) var(--ease-enter);
	}
	.tooltip-title {
		font-weight: var(--font-weight-semibold);
		color: var(--text-primary);
		margin-bottom: var(--space-1);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.tooltip-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		line-height: var(--leading-normal);
	}
	.tooltip-name {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		color: var(--text-secondary);
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.tooltip-val {
		font-weight: var(--font-weight-medium);
		font-variant-numeric: tabular-nums;
		color: var(--text-primary);
	}
	.swatch {
		width: 8px;
		height: 8px;
		border-radius: var(--radius-full);
		flex: 0 0 auto;
	}
	.legend {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
	}
	.legend-item {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		padding: var(--space-0-5) var(--space-2);
		border: 1px solid transparent;
		border-radius: var(--radius-full);
		background: transparent;
		color: var(--text-secondary);
		font-family: var(--font-sans);
		font-size: var(--font-size-xs);
		cursor: pointer;
		transition:
			background var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter),
			opacity var(--motion-fast) var(--ease-enter);
	}
	.legend-item:hover {
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
		color: var(--text-primary);
	}
	.legend-item[aria-pressed='false'] {
		opacity: 0.4;
		text-decoration: line-through;
	}
	.legend-item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 1px;
	}
	.empty {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}
`

export const ZChart = c(
	(props) => {
		const host = useHost()
		const t = useLocale()
		const [activeIndex, setActiveIndex] = useState(-1)
		const [hiddenSeries, setHiddenSeries] = useState<Record<number, boolean>>({})
		const [size, setSize] = useState({ w: 560, h: 240 })

		useEffect(() => {
			const stage = host.current.shadowRoot?.querySelector('.stage') as HTMLElement | null
			if (!stage) return
			const measure = () => {
				const rect = stage.getBoundingClientRect()
				if (rect.width > 0 && rect.height > 0) {
					setSize({ w: Math.round(rect.width), h: Math.round(rect.height) })
				}
			}
			measure()
			if (typeof ResizeObserver === 'undefined') return
			const ro = new ResizeObserver(measure)
			ro.observe(stage)
			return () => ro.disconnect()
		}, [props.type, props.height])

		const type = (props.type as 'bar' | 'line' | 'area' | 'donut' | 'sparkline') || 'bar'
		const curve = (props.curve as 'linear' | 'smooth' | 'step') || 'linear'
		const isSparkline = type === 'sparkline'
		const isDonut = type === 'donut'
		const isStacked = Boolean(props.isStacked)
		const fmt: ChartFormatValueFnT =
			typeof props.formatValue === 'function' ? (props.formatValue as ChartFormatValueFnT) : formatCompact

		// Normalize single-series `data` or multi-series `series` into one canonical model.
		const rawSeries = Array.isArray(props.series) ? (props.series as ChartSeriesT[]) : []
		const rawData = Array.isArray(props.data) ? (props.data as ChartDatumT[]) : []
		const rawLabels = Array.isArray(props.labels) ? (props.labels as string[]) : []

		let labels: string[] = []
		let seriesList: { name: string; values: number[]; color: string; colors?: (string | undefined)[] }[] = []

		if (rawSeries.length > 0) {
			const maxLen = Math.max(0, ...rawSeries.map((s) => (Array.isArray(s.data) ? s.data.length : 0)))
			labels = Array.from({ length: maxLen }, (_, i) => String(rawLabels[i] ?? i + 1))
			seriesList = rawSeries.map((s, si) => ({
				name: s.name || `Series ${si + 1}`,
				values: Array.from({ length: maxLen }, (_, i) => Number(s.data?.[i]) || 0),
				color: resolveSeriesColor(s, si, props.tone as string | undefined)
			}))
		} else if (rawData.length > 0) {
			labels = rawData.map((d, i) =>
				typeof d === 'number' ? String(rawLabels[i] ?? i + 1) : String(d?.label ?? rawLabels[i] ?? i + 1)
			)
			const vals = rawData.map((d) => (typeof d === 'number' ? d : Number(d?.value) || 0))
			const colors = rawData.map((d, i) =>
				typeof d === 'object' && d?.color ? d.color : isDonut ? SERIES_PALETTE[i % SERIES_PALETTE.length] : undefined
			)
			seriesList = [
				{
					name: t('chart'),
					values: vals,
					color: resolveSeriesColor({}, 0, props.tone as string | undefined),
					colors
				}
			]
		}

		const pointCount = labels.length
		const visibleSeries = seriesList
			.map((s, si) => ({ ...s, index: si }))
			.filter((s) => !hiddenSeries[s.index])

		const setHover = (index: number) => {
			if (index === activeIndex) return
			setActiveIndex(index)
			props.pointhover({ index, label: index >= 0 ? labels[index] ?? '' : '' })
		}

		const triggerClick = (index: number, seriesIndex = 0) => {
			if (index < 0 || index >= pointCount) return
			const s = seriesList[seriesIndex] ?? seriesList[0]
			if (!s) return
			props.pointclick({
				index,
				label: labels[index] ?? '',
				seriesIndex,
				seriesName: s.name,
				value: s.values[index] ?? 0
			})
		}

		const toggleSeries = (idx: number) => {
			setHiddenSeries((prev) => ({ ...prev, [idx]: !prev[idx] }))
		}

		const onKeyDown = (e: KeyboardEvent) => {
			if (pointCount === 0) return
			if (e.key === 'ArrowRight') {
				e.preventDefault()
				setHover(activeIndex < pointCount - 1 ? activeIndex + 1 : 0)
			} else if (e.key === 'ArrowLeft') {
				e.preventDefault()
				setHover(activeIndex > 0 ? activeIndex - 1 : pointCount - 1)
			} else if (e.key === 'Escape') {
				setHover(-1)
			} else if ((e.key === 'Enter' || e.key === ' ') && activeIndex >= 0) {
				e.preventDefault()
				triggerClick(activeIndex, visibleSeries[0]?.index ?? 0)
			}
		}

		const accessibleName = (host.current as HTMLElement).getAttribute('aria-label') || t('chart')

		if (pointCount === 0) {
			return (
				<host shadowDom style={{ '--z-chart-height': props.height || '' }}>
					<div class="base" part="base">
						<div class="stage">
							<div class="empty">
								<slot name="empty">{t('noChartData')}</slot>
							</div>
						</div>
					</div>
				</host>
			)
		}

		const W = size.w
		const H = size.h

		// ── Donut Chart ─────────────────────────────────────────────────────
		if (isDonut) {
			const s0 = seriesList[0]
			const slices = labels
				.map((label, i) => ({
					index: i,
					label,
					value: Math.max(0, s0.values[i] ?? 0),
					color: s0.colors?.[i] ?? SERIES_PALETTE[i % SERIES_PALETTE.length],
					hidden: Boolean(hiddenSeries[i])
				}))
			const activeSlices = slices.filter((sl) => !sl.hidden && sl.value > 0)
			const total = activeSlices.reduce((sum, sl) => sum + sl.value, 0) || 1
			const cx = W / 2
			const cy = H / 2
			const thickness = Math.max(16, Math.min(W, H) * 0.14)
			const radius = Math.max(20, Math.min(W, H) / 2 - thickness / 2 - 8)
			const gapRad = activeSlices.length > 1 ? 0.025 : 0

			let angle = -Math.PI / 2
			const arcs = activeSlices.map((sl) => {
				const sweep = (sl.value / total) * Math.PI * 2
				const start = angle + gapRad / 2
				const end = angle + sweep - gapRad / 2
				angle += sweep
				return { ...sl, start, end: Math.max(start + 0.01, end), pct: Math.round((sl.value / total) * 100) }
			})

			const hovered = activeIndex >= 0 ? arcs.find((a) => a.index === activeIndex) : null

			return (
				<host shadowDom style={{ '--z-chart-height': props.height || '' }}>
					<div class="base" part="base">
						<div
							class="stage"
							tabindex="0"
							role="img"
							aria-label={accessibleName}
							onkeydown={onKeyDown}
							onmouseleave={() => setHover(-1)}
						>
							<svg part="svg" viewBox={`0 0 ${W} ${H}`}>
								{arcs.map((arc) => {
									const isHovered = activeIndex === arc.index
									return (
										<path
											key={arc.index}
											class={activeIndex === -1 || isHovered ? 'donut-slice' : 'donut-slice is-dim'}
											d={describeArc(cx, cy, radius, arc.start, arc.end)}
											stroke={arc.color}
											stroke-width={isHovered ? thickness + 4 : thickness}
											onmouseenter={() => setHover(arc.index)}
											onclick={() => triggerClick(arc.index, 0)}
										/>
									)
								})}
								<text class="donut-total" x={cx} y={cy - 6}>
									{hovered ? fmt(hovered.value) : fmt(total)}
								</text>
								<text class="donut-sub" x={cx} y={cy + 14}>
									{hovered ? `${hovered.label} (${hovered.pct}%)` : accessibleName}
								</text>
							</svg>
						</div>
						{props.doesShowLegend && (
							<div class="legend" part="legend">
								{slices.map((sl) => (
									<button
										key={sl.index}
										type="button"
										class="legend-item"
										aria-pressed={sl.hidden ? 'false' : 'true'}
										onclick={() => toggleSeries(sl.index)}
									>
										<span class="swatch" style={{ background: sl.color }} />
										<span>{sl.label}</span>
									</button>
								))}
							</div>
						)}
					</div>
				</host>
			)
		}

		// ── Cartesian Charts (bar, line, area, sparkline) ───────────────────
		const showXLabels = !isSparkline && !props.isUnlabeled
		const showYAxis = !isSparkline && Boolean(props.doesShowYAxis)
		const padLeft = isSparkline ? 4 : showYAxis ? 46 : 16
		const padRight = isSparkline ? 4 : 16
		const padTop = isSparkline ? 6 : 16
		const padBottom = isSparkline ? 6 : showXLabels ? 28 : 12
		const chartW = Math.max(10, W - padLeft - padRight)
		const chartH = Math.max(10, H - padTop - padBottom)

		// Compute domain across visible series
		let minVal = 0
		let maxVal = 0
		if (visibleSeries.length > 0) {
			if (isStacked) {
				for (let i = 0; i < pointCount; i++) {
					let posSum = 0
					let negSum = 0
					for (const s of visibleSeries) {
						const v = s.values[i] ?? 0
						if (v >= 0) posSum += v
						else negSum += v
					}
					if (posSum > maxVal) maxVal = posSum
					if (negSum < minVal) minVal = negSum
				}
			} else {
				const allVals = visibleSeries.flatMap((s) => s.values)
				minVal = Math.min(...allVals)
				maxVal = Math.max(...allVals)
			}
		}

		const scale = computeNiceScale(minVal, maxVal, !isSparkline || minVal >= 0)
		const span = scale.max - scale.min || 1
		const yOf = (v: number) => padTop + chartH - ((v - scale.min) / span) * chartH
		const zeroY = yOf(Math.max(scale.min, Math.min(scale.max, 0)))

		const slot = chartW / Math.max(1, pointCount)
		const cxOf = (i: number) =>
			pointCount === 1
				? padLeft + chartW / 2
				: type === 'bar'
					? padLeft + slot * i + slot / 2
					: padLeft + (i / (pointCount - 1)) * chartW

		const groupWidth = Math.min(slot * 0.72, 64)
		const barRadius = 'var(--z-chart-radius, 3)'

		// Tooltip horizontal positioning (auto-flip left/right so it never overflows)
		const activeX = activeIndex >= 0 ? cxOf(activeIndex) : 0
		const tooltipOnLeft = activeX > W * 0.62

		return (
			<host shadowDom style={{ '--z-chart-height': props.height || '' }}>
				<div class="base" part="base">
					<div
						class="stage"
						tabindex={isSparkline ? undefined : '0'}
						role="img"
						aria-label={accessibleName}
						onkeydown={onKeyDown}
						onmouseleave={() => setHover(-1)}
					>
						<svg part="svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
							{/* Gridlines & Y-axis labels */}
							{!isSparkline &&
								(props.doesShowGrid || showYAxis) &&
								scale.ticks.map((tick, ti) => {
									const y = yOf(tick)
									return (
										<g key={`t-${ti}`}>
											{props.doesShowGrid && (
												<line
													class={tick === 0 && scale.min < 0 ? 'zero-line' : 'grid'}
													x1={padLeft}
													y1={y}
													x2={W - padRight}
													y2={y}
												/>
											)}
											{showYAxis && (
												<text class="axis-label y-label" x={padLeft - 8} y={y}>
													{fmt(tick)}
												</text>
											)}
										</g>
									)
								})}

							{/* Stacked / Grouped Bars */}
							{type === 'bar' &&
								Array.from({ length: pointCount }, (_, i) => {
									const cx = cxOf(i)
									const isDim = activeIndex !== -1 && activeIndex !== i
									if (isStacked) {
										let posAcc = 0
										let negAcc = 0
										return (
											<g key={`bg-${i}`}>
												{visibleSeries.map((s) => {
													const v = s.values[i] ?? 0
													const start = v >= 0 ? posAcc : negAcc
													const end = start + v
													if (v >= 0) posAcc = end
													else negAcc = end
													const yTop = yOf(Math.max(start, end))
													const yBot = yOf(Math.min(start, end))
													const barH = Math.max(0, yBot - yTop)
													return (
														<rect
															key={`b-${s.index}-${i}`}
															class={isDim ? 'bar is-dim' : 'bar'}
															fill={s.color}
															x={cx - groupWidth / 2}
															y={yTop}
															width={groupWidth}
															height={barH}
															rx={barRadius}
															onmouseenter={() => setHover(i)}
															onclick={() => triggerClick(i, s.index)}
														/>
													)
												})}
											</g>
										)
									}
									const perBarW = Math.max(4, (groupWidth - (visibleSeries.length - 1) * 3) / Math.max(1, visibleSeries.length))
									const startX = cx - (perBarW * visibleSeries.length + (visibleSeries.length - 1) * 3) / 2
									return (
										<g key={`bg-${i}`}>
											{visibleSeries.map((s, vi) => {
												const v = s.values[i] ?? 0
												const yVal = yOf(v)
												const yTop = Math.min(yVal, zeroY)
												const barH = Math.max(1, Math.abs(zeroY - yVal))
												return (
													<rect
														key={`b-${s.index}-${i}`}
														class={isDim ? 'bar is-dim' : 'bar'}
														fill={s.colors?.[i] ?? s.color}
														x={startX + vi * (perBarW + 3)}
														y={yTop}
														width={perBarW}
														height={barH}
														rx={barRadius}
														onmouseenter={() => setHover(i)}
														onclick={() => triggerClick(i, s.index)}
													/>
												)
											})}
										</g>
									)
								})}

							{/* Line / Area / Sparkline Paths */}
							{(type === 'line' || type === 'area' || isSparkline) &&
								visibleSeries.map((s, vi) => {
									const pts = s.values.map((v, i) => {
										let stackedV = v
										if (isStacked && vi > 0) {
											for (let k = 0; k < vi; k++) stackedV += visibleSeries[k].values[i] ?? 0
										}
										return { x: cxOf(i), y: yOf(stackedV) }
									})
									const lineD = buildPath(pts, curve)
									const areaD =
										pts.length > 0
											? `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${zeroY.toFixed(1)} L ${pts[0].x.toFixed(1)} ${zeroY.toFixed(1)} Z`
											: ''
									return (
										<g key={`s-${s.index}`}>
											{(type === 'area' || isSparkline) && areaD && (
												<path class="area" fill={s.color} d={areaD} />
											)}
											{lineD && <path class="line" stroke={s.color} d={lineD} />}
											{!isSparkline &&
												pts.map((pt, i) => (
													<circle
														key={`p-${s.index}-${i}`}
														class="point"
														stroke={s.color}
														cx={pt.x}
														cy={pt.y}
														r={activeIndex === i ? 4.5 : 3}
													/>
												))}
										</g>
									)
								})}

							{/* Active crosshair */}
							{!isSparkline && activeIndex >= 0 && type !== 'bar' && (
								<line class="crosshair" x1={activeX} y1={padTop} x2={activeX} y2={padTop + chartH} />
							)}

							{/* Full-height hit bands + X labels */}
							{labels.map((label, i) => {
								const cx = cxOf(i)
								const hitW = pointCount === 1 ? chartW : type === 'bar' ? slot : chartW / (pointCount - 1)
								return (
									<g key={`hit-${i}`}>
										{!isSparkline && (
											<rect
												class="hit"
												x={Math.max(padLeft, cx - hitW / 2)}
												y={padTop}
												width={hitW}
												height={chartH}
												onmouseenter={() => setHover(i)}
												onclick={() => triggerClick(i, visibleSeries[0]?.index ?? 0)}
											/>
										)}
										{showXLabels && (
											<text class="axis-label x-label" x={cx} y={H - 8}>
												{label}
											</text>
										)}
									</g>
								)
							})}
						</svg>

						{/* Floating HTML Tooltip */}
						{!isSparkline && activeIndex >= 0 && visibleSeries.length > 0 && (
							<div
								class="tooltip"
								part="tooltip"
								style={{
									left: tooltipOnLeft ? 'auto' : `${Math.min(W - 140, Math.max(8, activeX + 12))}px`,
									right: tooltipOnLeft ? `${Math.max(8, W - activeX + 12)}px` : 'auto'
								}}
							>
								<div class="tooltip-title">{labels[activeIndex]}</div>
								{visibleSeries.map((s) => (
									<div key={s.index} class="tooltip-row">
										<span class="tooltip-name">
											<span class="swatch" style={{ background: s.color }} />
											{s.name}
										</span>
										<span class="tooltip-val">{fmt(s.values[activeIndex] ?? 0)}</span>
									</div>
								))}
							</div>
						)}
					</div>

					{/* Interactive Legend */}
					{props.doesShowLegend && seriesList.length > 1 && (
						<div class="legend" part="legend">
							{seriesList.map((s, si) => (
								<button
									key={si}
									type="button"
									class="legend-item"
									aria-pressed={hiddenSeries[si] ? 'false' : 'true'}
									onclick={() => toggleSeries(si)}
								>
									<span class="swatch" style={{ background: s.color }} />
									<span>{s.name}</span>
								</button>
							))}
						</div>
					)}
				</div>
			</host>
		)
	},
	{
		props: {
			data: { type: listOf<ChartDatumT>() },
			series: { type: listOf<ChartSeriesT>() },
			labels: { type: listOf<string>() },
			type: { type: oneOf('bar', 'line', 'area', 'donut', 'sparkline'), reflect: true, value: () => 'bar' as 'bar' | 'line' | 'area' | 'donut' | 'sparkline' },
			curve: { type: oneOf('linear', 'smooth', 'step'), reflect: true, value: () => 'linear' as 'linear' | 'smooth' | 'step' },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			height: { type: String, reflect: true },
			doesShowGrid: { type: Boolean, reflect: true },
			doesShowYAxis: { type: Boolean, reflect: true },
			doesShowLegend: { type: Boolean, reflect: true },
			isStacked: { type: Boolean, reflect: true },
			isUnlabeled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			formatValue: { type: fnOf<ChartFormatValueFnT>() },
			pointclick: event<ChartPointClickDetailT>({ bubbles: true, composed: true }),
			pointhover: event<ChartPointHoverDetailT>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-chart', ZChart)
