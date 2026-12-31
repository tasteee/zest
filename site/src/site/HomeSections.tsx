import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'wouter'
import { ArrowRight, ArrowUpRight, FastForward } from '@phosphor-icons/react'
import { toaster, type NestedOptionT, type RangeValueT } from '@tasteee/zest'
import { usePreset } from '@app/docs/preset-storage'
import { ALL_BLOCKS } from '@app/blocks/catalog'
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

const SPEED_STEPS = [1, 2, 5] as const

const DEMO_COLOR_OPTIONS: NestedOptionT[] = [
	{ value: 'oklch', label: 'OKLCH' },
	{ value: 'oklab', label: 'OKLab' },
	{ value: 'p3', label: 'Display P3' }
]

const DEMO_RANGE: RangeValueT = [120, 4800]
const DEMO_RANGE_HANDLES = [{ label: 'Low cut' }, { label: 'High cut', tone: 'tertiary' }]
const SPARK_DATA = [22, 28, 25, 36, 44, 41, 56, 62, 74]

type DreamClusterT = {
	id: string
	label: string
	width: string
	render: () => React.ReactNode
}

const DREAM_CLUSTERS: readonly DreamClusterT[] = [
	{
		id: 'calendar-status',
		label: 'Calendar',
		width: '19.5rem',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-calendar value="2026-12-02" tone="secondary" />
				<z-row alignsX="between" alignsY="center" isFullWidth>
					<z-status-dot status="online" doesPulse label="Calendar synced" />
					<z-badge tone="secondary" size="sm">Team calendar</z-badge>
				</z-row>
			</z-column>
		)
	},
	{
		id: 'sliders-meters',
		label: 'Audio controls',
		width: '20.5rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-field label="Volume">
					<z-slider value={68} min={0} max={100} valueSuffix="%" tone="secondary" doesShowValue />
				</z-field>
				<z-field label="Frequency range">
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
				<z-toggle-button-group value={['grid']} aria-label="Track view">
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
		label: 'Project settings',
		width: '21rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-field label="Project name">
					<z-input value="Album artwork" canClear />
				</z-field>
				<z-field label="Color space">
					<z-select value="oklch" options={DEMO_COLOR_OPTIONS} />
				</z-field>
				<z-row gap="2" doesWrap isFullWidth>
					<z-button onClick={() => toaster.show({ tone: 'success', title: 'Artwork published' })}>
						Publish
					</z-button>
					<z-button kind="outline" tone="secondary" onClick={() => toaster.show('Draft saved')}>
						Save draft
					</z-button>
				</z-row>
				<z-chip-group isMultiple value={['print']} aria-label="Export formats">
					<z-chip value="print">Print</z-chip>
					<z-chip value="web">Web</z-chip>
					<z-chip value="social">Social</z-chip>
				</z-chip-group>
			</z-column>
		)
	},
	{
		id: 'telemetry-alert',
		label: 'Traffic',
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
				<z-alert tone="secondary" heading="Traffic is up">
					Requests are up 14.2% from last week. Response times are steady.
				</z-alert>
			</z-column>
		)
	},
	{
		id: 'selection-presence',
		label: 'Sharing',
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
					<z-rating value={4} aria-label="Rate this mix" />
				</z-row>
				<z-column gap="3" isFullWidth>
					<z-switch isChecked label="Save drafts automatically" />
					<z-switch label="Notify me about comments" />
					<z-checkbox isChecked label="Allow downloads" />
				</z-column>
				<z-radio-group value="mp3" isHorizontal aria-label="Audio format">
					<z-radio value="mp3" label="MP3" />
					<z-radio value="wav" label="WAV" />
					<z-radio value="flac" label="FLAC" />
				</z-radio-group>
				<z-column gap="2" isFullWidth>
					<z-row alignsX="between" alignsY="center" isFullWidth>
						<z-text size="sm">Exporting audio</z-text>
						<z-text size="sm" color="muted">74%</z-text>
					</z-row>
					<z-progress value={74} aria-label="Audio export progress" />
				</z-column>
			</z-column>
		)
	},
	{
		id: 'tabs-otp-studio',
		label: 'Session',
		width: '21rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-tabs value="tracks" kind="pill">
					<z-tab value="tracks">Tracks</z-tab>
					<z-tab value="mix">Mix</z-tab>
					<z-tab value="notes">Notes</z-tab>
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
				<z-copy-field value="https://studio.example/s/482" />
			</z-column>
		)
	},
	{
		id: 'tree-attachments',
		label: 'Files',
		width: '20rem',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-tree doesShowGuides selected={['vocals.wav']}>
					<z-tree-item value="tracks" label="Studio tracks" isExpanded>
						<z-tree-item slot="children" value="vocals.wav" label="vocals.wav" isSelected />
						<z-tree-item slot="children" value="bass.wav" label="bass.wav" />
						<z-tree-item slot="children" value="drums.wav" label="drums.wav" />
					</z-tree-item>
					<z-tree-item value="mix" label="rough-mix.mp3" />
				</z-tree>
				<z-file-attachment name="rough-mix.mp3" fileSize="4.8 MB" type="audio/mpeg" status="ready" kind="subtle" />
				<z-file-attachment name="cover.jpg" fileSize="820 KB" type="image/jpeg" status="ready" kind="subtle" />
			</z-column>
		)
	},
	{
		id: 'timeline-accordion',
		label: 'Activity',
		width: '20.5rem',
		render: () => (
			<z-column gap="5" isFullWidth>
				<z-timeline size="sm">
					<z-timeline-item heading="Mix approved" time="4m ago" tone="success">
						Elena approved the final mix.
					</z-timeline-item>
					<z-timeline-item heading="Feedback resolved" time="19m ago" tone="secondary">
						Marcus turned up the vocals in the chorus.
					</z-timeline-item>
					<z-timeline-item heading="New mix uploaded" time="1h ago" tone="primary" />
				</z-timeline>
				<z-accordion value={['notes']}>
					<z-collapsible value="notes" label="Session notes">
						<z-text size="sm" color="muted">
							Use take three for the intro. Leave the count-in on the rehearsal track.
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
	const preset = usePreset()
	const hasGrid = preset !== 'ink'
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
		if (!canvas || isStaticMode || hasGrid) {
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
	}, [isStaticMode, hasGrid])

	const cycleSpeed = () => {
		setSpeedIndex((prev) => (prev + 1) % SPEED_STEPS.length)
	}

	return (
		<section className="HomeBand DreamscapeSection" aria-labelledby="showcase-heading">
			<header className="HomeSectionBar">
				<h2 id="showcase-heading" data-index="02/Live examples" className="HomeSectionHeading">
					Go ahead, click around.
				</h2>

				{hasGrid ? (
					<Link className="HomeTextLink" href="/docs/elements">All components <ArrowRight size={16} aria-hidden="true" /></Link>
				) : (
					<z-button
						kind="outline"
						size="sm"
						className="DreamSpeedBtn"
						title="Cycle through 1×, 2×, and 5× speed"
						onClick={cycleSpeed}
					>
						<FastForward slot="start" size={15} weight="bold" aria-hidden="true" />
						<span>Scroll speed</span>
						<z-badge slot="end" kind="soft" tone="secondary" size="sm">
							{speed}×
						</z-badge>
					</z-button>
				)}
			</header>

			<div
				ref={stageRef}
				className={`DreamscapeStage${isStaticMode && !hasGrid ? ' is-static' : ''}`}
				role="region"
				aria-label="Interactive component examples"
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
							style={hasGrid ? undefined : { inlineSize: cluster.width }}
						>
							{hasGrid && <z-eyebrow>{preset === 'artcraft' && String(index + 1).padStart(2, '0') + ' / '}{cluster.label}</z-eyebrow>}
							{cluster.render()}
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

const flattenPages = (entries: Array<DocPageT | DocGroupT>): DocPageT[] =>
	entries.flatMap((entry) => (isGroup(entry) ? flattenPages(entry.items) : [entry]))

const CATEGORY_EXAMPLES: Record<string, string> = {
	Typography: 'Headings, labels, shortcuts',
	Layout: 'Grids, cards, resizable panels',
	Actions: 'Buttons, toggles, toolbars',
	Forms: 'Inputs, calendars, file uploads',
	Feedback: 'Toasts, alerts, progress bars',
	Overlays: 'Dialogs, sheets, menus',
	Navigation: 'Sidebars, tabs, breadcrumbs',
	'Data display': 'Tables, charts, timelines',
	'Drag & drop': 'Sortable lists and drop targets',
	Effects: 'Marquees and pointer tracking'
}

type CategoryCardItemT = {
	key: string
	title: string
	subtitle: string
	href: string
}

export const CategoryDirectory = () => {
	const isArtCraft = usePreset() === 'artcraft'
	const elementsSection = sectionById('elements')!
	const groups = elementsSection.nav.filter(isGroup)
	const pageCount = flattenPages(elementsSection.nav).length
	const totalElements = pageCount + Object.keys(ELEMENT_PART_PARENTS).length
	const totalBlocks = ALL_BLOCKS.length

	const categoryCards: CategoryCardItemT[] = [
		...groups.map((group) => {
			const slug = elementCategorySlug(group.label)
			return {
				key: group.label,
				title: group.label,
				subtitle: CATEGORY_EXAMPLES[group.label] ?? flattenPages(group.items).slice(0, 3).map(page => page.label).join(', '),
				href: `/docs/elements#${slug}`
			}
		}),
		{
			key: 'Blocks',
			title: 'Blocks',
			subtitle: `${totalBlocks} examples to copy`,
			href: '/blocks'
		},
		{
			key: 'All elements',
			title: 'All components',
			subtitle: `${totalElements} web components`,
			href: '/docs/elements'
		}
	]

	return (
		<section className="HomeBand CategorySection" aria-labelledby="categories-heading">
			<h2 id="categories-heading" data-index="03/Catalog" className="HomeSectionHeading CategoryHeading">
				Find a component
			</h2>

			<z-grid columns="1" smallColumns="2" largeColumns="4" gap="5" isFullWidth>
				{categoryCards.map((item, index) => (
					<Link key={item.key} href={item.href} className="CatCardLink">
						<z-card gap={isArtCraft ? '4' : '0'} isReactive className="CatVisualCard">
							{isArtCraft && <z-eyebrow>{String(index + 1).padStart(2, '0')} / {item.title}</z-eyebrow>}
							<div className="CatVisualStage">
								<CategoryIllustration category={item.key} />
							</div>
							<z-column gap="1" padding={isArtCraft ? '0' : '4'} className="CatVisualMeta">
								<span className="CatVisualTitle">{isArtCraft ? <>Explore {item.title.toLowerCase()} <ArrowUpRight size={16} aria-hidden="true" /></> : item.title}</span>
								<span className="CatVisualSubtitle">{item.subtitle}</span>
							</z-column>
						</z-card>
					</Link>
				))}
			</z-grid>
		</section>
	)
}

type PillarT = {
	index: string
	title: string
	body: string
	href: string
	linkLabel: string
	file?: boolean
}

const SELLING_POINTS: readonly PillarT[] = [
	{
		index: '01',
		title: 'See your brand on a real screen',
		body: 'Change the typeface, tighten the spacing, or try your brand colors on a live dashboard. Export the result as CSS or a Tailwind theme.',
		href: '/studio',
		linkLabel: 'Open Theme Studio'
	},
	{
		index: '02',
		title: 'Try it without a mouse',
		body: 'Open a dialog and press Tab. Focus stays inside until you close it. Press Escape and you’re back on the button that opened it.',
		href: '/docs/elements/z-dialog',
		linkLabel: 'Try the dialog'
	},
	{
		index: '03',
		title: 'Typed props and events',
		body: 'Zest includes TypeScript definitions and React wrappers. Your editor can suggest button props and show you exactly what a switch sends to onChange.',
		href: '/docs/guide/typescript',
		linkLabel: 'See the TypeScript setup'
	},
	{
		index: '04',
		title: 'Give your coding agent the docs',
		body: 'Ask your agent to build a date picker and give it llms.txt. It can look up how Zest handles date ranges and copy a working calendar example.',
		href: `${import.meta.env.BASE_URL}llms.txt`,
		file: true,
		linkLabel: 'Open llms.txt'
	}
]

export const SellingPointsBand = () => (
	<section className="HomeBand PillarsSection" aria-labelledby="pillars-heading">
		<h2 id="pillars-heading" data-index="05/Principles" className="HomeSectionHeading PillarsHeading">
			Why Zest?
		</h2>

		<div className="PillarsGrid">
			{SELLING_POINTS.map(pillar => {
				const Destination = pillar.file ? 'a' : Link
				return (
					<article key={pillar.index} className="PillarBlock">
						<span className="PillarIndex" aria-hidden="true">
							{pillar.index}
						</span>
						<h3 className="PillarTitle">{pillar.title}</h3>
						<p className="PillarBody">{pillar.body}</p>
						<Destination href={pillar.href} className="PillarLink">
							{pillar.linkLabel}
							<ArrowUpRight size={15} weight="bold" aria-hidden="true" />
						</Destination>
					</article>
				)
			})}
		</div>
	</section>
)

const SIGNUP_FORM = `<form action="/subscribe" method="post">
  <z-field label="Email">
    <z-input
      type="email"
      name="email"
      is-required
    ></z-input>
  </z-field>
  <z-button type="submit">Subscribe</z-button>
</form>`

const STACK_SNIPPETS: Record<FrameworkT, { filename: string; lang: string; code: string }> = {
	html: { filename: 'index.html', lang: 'html', code: SIGNUP_FORM },
	react: {
		filename: 'SignupForm.tsx',
		lang: 'tsx',
		code: `import {
  ZField, ZInput, ZButton
} from '@tasteee/zest/react'

export function SignupForm() {
  return (
    <form action="/subscribe" method="post">
      <ZField label="Email">
        <ZInput type="email" name="email" isRequired />
      </ZField>
      <ZButton type="submit">Subscribe</ZButton>
    </form>
  )
}`
	},
	vue: {
		filename: 'SignupForm.vue',
		lang: 'html',
		code: `<script setup>
import '@tasteee/zest'
</script>

<template>
  ${SIGNUP_FORM.replaceAll('\n', '\n  ')}
</template>`
	},
	svelte: {
		filename: 'SignupForm.svelte',
		lang: 'html',
		code: `<script>
  import '@tasteee/zest'
</script>

${SIGNUP_FORM}`
	},
	solid: {
		filename: 'SignupForm.tsx',
		lang: 'tsx',
		code: `import '@tasteee/zest'

export const SignupForm = () => (
  <form action="/subscribe" method="post">
    <z-field label="Email">
      <z-input type="email" name="email" is-required="" />
    </z-field>
    <z-button type="submit">Subscribe</z-button>
  </form>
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
					<h2 id="stack-heading" data-index="04/Frameworks" className="HomeSectionHeading">
						A signup form in {FRAMEWORK_LABELS[framework]}
					</h2>
					<p className="FrameworkLede">
						Zest inputs work with native forms. The browser checks the email address and includes it in
						the submission. Your server handles the signup.
					</p>
					<z-row gap="3" doesWrap isFullWidth>
						<z-button kind="outline" onClick={() => navigate(`/docs/guide/${framework}`)}>
							{FRAMEWORK_LABELS[framework]} guide
							<ArrowRight slot="end" size={16} aria-hidden="true" />
						</z-button>
						<z-button kind="ghost" onClick={() => navigate('/docs/guide/installation')}>
							Install Zest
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
