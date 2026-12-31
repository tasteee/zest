/*
 * Curated Google Fonts catalog (120+ popular families across sans-serif,
 * serif, display, monospace, and handwriting) + dynamic Google Fonts CSS2
 * subset preview & full-weight loader.
 */

export type FontCategoryT = 'all' | 'loaded' | 'sans-serif' | 'serif' | 'display' | 'monospace' | 'handwriting'

export type GoogleFontEntryT = {
	family: string
	category: Exclude<FontCategoryT, 'all' | 'loaded'>
	preloaded?: boolean
	isSystem?: boolean
}

export const GOOGLE_FONTS_CATALOG: ReadonlyArray<GoogleFontEntryT> = [
	// Preloaded in @tasteee/zest/fonts/presets.css
	{ family: 'Google Sans', category: 'sans-serif', preloaded: true },
	{ family: 'Manrope', category: 'sans-serif' },
	{ family: 'Outfit', category: 'sans-serif' },
	{ family: 'DM Serif Display', category: 'serif', preloaded: true },
	{ family: 'DM Mono', category: 'monospace', preloaded: true },
	{ family: 'IBM Plex Mono', category: 'monospace', preloaded: true },
	{ family: 'system-ui', category: 'sans-serif', preloaded: true, isSystem: true },

	// Popular Sans-Serif
	{ family: 'Inter', category: 'sans-serif', preloaded: true },
	{ family: 'Plus Jakarta Sans', category: 'sans-serif' },
	{ family: 'DM Sans', category: 'sans-serif', preloaded: true },
	{ family: 'Geist', category: 'sans-serif', preloaded: true },
	{ family: 'Figtree', category: 'sans-serif' },
	{ family: 'Space Grotesk', category: 'sans-serif' },
	{ family: 'Sora', category: 'sans-serif' },
	{ family: 'Urbanist', category: 'sans-serif' },
	{ family: 'Work Sans', category: 'sans-serif' },
	{ family: 'IBM Plex Sans', category: 'sans-serif', preloaded: true },
	{ family: 'Public Sans', category: 'sans-serif' },
	{ family: 'Albert Sans', category: 'sans-serif' },
	{ family: 'Onest', category: 'sans-serif' },
	{ family: 'Poppins', category: 'sans-serif' },
	{ family: 'Montserrat', category: 'sans-serif' },
	{ family: 'Raleway', category: 'sans-serif' },
	{ family: 'Nunito', category: 'sans-serif' },
	{ family: 'Nunito Sans', category: 'sans-serif' },
	{ family: 'Lato', category: 'sans-serif' },
	{ family: 'Open Sans', category: 'sans-serif' },
	{ family: 'Roboto', category: 'sans-serif' },
	{ family: 'Roboto Flex', category: 'sans-serif' },
	{ family: 'Rubik', category: 'sans-serif' },
	{ family: 'Lexend', category: 'sans-serif' },
	{ family: 'Archivo', category: 'sans-serif' },
	{ family: 'Barlow', category: 'sans-serif' },
	{ family: 'Cabin', category: 'sans-serif' },
	{ family: 'Karla', category: 'sans-serif' },
	{ family: 'Jost', category: 'sans-serif' },
	{ family: 'Quicksand', category: 'sans-serif' },
	{ family: 'Mulish', category: 'sans-serif' },
	{ family: 'Source Sans 3', category: 'sans-serif' },
	{ family: 'Instrument Sans', category: 'sans-serif' },
	{ family: 'Bricolage Grotesque', category: 'sans-serif' },
	{ family: 'Schibsted Grotesk', category: 'sans-serif' },
	{ family: 'Hanken Grotesk', category: 'sans-serif' },
	{ family: 'Red Hat Display', category: 'sans-serif' },
	{ family: 'Red Hat Text', category: 'sans-serif' },
	{ family: 'Be Vietnam Pro', category: 'sans-serif' },
	{ family: 'Exo 2', category: 'sans-serif' },
	{ family: 'Titillium Web', category: 'sans-serif' },
	{ family: 'Overpass', category: 'sans-serif' },
	{ family: 'Chivo', category: 'sans-serif' },
	{ family: 'Commissioner', category: 'sans-serif' },
	{ family: 'Epilogue', category: 'sans-serif' },
	{ family: 'Golos Text', category: 'sans-serif' },
	{ family: 'Host Grotesk', category: 'sans-serif' },
	{ family: 'Mona Sans', category: 'sans-serif' },
	{ family: 'Parkinsans', category: 'sans-serif' },
	{ family: 'Wix Madefor Text', category: 'sans-serif' },

	// Popular Serif
	{ family: 'Instrument Serif', category: 'serif' },
	{ family: 'Fraunces', category: 'serif' },
	{ family: 'Playfair Display', category: 'serif' },
	{ family: 'Newsreader', category: 'serif' },
	{ family: 'Lora', category: 'serif' },
	{ family: 'Merriweather', category: 'serif' },
	{ family: 'Source Serif 4', category: 'serif' },
	{ family: 'Libre Baskerville', category: 'serif' },
	{ family: 'Cormorant Garamond', category: 'serif' },
	{ family: 'EB Garamond', category: 'serif' },
	{ family: 'Bitter', category: 'serif' },
	{ family: 'Crimson Pro', category: 'serif' },
	{ family: 'Spectral', category: 'serif' },
	{ family: 'Bodoni Moda', category: 'serif' },
	{ family: 'Cardo', category: 'serif' },
	{ family: 'Domine', category: 'serif' },
	{ family: 'Gelasio', category: 'serif' },
	{ family: 'IBM Plex Serif', category: 'serif' },
	{ family: 'Literata', category: 'serif' },
	{ family: 'Petrona', category: 'serif' },
	{ family: 'Piazzolla', category: 'serif' },
	{ family: 'Roboto Slab', category: 'serif' },
	{ family: 'Vollkorn', category: 'serif' },
	{ family: 'Young Serif', category: 'serif' },
	{ family: 'Zilla Slab', category: 'serif' },

	// Popular Display
	{ family: 'Syne', category: 'display' },
	{ family: 'Unbounded', category: 'display' },
	{ family: 'Bebas Neue', category: 'display' },
	{ family: 'Abril Fatface', category: 'display' },
	{ family: 'Calistoga', category: 'display' },
	{ family: 'Chakra Petch', category: 'display' },
	{ family: 'Cinzel', category: 'display' },
	{ family: 'Climate Crisis', category: 'display' },
	{ family: 'Comfortaa', category: 'display' },
	{ family: 'Dela Gothic One', category: 'display' },
	{ family: 'Fredoka', category: 'display' },
	{ family: 'Righteous', category: 'display' },
	{ family: 'Silkscreen', category: 'display' },
	{ family: 'Staatliches', category: 'display' },
	{ family: 'Tilt Warp', category: 'display' },

	// Popular Monospace (great for code & tabular numbers)
	{ family: 'JetBrains Mono', category: 'monospace' },
	{ family: 'Geist Mono', category: 'monospace', preloaded: true },
	{ family: 'Fira Code', category: 'monospace' },
	{ family: 'Space Mono', category: 'monospace', preloaded: true },
	{ family: 'Roboto Mono', category: 'monospace' },
	{ family: 'Source Code Pro', category: 'monospace' },
	{ family: 'Inconsolata', category: 'monospace' },
	{ family: 'Azeret Mono', category: 'monospace' },
	{ family: 'Chivo Mono', category: 'monospace' },
	{ family: 'Commit Mono', category: 'monospace' },
	{ family: 'Cousine', category: 'monospace' },
	{ family: 'Fragment Mono', category: 'monospace' },
	{ family: 'Major Mono Display', category: 'monospace' },
	{ family: 'Martian Mono', category: 'monospace' },
	{ family: 'Overpass Mono', category: 'monospace' },
	{ family: 'Red Hat Mono', category: 'monospace' },
	{ family: 'Share Tech Mono', category: 'monospace' },
	{ family: 'Sono', category: 'monospace' },
	{ family: 'Spline Sans Mono', category: 'monospace' },
	{ family: 'Ubuntu Mono', category: 'monospace' },
	{ family: 'Victor Mono', category: 'monospace' },

	// Popular Handwriting
	{ family: 'Caveat', category: 'handwriting' },
	{ family: 'Dancing Script', category: 'handwriting' },
	{ family: 'Kalam', category: 'handwriting' },
	{ family: 'Patrick Hand', category: 'handwriting' },
	{ family: 'Shadows Into Light', category: 'handwriting' }
]

