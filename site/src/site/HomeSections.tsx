import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { ArrowRight, Check, Pause, Play } from '@phosphor-icons/react'
import { toaster, type NestedOptionT, type RangeValueT } from '@tasteee/zest'
import { isGroup, sectionById, type DocGroupT, type DocPageT } from '@app/docs/nav'
import { elementCategorySlug } from '@app/docs/ElementsIndex'
import {
	FRAMEWORK_LABELS,
	FRAMEWORKS,
	useFramework,
	writeStoredFramework,
	type FrameworkT
} from '@app/docs/frameworks/framework-storage'

/* ════════════════════════════════════════════════════════════
   Section 2 — Signature Live Component Showcase
   (Structural reference: Tink "Design systems" split layout)
   Stationary introduction on the left, bounded vertically
   drifting column of real full-size Zest examples on the right.
   Pauses on hover, focus-within, pointer interaction, or via
   the explicit Pause/Resume control. Stationary on narrow
   screens and when reduced motion is enabled.
   ════════════════════════════════════════════════════════════ */

const DEMO_COLOR_OPTIONS: NestedOptionT[] = [
	{ value: 'oklch', label: 'OKLCH perceptual' },
	{ value: 'oklab', label: 'OKLab neutral mix' },
	{ value: 'p3', label: 'Display P3' }
]

const DEMO_RANGE: RangeValueT = [120, 4800]
const DEMO_RANGE_HANDLES = [{ label: 'Low cut' }, { label: 'High cut', tone: 'tertiary' }]

type ShowcaseTileT = {
	id: string
	title: string
	isPrimaryOnMobile?: boolean
	render: () => React.ReactNode
}

const SHOWCASE_TILES: readonly ShowcaseTileT[] = [
	{
		id: 'controls',
		title: 'Selection controls',
		isPrimaryOnMobile: true,
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-row alignsX="between" alignsY="center" doesWrap gap="4" isFullWidth>
					<z-switch isChecked label="Auto-save workspace" />
					<z-checkbox isChecked label="Require passkeys" />
				</z-row>
				<z-radio-group value="dark" isHorizontal>
					<z-radio value="light" label="Light" />
					<z-radio value="dark" label="Dark" />
					<z-radio value="system" label="System" />
				</z-radio-group>
			</z-column>
		)
	},
	{
		id: 'range',
		title: 'Sliders & multi-handle ranges',
		isPrimaryOnMobile: true,
		render: () => (
			<z-column gap="4" isFullWidth>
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
			</z-column>
		)
	},
	{
		id: 'progress',
		title: 'Progress & segmented meters',
		isPrimaryOnMobile: true,
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-column gap="2" isFullWidth>
					<z-row alignsX="between" alignsY="center" isFullWidth>
						<z-text size="sm">Bundle verification</z-text>
						<z-text size="sm" color="muted">74%</z-text>
					</z-row>
					<z-progress value={74} aria-label="Bundle verification progress" />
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
		id: 'avatars',
		title: 'People, presence & status',
		isPrimaryOnMobile: true,
		render: () => (
			<z-row alignsX="between" alignsY="center" doesWrap gap="4" isFullWidth>
				<z-avatar-stack max={4}>
					<z-avatar initials="EV" name="Elena Vance" status="online" />
					<z-avatar initials="MC" name="Marcus Chen" status="online" />
					<z-avatar initials="ST" name="Sora Takahashi" status="busy" />
					<z-avatar initials="NO" name="Nadia Okafor" />
					<z-avatar initials="AK" name="Aria Kim" />
				</z-avatar-stack>
				<z-row alignsY="center" gap="3" doesWrap>
					<z-status-dot status="online" doesPulse label="4 active" />
					<z-badge tone="secondary">Design Systems</z-badge>
				</z-row>
			</z-row>
		)
	},
	{
		id: 'actions',
		title: 'Buttons, tones & interactive chips',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-row gap="2" doesWrap isFullWidth>
					<z-button
						kind="solid"
						tone="primary"
						onClick={() => toaster.show({ tone: 'success', title: 'Published changes' })}
					>
						Publish
					</z-button>
					<z-button kind="outline" tone="secondary">Preview</z-button>
					<z-button kind="soft" tone="tertiary">Schedule</z-button>
					<z-button kind="ghost">Cancel</z-button>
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
		id: 'fields',
		title: 'Fields, inputs & selects',
		render: () => (
			<z-column gap="4" isFullWidth>
				<z-field label="Workspace name" description="Shared across URLs and CLI output.">
					<z-input value="Zest Studio" canClear />
				</z-field>
				<z-field label="Color space">
					<z-select value="oklch" options={DEMO_COLOR_OPTIONS} />
				</z-field>
			</z-column>
		)
	}
]

