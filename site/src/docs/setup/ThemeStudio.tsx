import { useEffect, useState } from 'react'
import type { NestedOptionT, RangeValueT, TableColumnT, TableRowT } from '@tasteee/zest'
import { ScaleControl } from '@app/docs/ScaleControl'
import { StudioCopyButton } from '@app/docs/ThemeStudioCopyButton'
import {
	COLOR_ROLES,
	DEFAULT_COLORS,
	PALETTE_RESET_EVENT,
	applyPaletteColor,
	clearPaletteColor,
	readStoredPalette,
	writeStoredPalette,
	type ColorRoleT,
	type CustomColorsT
} from '@app/docs/palette-storage'
import {
	applyPreset,
	PRESET_CHANGE_EVENT,
	readStoredPreset,
	THEME_PRESETS,
	type PresetIdT
} from '@app/docs/preset-storage'
import {
	BORDER_WIDTH_OPTIONS,
	FONT_STACK_OPTIONS,
	FOCUS_OFFSET_OPTIONS,
	ICON_STROKE_OPTIONS,
	STUDIO_CHANGE_EVENT,
	SURFACE_MODE_OPTIONS,
	generateTailwindThemeCss,
	generateThemeCss,
	isStudioCustomized,
	readStoredStudio,
	resetAllThemeCustomizations,
	saveStudioState,
	type StudioDensityT,
	type StudioFontStackT,
	type StudioSurfaceModeT,
	type ThemeStudioStateT
} from '@app/docs/theme-studio-storage'
import './ThemeStudio.css'

type PreviewAppT = 'saas' | 'editor' | 'workspace'
type ExportFormatT = 'theme-css' | 'tailwind'

const SHADE_STEPS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const ACCENT_AND_STATUS_ROLES: ReadonlyArray<Exclude<ColorRoleT, 'neutral'>> = [
	'primary',
	'secondary',
	'tertiary',
	'success',
	'warning',
	'danger'
]

const DEPLOYMENT_COLUMNS: TableColumnT[] = [
	{ key: 'service', label: 'Service' },
	{ key: 'region', label: 'Region', isMono: true },
	{ key: 'status', label: 'Status' },
	{ key: 'latency', label: 'P95', align: 'end', isMono: true }
]

const DEPLOYMENT_ROWS: TableRowT[] = [
	{ id: 1, service: 'edge-router', region: 'us-east-1', status: 'Healthy', latency: '18ms' },
	{ id: 2, service: 'billing-api', region: 'eu-west-1', status: 'Healthy', latency: '42ms' },
	{ id: 3, service: 'search-index', region: 'us-west-2', status: 'Indexing', latency: '64ms' }
]

const ENVIRONMENT_OPTIONS: NestedOptionT[] = [
	{ value: 'prod', label: 'Production' },
	{ value: 'staging', label: 'Staging' },
	{ value: 'preview', label: 'Preview' }
]

const STUDIO_FREQ_RANGE: RangeValueT = [120, 4800]
const STUDIO_FREQ_HANDLES = [{ label: 'Low cut' }, { label: 'High cut', tone: 'tertiary' }]

const downloadTextFile = (filename: string, content: string) => {
	const blob = new Blob([content], { type: 'text/css;charset=utf-8' })
	const url = URL.createObjectURL(blob)
	const link = document.createElement('a')
	link.href = url
	link.download = filename
	document.body.append(link)
	link.click()
	link.remove()
	URL.revokeObjectURL(url)
}

