import {
	COLOR_ROLES,
	ROLE_TOKENS,
	PALETTE_RESET_EVENT,
	clearPaletteColor,
	readStoredPalette,
	writeStoredPalette,
	type ColorRoleT,
	type CustomColorsT
} from './palette-storage'
import { applyPreset, readStoredPreset, THEME_PRESETS, type PresetIdT } from './preset-storage'
import { buildGoogleFontsImportUrl, formatFontTokenValue, loadGoogleFont } from '../studio/google-fonts'

export type StudioDensityT = 'default' | 'compact'
export type StudioSurfaceModeT = 'preset' | 'flat' | 'filled' | 'elevated' | 'brutalist'
export type StudioFontStackT = 'preset' | 'google-sans' | 'manrope' | 'outfit' | 'editorial' | 'system' | 'mono'

export type ThemeStudioStateT = {
	neutralHue: number | null
	neutralChroma: number | null
	surfaceMode: StudioSurfaceModeT
	radiusPx: number | null
	borderWidth: string | null
	focusRingOffset: string | null
	iconStrokeWidth: string | null
	density: StudioDensityT
	fontStack: StudioFontStackT
	sansFont: string | null
	headingFont: string | null
	monoFont: string | null
	serifFont: string | null
	headingWeight: string | null
}

export const DEFAULT_STUDIO_STATE: ThemeStudioStateT = {
	neutralHue: null,
	neutralChroma: null,
	surfaceMode: 'preset',
	radiusPx: null,
	borderWidth: null,
	focusRingOffset: null,
	iconStrokeWidth: null,
	density: 'default',
	fontStack: 'preset',
	sansFont: null,
	headingFont: null,
	monoFont: null,
	serifFont: null,
	headingWeight: null
}

export const STUDIO_STORAGE_KEY = 'zest-theme-studio-v1'
export const STUDIO_CHANGE_EVENT = 'zest-studio-change'

export const SURFACE_MODE_OPTIONS: ReadonlyArray<{
	id: StudioSurfaceModeT
	label: string
	hint: string
}> = [
	{ id: 'preset', label: 'Preset', hint: 'Inherit from active preset' },
	{ id: 'flat', label: 'Flat', hint: 'Transparent controls & cards, 1px hairline' },
	{ id: 'filled', label: 'Filled', hint: 'Matte filled controls & cards, zero shadow' },
	{ id: 'elevated', label: 'Elevated', hint: 'Filled surfaces with soft card elevation' },
	{ id: 'brutalist', label: 'Hard Pop', hint: '2px borders with hard offset card shadow' }
]

export const FONT_STACK_OPTIONS: ReadonlyArray<{
	id: StudioFontStackT
	label: string
	sans?: string
	heading?: string
	headingWeight?: string
	headingTrackingScale?: string
	mono?: string
}> = [
	{ id: 'preset', label: 'Preset default' },
	{ id: 'google-sans', label: 'Google Sans (Ink)', sans: '"Google Sans"', heading: 'var(--font-sans)', headingWeight: '700', headingTrackingScale: '1', mono: '"DM Mono"' },
	{ id: 'manrope', label: 'Manrope (SaaS)', sans: '"Manrope"', heading: 'var(--font-sans)', headingWeight: '700', headingTrackingScale: '0.8', mono: '"IBM Plex Mono"' },
	{ id: 'outfit', label: 'Outfit (Geometric)', sans: '"Outfit"', heading: 'var(--font-sans)', headingWeight: '600', headingTrackingScale: '0.6', mono: '"IBM Plex Mono"' },
	{ id: 'editorial', label: 'Manrope + DM Serif', sans: '"Manrope"', heading: 'var(--font-serif)', headingWeight: '400', headingTrackingScale: '0.25', mono: '"DM Mono"' },
	{ id: 'system', label: 'System UI', sans: 'system-ui', heading: 'var(--font-sans)', headingWeight: '700', headingTrackingScale: '0.8', mono: 'ui-monospace' },
	{ id: 'mono', label: 'IBM Plex Mono', sans: '"IBM Plex Mono"', heading: 'var(--font-mono)', headingWeight: '600', headingTrackingScale: '0.4', mono: '"IBM Plex Mono"' }
]

export const BORDER_WIDTH_OPTIONS = ['1px', '1.5px', '2px'] as const
export const FOCUS_OFFSET_OPTIONS = ['0px', '2px', '3px'] as const
export const ICON_STROKE_OPTIONS = ['1.5', '1.75', '2', '2.25'] as const

