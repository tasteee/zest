import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'wouter'
import { ArrowRight, FastForward } from '@phosphor-icons/react'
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
   Centered header + 1x / 2x / 5x scroll-speed control, above
   a two-row horizontal dreamscape of real, full-scale Zest
   components. Hovering or focusing freezes the scroll so
   visitors can interact directly with every visible element.
   Zero navigation links or navigating buttons inside.
   ════════════════════════════════════════════════════════════ */

const SPEED_STEPS = [1, 2, 5] as const
type SpeedStepT = (typeof SPEED_STEPS)[number]

const DEMO_COLOR_OPTIONS: NestedOptionT[] = [
	{ value: 'oklch', label: 'OKLCH perceptual' },
	{ value: 'oklab', label: 'OKLab neutral mix' },
	{ value: 'p3', label: 'Display P3' }
]

const DEMO_RANGE: RangeValueT = [120, 4800]
const DEMO_RANGE_HANDLES = [{ label: 'Low cut' }, { label: 'High cut', tone: 'tertiary' }]
const SPARK_DATA = [22, 28, 25, 36, 44, 41, 56, 62, 74]

type DreamTileT = {
	id: string
	title: string
	render: () => React.ReactNode
}

const DREAM_ROW_A: readonly DreamTileT[] = [
	{
		id: 'controls',
		title: 'Selection controls',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-row alignsX="between" alignsY="center" doesWrap gap="3" isFullWidth>
					<z-switch isChecked label="Auto-save" />
					<z-checkbox isChecked label="Passkeys" />
				</z-row>
				<z-radio-group value="dark" isHorizontal>
					<z-radio value="light" label="Light" />
					<z-radio value="dark" label="Dark" />
					<z-radio value="auto" label="Auto" />
				</z-radio-group>
			</z-column>
		)
	},
	{
		id: 'slider',
		title: 'Sliders & ranges',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-field label="Exposure">
					<z-slider value={68} min={0} max={100} valueSuffix="%" tone="secondary" doesShowValue />
				</z-field>
				<z-field label="Bandpass">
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
			</z-column>
		)
	},
	{
		id: 'actions',
		title: 'Buttons & chips',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-row gap="2" doesWrap isFullWidth>
					<z-button
						kind="solid"
						tone="primary"
						onClick={() => toaster.show({ tone: 'success', title: 'Action triggered', description: 'Live button inside the dreamscape.' })}
					>
						Publish
					</z-button>
					<z-button kind="outline" tone="secondary">Preview</z-button>
					<z-button kind="soft" tone="tertiary">Draft</z-button>
				</z-row>
				<z-row gap="2" doesWrap isFullWidth>
					<z-chip isSelected>Accessible</z-chip>
					<z-chip>Tree-shaken</z-chip>
					<z-chip>Zero deps</z-chip>
				</z-row>
			</z-column>
		)
	},
	{
		id: 'avatars',
		title: 'Presence & identity',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-row alignsX="between" alignsY="center" doesWrap gap="3" isFullWidth>
					<z-avatar-stack max={4}>
						<z-avatar initials="EV" name="Elena Vance" status="online" />
						<z-avatar initials="MC" name="Marcus Chen" status="online" />
						<z-avatar initials="ST" name="Sora Takahashi" status="busy" />
						<z-avatar initials="NO" name="Nadia Okafor" />
						<z-avatar initials="AK" name="Aria Kim" />
					</z-avatar-stack>
					<z-badge tone="secondary">Core Team</z-badge>
				</z-row>
				<z-status-dot status="online" doesPulse label="4 teammates active right now" />
			</z-column>
		)
	},
	{
		id: 'fields',
		title: 'Fields & selects',
		render: () => (
			<z-column gap="3" isFullWidth>
				<z-field label="Workspace name">
					<z-input value="Zest Studio" canClear />
				</z-field>
				<z-select value="oklch" options={DEMO_COLOR_OPTIONS} aria-label="Color space" />
			</z-column>
		)
	}
]

const DREAM_ROW_B: readonly DreamTileT[] = [
	{
		id: 'meters',
		title: 'Progress & meters',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-column gap="2" isFullWidth>
					<z-row alignsX="between" alignsY="center" isFullWidth>
						<z-text size="sm">Bundle check</z-text>
						<z-text size="sm" color="muted">74%</z-text>
					</z-row>
					<z-progress value={74} aria-label="Bundle check progress" />
				</z-column>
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
		id: 'sparkline',
		title: 'Charts & metrics',
		render: () => (
			<z-column gap="3" isFullWidth>
				<z-row alignsX="between" alignsY="center" isFullWidth>
					<z-stat value="1.42M" label="Requests / min" size="md" color="secondary" />
					<z-badge tone="success">+14.2%</z-badge>
				</z-row>
				<z-chart type="sparkline" curve="smooth" height="58px" data={SPARK_DATA} tone="secondary" />
			</z-column>
		)
	},
	{
		id: 'toggle-group',
		title: 'Segmented toggles & scrubbers',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-toggle-button-group value={['grid']} aria-label="Canvas view mode">
					<z-toggle-button-group-item value="list">List</z-toggle-button-group-item>
					<z-toggle-button-group-item value="grid">Grid</z-toggle-button-group-item>
					<z-toggle-button-group-item value="board">Board</z-toggle-button-group-item>
				</z-toggle-button-group>
				<z-number-input
					value={124}
					min={40}
					max={240}
					valueSuffix=" BPM"
					canScrub
					hasStepperButtons
					aria-label="Scrubbable tempo BPM"
				/>
			</z-column>
		)
	},
	{
		id: 'tabs-rating',
		title: 'Tabs & feedback',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-tabs value="tokens" kind="pill">
					<z-tab value="tokens">Tokens</z-tab>
					<z-tab value="parts">Parts</z-tab>
					<z-tab value="a11y">A11y</z-tab>
				</z-tabs>
				<z-row alignsX="between" alignsY="center" isFullWidth>
					<z-rating value={4} aria-label="Component rating" />
					<z-badge tone="tertiary">Interactive</z-badge>
				</z-row>
			</z-column>
		)
	},
	{
		id: 'otp-alert',
		title: 'Passcode & alerts',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-input-otp length={4} value="48" aria-label="Four-digit demo code" />
				<z-alert tone="secondary">
					Hover pauses the stream so every control responds live.
				</z-alert>
			</z-column>
		)
	}
]