const SaasDashboardPreview = () => (
	<div className="StudioPreviewApp">
		<div className="StudioPreviewAppHead">
			<div>
				<z-heading tag="h3" size="xs">
					Production Overview
				</z-heading>
				<z-text size="xs" color="muted">
					Real-time telemetry across 3 clusters
				</z-text>
			</div>
			<div className="StudioPreviewRow">
				<z-badge tone="success" size="sm">
					99.98% uptime
				</z-badge>
				<z-button size="sm" kind="solid" tone="primary">
					Deploy release
				</z-button>
			</div>
		</div>

		<div className="StudioStatGrid">
			<z-card gap="1" className="StudioStatCard">
				<z-stat value="42.8k" label="Active sessions" size="lg" />
			</z-card>
			<z-card gap="1" className="StudioStatCard">
				<z-stat value="24ms" label="Median latency" size="lg" color="secondary" />
			</z-card>
			<z-card gap="1" className="StudioStatCard">
				<z-stat value="0.02%" label="Error rate" size="lg" color="success" />
			</z-card>
		</div>

		<z-card gap="3" className="StudioPreviewCard">
			<div className="StudioPreviewFilterRow">
				<z-input
					size="sm"
					type="search"
					aria-label="Filter services"
					placeholder="Filter services…"
					style={{ flex: '1', minWidth: '9rem' }}
				/>
				<z-select
					size="sm"
					aria-label="Environment"
					value="prod"
					options={ENVIRONMENT_OPTIONS}
				/>
			</div>
			<z-table columns={DEPLOYMENT_COLUMNS} rows={DEPLOYMENT_ROWS} />
			<div className="StudioQuotaRow">
				<z-text size="xs" color="muted">
					Monthly compute budget · 68% used
				</z-text>
				<z-progress value={68} size="sm" aria-label="Monthly compute budget" />
			</div>
		</z-card>
	</div>
)

const DenseEditorPreview = () => (
	<div className="StudioPreviewApp">
		<div className="StudioPreviewAppHead">
			<div>
				<z-heading tag="h3" size="xs">
					Master Bus Rack
				</z-heading>
				<z-text size="xs" color="muted">
					Dense console layout & numeric controls
				</z-text>
			</div>
			<div className="StudioPreviewRow">
				<z-badge tone="secondary" size="sm">
					48 kHz
				</z-badge>
				<z-badge tone="warning" size="sm">
					-1.2 dBFS
				</z-badge>
			</div>
		</div>

		<z-card gap="3" className="StudioPreviewCard">
			<div className="StudioPreviewFilterRow">
				<z-toggle-button-group size="xs" value={['eq']} aria-label="Active rack modules">
					<z-toggle-button-group-item value="eq">EQ</z-toggle-button-group-item>
					<z-toggle-button-group-item value="comp">Comp</z-toggle-button-group-item>
					<z-toggle-button-group-item value="limit">Limiter</z-toggle-button-group-item>
				</z-toggle-button-group>
				<z-number-input
					size="xs"
					aria-label="Tempo BPM"
					value={124}
					min={40}
					max={240}
					valueSuffix=" BPM"
					hasStepperButtons
				/>
			</div>

			<div className="StudioEditorSliders">
				<z-field label="Drive">
					<z-slider value={36} min={0} max={100} valueSuffix="%" tone="secondary" doesShowValue />
				</z-field>
				<z-field label="Bandpass range">
					<z-range value={STUDIO_FREQ_RANGE} handles={STUDIO_FREQ_HANDLES} min={20} max={12000} valueSuffix=" Hz" doesShowValue />
				</z-field>
			</div>

			<div className="StudioPreviewFilterRow">
				<z-switch size="sm" isChecked label="Oversampling 4x" />
				<z-switch size="sm" label="Mono check" />
				<z-button size="xs" kind="outline">
					A/B Compare
				</z-button>
			</div>

			<z-meter label="Headroom" value={74} min={0} max={100} high={85} optimum={60} tone="success" valueSuffix="%" doesShowValue />
		</z-card>
	</div>
)

