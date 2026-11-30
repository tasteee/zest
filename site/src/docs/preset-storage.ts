export type PresetIdT = 'ink' | 'haze' | 'editorial' | 'soft-elevated' | 'studio' | 'brutalist' | 'high-contrast'

export type PresetMetaT = {
	id: PresetIdT
	name: string
	tagline: string
	dials: string
	importPath: string | null
}

export const THEME_PRESETS: readonly PresetMetaT[] = [
	{
		id: 'ink',
		name: 'Ink',
		tagline: 'Zest default. Quiet sage neutrals, flat 1px hairlines, zero resting shadows.',
		dials: '10px radius · 1px border · flat · Google Sans',
		importPath: null
	},
	{
		id: 'haze',
		name: 'Haze',
		tagline: 'Recovered lavender paper & twilight ink with serif display headings and soft depth.',
		dials: '14px radius · hue 292 · DM Serif Display · soft shadow',
		importPath: '@tasteee/zest/themes/haze.css'
	},
	{
		id: 'editorial',
		name: 'Editorial',
		tagline: 'Broadsheet print and publishing. Warm archival stone, razor 0px corners, vermilion accents.',
		dials: '0px radius · 1px rule · flat · DM Serif Display',
		importPath: '@tasteee/zest/themes/editorial.css'
	},
	{
		id: 'soft-elevated',
		name: 'Soft Elevated',
		tagline: 'Airy consumer & SaaS aesthetic with floating shadowed cards, filled inputs, and cobalt accents.',
		dials: '14px radius · filled inputs · elevated cards · Manrope',
		importPath: '@tasteee/zest/themes/soft-elevated.css'
	},
	{
		id: 'studio',
		name: 'Studio Pro',
		tagline: 'Dense audio/CAD hardware console. Compact 14px scale, filled matte controls, amber LED.',
		dials: '4px radius · compact heights · filled controls · Outfit',
		importPath: '@tasteee/zest/themes/studio.css'
	},
	{
		id: 'brutalist',
		name: 'Brutalist',
		tagline: 'Neo-brutalist graphic pop. Bold 2px ink borders, hard zero-blur offset shadows, electric accents.',
		dials: '4px radius · 2px border · 4px hard shadow · Outfit',
		importPath: '@tasteee/zest/themes/brutalist.css'
	},
	{
		id: 'high-contrast',
		name: 'High Contrast',
		tagline: 'WCAG AAA legibility. Pure achromatic black/white, crisp 2px borders, 2px offset focus rings.',
		dials: '6px radius · 2px border · 2px focus offset · AAA contrast',
		importPath: '@tasteee/zest/themes/high-contrast.css'
	}
] as const

export const PRESET_STORAGE_KEY = 'zest-preset-preference'
export const PRESET_CHANGE_EVENT = 'zest-preset-change'

const VALID_IDS = new Set<string>(THEME_PRESETS.map((preset) => preset.id))

export const readStoredPreset = (): PresetIdT => {
	if (typeof window === 'undefined') return 'ink'
	try {
		const raw = window.localStorage.getItem(PRESET_STORAGE_KEY)
		if (raw && VALID_IDS.has(raw)) return raw as PresetIdT
	} catch {
		// localStorage unavailable
	}
	return 'ink'
}

export const applyPreset = (preset: PresetIdT): void => {
	if (typeof document === 'undefined') return
	if (preset === 'ink') {
		document.documentElement.removeAttribute('data-zest-preset')
	} else {
		document.documentElement.setAttribute('data-zest-preset', preset)
	}
	try {
		if (preset === 'ink') window.localStorage.removeItem(PRESET_STORAGE_KEY)
		else window.localStorage.setItem(PRESET_STORAGE_KEY, preset)
	} catch {
		// localStorage unavailable
	}
	window.dispatchEvent(new CustomEvent(PRESET_CHANGE_EVENT, { detail: { preset } }))
}

if (typeof document !== 'undefined') {
	const saved = readStoredPreset()
	if (saved !== 'ink') document.documentElement.setAttribute('data-zest-preset', saved)
}
