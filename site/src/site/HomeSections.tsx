import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'wouter'
import { ArrowRight, ArrowUpRight, FastForward } from '@phosphor-icons/react'
import { toaster, type NestedOptionT, type RangeValueT } from '@tasteee/zest'
import { BLOCKS } from '@app/docs/blocks/blocks'
import { ELEMENT_PART_PARENTS, isGroup, sectionById, type DocGroupT, type DocPageT } from '@app/docs/nav'
import { elementCategorySlug } from '@app/docs/ElementsIndex'
import {
	FRAMEWORK_LABELS,
	FRAMEWORKS,
	useFramework,
	writeStoredFramework,
	type FrameworkT
} from '@app/docs/frameworks/framework-storage'
import { CategoryIllustration } from '@app/site/CategoryIllustrations'

/* ════════════════════════════════════════════════════════════
   Section 2 — Live Component Dreamscape
   Sharp left-aligned editorial header + 1x / 2x / 5x scroll
   speed control, above a clone-free horizontal floating
   dreamscape of real Zest components. Hover, pointer drag,
   or focus freezes the drift immediately so every visible
   element is 100% live and interactive.
   ════════════════════════════════════════════════════════════ */

const SPEED_STEPS = [1, 2, 5] as const

const DEMO_COLOR_OPTIONS: NestedOptionT[] = [
	{ value: 'oklch', label: 'OKLCH perceptual' },
	{ value: 'oklab', label: 'OKLab neutral mix' },
	{ value: 'p3', label: 'Display P3' }
]

const DEMO_RANGE: RangeValueT = [120, 4800]
const DEMO_RANGE_HANDLES = [{ label: 'Low cut' }, { label: 'High cut', tone: 'tertiary' }]
const SPARK_DATA = [22, 28, 25, 36, 44, 41, 56, 62, 74]

type DreamClusterT = {
	id: string
	width: string
	render: () => React.ReactNode
}