const WorkspaceAuthPreview = () => (
	<div className="StudioPreviewApp">
		<div className="StudioPreviewAppHead">
			<div>
				<z-heading tag="h3" size="xs">
					Workspace Access
				</z-heading>
				<z-text size="xs" color="muted">
					Forms, fields, validation & alerts
				</z-text>
			</div>
			<z-badge tone="tertiary" size="sm">
				SSO Ready
			</z-badge>
		</div>

		<z-alert tone="secondary" heading="Custom domain verified">
			SSO sign-in is active for team members on <strong>acme.example</strong>.
		</z-alert>

		<z-card gap="4" className="StudioPreviewCard">
			<div className="StudioFormGrid">
				<z-field label="Workspace name">
					<z-input size="sm" value="Acme Design System" />
				</z-field>
				<z-field label="Admin email">
					<z-input size="sm" type="email" value="ops@acme.example" />
				</z-field>
			</div>

			<z-fieldset legend="Default member role">
				<z-radio-group value="editor" isHorizontal>
					<z-radio value="viewer" label="Viewer" />
					<z-radio value="editor" label="Editor" />
					<z-radio value="admin" label="Admin" />
				</z-radio-group>
			</z-fieldset>

			<z-checkbox isChecked label="Require hardware passkeys for production deploys" />

			<div className="StudioPreviewRow StudioPreviewActions">
				<z-button size="sm" kind="ghost">
					Discard
				</z-button>
				<z-button size="sm" kind="outline" tone="secondary">
					Invite member
				</z-button>
				<z-button size="sm" kind="solid" tone="primary">
					Save settings
				</z-button>
			</div>
		</z-card>
	</div>
)

