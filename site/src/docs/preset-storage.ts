import { useSyncExternalStore } from 'react'

export const THEME_PRESETS = [
	{
		id: 'ink',
		name: 'Ink',
		tagline: 'Zest’s default. Soft sage neutrals and rounded controls.',
		dials: 'Google Sans · DM Mono',
		importPath: null
	},
	{
		id: 'artcraft',
		name: 'ArtCraft',
		tagline: 'Warm paper by day. Carbon and precision blue by night.',
		dials: 'Geist · Geist Mono',
		importPath: '@tasteee/zest/themes/artcraft.css'
	},
	{
		id: 'posthog',
		name: 'PostHog',
		tagline: 'A desktop of pixel icons, striped windows and raised controls.',
		dials: 'IBM Plex Sans · IBM Plex Mono',
		importPath: '@tasteee/zest/themes/posthog.css'
	},
	{
		id: 'gumroad',
		name: 'Gumroad',
		tagline: 'Pink storefronts, punchy outlines and buttons that press flat.',
		dials: 'DM Sans · Space Mono',
		importPath: '@tasteee/zest/themes/gumroad.css'
	},
	{
		id: 'teenage-engineering',
		name: 'Teenage Engineering',
		tagline: 'A modular instrument with molded keys and a signal-orange display.',
		dials: 'Inter · IBM Plex Mono',
		importPath: '@tasteee/zest/themes/teenage-engineering.css'
	},
	{
		id: 'stripe',
		name: 'Stripe',
		tagline: 'Stripe-inspired indigo actions, crisp fields and cool white panels.',
		dials: 'Inter · IBM Plex Mono',
		importPath: '@tasteee/zest/themes/stripe.css'
	},
	{
		id: 'spotify',
		name: 'Spotify',
		tagline: 'Spotify-inspired layered surfaces, heavy type and green pills.',
		dials: 'DM Sans · DM Mono',
		importPath: '@tasteee/zest/themes/spotify.css'
	},
	{
		id: 'material-expressive',
		name: 'M3 Expressive',
		tagline: 'Inspired by Material 3 Expressive. Tonal groups and shape-shifting buttons.',
		dials: 'Roboto Flex · DM Mono',
		importPath: '@tasteee/zest/themes/material-expressive.css'
	},
	{
		id: 'vercel',
		name: 'Vercel',
		tagline: 'Vercel-inspired hairlines, monochrome actions and precise type.',
		dials: 'Geist · Geist Mono',
		importPath: '@tasteee/zest/themes/vercel.css'
	}
] as const

export type PresetMetaT = (typeof THEME_PRESETS)[number]
export type PresetIdT = PresetMetaT['id']

export const PRESET_STORAGE_KEY = 'zest-preset-preference'
export const PRESET_CHANGE_EVENT = 'zest-preset-change'

export const isPresetId = (value: string | null): value is PresetIdT =>
	THEME_PRESETS.some((preset) => preset.id === value)

export const readStoredPreset = (): PresetIdT => {
	if (typeof window === 'undefined') return 'ink'
	try {
		const raw = window.localStorage.getItem(PRESET_STORAGE_KEY)
		if (isPresetId(raw)) return raw
	} catch {
		// localStorage unavailable
	}
	return 'ink'
}

const subscribeToPreset = (notify: () => void) => {
	window.addEventListener(PRESET_CHANGE_EVENT, notify)
	return () => window.removeEventListener(PRESET_CHANGE_EVENT, notify)
}

// Read what is painted even when the browser blocks preference storage.
const currentPreset = (): PresetIdT => {
	const id = document.documentElement.getAttribute('data-zest-preset')
	return isPresetId(id) ? id : 'ink'
}

export const usePreset = () => useSyncExternalStore(subscribeToPreset, currentPreset, readStoredPreset)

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