const DreamscapeRow = ({
	tiles,
	speed,
	isReversed
}: {
	tiles: readonly DreamTileT[]
	speed: SpeedStepT
	isReversed?: boolean
}) => {
	const streamRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const el = streamRef.current
		if (!el || typeof el.getAnimations !== 'function') return
		for (const anim of el.getAnimations()) {
			anim.updatePlaybackRate(speed)
		}
	}, [speed])

	return (
		<div className="DreamRowViewport">
			<div ref={streamRef} className={isReversed ? 'DreamStream is-reversed' : 'DreamStream'}>
				<div className="DreamTrack">
					{tiles.map((tile) => (
						<z-card key={tile.id} gap="4" className="DreamTile">
							<z-text size="sm" color="muted" weight={500}>{tile.title}</z-text>
							{tile.render()}
						</z-card>
					))}
				</div>
				<div className="DreamTrack DreamTrackClone" aria-hidden="true" inert>
					{tiles.map((tile) => (
						<z-card key={`clone-${tile.id}`} gap="4" className="DreamTile">
							<z-text size="sm" color="muted" weight={500}>{tile.title}</z-text>
							{tile.render()}
						</z-card>
					))}
				</div>
			</div>
		</div>
	)
}

export const LiveComponentShowcase = () => {
	const [speedIndex, setSpeedIndex] = useState(0)
	const speed = SPEED_STEPS[speedIndex]

	const cycleSpeed = () => {
		setSpeedIndex((prev) => (prev + 1) % SPEED_STEPS.length)
	}

	return (
		<section className="DreamscapeSection" aria-labelledby="showcase-heading">
			<z-section space="20">
				<z-column gap="8" isFullWidth>
					{/* Centered vertical header + speed swap control */}
					<z-column alignsX="center" gap="4" isFullWidth doesWrapText className="DreamscapeHeader">
						<z-eyebrow hasRule tone="secondary">Live components</z-eyebrow>
						<z-heading id="showcase-heading" tag="h2" size="lg">
							One language across every primitive.
						</z-heading>
						<z-text color="muted" className="DreamscapeLede">
							Every tile below is a real, working Zest element. Hover or focus the stream to pause and
							interact directly—or cycle the drift speed.
						</z-text>

						<z-row alignsX="center" alignsY="center" gap="3" paddingTop="2">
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
						</z-row>
					</z-column>

					{/* Horizontal dreamscape stage */}
					<div className="DreamscapeStage" aria-label="Horizontally scrolling live component dreamscape">
						<DreamscapeRow tiles={DREAM_ROW_A} speed={speed} />
						<DreamscapeRow tiles={DREAM_ROW_B} speed={speed} isReversed />
					</div>
				</z-column>
			</z-section>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   Section 3 — Browse Components by Category
   Clean, uniform 4-column Untitled-UI-inspired visual grid.
   Each card pairs a uniform 16:10 token-driven illustration
   with a crisp category title and element count, linking
   directly to its corresponding docs section.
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
		<section aria-labelledby="categories-heading">
			<z-section space="20">
				<z-column gap="10" isFullWidth>
					<z-column alignsX="center" gap="4" isFullWidth doesWrapText className="CategoryHeader">
						<z-eyebrow hasRule tone="secondary">Components</z-eyebrow>
						<z-heading id="categories-heading" tag="h2" size="lg">
							Browse components by category
						</z-heading>
						<z-text color="muted" className="CategoryHeaderLede">
							{totalElements} accessible web components and {totalBlocks} ready-to-copy blocks,
							organized the same way as the documentation.
						</z-text>
					</z-column>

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
				</z-column>
			</z-section>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   Section 4 — Supporting Capability: Any Framework, Your Brand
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
		<section aria-labelledby="stack-heading">
			<z-section space="20">
				<z-grid columns="1" largeColumns="2" gap="8" alignsY="center" isFullWidth>
					<z-column gap="5" isFullWidth>
						<z-eyebrow hasRule tone="primary">Portable by design</z-eyebrow>
						<z-heading id="stack-heading" tag="h2" size="lg">
							Works in your framework. Adapts to your brand.
						</z-heading>
						<z-text color="muted">
							Because Zest ships as standard custom elements—with typed React wrappers and native Vue
							and Svelte typings—the same UI travels across apps without rewrites. Override a handful of
							CSS custom properties to apply your own brand palette, radius, typography, and surface style.
						</z-text>
						<z-row gap="3" doesWrap isFullWidth>
							<z-button kind="outline" onClick={() => navigate('/docs/guide/theming')}>
								Theming guide
								<ArrowRight slot="end" size={16} aria-hidden="true" />
							</z-button>
							<z-button kind="ghost" onClick={() => navigate('/docs/foundations/principles')}>
								Architecture rules
							</z-button>
						</z-row>
					</z-column>

					<z-surface level="1" isBordered radius="xl" padding="5" isFullWidth>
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
								language={snippet.lang}
								filename={snippet.filename}
								code={snippet.code}
								isFlush
							/>
						</z-column>
					</z-surface>
				</z-grid>
			</z-section>
		</section>
	)
}
