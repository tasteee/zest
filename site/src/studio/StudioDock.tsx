import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'wouter'
import {
	ArrowCounterClockwise,
	ArrowLeft,
	Code,
	DownloadSimple,
	LockSimple,
	LockSimpleOpen,
	Palette,
	SlidersHorizontal,
	Sparkle,
	Stack,
	Swatches,
	TextAa,
	X
} from '@phosphor-icons/react'
import { getTheme, subscribeToTheme, toaster, type ColorDetailT, type ThemeT } from '@tasteee/zest'
import { ScaleControl } from '@app/docs/ScaleControl'
import { StudioCopyButton } from '@app/docs/ThemeStudioCopyButton'
import {
	DEFAULT_COLORS,
	ROLE_TOKENS,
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
	THEME_PRESETS,
	usePreset
} from '@app/docs/preset-storage'
import {
	BORDER_WIDTH_OPTIONS,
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
	type StudioSurfaceModeT,
	type ThemeStudioStateT
} from '@app/docs/theme-studio-storage'
import {
	HARMONY_MODES,
	getRoleContrastInfo,
	hexToOklch,
	suggestHarmony,
	type HarmonyModeT
} from './color-harmony'
import {
	GOOGLE_FONTS_CATALOG,
	loadGoogleFont,
	preloadFontPreviewBatch,
	type FontCategoryT
} from './google-fonts'
import './StudioDock.css'

type DockMenuT = 'preset' | 'neutral' | 'colors' | 'surface' | 'type' | null
type FontTargetT = 'sans' | 'heading' | 'mono' | 'serif'
type ExportFormatT = 'theme-css' | 'tailwind'

const SHADE_STEPS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const ACCENT_ROLES: ReadonlyArray<Exclude<ColorRoleT, 'neutral'>> = [
	'primary',
	'secondary',
	'tertiary',
	'success',
	'warning',
	'danger'
]

const NEUTRAL_SWATCHES: ReadonlyArray<{ label: string; hue: number; chroma: number; preview: string }> = [
	{ label: 'Sage', hue: 146, chroma: 0.014, preview: 'oklch(0.58 0.02 146)' },
	{ label: 'Slate', hue: 248, chroma: 0.016, preview: 'oklch(0.58 0.024 248)' },
	{ label: 'Stone', hue: 68, chroma: 0.012, preview: 'oklch(0.58 0.02 68)' },
	{ label: 'Lavender', hue: 292, chroma: 0.018, preview: 'oklch(0.58 0.028 292)' },
	{ label: 'Rose', hue: 12, chroma: 0.014, preview: 'oklch(0.58 0.022 12)' },
	{ label: 'Pure Gray', hue: 0, chroma: 0, preview: 'oklch(0.58 0 0)' }
]

const FONT_CATEGORIES: ReadonlyArray<{ id: FontCategoryT; label: string }> = [
	{ id: 'loaded', label: 'Loaded' },
	{ id: 'all', label: 'All' },
	{ id: 'sans-serif', label: 'Sans' },
	{ id: 'serif', label: 'Serif' },
	{ id: 'display', label: 'Display' },
	{ id: 'monospace', label: 'Mono' },
	{ id: 'handwriting', label: 'Script' }
]

const FONT_TARGETS: ReadonlyArray<{ id: FontTargetT; label: string; token: string }> = [
	{ id: 'sans', label: 'Body / UI', token: '--font-sans' },
	{ id: 'heading', label: 'Headings', token: '--font-heading' },
	{ id: 'mono', label: 'Code & Numbers', token: '--font-mono' },
	{ id: 'serif', label: 'Editorial', token: '--font-serif' }
]

const HEADING_WEIGHTS = ['400', '500', '600', '700', '800'] as const
const FONTS_PER_PAGE = 7
const SPOTLIGHT_DURATION_MS = 2600

const BORDER_SELECT_OPTIONS = [
	{ value: '', label: 'Preset' },
	...BORDER_WIDTH_OPTIONS.map((v) => ({ value: v, label: v }))
]

const FOCUS_SELECT_OPTIONS = [
	{ value: '', label: 'Preset' },
	...FOCUS_OFFSET_OPTIONS.map((v) => ({ value: v, label: v }))
]

const STROKE_SELECT_OPTIONS = [
	{ value: '', label: 'Preset' },
	...ICON_STROKE_OPTIONS.map((v) => ({ value: v, label: `${v}px` }))
]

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

const useCustomEventRef = <T = unknown>(
	eventName: string,
	handler: (event: CustomEvent<T>) => void
) => {
	const handlerRef = useRef(handler)
	handlerRef.current = handler
	const cleanupRef = useRef<(() => void) | null>(null)
	return useCallback(
		(el: HTMLElement | null) => {
			cleanupRef.current?.()
			cleanupRef.current = null
			if (!el) return
			const listener = (e: Event) => handlerRef.current(e as CustomEvent<T>)
			el.addEventListener(eventName, listener)
			cleanupRef.current = () => el.removeEventListener(eventName, listener)
		},
		[eventName]
	)
}