const VALID_SURFACES = new Set<string>(SURFACE_MODE_OPTIONS.map((option) => option.id))
const VALID_FONTS = new Set<string>(FONT_STACK_OPTIONS.map((option) => option.id))

const clampNumber = (value: unknown, min: number, max: number): number | null => {
	if (typeof value !== 'number' || !Number.isFinite(value)) return null
	return Math.min(max, Math.max(min, value))
}

const sanitizeFontName = (value: unknown): string | null => {
	if (typeof value !== 'string') return null
	const trimmed = value.trim()
	if (!trimmed || trimmed.length > 80) return null
	return trimmed
}

const VALID_HEADING_WEIGHTS = new Set(['400', '500', '600', '700', '800'])

export const readStoredStudio = (): ThemeStudioStateT => {
	if (typeof window === 'undefined') return { ...DEFAULT_STUDIO_STATE }
	try {
		const raw = window.localStorage.getItem(STUDIO_STORAGE_KEY)
		if (!raw) return { ...DEFAULT_STUDIO_STATE }
		const parsed = JSON.parse(raw) as Record<string, unknown>
		return {
			neutralHue: clampNumber(parsed.neutralHue, 0, 360),
			neutralChroma: clampNumber(parsed.neutralChroma, 0, 0.04),
			surfaceMode: typeof parsed.surfaceMode === 'string' && VALID_SURFACES.has(parsed.surfaceMode) ? (parsed.surfaceMode as StudioSurfaceModeT) : 'preset',
			radiusPx: clampNumber(parsed.radiusPx, 0, 20),
			borderWidth: typeof parsed.borderWidth === 'string' && (BORDER_WIDTH_OPTIONS as readonly string[]).includes(parsed.borderWidth) ? parsed.borderWidth : null,
			focusRingOffset: typeof parsed.focusRingOffset === 'string' && (FOCUS_OFFSET_OPTIONS as readonly string[]).includes(parsed.focusRingOffset) ? parsed.focusRingOffset : null,
			iconStrokeWidth: typeof parsed.iconStrokeWidth === 'string' && (ICON_STROKE_OPTIONS as readonly string[]).includes(parsed.iconStrokeWidth) ? parsed.iconStrokeWidth : null,
			density: parsed.density === 'compact' ? 'compact' : 'default',
			fontStack: typeof parsed.fontStack === 'string' && VALID_FONTS.has(parsed.fontStack) ? (parsed.fontStack as StudioFontStackT) : 'preset',
			sansFont: sanitizeFontName(parsed.sansFont),
			headingFont: sanitizeFontName(parsed.headingFont),
			monoFont: sanitizeFontName(parsed.monoFont),
			serifFont: sanitizeFontName(parsed.serifFont),
			headingWeight: typeof parsed.headingWeight === 'string' && VALID_HEADING_WEIGHTS.has(parsed.headingWeight) ? parsed.headingWeight : null
		}
	} catch {
		return { ...DEFAULT_STUDIO_STATE }
	}
}

export const isStudioCustomized = (state: ThemeStudioStateT): boolean =>
	state.neutralHue !== null ||
	state.neutralChroma !== null ||
	state.surfaceMode !== 'preset' ||
	state.radiusPx !== null ||
	state.borderWidth !== null ||
	state.focusRingOffset !== null ||
	state.iconStrokeWidth !== null ||
	state.density !== 'default' ||
	state.fontStack !== 'preset' ||
	state.sansFont !== null ||
	state.headingFont !== null ||
	state.monoFont !== null ||
	state.serifFont !== null ||
	state.headingWeight !== null

const writeStoredStudio = (state: ThemeStudioStateT): void => {
	if (typeof window === 'undefined') return
	try {
		if (!isStudioCustomized(state)) {
			window.localStorage.removeItem(STUDIO_STORAGE_KEY)
		} else {
			window.localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(state))
		}
	} catch {
		// localStorage unavailable
	}
}

const resolveSurfaceDeclarations = (state: ThemeStudioStateT): Record<string, string> => {
	const out: Record<string, string> = {}
	if (state.surfaceMode === 'flat') {
		out['--control-surface'] = 'transparent'
		out['--card-surface'] = 'transparent'
		out['--card-shadow'] = 'none'
		out['--control-border-width'] = '1px'
	} else if (state.surfaceMode === 'filled') {
		out['--control-surface'] = 'var(--surface-default)'
		out['--card-surface'] = 'var(--surface-default)'
		out['--card-shadow'] = 'none'
		out['--control-border-width'] = '1px'
	} else if (state.surfaceMode === 'elevated') {
		out['--control-surface'] = 'var(--surface-default)'
		out['--card-surface'] = 'var(--surface-default)'
		out['--card-shadow'] = 'var(--shadow-card)'
		out['--control-border-width'] = '1px'
	} else if (state.surfaceMode === 'brutalist') {
		out['--control-surface'] = 'var(--surface-default)'
		out['--card-surface'] = 'var(--surface-default)'
		out['--control-border-width'] = '2px'
		out['--card-shadow'] = '4px 4px 0 0 var(--border-strong)'
	}

	if (state.borderWidth) out['--control-border-width'] = state.borderWidth
	if (state.focusRingOffset) out['--focus-ring-offset'] = state.focusRingOffset
	if (state.iconStrokeWidth) out['--icon-stroke-width'] = state.iconStrokeWidth
	return out
}