const systemFamilies = new Set(['system-ui', 'ui-monospace'])
const PRELOADED_FAMILIES = new Set([
	...systemFamilies,
	...GOOGLE_FONTS_CATALOG.filter((font) => font.preloaded).map((font) => font.family)
])

const loadedFullFonts = new Set<string>(PRELOADED_FAMILIES)
const loadedPreviewFonts = new Set<string>(PRELOADED_FAMILIES)

const encodeFamilyParam = (family: string, withWeights: boolean): string => {
	const name = encodeURIComponent(family).replace(/%20/g, '+')
	if (!withWeights) return `family=${name}`
	return `family=${name}:wght@400;500;600;700`
}

/**
 * Loads a single Google Font family with standard weights (with graceful
 * fallback to weightless CSS2 URL for single-weight display/serif faces).
 */
export const loadGoogleFont = (family: string): void => {
	if (typeof document === 'undefined') return
	const trimmed = family.trim()
	if (!trimmed || loadedFullFonts.has(trimmed)) return
	loadedFullFonts.add(trimmed)

	const id = `zest-gfont-${trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
	if (document.getElementById(id)) return

	const link = document.createElement('link')
	link.id = id
	link.rel = 'stylesheet'
	link.href = `https://fonts.googleapis.com/css2?${encodeFamilyParam(trimmed, true)}&display=swap`
	link.onerror = () => {
		// Some Google Fonts only ship weight 400; retry without wght axis
		link.onerror = null
		link.href = `https://fonts.googleapis.com/css2?${encodeFamilyParam(trimmed, false)}&display=swap`
	}
	document.head.appendChild(link)
}

