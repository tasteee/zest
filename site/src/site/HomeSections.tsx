import { useEffect, useRef, useState } from 'react'
import { Link } from 'wouter'
import {
	ArrowRight,
	ArrowUpRight,
	Check,
	Copy,
	Cube,
	FileText,
	Keyboard,
	Package,
	Palette,
	Robot,
	ShieldCheck,
	Sliders,
	Stack
} from '@phosphor-icons/react'
import { toaster, type NestedOptionT } from '@tasteee/zest'
import {
	applyPreset,
	PRESET_CHANGE_EVENT,
	readStoredPreset,
	THEME_PRESETS,
	type PresetIdT
} from '@app/docs/preset-storage'
import {
	FRAMEWORK_LABELS,
	FRAMEWORKS,
	useFramework,
	writeStoredFramework,
	type FrameworkT
} from '@app/docs/frameworks/framework-storage'

/* ════════════════════════════════════════════════════════════
   1. Seven Identities. One Codebase. (Scoped Live Presets)
   ════════════════════════════════════════════════════════════ */

export const IdentityStrip = () => {
	const [activePreset, setActivePreset] = useState<PresetIdT>(readStoredPreset)

	useEffect(() => {
		const sync = () => setActivePreset(readStoredPreset())
		window.addEventListener(PRESET_CHANGE_EVENT, sync)
		return () => window.removeEventListener(PRESET_CHANGE_EVENT, sync)
	}, [])

	return (
		<section className="HomeSection" aria-labelledby="identities-heading">
			<div className="HomeSectionHead">
				<div className="HomeSectionCopy">
					<z-eyebrow hasRule>01 · Visual Identity Engine</z-eyebrow>
					<h2 id="identities-heading" className="HomeSectionTitle">
						Seven distinct worlds. Zero markup changes.
					</h2>
					<p className="HomeSectionLede">
						Resting Zest is flat and hairline-bordered by default. One CSS preset sheet or a handful of structural
						tokens shifts every corner radius, surface material, shadow physics, border weight, and font stack across
						all 143 elements.
					</p>
				</div>
				<Link href="/docs/guide/theme-studio" className="HomeSectionLink">
					Customize in Theme Studio <ArrowRight size={15} aria-hidden="true" />
				</Link>
			</div>

			<div className="IdentityGrid">
				{THEME_PRESETS.map((preset) => {
					const isActive = preset.id === activePreset
					const isFeatured = preset.id === 'ink'
					const cardClass = [
						'IdentityCard',
						isActive ? 'is-active' : '',
						isFeatured ? 'is-featured' : ''
					]
						.filter(Boolean)
						.join(' ')
					return (
						<article
							key={preset.id}
							data-zest-preset={preset.id}
							className={cardClass}
						>
							<div className="IdentityCardTop">
								<div>
									<div className="IdentityNameRow">
										<h3 className="IdentityName">{preset.name}</h3>
										{isActive && <z-badge size="sm" tone="secondary">Active</z-badge>}
									</div>
									<p className="IdentityTagline">{preset.tagline}</p>
								</div>
								<z-button
									size="xs"
									kind={isActive ? 'solid' : 'outline'}
									tone="primary"
									onClick={() => {
										applyPreset(preset.id)
										toaster.show({
											title: `Applied ${preset.name} identity`,
											description: preset.dials
										})
									}}
								>
									{isActive ? 'Active' : 'Apply'}
								</z-button>
							</div>

							<div className="IdentitySpecimen">
								<z-card gap="3" className="IdentitySpecimenCard">
									<div className="IdentitySpecimenRow">
										<z-badge tone="secondary" size="sm">Tokenized</z-badge>
										<z-switch size="sm" isChecked label="Live" />
									</div>
									<z-input
										size="sm"
										aria-label={`${preset.name} preview input`}
										placeholder={`Try ${preset.name}…`}
									/>
									<div className="IdentitySpecimenRow">
										<z-button size="xs" kind="solid" tone="primary">Primary</z-button>
										<z-button size="xs" kind="outline" tone="secondary">Outline</z-button>
										<z-button size="xs" kind="ghost">Ghost</z-button>
									</div>
								</z-card>
							</div>

							<div className="IdentityFooter">
								<span className="IdentityDials">{preset.dials}</span>
								<code className="IdentityImport">
									{preset.importPath ?? '@tasteee/zest/ink.css'}
								</code>
							</div>
						</article>
					)
				})}
			</div>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   2. Architectural Bento (Live Proof of Engineering Depth)
   ════════════════════════════════════════════════════════════ */

const BUNDLE_BARS = [
	{ name: '@tasteee/zest/ssr.css', size: '1.2 kB', pct: 18, note: 'Zero-FOUC / zero-CLS' },
	{ name: '@tasteee/zest/z-dialog', size: '2.5 kB', pct: 36, note: 'Top-layer modal + focus trap' },
	{ name: '@tasteee/zest/ink.css', size: '3.1 kB', pct: 46, note: 'Complete OKLCH token engine' },
	{ name: '@tasteee/zest/z-input', size: '3.5 kB', pct: 52, note: 'Form-associated + validity' },
	{ name: '@tasteee/zest/z-button', size: '3.7 kB', pct: 56, note: '4 kinds · 6 tones · slots' },
	{ name: '@tasteee/zest/z-chart', size: '6.3 kB', pct: 92, note: 'Multi-series interactive SVG' }
] as const

const TAILWIND_SSR_CODE = `/* 1. Tailwind CSS v4 semantic bridge */
@import "tailwindcss";
@import "@tasteee/zest/ink.css";
@import "@tasteee/zest/tailwind.css";

/* 2. Declarative Shadow DOM SSR */
import { injectDeclarativeShadowDom } from '@tasteee/zest/ssr'
const html = injectDeclarativeShadowDom(renderedHtml)`

export const ArchitectureBento = () => {
	// Live Rule 18 interactive validity proof
	const [handle, setHandle] = useState('zest')
	const [isTaken, setIsTaken] = useState(true)
	const handleRef = useRef<HTMLElement>(null)

	// Live scoped ::part() + structural token dial proof
	const [scopedRadius, setScopedRadius] = useState(10)
	const [scopedBorder, setScopedBorder] = useState<'1px' | '1.5px' | '2px'>('1px')
	const [copiedLlms, setCopiedLlms] = useState(false)

	useEffect(() => {
		const el = handleRef.current
		if (!el) return
		const onInput = (event: Event) => {
			const val = (event as CustomEvent<{ value?: string }>).detail?.value ?? ''
			setHandle(val)
			setIsTaken(val.trim().toLowerCase() === 'zest')
		}
		el.addEventListener('input', onInput)
		return () => el.removeEventListener('input', onInput)
	}, [])

	const copyLlmsUrl = async () => {
		const url = `${window.location.origin}${import.meta.env.BASE_URL}llms-full.txt`
		try {
			await navigator.clipboard.writeText(url)
			setCopiedLlms(true)
			toaster.show({ tone: 'success', title: 'Copied llms-full.txt URL', description: 'Paste into Cursor, Antigravity, or Claude Code.' })
			window.setTimeout(() => setCopiedLlms(false), 1800)
		} catch {
			// clipboard blocked
		}
	}

	return (
		<section className="HomeSection" aria-labelledby="architecture-heading">
			<div className="HomeSectionHead">
				<div className="HomeSectionCopy">
					<z-eyebrow hasRule>02 · Engineering Rigor</z-eyebrow>
					<h2 id="architecture-heading" className="HomeSectionTitle">
						Built on 33 architectural invariants, not ad-hoc props.
					</h2>
					<p className="HomeSectionLede">
						Every element follows one rule: one authoritative source of truth per responsibility. No competing error
						flags, no shadow-DOM leaks, no framework lock-in, and zero runtime dependencies.
					</p>
				</div>
				<Link href="/docs/foundations/principles" className="HomeSectionLink">
					Read the architecture rules <ArrowRight size={15} aria-hidden="true" />
				</Link>
			</div>

			<div className="BentoGrid">
				{/* Tile 1: Wide — Rule 1 & Rule 18 Single Validity */}
				<article className="BentoTile is-wide">
					<div className="BentoTileHead">
						<span className="BentoIcon"><ShieldCheck size={17} aria-hidden="true" /></span>
						<div>
							<h3 className="BentoTitle">One Source of Truth &amp; Rule 18 Validity</h3>
							<p className="BentoDesc">
								Controls own required, disabled, size, and validity via <code>ElementInternals</code>.{' '}
								<code>z-field</code> observes them—never duplicating state or holding competing error strings.
							</p>
						</div>
					</div>
					<div className="BentoWell">
						<z-field label="Workspace slug" description='Type anything other than "zest" to clear custom-validity immediately.'>
							<z-badge slot="end" size="sm" tone={isTaken ? 'danger' : 'success'}>
								{isTaken ? ':state(user-invalid)' : ':state(valid)'}
							</z-badge>
							<z-input
								ref={handleRef as never}
								size="sm"
								value={handle}
								isRequired
								customValidity={isTaken ? 'That slug is reserved.' : ''}
							>
								<span slot="start" className="BentoSlugPrefix">zest.dev/</span>
							</z-input>
							<z-button
								slot="error-action"
								size="xs"
								kind="ghost"
								tone="primary"
								onClick={() => {
									setHandle('zest-studio')
									setIsTaken(false)
								}}
							>
								Try zest-studio
							</z-button>
						</z-field>
					</div>
				</article>

				{/* Tile 2: Scoped Structural Tokens + ::part() */}
				<article className="BentoTile">
					<div className="BentoTileHead">
						<span className="BentoIcon"><Sliders size={17} aria-hidden="true" /></span>
						<div>
							<h3 className="BentoTitle">Break the Shadow DOM Wall</h3>
							<p className="BentoDesc">
								100% of elements expose canonical <code>::part()</code> anatomy and <code>--z-*</code> tokens,
								re-derivable per subtree with <code>data-zest-scope</code>.
							</p>
						</div>
					</div>
					<div className="BentoWell">
						<div className="BentoDialRow">
							<label className="BentoDialControl">
								<span>Radius <strong className="HomeMonoTag">{scopedRadius}px</strong></span>
								<input
									type="range"
									min={0}
									max={20}
									step={2}
									value={scopedRadius}
									onChange={(e) => setScopedRadius(Number(e.currentTarget.value))}
								/>
							</label>
							<div className="BentoBorderToggle" role="group" aria-label="Scoped border width">
								{(['1px', '1.5px', '2px'] as const).map((bw) => (
									<button
										key={bw}
										type="button"
										aria-pressed={scopedBorder === bw}
										className={scopedBorder === bw ? 'WorkbenchSegBtn is-active' : 'WorkbenchSegBtn'}
										onClick={() => setScopedBorder(bw)}
									>
										{bw}
									</button>
								))}
							</div>
						</div>
						<div
							className="BentoScopedBox"
							data-zest-scope
							style={
								{
									'--base-radius': `${scopedRadius}px`,
									'--control-border-width': scopedBorder
								} as React.CSSProperties
							}
						>
							<z-input size="sm" aria-label="Scoped live token input" placeholder="Scoped subtree…" />
							<z-button size="sm" kind="solid" tone="secondary">Save</z-button>
						</div>
					</div>
				</article>

				{/* Tile 3: Bundle Budgets */}
				<article className="BentoTile">
					<div className="BentoTileHead">
						<span className="BentoIcon"><Package size={17} aria-hidden="true" /></span>
						<div>
							<h3 className="BentoTitle">Tree-Shaken &amp; Zero Runtime Deps</h3>
							<p className="BentoDesc">
								Import only the subpath elements you ship. Verified in CI to upgrade in complete isolation.
							</p>
						</div>
					</div>
					<div className="BentoWell BentoBars">
						{BUNDLE_BARS.map((bar) => (
							<div key={bar.name} className="BentoBarRow">
								<div className="BentoBarMeta">
									<code>{bar.name}</code>
									<span className="HomeMonoTag">{bar.size} gz</span>
								</div>
								<div className="BentoBarTrack" aria-hidden="true">
									<div className="BentoBarFill" style={{ inlineSize: `${bar.pct}%` }} />
								</div>
							</div>
						))}
					</div>
				</article>

				{/* Tile 4: Keyboard & A11y */}
				<article className="BentoTile">
					<div className="BentoTileHead">
						<span className="BentoIcon"><Keyboard size={17} aria-hidden="true" /></span>
						<div>
							<h3 className="BentoTitle">Roving Focus &amp; WCAG 2.2 Built-In</h3>
							<p className="BentoDesc">
								Arrow navigation, top-layer Popover API, hoverable tooltips (1.4.13), and automatic touch-target expansion.
							</p>
						</div>
					</div>
					<div className="BentoWell BentoA11yWell">
						<z-toggle-button-group size="sm" value={['grid']} aria-label="View density mode">
							<z-toggle-button-group-item value="list">List</z-toggle-button-group-item>
							<z-toggle-button-group-item value="grid">Grid</z-toggle-button-group-item>
							<z-toggle-button-group-item value="board">Board</z-toggle-button-group-item>
						</z-toggle-button-group>
						<div className="BentoKbdRow">
							<z-tooltip content="Moves focus inside group without activating (Rule 23)">
								<span className="BentoKbdGroup">
									<z-kbd>←</z-kbd>
									<z-kbd>→</z-kbd>
									<span>Navigate</span>
								</span>
							</z-tooltip>
							<span className="BentoKbdGroup">
								<z-kbd>Space</z-kbd>
								<span>Select</span>
							</span>
							<span className="BentoKbdGroup">
								<z-kbd>⌘</z-kbd>
								<z-kbd>K</z-kbd>
								<span>Search</span>
							</span>
						</div>
					</div>
				</article>

				{/* Tile 5: Wide — Tailwind v4 + DSD SSR */}
				<article className="BentoTile is-wide">
					<div className="BentoTileHead">
						<span className="BentoIcon"><Stack size={17} aria-hidden="true" /></span>
						<div>
							<h3 className="BentoTitle">Tailwind CSS v4 Bridge &amp; Declarative Shadow DOM SSR</h3>
							<p className="BentoDesc">
								First-class <code>@theme inline</code> utility bindings plus DOM-free SSR helpers for Next.js,
								Astro, Remix, and SvelteKit with zero FOUC or layout shift.
							</p>
						</div>
					</div>
					<div className="BentoCodeWrap">
						<z-code-block language="css" filename="app.css + server.ts" code={TAILWIND_SSR_CODE} isFlush />
					</div>
				</article>

				{/* Tile 6: AI-Native llms.txt & DESIGN.md */}
				<article className="BentoTile is-full">
					<div className="BentoAiBanner">
						<div className="BentoTileHead">
							<span className="BentoIcon"><Robot size={17} aria-hidden="true" /></span>
							<div>
								<h3 className="BentoTitle">AI-Native Specifications: llms.txt, CEM &amp; DESIGN.md</h3>
								<p className="BentoDesc">
									Auto-generated from <code>custom-elements.json</code> and <code>architecture.md</code> on every build so
									Cursor, Antigravity, Claude Code, and Copilot write idiomatic, zero-warning Zest code on the first shot.
								</p>
							</div>
						</div>
						<div className="BentoAiActions">
							<button type="button" className="HomeSubtleBtn" onClick={copyLlmsUrl}>
								{copiedLlms ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
								{copiedLlms ? 'Copied URL' : 'Copy llms-full.txt URL'}
							</button>
							<a href={`${import.meta.env.BASE_URL}llms.txt`} className="HomeSubtleBtn">
								<FileText size={14} aria-hidden="true" />
								llms.txt
								<ArrowUpRight size={13} aria-hidden="true" />
							</a>
							<a href={`${import.meta.env.BASE_URL}llms-full.txt`} className="HomeSubtleBtn">
								<Palette size={14} aria-hidden="true" />
								llms-full.txt
								<ArrowUpRight size={13} aria-hidden="true" />
							</a>
						</div>
					</div>
				</article>
			</div>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   3. Write Once. Run in Every Framework.
   ════════════════════════════════════════════════════════════ */

const FRAMEWORK_SNIPPETS: Record<FrameworkT, { filename: string; lang: string; code: string }> = {
	html: {
		filename: 'deploy-card.html',
		lang: 'html',
		code: `<z-card
  heading="Deploy to Edge"
  description="Zero-downtime rollout across 18 regions."
>
  <z-field label="Target branch">
    <z-input name="branch" value="main" is-required></z-input>
  </z-field>
  <z-switch
    name="canary"
    is-checked
    label="Enable 10% canary traffic"
  ></z-switch>
  <z-row aligns-x="end" gap="2">
    <z-button kind="outline">Preview</z-button>
    <z-button kind="solid" tone="primary">Deploy release</z-button>
  </z-row>
</z-card>`
	},
	react: {
		filename: 'DeployCard.tsx',
		lang: 'tsx',
		code: `import {
  ZCard, ZField, ZInput, ZSwitch, ZRow, ZButton
} from '@tasteee/zest/react'

export function DeployCard() {
  return (
    <ZCard
      heading="Deploy to Edge"
      description="Zero-downtime rollout across 18 regions."
    >
      <ZField label="Target branch">
        <ZInput name="branch" value="main" isRequired />
      </ZField>
      <ZSwitch
        name="canary"
        isChecked
        label="Enable 10% canary traffic"
      />
      <ZRow alignsX="end" gap="2">
        <ZButton kind="outline">Preview</ZButton>
        <ZButton kind="solid" tone="primary">Deploy release</ZButton>
      </ZRow>
    </ZCard>
  )
}`
	},
	vue: {
		filename: 'DeployCard.vue',
		lang: 'html',
		code: `<script setup lang="ts">
import '@tasteee/zest/z-card'
import '@tasteee/zest/z-field'
import '@tasteee/zest/z-input'
import '@tasteee/zest/z-switch'
import '@tasteee/zest/z-button'
</script>

<template>
  <z-card
    heading="Deploy to Edge"
    description="Zero-downtime rollout across 18 regions."
  >
    <z-field label="Target branch">
      <z-input name="branch" value="main" is-required />
    </z-field>
    <z-switch name="canary" is-checked label="Enable 10% canary traffic" />
    <z-row aligns-x="end" gap="2">
      <z-button kind="outline">Preview</z-button>
      <z-button kind="solid" tone="primary">Deploy release</z-button>
    </z-row>
  </z-card>
</template>`
	},
	svelte: {
		filename: 'DeployCard.svelte',
		lang: 'html',
		code: `<script lang="ts">
  import '@tasteee/zest/z-card'
  import '@tasteee/zest/z-field'
  import '@tasteee/zest/z-input'
  import '@tasteee/zest/z-switch'
  import '@tasteee/zest/z-button'
</script>

<z-card
  heading="Deploy to Edge"
  description="Zero-downtime rollout across 18 regions."
>
  <z-field label="Target branch">
    <z-input name="branch" value="main" is-required />
  </z-field>
  <z-switch name="canary" is-checked label="Enable 10% canary traffic" />
  <z-row aligns-x="end" gap="2">
    <z-button kind="outline">Preview</z-button>
    <z-button kind="solid" tone="primary">Deploy release</z-button>
  </z-row>
</z-card>`
	},
	solid: {
		filename: 'DeployCard.tsx',
		lang: 'tsx',
		code: `import '@tasteee/zest/z-card'
import '@tasteee/zest/z-field'
import '@tasteee/zest/z-input'
import '@tasteee/zest/z-switch'
import '@tasteee/zest/z-button'

export const DeployCard = () => (
  <z-card
    heading="Deploy to Edge"
    description="Zero-downtime rollout across 18 regions."
  >
    <z-field label="Target branch">
      <z-input name="branch" value="main" is-required />
    </z-field>
    <z-switch name="canary" is-checked label="Enable 10% canary traffic" />
    <z-row aligns-x="end" gap="2">
      <z-button kind="outline">Preview</z-button>
      <z-button kind="solid" tone="primary">Deploy release</z-button>
    </z-row>
  </z-card>
)`
	}
}

export const FrameworkShowcase = () => {
	const framework = useFramework()
	const [branch, setBranch] = useState('main')
	const [canary, setCanary] = useState(true)
	const branchRef = useRef<HTMLElement>(null)

	useEffect(() => {
		const el = branchRef.current
		if (!el) return
		const onInput = (e: Event) => {
			setBranch((e as CustomEvent<{ value?: string }>).detail?.value ?? '')
		}
		el.addEventListener('input', onInput)
		return () => el.removeEventListener('input', onInput)
	}, [])

	const snippet = FRAMEWORK_SNIPPETS[framework]

	return (
		<section className="HomeSection" aria-labelledby="frameworks-heading">
			<div className="HomeSectionHead">
				<div className="HomeSectionCopy">
					<z-eyebrow hasRule>03 · Framework Agnostic</z-eyebrow>
					<h2 id="frameworks-heading" className="HomeSectionTitle">
						One component contract across every stack.
					</h2>
					<p className="HomeSectionLede">
						Standard custom elements under the hood, plus auto-generated React 18 &amp; 19 wrappers with zero{' '}
						<code>unknown</code> types, and native Vue &amp; Svelte IDE typings. Picking a stack here updates every
						example in the docs.
					</p>
				</div>
				<div className="FrameworkTabStrip" role="group" aria-label="Preferred framework">
					{FRAMEWORKS.map((fw) => (
						<button
							key={fw}
							type="button"
							aria-pressed={framework === fw}
							className={framework === fw ? 'WorkbenchSegBtn is-active' : 'WorkbenchSegBtn'}
							onClick={() => writeStoredFramework(fw)}
						>
							{FRAMEWORK_LABELS[fw]}
						</button>
					))}
				</div>
			</div>

			<div className="FrameworkSplit">
				<div className="FrameworkCodePane">
					<z-code-block language={snippet.lang} filename={snippet.filename} code={snippet.code} isFlush />
				</div>
				<div className="FrameworkLivePane">
					<div className="FrameworkLiveHeader">
						<span className="HomeMonoTag">Live rendered output · {FRAMEWORK_LABELS[framework]}</span>
						<z-status-dot status="online" label="Interactive" />
					</div>
					<div className="FrameworkLiveStage">
						<z-card heading="Deploy to Edge" description="Zero-downtime rollout across 18 regions." gap="4" style={{ padding: 'var(--space-5)' }}>
							<z-field label="Target branch">
								<z-input ref={branchRef as never} name="branch" value={branch} isRequired size="sm" />
							</z-field>
							<z-switch
								name="canary"
								size="sm"
								isChecked={canary}
								label="Enable 10% canary traffic"
								onClick={() => setCanary((v) => !v)}
							/>
							<z-row alignsX="end" gap="2" isFullWidth>
								<z-button
									size="sm"
									kind="outline"
									onClick={() =>
										toaster.show({
											title: 'Preview ready',
											description: `Ephemeral URL provisioned for ${branch || 'main'}.`
										})
									}
								>
									Preview
								</z-button>
								<z-button
									size="sm"
									kind="solid"
									tone="primary"
									onClick={() =>
										toaster.show({
											tone: 'success',
											title: `Deployed ${branch || 'main'}`,
											description: canary ? 'Routing 10% canary traffic across 18 edge POPs.' : 'Full production rollout live.'
										})
									}
								>
									Deploy release
								</z-button>
							</z-row>
						</z-card>
					</div>
				</div>
			</div>
		</section>
	)
}

/* ════════════════════════════════════════════════════════════
   4. Live Component Catalog Explorer (Breadth + Depth Proof)
   ════════════════════════════════════════════════════════════ */

type CatalogCategoryT = 'all' | 'forms' | 'data' | 'overlays' | 'layout' | 'feedback'

type CatalogItemT = {
	tag: string
	title: string
	category: Exclude<CatalogCategoryT, 'all'>
	blurb: string
	renderPreview: () => React.ReactNode
}

const MINI_SELECT_OPTIONS: NestedOptionT[] = [
	{ value: 'oklch', label: 'OKLCH Perceptual' },
	{ value: 'oklab', label: 'OKLab Blend' },
	{ value: 'p3', label: 'Display P3' }
]

const SPARK_DATA = [18, 24, 21, 32, 38, 35, 48, 54, 62]

const CATALOG_ITEMS: readonly CatalogItemT[] = [
	{
		tag: 'z-chart',
		title: 'Interactive Charts',
		category: 'data',
		blurb: 'Dependency-free SVG area, line, bar, donut & sparkline charts.',
		renderPreview: () => (
			<z-chart type="sparkline" curve="smooth" height="62px" data={SPARK_DATA} tone="secondary" />
		)
	},
	{
		tag: 'z-select',
		title: 'Select & Combobox',
		category: 'forms',
		blurb: 'Declarative <z-option>, multi-select chips, async search & create.',
		renderPreview: () => (
			<z-select size="sm" value="oklch" options={MINI_SELECT_OPTIONS} aria-label="Color space" />
		)
	},
	{
		tag: 'z-range',
		title: 'Multi-Handle Range',
		category: 'forms',
		blurb: 'Tactile sliders & dual-handle ranges with value formatting.',
		renderPreview: () => (
			<z-slider value={68} min={0} max={100} valueSuffix="%" tone="secondary" doesShowValue aria-label="Sample slider" />
		)
	},
	{
		tag: 'z-number-input',
		title: 'Scrubbable Numbers',
		category: 'forms',
		blurb: 'Drag-to-scrub precision inputs with Shift fine control for studios.',
		renderPreview: () => (
			<z-number-input size="sm" value={120} min={40} max={240} valueSuffix=" BPM" canScrub hasStepperButtons aria-label="Scrubbable BPM" />
		)
	},
	{
		tag: 'z-tabs',
		title: 'Underline, Pill & Enclosed Tabs',
		category: 'layout',
		blurb: 'Roving focus, vertical mode, and automatic overflow arrows.',
		renderPreview: () => (
			<z-tabs value="tokens" kind="pill">
				<z-tab value="tokens">Tokens</z-tab>
				<z-tab value="parts">Parts</z-tab>
				<z-tab value="a11y">A11y</z-tab>
			</z-tabs>
		)
	},
	{
		tag: 'z-meter',
		title: 'Segmented Meters',
		category: 'feedback',
		blurb: 'Semantic thresholds with optimum/high zones and LED segments.',
		renderPreview: () => (
			<z-meter label="Throughput" value={76} min={0} max={100} high={85} optimum={55} segments={10} tone="success" valueSuffix="%" doesShowValue size="sm" />
		)
	},
	{
		tag: 'z-alert',
		title: 'Four-Element Feedback',
		category: 'feedback',
		blurb: 'Live alerts, prose callouts, page banners, and promise toasters.',
		renderPreview: () => (
			<z-alert tone="secondary">
				Zero console warnings enforced on every page.
			</z-alert>
		)
	},
	{
		tag: 'z-avatar-stack',
		title: 'Avatars & Status Dots',
		category: 'data',
		blurb: 'Presence indicators, initials fallback, and overflow stacks.',
		renderPreview: () => (
			<div className="CatalogInlineRow">
				<z-avatar-stack max={4} size="sm">
					<z-avatar initials="EV" name="Elena Vance" status="online" size="sm" />
					<z-avatar initials="MC" name="Marcus Chen" status="online" size="sm" />
					<z-avatar initials="ST" name="Sora Takahashi" status="busy" size="sm" />
					<z-avatar initials="NO" name="Nadia Okafor" size="sm" />
					<z-avatar initials="AK" name="Aria Kim" size="sm" />
				</z-avatar-stack>
				<z-status-dot status="online" doesPulse label="5 online" />
			</div>
		)
	},
	{
		tag: 'z-command',
		title: 'Command Palette',
		category: 'overlays',
		blurb: 'Fuzzy scoring, match highlights, sub-pages, and ⌘K bindings.',
		renderPreview: () => (
			<div className="CatalogInlineRow">
				<z-badge size="sm" tone="primary">Fuzzy</z-badge>
				<z-badge size="sm" tone="secondary">Combobox ARIA</z-badge>
				<span className="BentoKbdGroup">
					<z-kbd>⌘</z-kbd>
					<z-kbd>K</z-kbd>
				</span>
			</div>
		)
	},
	{
		tag: 'z-resizable-panels',
		title: 'Resizable Split Panes',
		category: 'layout',
		blurb: 'Persistent split layouts with hysteresis collapse & WAI-ARIA splitter.',
		renderPreview: () => (
			<div className="CatalogInlineRow">
				<z-badge size="sm" tone="secondary">auto-save-id</z-badge>
				<z-badge size="sm" tone="tertiary">% &amp; px constraints</z-badge>
			</div>
		)
	},
	{
		tag: 'z-input-otp',
		title: 'One-Time Passcode',
		category: 'forms',
		blurb: 'Paste-ready segmented code inputs with completion events.',
		renderPreview: () => (
			<z-input-otp length={4} value="42" size="sm" aria-label="Sample 4-digit code" />
		)
	},
	{
		tag: 'z-tooltip',
		title: 'Top-Layer Overlays',
		category: 'overlays',
		blurb: 'Native Popover API, hoverable tooltips, dialogs, sheets & drawers.',
		renderPreview: () => (
			<div className="CatalogInlineRow">
				<z-tooltip content="Hoverable WCAG 1.4.13 tooltip with shared warm-up delay">
					<z-button size="xs" kind="outline">Hover me</z-button>
				</z-tooltip>
				<z-badge size="sm" tone="success">Top Layer</z-badge>
			</div>
		)
	}
]

const CATEGORIES: ReadonlyArray<{ id: CatalogCategoryT; label: string }> = [
	{ id: 'all', label: 'Featured (12)' },
	{ id: 'forms', label: 'Forms' },
	{ id: 'data', label: 'Data Display' },
	{ id: 'overlays', label: 'Overlays' },
	{ id: 'layout', label: 'Layout & Nav' },
	{ id: 'feedback', label: 'Feedback' }
]

export const CatalogExplorer = () => {
	const [category, setCategory] = useState<CatalogCategoryT>('all')

	const visible = category === 'all' ? CATALOG_ITEMS : CATALOG_ITEMS.filter((item) => item.category === category)

	return (
		<section className="HomeSection" aria-labelledby="catalog-heading">
			<div className="HomeSectionHead">
				<div className="HomeSectionCopy">
					<z-eyebrow hasRule>04 · Complete System Breadth</z-eyebrow>
					<h2 id="catalog-heading" className="HomeSectionTitle">
						143 custom elements. Ready for real production apps.
					</h2>
					<p className="HomeSectionLede">
						From foundational buttons and fields to virtualized lists, resizable panes, interactive SVG charts,
						date/time pickers, file attachments, color pickers, and command palettes.
					</p>
				</div>
				<Link href="/docs/elements" className="HomeSectionLink">
					Browse all 143 elements <ArrowRight size={15} aria-hidden="true" />
				</Link>
			</div>

			<div className="CatalogFilterBar" role="group" aria-label="Filter catalog preview">
				{CATEGORIES.map((cat) => (
					<z-chip
						key={cat.id}
						size="sm"
						isSelected={category === cat.id}
						onClick={() => setCategory(cat.id)}
					>
						{cat.label}
					</z-chip>
				))}
			</div>

			<div className="CatalogGrid">
				{visible.map((item) => (
					<article key={item.tag} className="CatalogCard">
						<div className="CatalogCardPreview">
							{item.renderPreview()}
						</div>
						<div className="CatalogCardBody">
							<div className="CatalogCardHead">
								<Link href={`/docs/elements/${item.tag}`} className="CatalogCardTitle">
									<Cube size={14} aria-hidden="true" />
									<span>{item.title}</span>
								</Link>
								<code className="CatalogTag">&lt;{item.tag}&gt;</code>
							</div>
							<p className="CatalogCardBlurb">{item.blurb}</p>
						</div>
					</article>
				))}
			</div>
		</section>
	)
}