const studioFonts = (state: ThemeStudioStateT) => {
	const stack = FONT_STACK_OPTIONS.find((item) => item.id === state.fontStack)
	const family = (token?: string) => token?.replaceAll('"', '')
	return [state.sansFont ?? family(stack?.sans), state.headingFont, state.monoFont ?? family(stack?.mono), state.serifFont]
}

const resolveFontDeclarations = (state: ThemeStudioStateT): Record<string, string> => {
	const out: Record<string, string> = {}
	const meta = FONT_STACK_OPTIONS.find((item) => item.id === state.fontStack)
	if (meta && state.fontStack !== 'preset') {
		if (meta.sans) out['--base-sans-font-family'] = meta.sans
		if (meta.heading) out['--font-heading'] = meta.heading
		if (meta.headingWeight) out['--font-heading-weight'] = meta.headingWeight
		if (meta.headingTrackingScale) out['--font-heading-tracking-scale'] = meta.headingTrackingScale
		if (meta.mono) out['--base-mono-font-family'] = meta.mono
	}
	if (state.sansFont) {
		out['--base-sans-font-family'] = formatFontTokenValue(state.sansFont)
	}
	if (state.monoFont) {
		out['--base-mono-font-family'] = formatFontTokenValue(state.monoFont)
	}
	if (state.serifFont) {
		out['--base-serif-font-family'] = formatFontTokenValue(state.serifFont)
	}
	if (state.headingFont) {
		out['--font-heading'] = `${formatFontTokenValue(state.headingFont)}, var(--font-sans)`
	}
	if (state.headingWeight) {
		out['--font-heading-weight'] = state.headingWeight
	}
	return out
}

const MANAGED_ROOT_PROPS = [
	'--studio-neutral-hue',
	'--studio-neutral-chroma',
	'--base-neutral-hue',
	'--base-neutral-chroma',
	'--base-radius',
	'--control-surface',
	'--control-border-width',
	'--card-surface',
	'--card-shadow',
	'--focus-ring-offset',
	'--icon-stroke-width',
	'--base-sans-font-family',
	'--base-mono-font-family',
	'--base-serif-font-family',
	'--font-heading',
	'--font-heading-weight',
	'--font-heading-tracking-scale'
] as const

export const applyStudioToDocument = (state: ThemeStudioStateT): void => {
	if (typeof document === 'undefined') return
	const root = document.documentElement

	for (const prop of MANAGED_ROOT_PROPS) {
		root.style.removeProperty(prop)
	}

	const hasNeutralOverride = state.neutralHue !== null || state.neutralChroma !== null
	if (hasNeutralOverride) {
		const hue = state.neutralHue ?? 146
		const chroma = state.neutralChroma ?? 0.014
		root.style.setProperty('--studio-neutral-hue', String(hue))
		root.style.setProperty('--studio-neutral-chroma', chroma.toFixed(4))
		root.style.setProperty('--base-neutral-hue', String(hue))
		root.style.setProperty('--base-neutral-chroma', chroma.toFixed(4))
		root.setAttribute('data-studio-neutral', '')
	} else {
		root.removeAttribute('data-studio-neutral')
	}

	if (state.radiusPx !== null) {
		root.style.setProperty('--base-radius', `${state.radiusPx}px`)
	}

	const surfaceDecls = resolveSurfaceDeclarations(state)
	for (const [prop, val] of Object.entries(surfaceDecls)) {
		root.style.setProperty(prop, val)
	}

	const fontDecls = resolveFontDeclarations(state)
	for (const [prop, val] of Object.entries(fontDecls)) {
		root.style.setProperty(prop, val)
	}
	for (const family of studioFonts(state)) {
		if (family) loadGoogleFont(family)
	}

	if (state.density === 'compact') {
		root.setAttribute('data-density', 'compact')
	} else {
		root.removeAttribute('data-density')
	}

	if (isStudioCustomized(state)) {
		root.setAttribute('data-studio-custom', '')
	} else {
		root.removeAttribute('data-studio-custom')
	}
}