/**
 * Lazily loads lightweight text-subset previews for a visible page of font
 * families so each row in the typography picker renders in its real face.
 */
export const preloadFontPreviewBatch = (families: string[]): void => {
	if (typeof document === 'undefined') return
	const needed = families.filter((f) => f && !loadedPreviewFonts.has(f) && !loadedFullFonts.has(f))
	if (!needed.length) return

	const uniqueChars = Array.from(new Set(needed.join('') + 'Aa0123456789')).join('')
	for (const family of needed) loadedPreviewFonts.add(family)

	const params = needed.map((f) => encodeFamilyParam(f, false)).join('&')
	const link = document.createElement('link')
	link.rel = 'stylesheet'
	link.href = `https://fonts.googleapis.com/css2?${params}&text=${encodeURIComponent(uniqueChars)}&display=swap`
	document.head.appendChild(link)
}

export const formatFontTokenValue = (family: string): string => {
	const trimmed = family.trim()
	if (trimmed === 'system-ui' || trimmed === 'ui-monospace' || trimmed.startsWith('var(')) return trimmed
	return `"${trimmed.replace(/"/g, '')}"`
}

export const buildGoogleFontsImportUrl = (families: Array<string | null | undefined>): string | null => {
	const custom = Array.from(
		new Set(
			families
				.map((f) => (f ? f.trim() : ''))
				.filter((f) => Boolean(f) && !systemFamilies.has(f) && !f.startsWith('var('))
		)
	)
	if (!custom.length) return null
	const params = custom.map((f) => encodeFamilyParam(f, false)).join('&')
	return `https://fonts.googleapis.com/css2?${params}&display=swap`
}