export const StudioDock = () => {
	const [, navigate] = useLocation()
	const [studio, setStudio] = useState<ThemeStudioStateT>(readStoredStudio)
	const preset = usePreset()
	const [customColors, setCustomColors] = useState<CustomColorsT>(readStoredPalette)
	const [pageTheme, setPageTheme] = useState<ThemeT>(getTheme)

	const [openMenu, setOpenMenu] = useState<DockMenuT>(null)
	const [isExportOpen, setIsExportOpen] = useState(false)
	const [exportFormat, setExportFormat] = useState<ExportFormatT>('theme-css')

	// Onboarding spotlight on load: blurs canvas & highlights dock briefly
	const [isSpotlightActive, setIsSpotlightActive] = useState(true)

	// Colors panel state
	const [activeRole, setActiveRole] = useState<Exclude<ColorRoleT, 'neutral'>>('primary')
	const [harmonyMode, setHarmonyMode] = useState<HarmonyModeT>('complementary')
	const [lockedRoles, setLockedRoles] = useState<Set<ColorRoleT>>(() => new Set())

	// Typography browser state
	const [fontTarget, setFontTarget] = useState<FontTargetT>('sans')
	const [fontCategory, setFontCategory] = useState<FontCategoryT>('loaded')
	const [fontQuery, setFontQuery] = useState('')
	const [fontPage, setFontPage] = useState(1)

	const dockRootRef = useRef<HTMLDivElement>(null)
	const colorPanelRef = useRef<HTMLElement>(null)

	// Auto-dismiss the walkthrough spotlight after ~2.6s (or immediately on interaction)
	useEffect(() => {
		if (!isSpotlightActive) return
		const timer = window.setTimeout(() => setIsSpotlightActive(false), SPOTLIGHT_DURATION_MS)
		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setIsSpotlightActive(false)
		}
		window.addEventListener('keydown', onKey)
		return () => {
			window.clearTimeout(timer)
			window.removeEventListener('keydown', onKey)
		}
	}, [isSpotlightActive])

	// Stay in sync with storage / external theme changes
	useEffect(() => {
		setPageTheme(getTheme())
		const unsubscribeTheme = subscribeToTheme((state) => setPageTheme(state.theme))
		const onStudioChange = () => setStudio(readStoredStudio())
		const onPaletteReset = () => setCustomColors(readStoredPalette())
		window.addEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
		window.addEventListener(PALETTE_RESET_EVENT, onPaletteReset)
		return () => {
			unsubscribeTheme()
			window.removeEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
			window.removeEventListener(PALETTE_RESET_EVENT, onPaletteReset)
		}
	}, [])

	// Close open popover on outside click or Escape
	useEffect(() => {
		if (!openMenu) return
		const onPointerDown = (event: PointerEvent) => {
			const root = dockRootRef.current
			if (!root) return
			if (event.composedPath().includes(root)) return
			setOpenMenu(null)
		}
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setOpenMenu(null)
		}
		document.addEventListener('pointerdown', onPointerDown)
		document.addEventListener('keydown', onKeyDown)
		return () => {
			document.removeEventListener('pointerdown', onPointerDown)
			document.removeEventListener('keydown', onKeyDown)
		}
	}, [openMenu])

	const updateStudio = (patch: Partial<ThemeStudioStateT>) => {
		const next = { ...studio, ...patch }
		setStudio(next)
		saveStudioState(next)
	}

	const rootStyle = getComputedStyle(document.documentElement)
	const roleColor = (role: Exclude<ColorRoleT, 'neutral'>) => {
		const value = rootStyle.getPropertyValue(ROLE_TOKENS[role]).trim()
		return customColors[role] ?? (/^#[0-9a-f]{6}$/i.test(value) ? value : DEFAULT_COLORS[role])
	}

	const handleColorChange = (role: ColorRoleT, hex: string) => {
		const normalized = hex.slice(0, 7)
		if (!/^#[0-9a-f]{6}$/i.test(normalized)) return
		applyPaletteColor(role, normalized)
		setCustomColors((prev) => {
			const next = { ...prev, [role]: normalized }
			writeStoredPalette(next)
			return next
		})
	}

	// Listen to z-color-panel input/change events
	const latestRoleRef = useRef(activeRole)
	latestRoleRef.current = activeRole
	useEffect(() => {
		if (openMenu !== 'colors') return
		const panel = colorPanelRef.current
		if (!panel) return
		const onColorEvent = (event: Event) => {
			const detail = (event as CustomEvent<ColorDetailT>).detail
			if (detail?.hex) handleColorChange(latestRoleRef.current, detail.hex)
		}
		panel.addEventListener('input', onColorEvent)
		panel.addEventListener('change', onColorEvent)
		return () => {
			panel.removeEventListener('input', onColorEvent)
			panel.removeEventListener('change', onColorEvent)
		}
	}, [openMenu])

	// Callback refs for Zest controls inside popovers & modal
	const exportDialogRef = useCustomEventRef('close', () => setIsExportOpen(false))
	const exportTabsRef = useCustomEventRef<{ value?: string }>('change', (e) => {
		if (e.detail?.value === 'theme-css' || e.detail?.value === 'tailwind') {
			setExportFormat(e.detail.value)
		}
	})
	const neutralChipsRef = useCustomEventRef<{ value?: string[] }>('change', (e) => {
		const label = e.detail?.value?.[0]
		const swatch = NEUTRAL_SWATCHES.find((s) => s.label === label)
		if (swatch) updateStudio({ neutralHue: swatch.hue, neutralChroma: swatch.chroma })
	})
	const neutralHueRef = useCustomEventRef<{ value?: number }>('input', (e) => {
		if (typeof e.detail?.value === 'number') updateStudio({ neutralHue: e.detail.value })
	})
	const neutralChromaRef = useCustomEventRef<{ value?: number }>('input', (e) => {
		if (typeof e.detail?.value === 'number') updateStudio({ neutralChroma: e.detail.value })
	})
	const harmonyChipsRef = useCustomEventRef<{ value?: string[] }>('change', (e) => {
		const mode = e.detail?.value?.[0] as HarmonyModeT | undefined
		if (mode) setHarmonyMode(mode)
	})
	const surfaceChipsRef = useCustomEventRef<{ value?: string[] }>('change', (e) => {
		const mode = e.detail?.value?.[0] as StudioSurfaceModeT | undefined
		if (mode) updateStudio({ surfaceMode: mode })
	})
	const radiusSliderRef = useCustomEventRef<{ value?: number }>('input', (e) => {
		if (typeof e.detail?.value === 'number') updateStudio({ radiusPx: e.detail.value })
	})
	const densityToggleRef = useCustomEventRef<{ value?: string }>('change', (e) => {
		if (e.detail?.value === 'default' || e.detail?.value === 'compact') {
			updateStudio({ density: e.detail.value as StudioDensityT })
		}
	})
	const borderSelectRef = useCustomEventRef<{ value?: string }>('change', (e) => {
		updateStudio({ borderWidth: e.detail?.value || null })
	})
	const focusSelectRef = useCustomEventRef<{ value?: string }>('change', (e) => {
		updateStudio({ focusRingOffset: e.detail?.value || null })
	})
	const strokeSelectRef = useCustomEventRef<{ value?: string }>('change', (e) => {
		updateStudio({ iconStrokeWidth: e.detail?.value || null })
	})
	const headingWeightRef = useCustomEventRef<{ value?: string }>('change', (e) => {
		updateStudio({ headingWeight: e.detail?.value || null })
	})
	const fontSearchRef = useCustomEventRef<{ value?: string }>('input', (e) => {
		const nextQuery = e.detail?.value ?? ''
		setFontQuery(nextQuery)
		setFontPage(1)
		if (fontCategory === 'loaded' && nextQuery.trim()) {
			setFontCategory('all')
		}
	})
	const fontCategoryRef = useCustomEventRef<{ value?: string[] }>('change', (e) => {
		const cat = e.detail?.value?.[0] as FontCategoryT | undefined
		if (cat) {
			setFontCategory(cat)
			setFontPage(1)
		}
	})

	const handleResetColor = (role: ColorRoleT) => {
		clearPaletteColor(role)
		setCustomColors((prev) => {
			const next = { ...prev }
			delete next[role]
			writeStoredPalette(next)
			return next
		})
	}

	const toggleLockRole = (role: ColorRoleT) => {
		setLockedRoles((prev) => {
			const next = new Set(prev)
			if (next.has(role)) next.delete(role)
			else next.add(role)
			return next
		})
	}

	const handleSuggestHarmony = () => {
		const anchorHex = roleColor(activeRole)
		const effectiveLocks = new Set(lockedRoles)
		effectiveLocks.add(activeRole)
		const suggestion = suggestHarmony(anchorHex, harmonyMode, effectiveLocks, customColors)
		const nextColors: CustomColorsT = { ...customColors }
		for (const [role, hex] of Object.entries(suggestion.colors)) {
			if (!hex) continue
			applyPaletteColor(role as ColorRoleT, hex)
			nextColors[role as ColorRoleT] = hex
		}
		setCustomColors(nextColors)
		writeStoredPalette(nextColors)
		if (!lockedRoles.has('neutral')) {
			updateStudio({ neutralHue: suggestion.neutralHue, neutralChroma: suggestion.neutralChroma })
		}
		toaster.show({
			tone: 'success',
			title: `${HARMONY_MODES.find((m) => m.id === harmonyMode)?.label ?? 'Harmony'} palette suggested`,
			description: `Harmonized unlocked roles around ${activeRole} (${anchorHex}).`
		})
	}

	const handleMatchNeutralToPrimary = () => {
		const primaryHex = roleColor('primary')
		const { h } = hexToOklch(primaryHex)
		updateStudio({ neutralHue: Math.round(h), neutralChroma: 0.012 })
	}

	const handleResetAll = () => {
		resetAllThemeCustomizations()
		setStudio(readStoredStudio())
		setCustomColors({})
		toaster.show({
			title: 'Theme reset',
			description: 'Restored default Ink tokens.'
		})
	}

	// Typography filtering & pagination
	const filteredFonts = useMemo(() => {
		const q = fontQuery.trim().toLowerCase()
		return GOOGLE_FONTS_CATALOG.filter((entry) => {
			if (fontCategory === 'loaded' && !entry.preloaded) return false
			if (fontCategory !== 'all' && fontCategory !== 'loaded' && entry.category !== fontCategory) return false
			if (q && !entry.family.toLowerCase().includes(q)) return false
			return true
		})
	}, [fontCategory, fontQuery])

	const totalFontPages = Math.max(1, Math.ceil(filteredFonts.length / FONTS_PER_PAGE))
	const safeFontPage = Math.min(fontPage, totalFontPages)
	const pagedFonts = useMemo(
		() => filteredFonts.slice((safeFontPage - 1) * FONTS_PER_PAGE, safeFontPage * FONTS_PER_PAGE),
		[filteredFonts, safeFontPage]
	)

	// Lazily load lightweight preview subsets for visible page in Typography popover
	useEffect(() => {
		if (openMenu !== 'type') return
		preloadFontPreviewBatch(pagedFonts.filter((f) => !f.isSystem).map((f) => f.family))
	}, [openMenu, pagedFonts])

	const getAssignedFont = (target: FontTargetT): string | null => {
		if (target === 'sans') return studio.sansFont
		if (target === 'heading') return studio.headingFont
		if (target === 'mono') return studio.monoFont
		return studio.serifFont
	}

	const assignFont = (target: FontTargetT, family: string | null) => {
		if (family) loadGoogleFont(family)
		if (target === 'sans') updateStudio({ sansFont: family })
		else if (target === 'heading') updateStudio({ headingFont: family })
		else if (target === 'mono') updateStudio({ monoFont: family })
		else updateStudio({ serifFont: family })
	}

	const toggleMenu = (menu: Exclude<DockMenuT, null>) => {
		setIsSpotlightActive(false)
		setOpenMenu((prev) => (prev === menu ? null : menu))
	}

	const hasAnyCustomization =
		preset !== 'ink' || isStudioCustomized(studio) || Object.keys(customColors).length > 0

	const activeColorValue = roleColor(activeRole)
	const contrastInfo = useMemo(() => getRoleContrastInfo(activeColorValue), [activeColorValue])
	const displayHue = studio.neutralHue ?? 146
	const displayChroma = studio.neutralChroma ?? 0.014
	const radius = rootStyle.getPropertyValue('--base-radius').trim()
	const displayRadius = studio.radiusPx ?? Math.round(parseFloat(radius) * (radius.endsWith('rem') ? 16 : 1))
	const activePresetMeta = THEME_PRESETS.find((item) => item.id === preset)

	const selectedNeutralSwatch = useMemo(() => {
		const match = NEUTRAL_SWATCHES.find(
			(swatch) =>
				Math.abs(displayHue - swatch.hue) <= 3 &&
				Math.abs(displayChroma - swatch.chroma) <= 0.003
		)
		return match ? [match.label] : []
	}, [displayHue, displayChroma])

	const generatedCss =
		exportFormat === 'theme-css'
			? generateThemeCss(studio, preset, customColors)
			: generateTailwindThemeCss(studio, preset, customColors)

	const exactMatchInCatalog = fontQuery.trim()
		? GOOGLE_FONTS_CATALOG.some((f) => f.family.toLowerCase() === fontQuery.trim().toLowerCase())
		: true

	const inverseTheme: ThemeT = pageTheme === 'dark' ? 'light' : 'dark'

	return (
		<>
			{/* Onboarding Spotlight: blurs the dashboard briefly on load to introduce the floating dock */}
			<div
				className={isSpotlightActive ? 'StudioSpotlight is-visible' : 'StudioSpotlight'}
				aria-hidden={!isSpotlightActive}
				onClick={() => setIsSpotlightActive(false)}
			/>

			<div className="StudioDockAnchor" data-theme={inverseTheme} ref={dockRootRef}>
				{/* Spotlight Walkthrough Callout */}
				{isSpotlightActive && (
					<z-card className="StudioWalkthroughCard" kind="elevated" role="status" aria-live="polite">
						<z-row className="StudioWalkthroughHead" gap="3" alignsY="center">
							<span className="StudioWalkthroughIcon" aria-hidden="true">
								<Sparkle size={16} weight="fill" />
							</span>
							<z-column gap="0-5" className="StudioWalkthroughCopy">
								<z-text size="xs" weight={600}>Edit your theme live from this dock</z-text>
								<z-text size="xs" color="muted">
									Switch presets, generate color harmonies, search Google Fonts, and export CSS.
								</z-text>
							</z-column>
							<z-button
								size="xs"
								kind="outline"
								onClick={() => setIsSpotlightActive(false)}
							>
								Got it
							</z-button>
						</z-row>
						<div className="StudioWalkthroughBar" aria-hidden="true">
							<span style={{ animationDuration: `${SPOTLIGHT_DURATION_MS}ms` }} />
						</div>
					</z-card>
				)}

				{/* Floating Popover Panel above the dock */}
				{openMenu && (
					<z-card
						className={`StudioDockPopover is-${openMenu}`}
						kind="elevated"
						aria-label={`${openMenu} theme controls`}
					>
						<z-row className="StudioPopHead" alignsX="between" alignsY="center">
							<z-text size="xs" weight={600}>
								{openMenu === 'preset' && 'Brand presets'}
								{openMenu === 'neutral' && 'Neutral Ramp'}
								{openMenu === 'colors' && 'Brand & Status Colors'}
								{openMenu === 'surface' && 'Surface, Geometry & Density'}
								{openMenu === 'type' && 'Typography & Google Fonts'}
							</z-text>
							<z-button
								size="xs"
								kind="ghost"
								isIcon
								aria-label="Close panel"
								onClick={() => setOpenMenu(null)}
							>
								<X size={14} aria-hidden="true" />
							</z-button>
						</z-row>

						{/* 1. PRESETS */}
						{openMenu === 'preset' && (
							<z-column className="StudioPopBody" gap="2">
								{THEME_PRESETS.map((item) => {
									const isActive = preset === item.id
									return (
										<z-card
											key={item.id}
											data-zest-preset={item.id}
											data-theme={pageTheme}
											kind={isActive ? 'subtle' : 'filled'}
											isReactive
											className={isActive ? 'StudioPresetCard is-active' : 'StudioPresetCard'}
											role="button"
											tabIndex={0}
											aria-pressed={isActive}
											onClick={() => applyPreset(item.id)}
											onKeyDown={(e) => {
												if (e.key === 'Enter' || e.key === ' ') {
													e.preventDefault()
													applyPreset(item.id)
												}
											}}
										>
											<z-row alignsX="between" alignsY="center" gap="2">
												<z-text size="xs" weight={600}>{item.name}</z-text>
												{isActive && <z-badge size="sm" tone="secondary">Active</z-badge>}
											</z-row>
											<z-text size="xs" color="muted">{item.tagline}</z-text>
											<z-text size="xs" color="muted" className="StudioPresetDials">{item.dials}</z-text>
										</z-card>
									)
								})}
							</z-column>
						)}

						{/* 2. NEUTRAL RAMP */}
						{openMenu === 'neutral' && (
							<z-column className="StudioPopBody" gap="3">
								<z-row alignsX="between" alignsY="center" gap="2" doesWrap>
									<span className="StudioFieldLabel">Quick tints</span>
									<z-row gap="1" alignsY="center">
										<z-button size="xs" kind="ghost" onClick={handleMatchNeutralToPrimary}>
											Match primary
										</z-button>
										{(studio.neutralHue !== null || studio.neutralChroma !== null) && (
											<z-button
												size="xs"
												kind="ghost"
												onClick={() => updateStudio({ neutralHue: null, neutralChroma: null })}
											>
												Reset
											</z-button>
										)}
									</z-row>
								</z-row>

								<z-chip-group
									ref={neutralChipsRef as never}
									size="sm"
									aria-label="Neutral tint presets"
									value={selectedNeutralSwatch}
								>
									{NEUTRAL_SWATCHES.map((swatch) => (
										<z-chip key={swatch.label} value={swatch.label}>
											<span slot="start" className="StudioDot" style={{ background: swatch.preview }} />
											{swatch.label}
										</z-chip>
									))}
								</z-chip-group>

								<z-field label="Neutral hue">
									<z-slider
										ref={neutralHueRef as never}
										min={0}
										max={360}
										step={1}
										value={displayHue}
										doesShowValue
										valueSuffix="°"
									/>
								</z-field>

								<z-field label="Neutral chroma">
									<z-slider
										ref={neutralChromaRef as never}
										min={0}
										max={0.04}
										step={0.001}
										value={displayChroma}
										doesShowValue
									/>
								</z-field>

								<z-column gap="1-5">
									<span className="StudioFieldLabel">Live 10-step neutral ramp</span>
									<div className="StudioRampStrip" data-theme={pageTheme}>
										{SHADE_STEPS.map((step) => (
											<span
												key={step}
												title={`--neutral-${step}`}
												style={{ background: `var(--neutral-${step})` }}
											/>
										))}
									</div>
								</z-column>
							</z-column>
						)}

						{/* 3. COLORS + OKLCH HARMONY */}
						{openMenu === 'colors' && (
							<z-column className="StudioPopBody" gap="3">
								<z-grid columns="3" gap="1-5" role="tablist" aria-label="Color roles">
									{ACCENT_ROLES.map((role) => {
										const isActive = activeRole === role
										const isLocked = lockedRoles.has(role)
										const colorHex = roleColor(role)
										return (
											<z-row
												key={role}
												alignsY="center"
												className={isActive ? 'StudioRolePill is-active' : 'StudioRolePill'}
											>
												<z-button
													size="xs"
													kind="ghost"
													role="tab"
													aria-selected={isActive}
													className="StudioRoleSelect"
													onClick={() => setActiveRole(role)}
												>
													<span slot="start" className="StudioDot" style={{ background: colorHex }} />
													<span className="StudioRoleName">{role}</span>
												</z-button>
												<z-toggle-button
													size="xs"
													kind="ghost"
													tone={isLocked ? 'secondary' : 'neutral'}
													isIcon
													isPressed={isLocked}
													aria-label={isLocked ? `Unlock ${role}` : `Lock ${role} during harmony suggest`}
													title={isLocked ? 'Locked during Suggest' : 'Lock role'}
													onClick={() => toggleLockRole(role)}
												>
													{isLocked ? <LockSimple size={11} weight="fill" aria-hidden="true" /> : <LockSimpleOpen size={11} aria-hidden="true" />}
												</z-toggle-button>
											</z-row>
										)
									})}
								</z-grid>

								<z-surface level="0" padding="2-5">
									<z-column gap="2">
										<z-chip-group
											ref={harmonyChipsRef as never}
											size="sm"
											aria-label="Harmony mode"
											value={[harmonyMode]}
										>
											{HARMONY_MODES.map((mode) => (
												<z-chip key={mode.id} value={mode.id} title={mode.hint}>
													{mode.label}
												</z-chip>
											))}
										</z-chip-group>
										<z-button
											size="xs"
											kind="soft"
											tone="secondary"
											isFullWidth
											onClick={handleSuggestHarmony}
										>
											<Sparkle slot="start" size={14} weight="fill" aria-hidden="true" />
											Suggest matching palette
										</z-button>
									</z-column>
								</z-surface>

								<div className="StudioColorPanelWrap">
									<z-color-panel
										ref={colorPanelRef as never}
										value={activeColorValue}
										format="oklch"
										isChannelsHidden
									/>
								</div>

								<z-column gap="1-5">
									<z-row alignsX="between" alignsY="center" gap="2" doesWrap>
										<span className="StudioFieldLabel">
											{activeRole} ramp · <span className="StudioMono">{contrastInfo.rating}</span>{' '}
											<span className="StudioMutedMeta">
												(Dark {contrastInfo.darkRatio.toFixed(1)}:1 · Light {contrastInfo.lightRatio.toFixed(1)}:1)
											</span>
										</span>
										{customColors[activeRole] && (
											<z-button
												size="xs"
												kind="ghost"
												onClick={() => handleResetColor(activeRole)}
											>
												Reset {activeRole}
											</z-button>
										)}
									</z-row>
									<div className="StudioRampStrip" data-theme={pageTheme}>
										{SHADE_STEPS.map((step) => (
											<span
												key={step}
												title={`--${activeRole}-${step}`}
												style={{ background: `var(--${activeRole}-${step})` }}
											/>
										))}
									</div>
								</z-column>
							</z-column>
						)}

						{/* 4. SURFACE & GEOMETRY */}
						{openMenu === 'surface' && (
							<z-column className="StudioPopBody" gap="3">
								<z-row alignsX="between" alignsY="center" gap="2">
									<span className="StudioFieldLabel">Surface material</span>
									{(studio.surfaceMode !== 'preset' ||
										studio.radiusPx !== null ||
										studio.borderWidth !== null ||
										studio.focusRingOffset !== null ||
										studio.iconStrokeWidth !== null ||
										studio.density !== 'default') && (
										<z-button
											size="xs"
											kind="ghost"
											onClick={() =>
												updateStudio({
													surfaceMode: 'preset',
													radiusPx: null,
													borderWidth: null,
													focusRingOffset: null,
													iconStrokeWidth: null,
													density: 'default'
												})
											}
										>
											Reset dials
										</z-button>
									)}
								</z-row>

								<z-chip-group
									ref={surfaceChipsRef as never}
									size="sm"
									aria-label="Surface material"
									value={[studio.surfaceMode]}
								>
									{SURFACE_MODE_OPTIONS.map((option) => (
										<z-chip key={option.id} value={option.id} title={option.hint}>
											{option.label}
										</z-chip>
									))}
								</z-chip-group>

								<z-field label="Base corner radius">
									<z-slider
										ref={radiusSliderRef as never}
										min={0}
										max={20}
										step={1}
										value={displayRadius}
										doesShowValue
										valueSuffix="px"
									/>
								</z-field>

								<z-row alignsX="between" alignsY="center" gap="2">
									<span className="StudioFieldLabel">Density</span>
									<z-toggle-button-group
										ref={densityToggleRef as never}
										size="xs"
										kind="outline"
										aria-label="UI density"
										value={[studio.density]}
									>
										<z-toggle-button-group-item value="default">Comfortable</z-toggle-button-group-item>
										<z-toggle-button-group-item value="compact">Compact</z-toggle-button-group-item>
									</z-toggle-button-group>
								</z-row>

								<z-grid columns="3" gap="2">
									<z-field label="Border">
										<z-select
											ref={borderSelectRef as never}
											size="sm"
											value={studio.borderWidth ?? ''}
											options={BORDER_SELECT_OPTIONS}
										/>
									</z-field>
									<z-field label="Focus ring">
										<z-select
											ref={focusSelectRef as never}
											size="sm"
											value={studio.focusRingOffset ?? ''}
											options={FOCUS_SELECT_OPTIONS}
										/>
									</z-field>
									<z-field label="Icon stroke">
										<z-select
											ref={strokeSelectRef as never}
											size="sm"
											value={studio.iconStrokeWidth ?? ''}
											options={STROKE_SELECT_OPTIONS}
										/>
									</z-field>
								</z-grid>

								<z-column gap="1-5">
									<span className="StudioFieldLabel">Root type scale</span>
									<ScaleControl isInline />
								</z-column>
							</z-column>
						)}

						{/* 5. TYPOGRAPHY & GOOGLE FONTS */}
						{openMenu === 'type' && (
							<z-column className="StudioPopBody" gap="3">
								<z-grid columns="2" gap="1-5" role="tablist" aria-label="Typography token target">
									{FONT_TARGETS.map((t) => {
										const assigned = getAssignedFont(t.id)
										const isActive = fontTarget === t.id
										return (
											<z-card
												key={t.id}
												kind={isActive ? 'subtle' : 'filled'}
												isReactive
												role="tab"
												tabIndex={0}
												aria-selected={isActive}
												className={isActive ? 'StudioTargetCard is-active' : 'StudioTargetCard'}
												onClick={() => setFontTarget(t.id)}
												onKeyDown={(e) => {
													if (e.key === 'Enter' || e.key === ' ') {
														e.preventDefault()
														setFontTarget(t.id)
													}
												}}
											>
												<z-text size="xs" weight={600}>{t.label}</z-text>
												<span className="StudioTargetVal">{assigned ?? 'Preset'}</span>
											</z-card>
										)
									})}
								</z-grid>

								{fontTarget === 'heading' && (
									<z-row alignsX="between" alignsY="center" gap="2">
										<span className="StudioFieldLabel">Heading weight</span>
										<z-toggle-button-group
											ref={headingWeightRef as never}
											size="xs"
											kind="outline"
											aria-label="Heading weight"
											value={studio.headingWeight ? [studio.headingWeight] : []}
										>
											{HEADING_WEIGHTS.map((w) => (
												<z-toggle-button-group-item key={w} value={w}>
													{w}
												</z-toggle-button-group-item>
											))}
										</z-toggle-button-group>
									</z-row>
								)}

								<z-row gap="2" alignsY="center">
									<z-input
										ref={fontSearchRef as never}
										size="sm"
										type="search"
										canClear
										className="StudioFontSearchInput"
										placeholder="Search Google Fonts (e.g. Inter, Fraunces)…"
										aria-label="Search Google Fonts"
										value={fontQuery}
									/>
									{getAssignedFont(fontTarget) && (
										<z-button
											size="xs"
											kind="ghost"
											onClick={() => assignFont(fontTarget, null)}
										>
											Reset
										</z-button>
									)}
								</z-row>

								<z-chip-group
									ref={fontCategoryRef as never}
									size="sm"
									aria-label="Font categories"
									value={[fontCategory]}
								>
									{FONT_CATEGORIES.map((cat) => (
										<z-chip key={cat.id} value={cat.id}>
											{cat.label}
										</z-chip>
									))}
								</z-chip-group>

								<z-list className="StudioFontList">
									{pagedFonts.map((entry) => {
										const isSelected = getAssignedFont(fontTarget) === entry.family
										return (
											<z-list-row
												key={entry.family}
												isClickable
												className={isSelected ? 'StudioFontRow is-active' : 'StudioFontRow'}
												onClick={() => assignFont(fontTarget, entry.family)}
											>
												<span
													className="StudioFontSample"
													style={{
														fontFamily: entry.isSystem ? entry.family : `"${entry.family}", sans-serif`
													}}
												>
													{entry.family}
												</span>
												<z-badge size="sm" tone={isSelected ? 'secondary' : 'primary'}>
													{entry.preloaded ? 'Loaded' : entry.category}
												</z-badge>
											</z-list-row>
										)
									})}

									{fontQuery.trim().length > 1 && !exactMatchInCatalog && (
										<z-list-row
											isClickable
											className="StudioFontRow"
											onClick={() => assignFont(fontTarget, fontQuery.trim())}
										>
											<z-text size="xs">Load “{fontQuery.trim()}” from Google Fonts</z-text>
											<z-badge size="sm" tone="secondary">Direct</z-badge>
										</z-list-row>
									)}
								</z-list>

								<z-row alignsX="between" alignsY="center" gap="2">
									<z-button
										size="xs"
										kind="outline"
										isDisabled={safeFontPage <= 1}
										onClick={() => setFontPage((p) => Math.max(1, p - 1))}
									>
										← Prev
									</z-button>
									<span className="StudioMono">
										Page {safeFontPage} / {totalFontPages} · {filteredFonts.length} fonts
									</span>
									<z-button
										size="xs"
										kind="outline"
										isDisabled={safeFontPage >= totalFontPages}
										onClick={() => setFontPage((p) => Math.min(totalFontPages, p + 1))}
									>
										Next →
									</z-button>
								</z-row>
							</z-column>
						)}
					</z-card>
				)}

				{/* Floating Pill Dock — built with Zest z-toolbar, z-toolbar-group, z-button, z-separator */}
				<z-toolbar
					size="sm"
					overflow="scroll"
					className={isSpotlightActive ? 'StudioDock is-highlighted' : 'StudioDock'}
					aria-label="Theme Studio controls"
				>
					<z-button
						size="sm"
						kind="ghost"
						title="Back to Zest Docs"
						onClick={() => navigate('/docs/guide/theming')}
					>
						<ArrowLeft slot="start" size={15} aria-hidden="true" />
						<span className="StudioDockLabel">Docs</span>
					</z-button>

					<z-separator isVertical />

					<div className="StudioDockScheme" title="Switch light / dark scheme">
						<z-theme-switcher kind="icon" size="sm" />
					</div>

					<z-toolbar-group aria-label="Theme customization panels">
						<z-button
							size="sm"
							kind={openMenu === 'preset' ? 'soft' : 'ghost'}
							aria-label={`Brand preset, ${activePresetMeta?.name}`}
							aria-expanded={openMenu === 'preset'}
							onClick={() => toggleMenu('preset')}
						>
							<Swatches slot="start" size={15} aria-hidden="true" />
							<span className="StudioDockLabel">{activePresetMeta?.name ?? 'Preset'}</span>
						</z-button>

						<z-button
							size="sm"
							kind={openMenu === 'neutral' ? 'soft' : 'ghost'}
							aria-expanded={openMenu === 'neutral'}
							onClick={() => toggleMenu('neutral')}
						>
							<SlidersHorizontal slot="start" size={15} aria-hidden="true" />
							<span className="StudioDockLabel">Neutral</span>
						</z-button>

						<z-button
							size="sm"
							kind={openMenu === 'colors' ? 'soft' : 'ghost'}
							aria-expanded={openMenu === 'colors'}
							onClick={() => toggleMenu('colors')}
						>
							<span slot="start" className="StudioDockSwatches" aria-hidden="true">
								<span style={{ background: 'var(--accent-primary)' }} />
								<span style={{ background: 'var(--accent-secondary)' }} />
								<span style={{ background: 'var(--accent-tertiary)' }} />
							</span>
							<span className="StudioDockLabel">Colors</span>
						</z-button>

						<z-button
							size="sm"
							kind={openMenu === 'surface' ? 'soft' : 'ghost'}
							aria-expanded={openMenu === 'surface'}
							onClick={() => toggleMenu('surface')}
						>
							<Stack slot="start" size={15} aria-hidden="true" />
							<span className="StudioDockLabel">Surface</span>
						</z-button>

						<z-button
							size="sm"
							kind={openMenu === 'type' ? 'soft' : 'ghost'}
							aria-expanded={openMenu === 'type'}
							onClick={() => toggleMenu('type')}
						>
							<TextAa slot="start" size={15} aria-hidden="true" />
							<span className="StudioDockLabel">Type</span>
						</z-button>
					</z-toolbar-group>

					<z-separator isVertical />

					{hasAnyCustomization && (
						<z-button
							size="sm"
							kind="ghost"
							isIcon
							aria-label="Reset all theme customizations"
							title="Reset all customizations"
							onClick={handleResetAll}
						>
							<ArrowCounterClockwise size={15} aria-hidden="true" />
						</z-button>
					)}

					<z-button
						size="sm"
						kind="solid"
						tone="primary"
						aria-label="Export CSS"
						onClick={() => {
							setIsSpotlightActive(false)
							setOpenMenu(null)
							setIsExportOpen(true)
						}}
					>
						<Code slot="start" size={15} aria-hidden="true" />
						<span className="StudioDockLabel">Export CSS</span>
					</z-button>
				</z-toolbar>
			</div>

			{/* Export Modal Dialog */}
			<z-dialog
				ref={exportDialogRef as never}
				size="lg"
				heading="Export Theme Stylesheet"
				description="Drop this CSS into your project to apply your exact Zest palette, neutral ramp, surface dials, and Google Fonts."
				isOpen={isExportOpen}
			>
				<z-column gap="3">
					<z-row alignsX="between" alignsY="center" gap="2" doesWrap>
						<z-tabs ref={exportTabsRef as never} value={exportFormat} kind="pill">
							<z-tab value="theme-css">theme.css</z-tab>
							<z-tab value="tailwind">Tailwind v4 @theme</z-tab>
						</z-tabs>
						<z-row gap="2" alignsY="center">
							<StudioCopyButton
								text={generatedCss}
								label={exportFormat === 'theme-css' ? 'Copy theme.css' : 'Copy Tailwind CSS'}
							/>
							<z-button
								size="sm"
								kind="outline"
								onClick={() =>
									downloadTextFile(
										exportFormat === 'theme-css' ? 'theme.css' : 'zest-tailwind-theme.css',
										generatedCss
									)
								}
							>
								<DownloadSimple slot="start" size={14} aria-hidden="true" />
								Download
							</z-button>
						</z-row>
					</z-row>
					<z-code-block
						className="StudioExportCode"
						language="css"
						filename={exportFormat === 'theme-css' ? 'theme.css' : 'zest-tailwind-theme.css'}
						code={generatedCss}
						isCopyHidden
					/>
				</z-column>
				<z-row slot="footer" alignsX="between" alignsY="center" gap="3" doesWrap isFullWidth>
					<span className="StudioMutedMeta">
						<Palette size={14} style={{ verticalAlign: '-2px', marginRight: '6px' }} aria-hidden="true" />
						Changes also persist live across Zest docs until reset.
					</span>
					<z-button size="sm" kind="solid" tone="primary" onClick={() => setIsExportOpen(false)}>
						Done
					</z-button>
				</z-row>
			</z-dialog>
		</>
	)
}