export const saveStudioState = (nextState: ThemeStudioStateT): void => {
	applyStudioToDocument(nextState)
	writeStoredStudio(nextState)
	if (typeof window !== 'undefined') {
		window.dispatchEvent(new CustomEvent(STUDIO_CHANGE_EVENT, { detail: { state: nextState } }))
	}
}

export const resetAllThemeCustomizations = (): void => {
	for (const role of COLOR_ROLES) clearPaletteColor(role)
	writeStoredPalette({})
	applyPreset('ink')
	saveStudioState({ ...DEFAULT_STUDIO_STATE })
	if (typeof window !== 'undefined') {
		window.dispatchEvent(new CustomEvent(PALETTE_RESET_EVENT))
	}
}

const DARK_LIGHTNESS = [0.1609, 0.21, 0.25, 0.31, 0.4, 0.55, 0.68, 0.8, 0.9, 1]

const buildOverrideBlocks = (
	state: ThemeStudioStateT,
	customColors: CustomColorsT
): { rootDecls: string[]; darkDecls: string[]; lightDecls: string[] } => {
	const rootDecls: string[] = []
	const darkDecls: string[] = []
	const lightDecls: string[] = []

	if (state.neutralHue !== null || state.neutralChroma !== null) {
		const hue = state.neutralHue ?? 146
		const chroma = Number((state.neutralChroma ?? 0.014).toFixed(4))
		rootDecls.push(`--base-neutral-hue: ${hue};`)
		rootDecls.push(`--base-neutral-chroma: ${chroma};`)

		// Replace authored brand colors as well as Ink's computed neutral ramp.
		for (const [step, lightness] of DARK_LIGHTNESS.entries()) {
			const color = lightness === 1 ? '#fff' : `oklch(${lightness} ${chroma} ${hue})`
			darkDecls.push(`--color-neutral-${step}: ${color};`)
		}

		// Light neutral ramp in tokens.css uses authored steps; emit tuned light steps for the chosen hue/chroma.
		const lightChroma = (scale: number) => Number((chroma * scale).toFixed(4))
		lightDecls.push(`--color-neutral-0: oklch(0.966 ${lightChroma(0.45)} ${hue});`)
		lightDecls.push(`--color-neutral-1: oklch(0.988 ${lightChroma(0.3)} ${hue});`)
		lightDecls.push(`--color-neutral-2: oklch(0.951 ${lightChroma(0.6)} ${hue});`)
		lightDecls.push(`--color-neutral-3: oklch(0.876 ${lightChroma(0.8)} ${hue});`)
		lightDecls.push(`--color-neutral-4: oklch(0.818 ${lightChroma(1)} ${hue});`)
		lightDecls.push(`--color-neutral-5: oklch(0.628 ${lightChroma(1.2)} ${hue});`)
		lightDecls.push(`--color-neutral-6: oklch(0.5 ${lightChroma(1.35)} ${hue});`)
		lightDecls.push(`--color-neutral-7: oklch(0.408 ${lightChroma(1.35)} ${hue});`)
		lightDecls.push(`--color-neutral-8: oklch(0.286 ${lightChroma(1.35)} ${hue});`)
		lightDecls.push(`--color-neutral-9: oklch(0.176 ${lightChroma(1.5)} ${hue});`)
	}

	if (state.radiusPx !== null) {
		rootDecls.push(`--base-radius: ${state.radiusPx}px;`)
	}

	for (const [prop, val] of Object.entries(resolveSurfaceDeclarations(state))) {
		rootDecls.push(`${prop}: ${val};`)
	}

	for (const [prop, val] of Object.entries(resolveFontDeclarations(state))) {
		rootDecls.push(`${prop}: ${val};`)
	}

	for (const [role, token] of Object.entries(ROLE_TOKENS)) {
		const color = customColors[role as Exclude<ColorRoleT, 'neutral'>]
		if (!color) continue
		darkDecls.push(`${token}: oklch(from ${color} 0.78 c h);`)
		lightDecls.push(`${token}: oklch(from ${color} 0.5 c h);`)
	}

	if (customColors.neutral && state.neutralHue === null && state.neutralChroma === null) {
		const hex = customColors.neutral
		const lightSteps: Array<[number, number]> = [
			[0, 0.966], [1, 0.988], [2, 0.951], [3, 0.876], [4, 0.818],
			[5, 0.628], [6, 0.5], [7, 0.408], [8, 0.286], [9, 0.176]
		]
		for (const [step, lightness] of DARK_LIGHTNESS.entries()) {
			darkDecls.push(`--color-neutral-${step}: oklch(from ${hex} ${lightness} min(c, 0.02) h);`)
		}
		for (const [step, lightness] of lightSteps) {
			lightDecls.push(`--color-neutral-${step}: oklch(from ${hex} ${lightness} min(c, 0.02) h);`)
		}
	}

	return { rootDecls, darkDecls, lightDecls }
}

