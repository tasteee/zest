import { useEffect, useRef, useState } from 'react'
import { Link } from 'wouter'
import { toaster } from '@tasteee/zest'
import { ScaleControl } from '@app/docs/ScaleControl'
import { FrameworkSelect } from '@app/docs/frameworks/FrameworkPicker'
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
	FONT_STACK_OPTIONS,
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
import './ColorPalette.css'

const SHADE_STEPS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const CUSTOM_THEME_TOAST_MS = 10000

const ResetIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
		<path d="M3 3v5h5" />
	</svg>
)

const SettingsIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
		<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
	</svg>
)

export const ColorPalette = () => {
	const [customColors, setCustomColors] = useState<CustomColorsT>(readStoredPalette)
	const [preset, setPreset] = useState<PresetIdT>(readStoredPreset)
	const [studio, setStudio] = useState<ThemeStudioStateT>(readStoredStudio)
	const [activeTab, setActiveTab] = useState<'theme' | 'colors' | 'export'>('theme')
	const detailsRef = useRef<HTMLDetailsElement>(null)

	useEffect(() => {
		const onPresetChange = () => setPreset(readStoredPreset())
		const onStudioChange = () => setStudio(readStoredStudio())
		window.addEventListener(PRESET_CHANGE_EVENT, onPresetChange)
		window.addEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
		return () => {
			window.removeEventListener(PRESET_CHANGE_EVENT, onPresetChange)
			window.removeEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
		}
	}, [])

	const saveCustomColors = (nextColors: CustomColorsT) => {
		setCustomColors(nextColors)
		writeStoredPalette(nextColors)
	}

	const updateStudio = (patch: Partial<ThemeStudioStateT>) => {
		const next = { ...studio, ...patch }
		setStudio(next)
		saveStudioState(next)
	}

	const handleColorChange = (role: ColorRoleT, color: string) => {
		applyPaletteColor(role, color)
		saveCustomColors({ ...customColors, [role]: color })
	}

	const handleResetRole = (role: ColorRoleT) => {
		clearPaletteColor(role)
		const nextColors = { ...customColors }
		delete nextColors[role]
		saveCustomColors(nextColors)
	}

	const handleResetColors = () => {
		for (const role of COLOR_ROLES) clearPaletteColor(role)
		saveCustomColors({})
	}

	const handleResetEverything = () => {
		resetAllThemeCustomizations()
		setCustomColors({})
		setPreset('ink')
		setStudio(readStoredStudio())
	}

	// the callout on each docs page also offers a reset
	useEffect(() => {
		const onExternalReset = () => {
			for (const role of COLOR_ROLES) clearPaletteColor(role)
			saveCustomColors({})
			setStudio(readStoredStudio())
			setPreset(readStoredPreset())
		}
		window.addEventListener(PALETTE_RESET_EVENT, onExternalReset)
		return () => window.removeEventListener(PALETTE_RESET_EVENT, onExternalReset)
	}, [])

	// clicking anywhere outside the dropdown, or pressing Escape, closes it
	useEffect(() => {
		const closePanel = () => {
			const details = detailsRef.current
			if (details) details.open = false
		}
		const handlePointerDown = (event: PointerEvent) => {
			const details = detailsRef.current
			const isOpen = Boolean(details?.open)
			if (!isOpen) return
			const isInside = details?.contains(event.target as Node)
			if (isInside) return
			closePanel()
		}
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') closePanel()
		}
		document.addEventListener('pointerdown', handlePointerDown)
		document.addEventListener('keydown', handleKeyDown)
		return () => {
			document.removeEventListener('pointerdown', handlePointerDown)
			document.removeEventListener('keydown', handleKeyDown)
		}
	}, [])

	// a returning visitor with saved customizations is told, once, on load
	useEffect(() => {
		const hasSavedColors = Object.keys(readStoredPalette()).length > 0
		const hasSavedStudio = isStudioCustomized(readStoredStudio())
		if (!hasSavedColors && !hasSavedStudio) return
		toaster.show({
			id: 'custom-theme-applied',
			tone: 'warning',
			title: 'Custom theme applied',
			description: 'These docs are using custom Theme Studio settings rather than the defaults.',
			duration: CUSTOM_THEME_TOAST_MS
		})
	}, [])

	const hasCustomColors = Object.keys(customColors).length > 0
	const hasAnyCustomization = hasCustomColors || preset !== 'ink' || isStudioCustomized(studio)
	const displayHue = studio.neutralHue ?? 146
	const displayChroma = studio.neutralChroma ?? 0.014
	const displayRadius = studio.radiusPx ?? 10
	const themeCss = generateThemeCss(studio, preset, customColors)
	const tailwindCss = generateTailwindThemeCss(studio, preset, customColors)

	const closeDetails = () => {
		if (detailsRef.current) detailsRef.current.open = false
	}

	return (
		<details className="colorPalette" ref={detailsRef}>
			<summary className="DocsIconButton" aria-label="Theme Studio & settings" title="Theme Studio & settings">
				<SettingsIcon />
			</summary>
			<div className="colorPalettePanel">
				<div className="colorPaletteTopHead">
					<strong>Theme Studio</strong>
					<div className="colorPaletteTopActions">
						<Link href="~/docs/guide/theme-studio" className="colorPaletteOpenStudio" onClick={closeDetails}>
							Full Studio
						</Link>
						<button
							type="button"
							className="colorPaletteResetAll"
							disabled={!hasAnyCustomization}
							onClick={handleResetEverything}
						>
							<ResetIcon />
							Reset
						</button>
					</div>
				</div>

				<div className="colorPaletteTabs" role="tablist" aria-label="Theme Studio sections">
					{(
						[
							{ id: 'theme', label: 'Surface & Type' },
							{ id: 'colors', label: 'Colors' },
							{ id: 'export', label: 'Export' }
						] as const
					).map((tab) => (
						<button
							key={tab.id}
							type="button"
							role="tab"
							aria-selected={activeTab === tab.id}
							className={activeTab === tab.id ? 'colorPaletteTab is-active' : 'colorPaletteTab'}
							onClick={() => setActiveTab(tab.id)}
						>
							{tab.label}
						</button>
					))}
				</div>

				{activeTab === 'theme' && (
					<div className="colorPaletteTabBody" role="tabpanel">
						<div className="colorPaletteRow">
							<span className="colorPaletteSectionTitle">Scheme</span>
							<z-theme-switcher size="sm" />
						</div>

						<label className="colorPalettePresetLabel">
							<span className="colorPaletteSectionTitle">Preset</span>
							<select
								className="colorPalettePresetSelect"
								aria-label="Theme preset"
								value={preset}
								onChange={(event) => applyPreset(event.currentTarget.value as PresetIdT)}
							>
								{THEME_PRESETS.map((item) => (
									<option key={item.id} value={item.id}>
										{item.name}
									</option>
								))}
							</select>
						</label>

						<div className="colorPaletteFieldBlock">
							<span className="colorPaletteSectionTitle">Density</span>
							<div className="colorPaletteSegRow" role="group" aria-label="UI density">
								{(['default', 'compact'] as StudioDensityT[]).map((mode) => (
									<button
										key={mode}
										type="button"
										className={studio.density === mode ? 'colorPaletteChip is-active' : 'colorPaletteChip'}
										aria-pressed={studio.density === mode}
										onClick={() => updateStudio({ density: mode })}
									>
										{mode === 'default' ? 'Comfortable' : 'Compact'}
									</button>
								))}
							</div>
						</div>

						<div className="colorPaletteFieldBlock">
							<span className="colorPaletteSectionTitle">Surface material</span>
							<div className="colorPaletteChipRow" role="group" aria-label="Surface material mode">
								{SURFACE_MODE_OPTIONS.map((option) => (
									<button
										key={option.id}
										type="button"
										className={studio.surfaceMode === option.id ? 'colorPaletteChip is-active' : 'colorPaletteChip'}
										aria-pressed={studio.surfaceMode === option.id}
										onClick={() => updateStudio({ surfaceMode: option.id as StudioSurfaceModeT })}
									>
										{option.label}
									</button>
								))}
							</div>
						</div>

						<label className="colorPaletteSlider">
							<span className="colorPaletteSliderHead">
								<span>Radius</span>
								<span className="colorPaletteMono">{studio.radiusPx === null ? 'Preset' : `${displayRadius}px`}</span>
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

						<label className="colorPalettePresetLabel">
							<span className="colorPaletteSectionTitle">Font stack</span>
							<select
								className="colorPalettePresetSelect"
								aria-label="Font stack"
								value={studio.fontStack}
								onChange={(event) => updateStudio({ fontStack: event.currentTarget.value as StudioFontStackT })}
							>
								{FONT_STACK_OPTIONS.map((item) => (
									<option key={item.id} value={item.id}>
										{item.label}
									</option>
								))}
							</select>
						</label>

						<hr className="colorPaletteDivider" />
						<strong className="colorPaletteSectionTitle">Scale</strong>
						<ScaleControl isInline />

						<hr className="colorPaletteDivider" />
						<strong className="colorPaletteSectionTitle">Code examples</strong>
						<FrameworkSelect />
						<p className="colorPaletteHint">Every example’s Code tab shows this framework.</p>
					</div>
				)}

				{activeTab === 'colors' && (
					<div className="colorPaletteTabBody" role="tabpanel">
						<div className="colorPaletteHeader">
							<strong>Neutral tint</strong>
							{(studio.neutralHue !== null || studio.neutralChroma !== null) && (
								<button
									type="button"
									className="colorPaletteResetAll"
									onClick={() => updateStudio({ neutralHue: null, neutralChroma: null })}
								>
									<ResetIcon />
									Reset
								</button>
							)}
						</div>

						<label className="colorPaletteSlider">
							<span className="colorPaletteSliderHead">
								<span>Hue</span>
								<span className="colorPaletteMono">{displayHue}°</span>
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

						<label className="colorPaletteSlider">
							<span className="colorPaletteSliderHead">
								<span>Chroma</span>
								<span className="colorPaletteMono">{displayChroma.toFixed(3)}</span>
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

						<hr className="colorPaletteDivider" />
						<div className="colorPaletteHeader">
							<strong>Theme colors</strong>
							<button type="button" className="colorPaletteResetAll" disabled={!hasCustomColors} onClick={handleResetColors}>
								<ResetIcon />
								Reset colors
							</button>
						</div>
						<p className="colorPaletteHint">Colors adapt to the current light or dark theme.</p>
						{COLOR_ROLES.map((role) => {
							const customColor = customColors[role]
							const isCustomized = customColor !== undefined
							const color = customColor ?? DEFAULT_COLORS[role]
							return (
								<div className="colorPaletteRole" key={role}>
									<div className="colorPaletteLabel">
										<span className="colorPaletteRoleName">
											{role}
											{isCustomized && (
												<button
													type="button"
													className="colorPaletteResetRole"
													aria-label={`Reset ${role} color`}
													title={`Reset ${role} color`}
													onClick={() => handleResetRole(role)}
												>
													<ResetIcon />
												</button>
											)}
										</span>
										<input
											type="color"
											value={color}
											aria-label={`${role} color`}
											onChange={(event) => handleColorChange(role, event.currentTarget.value)}
										/>
									</div>
									<div className="colorPaletteScale" aria-label={`${role} color scale`}>
										{SHADE_STEPS.map((step) => {
											const stepToken = `--${role}-${step}`
											const background = `var(${stepToken})`
											return <span key={step} title={stepToken} style={{ background }} />
										})}
									</div>
								</div>
							)
						})}
					</div>
				)}

				{activeTab === 'export' && (
					<div className="colorPaletteTabBody" role="tabpanel">
						<p className="colorPaletteHint">
							Copy your current preset, dials, neutral ramp, and accents straight into your project.
						</p>
						<div className="colorPaletteExportButtons">
							<StudioCopyButton text={themeCss} label="Copy theme.css" ariaLabel="Copy generated theme.css" />
							<StudioCopyButton text={tailwindCss} label="Copy Tailwind @theme" ariaLabel="Copy generated Tailwind v4 @theme CSS" />
						</div>
						<pre className="colorPaletteExportPreview">
							<code>{themeCss}</code>
						</pre>
						<Link href="~/docs/guide/theme-studio" className="colorPaletteFullLink" onClick={closeDetails}>
							Open live multi-app preview →
						</Link>
					</div>
				)}
			</div>
		</details>
	)
}
