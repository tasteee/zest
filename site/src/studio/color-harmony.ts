/*
 * OKLCH color conversion, gamut clamping, WCAG contrast, and perceptual
 * harmony suggestion engine for the Zest Theme Studio.
 */

import type { ColorRoleT, CustomColorsT } from '@app/docs/palette-storage'

export type HarmonyModeT = 'complementary' | 'analogous' | 'triadic' | 'split' | 'quiet'

export const HARMONY_MODES: ReadonlyArray<{ id: HarmonyModeT; label: string; hint: string }> = [
	{ id: 'complementary', label: 'Complementary', hint: 'Opposite accent + balanced split third' },
	{ id: 'analogous', label: 'Analogous', hint: 'Adjacent harmonious hues (±34°)' },
	{ id: 'triadic', label: 'Triadic', hint: 'Even 120° triad around the wheel' },
	{ id: 'split', label: 'Split Comp', hint: 'Primary + wide ±150° opposing pair' },
	{ id: 'quiet', label: 'Editorial Quiet', hint: 'Restrained accents with refined chroma' }
]

export type OklchT = { l: number; c: number; h: number }

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const wrapHue = (h: number) => ((h % 360) + 360) % 360

const srgbToLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const linearToSrgb = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.max(0, c) ** (1 / 2.4) - 0.055)

export const hexToRgb = (hex: string): [number, number, number] => {
	const clean = hex.replace('#', '').trim()
	const full = clean.length === 3 ? clean.split('').map((ch) => ch + ch).join('') : clean
	if (!/^[0-9a-f]{6}$/i.test(full)) return [0.5, 0.5, 0.5]
	return [
		parseInt(full.slice(0, 2), 16) / 255,
		parseInt(full.slice(2, 4), 16) / 255,
		parseInt(full.slice(4, 6), 16) / 255
	]
}

export const rgbToHex = ([r, g, b]: [number, number, number]): string => {
	const toByte = (v: number) => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0')
	return `#${toByte(r)}${toByte(g)}${toByte(b)}`
}

export const hexToOklch = (hex: string): OklchT => {
	const [sr, sg, sb] = hexToRgb(hex)
	const r = srgbToLinear(sr)
	const g = srgbToLinear(sg)
	const b = srgbToLinear(sb)

	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)

	const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
	const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
	const bVal = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s

	const C = Math.hypot(a, bVal)
	const H = C < 1e-5 ? 0 : wrapHue((Math.atan2(bVal, a) * 180) / Math.PI)
	return { l: clamp(L, 0, 1), c: Math.max(0, C), h: H }
}

const oklchToLinearRgb = ({ l: L, c: C, h: H }: OklchT): [number, number, number] => {
	const rad = (H * Math.PI) / 180
	const a = C * Math.cos(rad)
	const b = C * Math.sin(rad)

	const l_ = L + 0.3963377774 * a + 0.2158037573 * b
	const m_ = L - 0.1055613458 * a - 0.0638541728 * b
	const s_ = L - 0.0894841775 * a - 1.291485548 * b

	const l = l_ * l_ * l_
	const m = m_ * m_ * m_
	const s = s_ * s_ * s_

	return [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
	]
}

const isInSrgbGamut = ([r, g, b]: [number, number, number]) =>
	r >= -0.0005 && r <= 1.0005 && g >= -0.0005 && g <= 1.0005 && b >= -0.0005 && b <= 1.0005

export const oklchToHex = (color: OklchT): string => {
	const L = clamp(color.l, 0, 1)
	const H = wrapHue(color.h)
	let lo = 0
	let hi = Math.max(0, color.c)
	if (isInSrgbGamut(oklchToLinearRgb({ l: L, c: hi, h: H }))) {
		const [r, g, b] = oklchToLinearRgb({ l: L, c: hi, h: H })
		return rgbToHex([linearToSrgb(r), linearToSrgb(g), linearToSrgb(b)])
	}
	for (let i = 0; i < 16; i++) {
		const mid = (lo + hi) / 2
		if (isInSrgbGamut(oklchToLinearRgb({ l: L, c: mid, h: H }))) lo = mid
		else hi = mid
	}
	const [r, g, b] = oklchToLinearRgb({ l: L, c: lo, h: H })
	return rgbToHex([linearToSrgb(r), linearToSrgb(g), linearToSrgb(b)])
}