const DREAM_CLUSTERS: readonly DreamClusterT[] = [
	{
		id: 'calendar-status',
		width: '19.5rem',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-calendar value="2026-12-02" tone="secondary" />
				<z-row alignsX="between" alignsY="center" isFullWidth>
					<z-status-dot status="online" doesPulse label="Schedule synced" />
					<z-badge tone="secondary" size="sm">December</z-badge>
				</z-row>
			</z-column>
		)
	},
	{
		id: 'sliders-meters',
		width: '20.5rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-field label="Exposure">
					<z-slider value={68} min={0} max={100} valueSuffix="%" tone="secondary" doesShowValue />
				</z-field>
				<z-field label="Frequency window">
					<z-range
						value={DEMO_RANGE}
						handles={DEMO_RANGE_HANDLES}
						min={20}
						max={12000}
						step={20}
						valueSuffix=" Hz"
						doesShowValue
					/>
				</z-field>
				<z-toggle-button-group value={['grid']} aria-label="Canvas view mode">
					<z-toggle-button-group-item value="list">List</z-toggle-button-group-item>
					<z-toggle-button-group-item value="grid">Grid</z-toggle-button-group-item>
					<z-toggle-button-group-item value="board">Board</z-toggle-button-group-item>
				</z-toggle-button-group>
				<z-meter
					label="Headroom"
					value={76}
					min={0}
					max={100}
					high={85}
					optimum={55}
					segments={10}
					tone="success"
					valueSuffix="%"
					doesShowValue
				/>
			</z-column>
		)
	},
	{
		id: 'form-actions',
		width: '21rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-field label="Workspace name">
					<z-input value="Zest Studio" canClear />
				</z-field>
				<z-field label="Color space">
					<z-select value="oklch" options={DEMO_COLOR_OPTIONS} />
				</z-field>
				<z-row gap="2" doesWrap isFullWidth>
					<z-button
						kind="solid"
						tone="primary"
						onClick={() =>
							toaster.show({
								tone: 'success',
								title: 'Published changes',
								description: 'Live interactive button inside the component stream.'
							})
						}
					>
						Publish
					</z-button>
					<z-button kind="outline" tone="secondary">Preview</z-button>
					<z-button kind="soft" tone="tertiary">Draft</z-button>
				</z-row>
				<z-chip-group isMultiple value={['accessible']} aria-label="System highlights">
					<z-chip value="accessible">Accessible</z-chip>
					<z-chip value="tree-shaken">Tree-shaken</z-chip>
					<z-chip value="zero-deps">Zero deps</z-chip>
				</z-chip-group>
			</z-column>
		)
	},
	{
		id: 'telemetry-alert',
		width: '21.5rem',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-card gap="3">
					<z-row alignsX="between" alignsY="center" isFullWidth>
						<z-stat value="1.42M" label="Requests / min" size="md" color="secondary" />
						<z-badge tone="success">+14.2%</z-badge>
					</z-row>
					<z-chart type="area" curve="smooth" height="112px" data={SPARK_DATA} tone="secondary" />
				</z-card>
				<z-alert tone="secondary" heading="Canary healthy">
					Hover pauses the drift so every control responds immediately.
				</z-alert>
			</z-column>
		)
	},
	{
		id: 'selection-presence',
		width: '20.5rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-row alignsX="between" alignsY="center" doesWrap gap="3" isFullWidth>
					<z-avatar-stack max={4}>
						<z-avatar initials="EV" name="Elena Vance" status="online" />
						<z-avatar initials="MC" name="Marcus Chen" status="online" />
						<z-avatar initials="ST" name="Sora Takahashi" status="busy" />
						<z-avatar initials="NO" name="Nadia Okafor" />
						<z-avatar initials="AK" name="Aria Kim" />
					</z-avatar-stack>
					<z-rating value={4} aria-label="Component rating" />
				</z-row>
				<z-column gap="3" isFullWidth>
					<z-switch isChecked label="Auto-save workspace" />
					<z-switch label="Strict architecture checks" />
					<z-checkbox isChecked label="Require hardware passkeys" />
				</z-column>
				<z-radio-group value="light" isHorizontal>
					<z-radio value="light" label="Light" />
					<z-radio value="dark" label="Dark" />
					<z-radio value="auto" label="Auto" />
				</z-radio-group>
				<z-column gap="2" isFullWidth>
					<z-row alignsX="between" alignsY="center" isFullWidth>
						<z-text size="sm">Bundle verification</z-text>
						<z-text size="sm" color="muted">74%</z-text>
					</z-row>
					<z-progress value={74} aria-label="Bundle verification progress" />
				</z-column>
			</z-column>
		)
	},
	{
		id: 'tabs-otp-studio',
		width: '21rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-tabs value="tokens" kind="pill">
					<z-tab value="tokens">Tokens</z-tab>
					<z-tab value="parts">Parts</z-tab>
					<z-tab value="a11y">A11y</z-tab>
				</z-tabs>
				<z-field label="Session tempo" description="Drag horizontally to scrub.">
					<z-number-input
						value={124}
						min={40}
						max={240}
						valueSuffix=" BPM"
						canScrub
						hasStepperButtons
					/>
				</z-field>
				<z-input-otp length={6} value="482" aria-label="Six-digit demo passcode" />
				<z-copy-field value="pnpm add @tasteee/zest" />
			</z-column>
		)
	},
	{
		id: 'tree-attachments',
		width: '20rem',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-tree doesShowGuides selected={['z-field.tsx']}>
					<z-tree-item value="src" label="zest / src" isExpanded>
						<z-tree-item slot="children" value="z-field.tsx" label="z-field.tsx" isSelected />
						<z-tree-item slot="children" value="tokens.css" label="tokens.css" />
						<z-tree-item slot="children" value="z-chart.tsx" label="z-chart.tsx" />
					</z-tree-item>
					<z-tree-item value="llms" label="llms-full.txt" />
				</z-tree>
				<z-file-attachment name="llms-full.txt" fileSize="148 KB" type="text/plain" status="ready" kind="subtle" />
				<z-file-attachment name="custom-elements.json" fileSize="94 KB" type="application/json" status="ready" kind="subtle" />
			</z-column>
		)
	},
	{
		id: 'timeline-accordion',
		width: '20.5rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-timeline size="sm">
					<z-timeline-item heading="v2.0.0-rc.1 promoted" time="4m ago" tone="success">
						Zero-downtime rollout across 18 edge regions.
					</z-timeline-item>
					<z-timeline-item heading="Token contract verified" time="19m ago" tone="secondary">
						OKLCH &amp; OKLab rules passed CI.
					</z-timeline-item>
					<z-timeline-item heading="143 elements published" time="1h ago" tone="primary" />
				</z-timeline>
				<z-accordion value={['arch']}>
					<z-collapsible value="arch" label="One source of truth">
						<z-text size="sm" color="muted">
							Controls own value, required, disabled, and validity; fields observe and compose them.
						</z-text>
					</z-collapsible>
				</z-accordion>
			</z-column>
		)
	}
]