export const ThemeStudio = () => {
	const [studio, setStudio] = useState<ThemeStudioStateT>(readStoredStudio)
	const [preset, setPreset] = useState<PresetIdT>(readStoredPreset)
	const [customColors, setCustomColors] = useState<CustomColorsT>(readStoredPalette)
	const [previewApp, setPreviewApp] = useState<PreviewAppT>('saas')
	const [exportFormat, setExportFormat] = useState<ExportFormatT>('theme-css')

	useEffect(() => {
		const onStudioChange = () => setStudio(readStoredStudio())
		const onPresetChange = () => setPreset(readStoredPreset())
		const onPaletteReset = () => setCustomColors(readStoredPalette())
		window.addEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
		window.addEventListener(PRESET_CHANGE_EVENT, onPresetChange)
		window.addEventListener(PALETTE_RESET_EVENT, onPaletteReset)
		return () => {
			window.removeEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
			window.removeEventListener(PRESET_CHANGE_EVENT, onPresetChange)
			window.removeEventListener(PALETTE_RESET_EVENT, onPaletteReset)
		}
	}, [])

	const updateStudio = (patch: Partial<ThemeStudioStateT>) => {
		const next = { ...studio, ...patch }
		setStudio(next)
		saveStudioState(next)
	}

	const handleColorChange = (role: ColorRoleT, hex: string) => {
		applyPaletteColor(role, hex)
		const nextColors = { ...customColors, [role]: hex }
		setCustomColors(nextColors)
		writeStoredPalette(nextColors)
	}

	const handleResetColor = (role: ColorRoleT) => {
		clearPaletteColor(role)
		const nextColors = { ...customColors }
		delete nextColors[role]
		setCustomColors(nextColors)
		writeStoredPalette(nextColors)
	}

	const handleResetAll = () => {
		resetAllThemeCustomizations()
		setStudio(readStoredStudio())
		setPreset(readStoredPreset())
		setCustomColors({})
	}

	const hasAnyCustomization =
		preset !== 'ink' || isStudioCustomized(studio) || Object.keys(customColors).length > 0

	const generatedCss =
		exportFormat === 'theme-css'
			? generateThemeCss(studio, preset, customColors)
			: generateTailwindThemeCss(studio, preset, customColors)

	const displayHue = studio.neutralHue ?? 146
	const displayChroma = studio.neutralChroma ?? 0.014
	const displayRadius = studio.radiusPx ?? 10

	return (
		<article className="DocsArticle ThemeStudioPage">
			<header className="ThemeStudioHero">
				<z-eyebrow hasRule>Configuration</z-eyebrow>
				<h1>Theme Studio</h1>
				<p className="DocsLede">
					Dial in your brand’s neutral hue, accents, surface material, corner geometry, typography, and density live — then
					export a drop-in <code>theme.css</code> or Tailwind CSS v4 <code>@theme</code> stylesheet in one click.
				</p>
			</header>

			<div className="StudioWorkbench">
				<section className="StudioControls" aria-label="Theme customization controls">
					<div className="StudioControlGroup">
						<div className="StudioGroupHead">
							<h2>Starting preset & scheme</h2>
							<button
								type="button"
								className="StudioTextBtn"
								disabled={!hasAnyCustomization}
								onClick={handleResetAll}
							>
								Reset all
							</button>
						</div>

						<div className="StudioSchemeRow">
							<z-theme-switcher size="sm" />
							<div className="StudioSegmented" role="group" aria-label="UI density">
								{(['default', 'compact'] as StudioDensityT[]).map((mode) => (
									<button
										key={mode}
										type="button"
										className={studio.density === mode ? 'StudioSegBtn is-active' : 'StudioSegBtn'}
										aria-pressed={studio.density === mode}
										onClick={() => updateStudio({ density: mode })}
									>
										{mode === 'default' ? 'Comfortable' : 'Compact'}
									</button>
								))}
							</div>
						</div>

						<div className="StudioChipGrid" role="group" aria-label="Theme presets">
							{THEME_PRESETS.map((item) => {
								const isActive = preset === item.id
								return (
									<button
										key={item.id}
										type="button"
										className={isActive ? 'StudioPresetChip is-active' : 'StudioPresetChip'}
										aria-pressed={isActive}
										onClick={() => applyPreset(item.id)}
									>
										<span>{item.name}</span>
									</button>
								)
							})}
						</div>
					</div>

					<div className="StudioControlGroup">
						<div className="StudioGroupHead">
							<h2>Neutral ramp</h2>
							{(studio.neutralHue !== null || studio.neutralChroma !== null) && (
								<button
									type="button"
									className="StudioTextBtn"
									onClick={() => updateStudio({ neutralHue: null, neutralChroma: null })}
								>
									Reset neutral
								</button>
							)}
						</div>

						<label className="StudioSliderField">
							<span className="StudioSliderMeta">
								<span>Neutral hue</span>
								<span className="StudioMonoVal">{displayHue}°</span>
							</span>
							<input
								type="range"
								min={0}
								max={360}
								step={1}
								value={displayHue}
								onChange={(event) => updateStudio({ neutralHue: Number(event.currentTarget.value) })}
							/>
						</label>

						<label className="StudioSliderField">
							<span className="StudioSliderMeta">
								<span>Neutral chroma</span>
								<span className="StudioMonoVal">{displayChroma.toFixed(3)}</span>
							</span>
							<input
								type="range"
								min={0}
								max={0.04}
								step={0.002}
								value={displayChroma}
								onChange={(event) => updateStudio({ neutralChroma: Number(event.currentTarget.value) })}
							/>
						</label>

						<div className="StudioNeutralStrip" aria-label="Neutral ramp preview">
							{SHADE_STEPS.map((step) => (
								<span
									key={step}
									title={`--neutral-${step}`}
									style={{ background: `var(--neutral-${step})` }}
								/>
							))}
						</div>
					</div>

					<div className="StudioControlGroup">
						<div className="StudioGroupHead">
							<h2>Brand accents & status</h2>
							{Object.keys(customColors).length > 0 && (
								<button
									type="button"
									className="StudioTextBtn"
									onClick={() => {
										for (const role of COLOR_ROLES) clearPaletteColor(role)
										setCustomColors({})
										writeStoredPalette({})
									}}
								>
									Reset colors
								</button>
							)}
						</div>

						<div className="StudioAccentGrid">
							{ACCENT_AND_STATUS_ROLES.map((role) => {
								const custom = customColors[role]
								const value = custom ?? DEFAULT_COLORS[role]
								return (
									<div key={role} className="StudioAccentItem">
										<div className="StudioAccentRow">
											<label className="StudioAccentLabel">
												<span>{role}</span>
												<input
													type="color"
													value={value}
													aria-label={`${role} color`}
													onChange={(event) => handleColorChange(role, event.currentTarget.value)}
												/>
											</label>
											{custom && (
												<button
													type="button"
													className="StudioMiniReset"
													aria-label={`Reset ${role} color`}
													title={`Reset ${role}`}
													onClick={() => handleResetColor(role)}
												>
													×
												</button>
											)}
										</div>
										<div className="StudioRampBar" aria-label={`${role} ramp`}>
											{SHADE_STEPS.map((step) => (
												<span key={step} title={`--${role}-${step}`} style={{ background: `var(--${role}-${step})` }} />
											))}
										</div>
									</div>
								)
							})}
						</div>
					</div>

					<div className="StudioControlGroup">
						<div className="StudioGroupHead">
							<h2>Surface & structural dials</h2>
							{(studio.surfaceMode !== 'preset' ||
								studio.radiusPx !== null ||
								studio.borderWidth !== null ||
								studio.focusRingOffset !== null ||
								studio.iconStrokeWidth !== null) && (
								<button
									type="button"
									className="StudioTextBtn"
									onClick={() =>
										updateStudio({
											surfaceMode: 'preset',
											radiusPx: null,
											borderWidth: null,
											focusRingOffset: null,
											iconStrokeWidth: null
										})
									}
								>
									Reset dials
								</button>
							)}
						</div>

						<div className="StudioChipGrid" role="group" aria-label="Surface material mode">
							{SURFACE_MODE_OPTIONS.map((option) => (
								<button
									key={option.id}
									type="button"
									className={studio.surfaceMode === option.id ? 'StudioPresetChip is-active' : 'StudioPresetChip'}
									aria-pressed={studio.surfaceMode === option.id}
									title={option.hint}
									onClick={() => updateStudio({ surfaceMode: option.id as StudioSurfaceModeT })}
								>
									{option.label}
								</button>
							))}
						</div>

						<label className="StudioSliderField">
							<span className="StudioSliderMeta">
								<span>Base radius</span>
								<span className="StudioMonoVal">{studio.radiusPx === null ? 'Preset' : `${displayRadius}px`}</span>
							</span>
							<input
								type="range"
								min={0}
								max={20}
								step={1}
								value={displayRadius}
								onChange={(event) => updateStudio({ radiusPx: Number(event.currentTarget.value) })}
							/>
						</label>

						<div className="StudioDialTriplet">
							<label className="StudioSelectField">
								<span>Border</span>
								<select
									value={studio.borderWidth ?? ''}
									onChange={(event) => updateStudio({ borderWidth: event.currentTarget.value || null })}
								>
									<option value="">Preset</option>
									{BORDER_WIDTH_OPTIONS.map((val) => (
										<option key={val} value={val}>
											{val}
										</option>
									))}
								</select>
							</label>

							<label className="StudioSelectField">
								<span>Focus offset</span>
								<select
									value={studio.focusRingOffset ?? ''}
									onChange={(event) => updateStudio({ focusRingOffset: event.currentTarget.value || null })}
								>
									<option value="">Preset</option>
									{FOCUS_OFFSET_OPTIONS.map((val) => (
										<option key={val} value={val}>
											{val}
										</option>
									))}
								</select>
							</label>

							<label className="StudioSelectField">
								<span>Icon stroke</span>
								<select
									value={studio.iconStrokeWidth ?? ''}
									onChange={(event) => updateStudio({ iconStrokeWidth: event.currentTarget.value || null })}
								>
									<option value="">Preset</option>
									{ICON_STROKE_OPTIONS.map((val) => (
										<option key={val} value={val}>
											{val}px
										</option>
									))}
								</select>
							</label>
						</div>
					</div>

					<div className="StudioControlGroup">
						<div className="StudioGroupHead">
							<h2>Typography & scale</h2>
						</div>

						<label className="StudioSelectField">
							<span>Font stack</span>
							<select
								value={studio.fontStack}
								onChange={(event) => updateStudio({ fontStack: event.currentTarget.value as StudioFontStackT })}
							>
								{FONT_STACK_OPTIONS.map((option) => (
									<option key={option.id} value={option.id}>
										{option.label}
									</option>
								))}
							</select>
						</label>

						<div className="StudioScaleRow">
							<span>Root scale</span>
							<ScaleControl isInline />
						</div>
					</div>
				</section>

				<section className="StudioStage" aria-label="Live preview and stylesheet export">
					<div className="StudioPreviewShell">
						<div className="StudioStageBar">
							<div className="StudioSegmented" role="tablist" aria-label="Preview application">
								{(
									[
										{ id: 'saas', label: 'SaaS Dashboard' },
										{ id: 'editor', label: 'Dense Editor' },
										{ id: 'workspace', label: 'Workspace & Auth' }
									] as Array<{ id: PreviewAppT; label: string }>
								).map((tab) => (
									<button
										key={tab.id}
										type="button"
										role="tab"
										aria-selected={previewApp === tab.id}
										className={previewApp === tab.id ? 'StudioSegBtn is-active' : 'StudioSegBtn'}
										onClick={() => setPreviewApp(tab.id)}
									>
										{tab.label}
									</button>
								))}
							</div>
							<span className="StudioStageHint">
								Preset: <strong>{THEME_PRESETS.find((item) => item.id === preset)?.name}</strong>
								{studio.density === 'compact' ? ' · Compact' : ''}
							</span>
						</div>

						<div className="StudioPreviewViewport" role="tabpanel">
							{previewApp === 'saas' && <SaasDashboardPreview />}
							{previewApp === 'editor' && <DenseEditorPreview />}
							{previewApp === 'workspace' && <WorkspaceAuthPreview />}
						</div>
					</div>

					<div className="StudioExportShell">
						<div className="StudioStageBar">
							<div className="StudioSegmented" role="tablist" aria-label="Export stylesheet format">
								<button
									type="button"
									role="tab"
									aria-selected={exportFormat === 'theme-css'}
									className={exportFormat === 'theme-css' ? 'StudioSegBtn is-active' : 'StudioSegBtn'}
									onClick={() => setExportFormat('theme-css')}
								>
									theme.css
								</button>
								<button
									type="button"
									role="tab"
									aria-selected={exportFormat === 'tailwind'}
									className={exportFormat === 'tailwind' ? 'StudioSegBtn is-active' : 'StudioSegBtn'}
									onClick={() => setExportFormat('tailwind')}
								>
									Tailwind v4 @theme
								</button>
							</div>

							<div className="StudioExportActions">
								<StudioCopyButton
									text={generatedCss}
									label={exportFormat === 'theme-css' ? 'Copy theme.css' : 'Copy Tailwind CSS'}
									ariaLabel={exportFormat === 'theme-css' ? 'Copy generated theme.css' : 'Copy generated Tailwind v4 theme CSS'}
								/>
								<button
									type="button"
									className="StudioDownloadBtn"
									onClick={() =>
										downloadTextFile(
											exportFormat === 'theme-css' ? 'theme.css' : 'zest-tailwind-theme.css',
											generatedCss
										)
									}
								>
									Download
								</button>
							</div>
						</div>

						<pre className="StudioExportCode">
							<code>{generatedCss}</code>
						</pre>
					</div>
				</section>
			</div>
		</article>
	)
}