const themeImports = (state: ThemeStudioStateT, preset: PresetIdT, tailwind = false) => {
	const brand = THEME_PRESETS.find((item) => item.id === preset)
	const googleFontsUrl = buildGoogleFontsImportUrl(studioFonts(state))
	const lines = [`/* Generated by Zest Theme Studio${tailwind ? ' — Tailwind CSS v4' : ''} */`]
	if (googleFontsUrl) lines.push(`@import url("${googleFontsUrl}");`)
	if (brand?.importPath) lines.push(`@import "@tasteee/zest/fonts/${brand.id}.css";`)
	if (tailwind) lines.push('@import "tailwindcss";')
	lines.push('@import "@tasteee/zest/ink.css";')
	if (brand?.importPath) lines.push(`@import "${brand.importPath}";`)
	if (tailwind) lines.push('@import "@tasteee/zest/tailwind.css";')
	return lines
}

export const generateThemeCss = (
	state: ThemeStudioStateT,
	preset: PresetIdT = readStoredPreset(),
	customColors: CustomColorsT = readStoredPalette()
): string => {
	const lines = themeImports(state, preset)
	const { rootDecls, darkDecls, lightDecls } = buildOverrideBlocks(state, customColors)

	if (rootDecls.length) {
		lines.push('')
		lines.push(':root,')
		lines.push('[data-theme],')
		lines.push('[data-zest-scope] {')
		for (const decl of rootDecls) lines.push(`\t${decl}`)
		lines.push('}')
	}

	if (darkDecls.length) {
		lines.push('')
		lines.push(':root,')
		lines.push('[data-theme="dark"] {')
		for (const decl of darkDecls) lines.push(`\t${decl}`)
		lines.push('}')
	}

	if (lightDecls.length) {
		lines.push('')
		lines.push('[data-theme="light"] {')
		for (const decl of lightDecls) lines.push(`\t${decl}`)
		lines.push('}')
	}

	if (state.density === 'compact') {
		lines.push('')
		lines.push('/* Apply compact density on <html> or any dense editor container:')
		lines.push(' *   <html data-density="compact">')
		lines.push(' */')
	}

	return lines.join('\n') + '\n'
}

export const generateTailwindThemeCss = (
	state: ThemeStudioStateT,
	preset: PresetIdT = readStoredPreset(),
	customColors: CustomColorsT = readStoredPalette()
): string => {
	const lines = themeImports(state, preset, true)
	const { rootDecls, darkDecls, lightDecls } = buildOverrideBlocks(state, customColors)

	if (rootDecls.length) {
		lines.push('')
		lines.push(':root,')
		lines.push('[data-theme],')
		lines.push('[data-zest-scope] {')
		for (const decl of rootDecls) lines.push(`\t${decl}`)
		lines.push('}')
	}

	if (darkDecls.length) {
		lines.push('')
		lines.push(':root,')
		lines.push('[data-theme="dark"] {')
		for (const decl of darkDecls) lines.push(`\t${decl}`)
		lines.push('}')
	}

	if (lightDecls.length) {
		lines.push('')
		lines.push('[data-theme="light"] {')
		for (const decl of lightDecls) lines.push(`\t${decl}`)
		lines.push('}')
	}

	lines.push('')
	lines.push('/* Optional: add project-specific utility aliases on top of @tasteee/zest/tailwind.css */')
	lines.push('@theme inline {')
	lines.push('\t--color-brand: var(--accent-primary);')
	lines.push('\t--color-brand-secondary: var(--accent-secondary);')
	lines.push('\t--color-canvas: var(--surface-page);')
	lines.push('\t--color-panel: var(--surface-default);')
	lines.push('\t--radius-control: var(--radius-md);')
	lines.push('}')

	if (state.density === 'compact') {
		lines.push('')
		lines.push('/* Set data-density="compact" on <html> or any dense workspace region. */')
	}

	return lines.join('\n') + '\n'
}

// Apply saved studio customizations before first paint to prevent FOUC.
if (typeof document !== 'undefined') {
	const saved = readStoredStudio()
	if (isStudioCustomized(saved)) {
		applyStudioToDocument(saved)
	}
}