const DREAM_COL_GAP = 40
const DREAM_BASE_PX_PER_SEC = 34

export const LiveComponentShowcase = () => {
	const [speedIndex, setSpeedIndex] = useState(0)
	const speed = SPEED_STEPS[speedIndex]
	const [isStaticMode, setIsStaticMode] = useState(() =>
		typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
	)

	const stageRef = useRef<HTMLDivElement>(null)
	const canvasRef = useRef<HTMLDivElement>(null)
	const colRefs = useRef<Array<HTMLDivElement | null>>([])
	const speedRef = useRef<number>(speed)
	speedRef.current = speed

	const isHoveredRef = useRef(false)
	const isFocusedRef = useRef(false)
	const isDraggingRef = useRef(false)

	useEffect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
		const sync = () => setIsStaticMode(mq.matches)
		sync()
		mq.addEventListener('change', sync)
		return () => mq.removeEventListener('change', sync)
	}, [])

	useEffect(() => {
		const onPointerUp = () => {
			isDraggingRef.current = false
		}
		window.addEventListener('pointerup', onPointerUp)
		window.addEventListener('pointercancel', onPointerUp)
		return () => {
			window.removeEventListener('pointerup', onPointerUp)
			window.removeEventListener('pointercancel', onPointerUp)
		}
	}, [])

	useEffect(() => {
		const canvas = canvasRef.current
		if (!canvas || isStaticMode) {
			for (const el of colRefs.current) {
				if (el) el.style.transform = ''
			}
			if (canvas) canvas.style.blockSize = ''
			return
		}

		let baseX: number[] = []
		let totalW = 0
		let pad = 360
		let offset = 0

		const measure = () => {
			let cursor = 0
			let maxW = 0
			let maxH = 0
			baseX = colRefs.current.map((el) => {
				const x = cursor
				const w = el ? el.offsetWidth : 320
				const h = el ? el.offsetHeight : 360
				if (w > maxW) maxW = w
				if (h > maxH) maxH = h
				cursor += w + DREAM_COL_GAP
				return x
			})
			totalW = Math.max(cursor, 1)
			pad = maxW + DREAM_COL_GAP
			if (maxH > 0) canvas.style.blockSize = `${Math.ceil(maxH)}px`
		}

		const layout = () => {
			for (let i = 0; i < colRefs.current.length; i++) {
				const el = colRefs.current[i]
				if (!el) continue
				const raw = (((baseX[i] - offset) % totalW) + totalW) % totalW
				const x = raw > totalW - pad ? raw - totalW : raw
				el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`
			}
		}

		measure()
		layout()

		const ro = new ResizeObserver(() => {
			measure()
			layout()
		})
		ro.observe(canvas)
		for (const el of colRefs.current) {
			if (el) ro.observe(el)
		}

		let rafId = 0
		let lastTs = performance.now()
		const tick = (now: number) => {
			const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000))
			lastTs = now
			const stage = stageRef.current
			const isNativeHover = Boolean(stage && (stage.matches(':hover') || stage.matches(':focus-within')))
			const isPaused = isNativeHover || isHoveredRef.current || isFocusedRef.current || isDraggingRef.current
			if (!isPaused && totalW > 0) {
				offset = (offset + dt * DREAM_BASE_PX_PER_SEC * speedRef.current) % totalW
				layout()
			}
			rafId = window.requestAnimationFrame(tick)
		}
		rafId = window.requestAnimationFrame(tick)

		return () => {
			window.cancelAnimationFrame(rafId)
			ro.disconnect()
		}
	}, [isStaticMode])

	const cycleSpeed = () => {
		setSpeedIndex((prev) => (prev + 1) % SPEED_STEPS.length)
	}

	return (
		<section className="HomeBand DreamscapeSection" aria-labelledby="showcase-heading">
			<header className="HomeSectionBar">
				<h2 id="showcase-heading" className="HomeSectionHeading">
					One language across every primitive
				</h2>

				<z-button
					kind="outline"
					size="sm"
					className="DreamSpeedBtn"
					title="Click to cycle scroll speed between 1x, 2x, and 5x"
					onClick={cycleSpeed}
				>
					<FastForward slot="start" size={15} weight="bold" aria-hidden="true" />
					<span>Scroll speed</span>
					<z-badge slot="end" kind="soft" tone="secondary" size="sm">
						{speed}×
					</z-badge>
				</z-button>
			</header>

			<div
				ref={stageRef}
				className={`DreamscapeStage${isStaticMode ? ' is-static' : ''}`}
				role="region"
				aria-label="Horizontally scrolling live component dreamscape"
				onPointerEnter={() => {
					isHoveredRef.current = true
				}}
				onPointerLeave={() => {
					isHoveredRef.current = false
				}}
				onPointerDown={() => {
					isDraggingRef.current = true
				}}
				onFocusCapture={() => {
					isFocusedRef.current = true
				}}
				onBlurCapture={(e) => {
					if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
						isFocusedRef.current = false
					}
				}}
			>
				<div ref={canvasRef} className="DreamscapeCanvas">
					{DREAM_CLUSTERS.map((cluster, index) => (
						<div
							key={cluster.id}
							ref={(el) => {
								colRefs.current[index] = el
							}}
							className="DreamCluster"
							style={{ inlineSize: cluster.width }}
						>
							{cluster.render()}
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   Section 3 — Explore by Category
   Minimal heading ("Explore by category" only — no eyebrow or
   lede) above the exact uniform 4-column visual card grid.
   ════════════════════════════════════════════════════════════ */

const flattenPages = (entries: Array<DocPageT | DocGroupT>): DocPageT[] =>
	entries.flatMap((entry) => (isGroup(entry) ? flattenPages(entry.items) : [entry]))

type CategoryCardItemT = {
	key: string
	title: string
	subtitle: string
	href: string
}

export const CategoryDirectory = () => {
	const elementsSection = sectionById('elements')!
	const groups = elementsSection.nav.filter(isGroup)
	const pageCount = flattenPages(elementsSection.nav).length
	const totalElements = pageCount + Object.keys(ELEMENT_PART_PARENTS).length
	const totalBlocks = BLOCKS.reduce((sum, group) => sum + group.items.length, 0)

	const categoryCards: CategoryCardItemT[] = [
		...groups.map((group) => {
			const count = flattenPages(group.items).length
			const slug = elementCategorySlug(group.label)
			return {
				key: group.label,
				title: group.label,
				subtitle: `${count} ${count === 1 ? 'component' : 'components'}`,
				href: `/docs/elements#${slug}`
			}
		}),
		{
			key: 'Blocks',
			title: 'Blocks',
			subtitle: `${totalBlocks} composed recipes`,
			href: '/docs/blocks'
		},
		{
			key: 'All elements',
			title: 'All components',
			subtitle: `${totalElements} total elements`,
			href: '/docs/elements'
		}
	]

	return (
		<section className="HomeBand CategorySection" aria-labelledby="categories-heading">
			<h2 id="categories-heading" className="HomeSectionHeading CategoryHeading">
				Explore by category
			</h2>

			<z-grid columns="1" smallColumns="2" largeColumns="4" gap="5" isFullWidth>
				{categoryCards.map((item) => (
					<Link key={item.key} href={item.href} className="CatCardLink">
						<z-card gap="0" isReactive className="CatVisualCard">
							<div className="CatVisualStage">
								<CategoryIllustration category={item.key} />
							</div>
							<z-column gap="1" padding="4" className="CatVisualMeta">
								<span className="CatVisualTitle">{item.title}</span>
								<span className="CatVisualSubtitle">{item.subtitle}</span>
							</z-column>
						</z-card>
					</Link>
				))}
			</z-grid>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   Section 4 — Selling Points: Architectural Pillars
   Four concrete engineering properties that separate Zest from
   wrapper-heavy UI kits, presented in a crisp hairline grid.
   ════════════════════════════════════════════════════════════ */

type PillarT = {
	index: string
	title: string
	body: string
	href: string
	linkLabel: string
}

const SELLING_POINTS: readonly PillarT[] = [
	{
		index: '01',
		title: 'A system, not a pile of parts',
		body: 'Architected from the ground up rather than stitched together. Forms, slots, validation, and keyboard navigation follow one consistent contract so elements actually work together.',
		href: '/docs/foundations/principles',
		linkLabel: 'Architecture principles'
	},
	{
		index: '02',
		title: 'Your brand, not ours',
		body: 'How Zest looks here is only a starting point. Shape the palette, typography, radius, surfaces, and density through one OKLCH token layer—or export CSS and Tailwind v4 @theme directly.',
		href: '/studio',
		linkLabel: 'Open Theme Studio'
	},
	{
		index: '03',
		title: 'Zero runtime dependencies',
		body: 'Ship standard custom elements with per-element subpath exports like @tasteee/zest/z-button. Tree-shake down to a single control with zero framework lock-in.',
		href: '/docs/guide/installation',
		linkLabel: 'Installation guide'
	},
	{
		index: '04',
		title: 'Accessible & agent-ready',
		body: 'Roving tabindex, logical CSS, documented ::part() styling hooks on every element, plus custom-elements.json and llms.txt published directly in the package.',
		href: '/docs/guide/theming',
		linkLabel: 'Styling & parts'
	}
]

export const SellingPointsBand = () => (
	<section className="HomeBand PillarsSection" aria-labelledby="pillars-heading">
		<h2 id="pillars-heading" className="HomeSectionHeading PillarsHeading">
			Engineered to hold up
		</h2>

		<div className="PillarsGrid">
			{SELLING_POINTS.map((pillar) => (
				<article key={pillar.index} className="PillarBlock">
					<span className="PillarIndex" aria-hidden="true">
						{pillar.index}
					</span>
					<h3 className="PillarTitle">{pillar.title}</h3>
					<p className="PillarBody">{pillar.body}</p>
					<Link href={pillar.href} className="PillarLink">
						{pillar.linkLabel}
						<ArrowUpRight size={15} weight="bold" aria-hidden="true" />
					</Link>
				</article>
			))}
		</div>
	</section>
)

/* ════════════════════════════════════════════════════════════
   Section 5 — Supporting Capability: Any Framework, Your Brand
   ════════════════════════════════════════════════════════════ */

const STACK_SNIPPETS: Record<FrameworkT, { filename: string; lang: string; code: string }> = {
	html: {
		filename: 'index.html',
		lang: 'html',
		code: `<z-field label="Workspace name">
  <z-input
    name="workspace"
    value="acme-edge"
    is-required
  ></z-input>
</z-field>

<z-button kind="solid" tone="primary">
  Save changes
</z-button>`
	},
	react: {
		filename: 'WorkspaceForm.tsx',
		lang: 'tsx',
		code: `import {
  ZField, ZInput, ZButton
} from '@tasteee/zest/react'

export function WorkspaceForm() {
  return (
    <>
      <ZField label="Workspace name">
        <ZInput
          name="workspace"
          value="acme-edge"
          isRequired
        />
      </ZField>
      <ZButton kind="solid" tone="primary">
        Save changes
      </ZButton>
    </>
  )
}`
	},
	vue: {
		filename: 'WorkspaceForm.vue',
		lang: 'html',
		code: `<script setup lang="ts">
import '@tasteee/zest/z-field'
import '@tasteee/zest/z-input'
import '@tasteee/zest/z-button'
</script>

<template>
  <z-field label="Workspace name">
    <z-input
      name="workspace"
      value="acme-edge"
      is-required
    />
  </z-field>
  <z-button kind="solid" tone="primary">
    Save changes
  </z-button>
</template>`
	},
	svelte: {
		filename: 'WorkspaceForm.svelte',
		lang: 'html',
		code: `<script lang="ts">
  import '@tasteee/zest/z-field'
  import '@tasteee/zest/z-input'
  import '@tasteee/zest/z-button'
</script>

<z-field label="Workspace name">
  <z-input
    name="workspace"
    value="acme-edge"
    is-required
  />
</z-field>
<z-button kind="solid" tone="primary">
  Save changes
</z-button>`
	},
	solid: {
		filename: 'WorkspaceForm.tsx',
		lang: 'tsx',
		code: `import '@tasteee/zest/z-field'
import '@tasteee/zest/z-input'
import '@tasteee/zest/z-button'

export const WorkspaceForm = () => (
  <>
    <z-field label="Workspace name">
      <z-input
        name="workspace"
        value="acme-edge"
        is-required
      />
    </z-field>
    <z-button kind="solid" tone="primary">
      Save changes
    </z-button>
  </>
)`
	}
}

export const FrameworkBand = () => {
	const [, navigate] = useLocation()
	const framework = useFramework()
	const snippet = STACK_SNIPPETS[framework]

	return (
		<section className="HomeBand FrameworkSection" aria-labelledby="stack-heading">
			<div className="FrameworkGrid">
				<div className="FrameworkCopy">
					<h2 id="stack-heading" className="HomeSectionHeading">
						Works in your framework. Adapts to your brand.
					</h2>
					<p className="FrameworkLede">
						Standard custom elements with typed React wrappers and first-class Vue, Svelte, and Solid
						typings mean the same UI travels across stacks without rewrites. Override a handful of CSS
						custom properties to match any visual identity.
					</p>
					<z-row gap="3" doesWrap isFullWidth>
						<z-button kind="outline" onClick={() => navigate('/docs/guide/theming')}>
							Theming guide
							<ArrowRight slot="end" size={16} aria-hidden="true" />
						</z-button>
						<z-button kind="ghost" onClick={() => navigate('/docs/guide/typescript')}>
							Framework setup
						</z-button>
					</z-row>
				</div>

				<z-surface level="1" isBordered radius="xl" padding="5" isFullWidth className="FrameworkCodeSurface">
					<z-column gap="4" isFullWidth>
						<z-row gap="2" doesWrap isFullWidth role="group" aria-label="Choose code example framework">
							{FRAMEWORKS.map((fw) => (
								<z-chip
									key={fw}
									size="sm"
									isSelected={framework === fw}
									onClick={() => writeStoredFramework(fw)}
								>
									{FRAMEWORK_LABELS[fw]}
								</z-chip>
							))}
						</z-row>
						<z-code-block
							className="FrameworkCodeBlock"
							language={snippet.lang}
							filename={snippet.filename}
							code={snippet.code}
							isFlush
						/>
					</z-column>
				</z-surface>
			</div>
		</section>
	)
}