const relativeLuminance = (hex: string): number => {
	const [r, g, b] = hexToRgb(hex).map(srgbToLinear)
	return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const contrastRatio = (hexA: string, hexB: string): number => {
	const lA = relativeLuminance(hexA)
	const lB = relativeLuminance(hexB)
	const lighter = Math.max(lA, lB)
	const darker = Math.min(lA, lB)
	return (lighter + 0.05) / (darker + 0.05)
}

export const getRoleContrastInfo = (hex: string): { darkRatio: number; lightRatio: number; rating: 'AAA' | 'AA' | 'AA Large' } => {
	const base = hexToOklch(hex)
	// Mirrors ColorPalette.css dark (L=0.78) and light (L=0.5) derivations
	const darkSwatch = oklchToHex({ l: 0.78, c: base.c, h: base.h })
	const lightSwatch = oklchToHex({ l: 0.5, c: base.c, h: base.h })
	const darkRatio = contrastRatio(darkSwatch, '#111312')
	const lightRatio = contrastRatio(lightSwatch, '#f4f6f4')
	const worst = Math.min(darkRatio, lightRatio)
	const rating = worst >= 7 ? 'AAA' : worst >= 4.5 ? 'AA' : 'AA Large'
	return { darkRatio, lightRatio, rating }
}

export type HarmonySuggestionT = {
	colors: Partial<Record<Exclude<ColorRoleT, 'neutral'>, string>>
	neutralHue: number
	neutralChroma: number
}

/**
 * Given an anchor color (typically `primary`), generate a harmonious set of
 * secondary, tertiary, and gently temperature-matched status colors plus a
 * suggested neutral ramp tint, respecting any roles the user locked.
 */
export const suggestHarmony = (
	anchorHex: string,
	mode: HarmonyModeT,
	locked: ReadonlySet<ColorRoleT>,
	currentColors: CustomColorsT
): HarmonySuggestionT => {
	const anchor = hexToOklch(anchorHex)
	// If the anchor is nearly achromatic, pick a pleasant default hue seed so harmony still feels vibrant
	const seedHue = anchor.c < 0.025 ? 255 : anchor.h
	const baseChroma = clamp(anchor.c < 0.04 ? 0.16 : anchor.c, 0.11, 0.21)

	let secondaryHue = wrapHue(seedHue + 180)
	let tertiaryHue = wrapHue(seedHue + 145)
	let secondaryChroma = baseChroma
	let tertiaryChroma = clamp(baseChroma * 0.92, 0.1, 0.2)

	if (mode === 'analogous') {
		secondaryHue = wrapHue(seedHue + 34)
		tertiaryHue = wrapHue(seedHue - 34)
	} else if (mode === 'triadic') {
		secondaryHue = wrapHue(seedHue + 120)
		tertiaryHue = wrapHue(seedHue + 240)
	} else if (mode === 'split') {
		secondaryHue = wrapHue(seedHue + 150)
		tertiaryHue = wrapHue(seedHue + 210)
	} else if (mode === 'quiet') {
		secondaryHue = wrapHue(seedHue + 42)
		tertiaryHue = wrapHue(seedHue - 135)
		secondaryChroma = clamp(baseChroma * 0.72, 0.09, 0.14)
		tertiaryChroma = clamp(baseChroma * 0.65, 0.08, 0.13)
	}

	// Gently pull status hues a few degrees toward the palette temperature without breaking semantic recognition
	const tempNudge = Math.sin(((seedHue - 180) * Math.PI) / 180) * 6

	const proposed: Record<Exclude<ColorRoleT, 'neutral'>, string> = {
		primary: anchorHex,
		secondary: oklchToHex({ l: 0.62, c: secondaryChroma, h: secondaryHue }),
		tertiary: oklchToHex({ l: 0.62, c: tertiaryChroma, h: tertiaryHue }),
		success: oklchToHex({ l: 0.62, c: 0.145, h: wrapHue(152 + tempNudge) }),
		warning: oklchToHex({ l: 0.72, c: 0.155, h: wrapHue(74 + tempNudge * 0.5) }),
		danger: oklchToHex({ l: 0.6, c: 0.185, h: wrapHue(26 + tempNudge * 0.5) })
	}

	const colors: Partial<Record<Exclude<ColorRoleT, 'neutral'>, string>> = {}
	for (const role of ['primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'] as const) {
		if (locked.has(role)) {
			if (currentColors[role]) colors[role] = currentColors[role]
		} else {
			colors[role] = proposed[role]
		}
	}

	return {
		colors,
		neutralHue: Math.round(seedHue),
		neutralChroma: mode === 'quiet' ? 0.008 : 0.012
	}
}
