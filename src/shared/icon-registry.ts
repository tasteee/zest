/*
 * Zero-bundle icon library registry for <z-icon> and Zest components.
 *
 * Consumers plug in any icon set (Lucide, Phosphor, Tabler, Heroicons, or
 * custom 16px SVGs) via `registerIconLibrary()`:
 *
 *   registerIconLibrary('default', {
 *     resolver: (name) => `https://cdn.jsdelivr.net/npm/lucide-static/icons/${name}.svg`
 *   })
 *
 *   // Or synchronous inline SVGs:
 *   registerIconLibrary('brand', {
 *     resolver: (name) => myIcons[name] ?? null
 *   })
 *
 * All SVG strings (inline or fetched) are parsed with DOMParser and sanitized
 * (stripping <script>, <foreignObject>, on* handlers, and javascript: URLs)
 * before being inserted into shadow DOM — never raw innerHTML.
 */

export type IconResolverT = (name: string) => string | Promise<string | null> | null
export type IconMutatorT = (svg: SVGElement) => void

export type IconLibraryT = {
	resolver: IconResolverT
	mutator?: IconMutatorT
}

const libraries = new Map<string, IconLibraryT>()
const svgCache = new Map<string, Promise<string | null>>()
const listeners = new Set<() => void>()

const notify = () => {
	for (const fn of listeners) fn()
}

export const registerIconLibrary = (name: string, library: IconLibraryT): void => {
	libraries.set(name, library)
	svgCache.clear()
	notify()
}

export const unregisterIconLibrary = (name: string): void => {
	if (libraries.delete(name)) {
		svgCache.clear()
		notify()
	}
}

export const getIconLibrary = (name = 'default'): IconLibraryT | undefined => libraries.get(name)

export const subscribeIconRegistry = (listener: () => void): (() => void) => {
	listeners.add(listener)
	return () => listeners.delete(listener)
}

const DANGEROUS_TAGS = new Set(['script', 'foreignobject', 'iframe', 'object', 'embed'])

/**
 * Parses an SVG markup string safely via DOMParser and strips active/unsafe nodes
 * and attributes. Returns null if the markup is not a valid <svg> root.
 */
export const parseSafeSvg = (markup: string): SVGElement | null => {
	if (!markup || typeof DOMParser === 'undefined') return null
	const trimmed = markup.trim()
	if (!trimmed.startsWith('<')) return null
	const doc = new DOMParser().parseFromString(trimmed, 'image/svg+xml')
	const root = doc.documentElement
	if (!root || root.localName.toLowerCase() !== 'svg') return null
	if (doc.querySelector('parsererror')) return null

	const walk = (el: Element) => {
		for (const child of Array.from(el.children)) {
			if (DANGEROUS_TAGS.has(child.localName.toLowerCase())) {
				child.remove()
				continue
			}
			walk(child)
		}
		for (const attr of Array.from(el.attributes)) {
			const lower = attr.name.toLowerCase()
			if (lower.startsWith('on')) {
				el.removeAttribute(attr.name)
				continue
			}
			if ((lower === 'href' || lower === 'xlink:href') && /^\s*javascript:/i.test(attr.value)) {
				el.removeAttribute(attr.name)
			}
		}
	}
	walk(root)
	return document.importNode(root, true) as unknown as SVGElement
}

const isInlineSvg = (value: string): boolean => value.trimStart().startsWith('<svg')

export const isIconSource = (value: string): boolean => {
	const v = value.trimStart()
	return v.startsWith('<svg') || v.startsWith('http://') || v.startsWith('https://') || v.startsWith('/') || v.startsWith('./') || v.startsWith('data:')
}

const fetchSvgText = (url: string): Promise<string | null> => {
	const cached = svgCache.get(url)
	if (cached) return cached
	const pending = (async () => {
		try {
			if (url.startsWith('data:image/svg+xml')) {
				const comma = url.indexOf(',')
				if (comma < 0) return null
				const meta = url.slice(0, comma)
				const payload = url.slice(comma + 1)
				return meta.includes(';base64') ? atob(payload) : decodeURIComponent(payload)
			}
			const res = await fetch(url, { mode: 'cors' })
			if (!res.ok) return null
			return await res.text()
		} catch {
			return null
		}
	})()
	svgCache.set(url, pending)
	return pending
}

/**
 * Resolves an icon to a sanitized SVGElement, either from a direct `src`
 * (URL or inline SVG) or from a registered library (`library`, `name`).
 */
export const resolveIconSvg = async (opts: {
	name?: string
	library?: string
	src?: string
}): Promise<SVGElement | null> => {
	if (opts.src) {
		const raw = isInlineSvg(opts.src) ? opts.src : await fetchSvgText(opts.src)
		return raw ? parseSafeSvg(raw) : null
	}
	if (!opts.name) return null
	const lib = getIconLibrary(opts.library || 'default')
	if (!lib) return null
	const resolved = await lib.resolver(opts.name)
	if (!resolved) return null
	const raw = isInlineSvg(resolved) ? resolved : await fetchSvgText(resolved)
	if (!raw) return null
	const svg = parseSafeSvg(raw)
	if (svg && lib.mutator) lib.mutator(svg)
	return svg
}