const SHOWCASE_POINTS = [
	'Keyboard navigation, focus management, and ARIA built into every control',
	'Native FormData participation and single-source-of-truth validation',
	'Tokenized CSS custom properties—apply any brand or visual identity cleanly',
	'Standard custom elements with zero runtime dependencies'
] as const

export const LiveComponentShowcase = () => {
	const [, navigate] = useLocation()
	const [isPaused, setIsPaused] = useState(false)

	return (
		<section aria-labelledby="showcase-heading">
			<z-section space="20">
				<div className="ShowcaseSplit">
					{/* Left: stationary introduction */}
					<z-column gap="5" className="ShowcaseIntro">
						<z-eyebrow hasRule tone="secondary">Design system</z-eyebrow>
						<z-heading id="showcase-heading" tag="h2" size="lg">
							One language across every primitive.
						</z-heading>
						<z-text color="muted">
							Each element ships with restrained defaults, cohesive sizing, and predictable interaction
							contracts. Reach for one control or compose an entire workspace—and override the token
							layer whenever you want to apply your own brand identity.
						</z-text>

						<ul className="ShowcaseChecklist">
							{SHOWCASE_POINTS.map((point) => (
								<li key={point}>
									<span className="ShowcaseCheckIcon" aria-hidden="true">
										<Check size={14} weight="bold" />
									</span>
									<z-text tag="span" size="sm">{point}</z-text>
								</li>
							))}
						</ul>

						<z-row gap="3" alignsY="center" doesWrap paddingTop="2">
							<z-button kind="outline" onClick={() => navigate('/docs/elements')}>
								Explore all elements
								<ArrowRight slot="end" size={16} aria-hidden="true" />
							</z-button>
							<z-button
								kind="ghost"
								className="ShowcasePauseBtn"
								onClick={() => setIsPaused((prev) => !prev)}
							>
								{isPaused ? (
									<Play slot="start" size={15} weight="fill" aria-hidden="true" />
								) : (
									<Pause slot="start" size={15} weight="fill" aria-hidden="true" />
								)}
								{isPaused ? 'Resume motion' : 'Pause motion'}
							</z-button>
						</z-row>
					</z-column>

					{/* Right: bounded vertically drifting live column on desktop; stationary on narrow/reduced-motion */}
					<div
						className={isPaused ? 'ShowcaseStage is-paused' : 'ShowcaseStage'}
						aria-label="Live interactive component showcase"
					>
						<div className="ShowcaseStream">
							{/* Live interactive set */}
							<div className="ShowcaseTrack">
								{SHOWCASE_TILES.map((tile) => (
									<z-card
										key={tile.id}
										gap="4"
										className={tile.isPrimaryOnMobile ? 'ShowcaseTile' : 'ShowcaseTile is-desktop-only'}
									>
										<z-text size="sm" color="muted" weight={500}>{tile.title}</z-text>
										{tile.render()}
									</z-card>
								))}
							</div>

							{/* Seamless loop duplicate — desktop animated only, inert & hidden from AT */}
							<div className="ShowcaseTrack ShowcaseTrackClone" aria-hidden="true" inert>
								{SHOWCASE_TILES.map((tile) => (
									<z-card key={`clone-${tile.id}`} gap="4" className="ShowcaseTile">
										<z-text size="sm" color="muted" weight={500}>{tile.title}</z-text>
										{tile.render()}
									</z-card>
								))}
							</div>
						</div>
					</div>
				</div>
			</z-section>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   Section 3 — Browse Components by Category
   Stationary, easy-to-scan index mirroring the real docs
   navigation in site/src/docs/nav.ts. Every category links
   directly to /docs/elements#<category-slug>.
   ════════════════════════════════════════════════════════════ */

const flattenPages = (entries: Array<DocPageT | DocGroupT>): DocPageT[] =>
	entries.flatMap((entry) => (isGroup(entry) ? flattenPages(entry.items) : [entry]))

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
	Typography: 'Display titles, headings, prose, labels, eyebrows, and keyboard keycaps.',
	Layout: 'Box-model primitives, rows, columns, grids, surfaces, cards, and resizable split panes.',
	Actions: 'Buttons, toggle groups, links, toolbars, and theme switchers.',
	Forms: 'Fields, inputs, selects, comboboxes, sliders, date/time pickers, OTP, and file uploads.',
	Feedback: 'Live alerts, static callouts, banners, toasters, progress bars, meters, and skeletons.',
	Overlays: 'Top-layer dialogs, sheets, drawers, popovers, hover cards, tooltips, menus, and ⌘K command.',
	Navigation: 'Tabs, sidebars, breadcrumbs, steppers, pagination, nav menus, docks, and accordions.',
	'Data display': 'Tables, virtualized lists, interactive SVG charts, trees, timelines, avatars, and code blocks.',
	'Drag & drop': 'Composable draggable sources, drop targets, and keyboard-accessible sortable lists.',
	Effects: 'Marquee motion and subtle pointer-reactive surfaces.'
}

const FEATURED_SLUGS_BY_CATEGORY: Record<string, string[]> = {
	Forms: ['z-field', 'z-input', 'z-select', 'z-slider', 'z-date-input'],
	Overlays: ['z-dialog', 'z-sheet', 'z-popover', 'z-menu', 'z-command'],
	'Data display': ['z-table', 'z-chart', 'z-virtual-list', 'z-tree', 'z-code-block'],
	Navigation: ['z-tabs', 'z-sidebar', 'z-breadcrumbs', 'z-accordion', 'z-stepper'],
	Layout: ['z-row', 'z-grid', 'z-card', 'z-surface', 'z-resizable-panels'],
	Feedback: ['z-alert', 'z-callout', 'z-toaster', 'z-progress', 'z-meter'],
	Actions: ['z-button', 'z-toggle-button-group', 'z-toolbar', 'z-theme-switcher'],
	Typography: ['z-display', 'z-heading', 'z-text', 'z-eyebrow', 'z-kbd'],
	'Drag & drop': ['z-sortable', 'z-draggable', 'z-drop-target'],
	Effects: ['z-marquee', 'z-pointer-follow']
}

export const CategoryDirectory = () => {
	const [, navigate] = useLocation()
	const elementsSection = sectionById('elements')!
	const groups = elementsSection.nav.filter(isGroup)

	return (
		<section aria-labelledby="categories-heading">
			<z-section space="20">
				<z-column gap="8" isFullWidth>
					<z-row alignsX="between" alignsY="end" doesWrap gap="4" isFullWidth>
						<z-column gap="3" maxWidth="42rem">
							<z-eyebrow hasRule tone="tertiary">Reference</z-eyebrow>
							<z-heading id="categories-heading" tag="h2" size="lg">
								Browse components by category
							</z-heading>
							<z-text color="muted">
								Every category maps directly to the documentation. Jump to a group or open the full
								index to inspect attributes, slots, and live demos.
							</z-text>
						</z-column>

						<z-button kind="outline" onClick={() => navigate('/docs/elements')}>
							All 143 elements
							<ArrowRight slot="end" size={16} aria-hidden="true" />
						</z-button>
					</z-row>

					<z-grid columns="1" mediumColumns="2" gap="5" isFullWidth>
						{groups.map((group) => {
							const pages = flattenPages(group.items)
							const slug = elementCategorySlug(group.label)
							const featuredSlugs = FEATURED_SLUGS_BY_CATEGORY[group.label]
							const featured = featuredSlugs
								? featuredSlugs
										.map((s) => pages.find((p) => p.slug === s))
										.filter((p): p is DocPageT => Boolean(p))
								: pages.slice(0, 4)

							return (
								<z-card key={group.label} gap="4" isReactive className="CategoryCard">
									<z-row alignsX="between" alignsY="center" gap="3" isFullWidth>
										<Link href={`/docs/elements#${slug}`} className="CategoryTitleLink">
											<span>{group.label}</span>
											<ArrowRight size={16} aria-hidden="true" />
										</Link>
										<z-badge kind="soft" size="sm">{pages.length}</z-badge>
									</z-row>

									<z-text size="sm" color="muted">
										{CATEGORY_DESCRIPTIONS[group.label] ?? `Explore ${pages.length} ${group.label.toLowerCase()} elements.`}
									</z-text>

									<z-row gap="2" doesWrap isFullWidth className="CategoryLinksRow">
										{featured.map((page) => (
											<Link
												key={page.slug}
												href={`/docs/elements/${page.slug}`}
												className="CategoryElementLink"
											>
												<code>{page.slug}</code>
											</Link>
										))}
										{pages.length > featured.length && (
											<Link href={`/docs/elements#${slug}`} className="CategoryMoreLink">
												+{pages.length - featured.length} more
											</Link>
										)}
									</z-row>
								</z-card>
							)
						})}
					</z-grid>
				</z-column>
			</z-section>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   Section 4 — Supporting Capability: Any Framework, Your Brand
   Calm split section showing framework interoperability and
   token-driven brand customization without competing motion.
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
