import { beforeEach, describe, expect, it, vi } from 'vitest'
import { loadGoogleFont } from '../../site/src/studio/google-fonts'
import { applyPreset, PRESET_STORAGE_KEY, readStoredPreset, THEME_PRESETS } from '../../site/src/docs/preset-storage'
import {
	DEFAULT_STUDIO_STATE,
	STUDIO_STORAGE_KEY,
	applyStudioToDocument,
	generateTailwindThemeCss,
	generateThemeCss,
	isStudioCustomized,
	readStoredStudio,
	resetAllThemeCustomizations,
	saveStudioState,
	type ThemeStudioStateT
} from '../../site/src/docs/theme-studio-storage'

vi.mock(import('../../site/src/studio/google-fonts'), async (importOriginal) => ({
	...await importOriginal(),
	loadGoogleFont: vi.fn()
}))

describe('Theme Studio storage, DOM application, and CSS exporters', () => {
	beforeEach(() => {
		document.documentElement.removeAttribute('style')
		document.documentElement.removeAttribute('data-density')
		document.documentElement.removeAttribute('data-zest-preset')
		document.documentElement.removeAttribute('data-studio-neutral')
		document.documentElement.removeAttribute('data-studio-custom')
		window.localStorage.clear()
	})

	it('offers the current brands and ignores retired preset preferences', () => {
		expect(THEME_PRESETS.map(({ id }) => id)).toEqual([
			'ink', 'artcraft', 'posthog', 'gumroad', 'teenage-engineering',
			'stripe', 'spotify', 'material-expressive', 'vercel'
		])
		window.localStorage.setItem(PRESET_STORAGE_KEY, 'haze')
		expect(readStoredPreset()).toBe('ink')
		expect(generateThemeCss(DEFAULT_STUDIO_STATE)).not.toContain('/themes/')
		applyPreset('artcraft')
		expect(readStoredPreset()).toBe('artcraft')
		expect(document.documentElement.dataset.zestPreset).toBe('artcraft')
		applyPreset('ink')
		expect(window.localStorage.getItem(PRESET_STORAGE_KEY)).toBeNull()
		expect(document.documentElement.hasAttribute('data-zest-preset')).toBe(false)
	})

	it.each(THEME_PRESETS.slice(1))('exports the matching CSS and font sheets for $name', (preset) => {
		for (const generate of [generateThemeCss, generateTailwindThemeCss]) {
			const css = generate(DEFAULT_STUDIO_STATE, preset.id, {})
			expect(css).toContain(`@import "@tasteee/zest/fonts/${preset.id}.css";`)
			expect(css).toContain(`@import "@tasteee/zest/themes/${preset.id}.css";`)
		}
	})

	it('returns default state when storage is empty or malformed', () => {
		expect(readStoredStudio()).toEqual(DEFAULT_STUDIO_STATE)
		expect(isStudioCustomized(DEFAULT_STUDIO_STATE)).toBe(false)

		window.localStorage.setItem(STUDIO_STORAGE_KEY, '{not-json')
		expect(readStoredStudio()).toEqual(DEFAULT_STUDIO_STATE)
	})

	it('clamps stored numeric dials and ignores invalid enum values', () => {
		window.localStorage.setItem(
			STUDIO_STORAGE_KEY,
			JSON.stringify({
				neutralHue: 999,
				neutralChroma: -2,
				radiusPx: 42,
				surfaceMode: 'glossy',
				density: 'compact',
				fontStack: 'editorial'
			})
		)
		expect(readStoredStudio()).toEqual({
			...DEFAULT_STUDIO_STATE,
			neutralHue: 360,
			neutralChroma: 0,
			radiusPx: 20,
			surfaceMode: 'preset',
			density: 'compact',
			fontStack: 'editorial'
		})
	})

	it('applies neutral hue/chroma, surface dials, radius, font stack, and compact density to <html>', () => {
		const custom: ThemeStudioStateT = {
			...DEFAULT_STUDIO_STATE,
			neutralHue: 240,
			neutralChroma: 0.02,
			surfaceMode: 'elevated',
			radiusPx: 14,
			focusRingOffset: '2px',
			density: 'compact',
			fontStack: 'editorial'
		}
		saveStudioState(custom)
		expect(loadGoogleFont).toHaveBeenCalledWith('Manrope')

		const root = document.documentElement
		expect(root.hasAttribute('data-studio-neutral')).toBe(true)
		expect(root.hasAttribute('data-studio-custom')).toBe(true)
		expect(root.getAttribute('data-density')).toBe('compact')
		expect(root.style.getPropertyValue('--base-neutral-hue')).toBe('240')
		expect(root.style.getPropertyValue('--base-neutral-chroma')).toBe('0.0200')
		expect(root.style.getPropertyValue('--base-radius')).toBe('14px')
		expect(root.style.getPropertyValue('--card-shadow')).toBe('var(--shadow-card)')
		expect(root.style.getPropertyValue('--focus-ring-offset')).toBe('2px')
		expect(root.style.getPropertyValue('--font-heading')).toBe('var(--font-serif)')

		resetAllThemeCustomizations()
		expect(root.hasAttribute('data-studio-neutral')).toBe(false)
		expect(root.hasAttribute('data-studio-custom')).toBe(false)
		expect(root.hasAttribute('data-density')).toBe(false)
		expect(root.style.getPropertyValue('--base-radius')).toBe('')
		expect(window.localStorage.getItem(STUDIO_STORAGE_KEY)).toBeNull()
	})

	it('generates clean drop-in theme.css with preset, dials, and custom accents', () => {
		const css = generateThemeCss(
			{
				...DEFAULT_STUDIO_STATE,
				neutralHue: 215,
				neutralChroma: 0.018,
				surfaceMode: 'filled',
				radiusPx: 6,
				density: 'compact',
				fontStack: 'outfit'
			},
			'artcraft',
			{ primary: '#2563eb' }
		)

		expect(css).toContain('@import "@tasteee/zest/ink.css";')
		expect(css).toContain('@import "@tasteee/zest/fonts/artcraft.css";')
		expect(css).toContain('@import "@tasteee/zest/themes/artcraft.css";')
		expect(css.indexOf('fonts/artcraft.css')).toBeLessThan(css.indexOf('zest/ink.css'))
		expect(css).toContain('family=Outfit')
		expect(css).toContain('--base-neutral-hue: 215;')
		expect(css).toContain('--color-neutral-0: oklch(0.1609 0.018 215);')
		expect(css).toContain('--base-radius: 6px;')
		expect(css).toContain('--control-surface: var(--surface-default);')
		expect(css).toContain('--base-sans-font-family: "Outfit";')
		expect(css).toContain('--accent-primary: oklch(from #2563eb 0.78 c h);')
		expect(css).toContain('--accent-primary: oklch(from #2563eb 0.5 c h);')
		expect(css).toContain('data-density="compact"')
	})

	it('generates Tailwind CSS v4 output importing @tasteee/zest/tailwind.css and @theme inline', () => {
		const css = generateTailwindThemeCss(
			{
				...DEFAULT_STUDIO_STATE,
				surfaceMode: 'brutalist',
				radiusPx: 4
			},
			'artcraft',
			{ secondary: '#e11d48' }
		)

		expect(css).toContain('@import "tailwindcss";')
		expect(css).toContain('@import "@tasteee/zest/ink.css";')
		expect(css).toContain('@import "@tasteee/zest/fonts/artcraft.css";')
		expect(css).toContain('@import "@tasteee/zest/themes/artcraft.css";')
		expect(css).toContain('@import "@tasteee/zest/tailwind.css";')
		expect(css).toContain('--control-border-width: 2px;')
		expect(css).toContain('@theme inline {')
		expect(css).toContain('--color-brand: var(--accent-primary);')
	})

	it('clears attributes cleanly when applying default state', () => {
		applyStudioToDocument({ ...DEFAULT_STUDIO_STATE, density: 'compact', radiusPx: 12 })
		expect(document.documentElement.getAttribute('data-density')).toBe('compact')

		applyStudioToDocument(DEFAULT_STUDIO_STATE)
		expect(document.documentElement.hasAttribute('data-density')).toBe(false)
		expect(document.documentElement.style.getPropertyValue('--base-radius')).toBe('')
	})
})
