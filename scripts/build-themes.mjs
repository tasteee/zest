// Emits the standalone theme presets and generates themes/presets.css,
// a single scoped stylesheet exposing
// every preset via [data-zest-preset="<name>"] so applications and docs can
// switch presets at runtime or render multiple presets side-by-side without
// duplicating token definitions (Rule 1: one source of truth).
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const srcThemesDir = join(root, 'src', 'themes')
const tokensPath = join(root, 'src', 'tokens.css')

// Single registry of Google Fonts query fragments for the font families used by
// Ink (src/tokens.css) and the preset sheets (src/themes/*.css). Per-theme font
// stylesheets are generated from this table so apps load only the families
// their chosen theme needs.
const FONT_FAMILIES = {
	'Google Sans': 'family=Google+Sans:wght@400;500;600;700',
	'DM Mono': 'family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500',
	'DM Serif Display': 'family=DM+Serif+Display',
	'IBM Plex Mono': 'family=IBM+Plex+Mono:wght@300;400;500;600',
	Outfit: 'family=Outfit:wght@100..900',
	Manrope: 'family=Manrope:wght@200..800'
}

const extractThemeFontFamilies = (cssSource) => {
	const stripped = cssSource.replace(/\/\*[\s\S]*?\*\//g, '')
	const found = []
	for (const match of stripped.matchAll(/--base-(?:sans|mono|serif)-font-family:\s*["']([^"']+)["']/g)) {
		const family = match[1]
		if (!found.includes(family)) found.push(family)
	}
	return found
}

const buildFontStylesheet = (label, families) => {
	const queryParts = families.map((family) => {
		const fragment = FONT_FAMILIES[family]
		if (!fragment) throw new Error(`scripts/build-themes.mjs: unknown font family "${family}" in ${label}`)
		return fragment
	})
	return `/* ${label}: ${families.join(', ')} */\n@import url("https://fonts.googleapis.com/css2?${queryParts.join('&')}&display=swap");\n`
}

/**
 * Rewrites a standalone preset sheet's top-level selector blocks so each block
 * is scoped under [data-zest-preset="<name>"], working both when the attribute
 * sits on <html> alongside data-theme and when placed on any nested subtree.
 */
const scopePresetCss = (name, cssSource) => {
	const stripped = cssSource.replace(/\/\*[\s\S]*?\*\//g, '').trim()
	const blocks = [...stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
	const scoped = []

	for (const [, rawSelector, body] of blocks) {
		const selector = rawSelector.replace(/\s+/g, ' ').trim()
		const trimmedBody = body.trim()
		if (!trimmedBody) continue

		let nextSelector
		if (selector === ':root, [data-theme], [data-zest-scope]') {
			nextSelector = [
				`[data-zest-preset="${name}"]`,
				`[data-zest-preset="${name}"] [data-theme]:not([data-zest-preset])`,
				`[data-zest-preset="${name}"] [data-zest-scope]:not([data-zest-preset])`
			].join(',\n')
		} else if (selector === ':root, [data-theme="dark"]') {
			nextSelector = [
				`[data-zest-preset="${name}"]`,
				`[data-zest-preset="${name}"][data-theme="dark"]`,
				`[data-zest-preset="${name}"] [data-theme="dark"]:not([data-zest-preset])`
			].join(',\n')
		} else if (selector === '[data-theme="light"]') {
			nextSelector = [
				`[data-zest-preset="${name}"][data-theme="light"]`,
				`[data-zest-preset="${name}"] [data-theme="light"]:not([data-zest-preset])`,
				`[data-theme="light"] [data-zest-preset="${name}"]:not([data-theme="dark"])`
			].join(',\n')
		} else {
			throw new Error(`scripts/build-themes.mjs: unexpected selector "${selector}" in src/themes/${name}.css`)
		}

		scoped.push(`${nextSelector} {\n\t${trimmedBody.replace(/\n\s*/g, '\n\t')}\n}`)
	}

	return `/* Preset: ${name} */\n${scoped.join('\n\n')}`
}

const buildInkResetFromTokens = () => {
	const tokensCss = readFileSync(tokensPath, 'utf8')
	const stripped = tokensCss.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@media\s*\([^)]*\)\s*\{[\s\S]*?\}\s*\}/g, '')
	const blocks = [...stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
	const parts = []
	for (const [, rawSel, body] of blocks) {
		const sel = rawSel.replace(/\s+/g, ' ').trim()
		const trimmed = body.trim()
		if (!trimmed) continue
		if (sel === ':where(:root)') {
			parts.push(
				`[data-zest-preset="ink"],\n[data-zest-preset="ink"] [data-theme]:not([data-zest-preset]),\n[data-zest-preset="ink"] [data-zest-scope]:not([data-zest-preset]) {\n\t${trimmed.replace(/\n\s*/g, '\n\t')}\n}`
			)
		} else if (sel === ':where(:root), [data-theme="dark"]') {
			parts.push(
				`[data-zest-preset="ink"],\n[data-zest-preset="ink"][data-theme="dark"],\n[data-zest-preset="ink"] [data-theme="dark"]:not([data-zest-preset]) {\n\t${trimmed.replace(/\n\s*/g, '\n\t')}\n}`
			)
		} else if (sel === '[data-theme="light"]') {
			parts.push(
				`[data-zest-preset="ink"][data-theme="light"],\n[data-zest-preset="ink"] [data-theme="light"]:not([data-zest-preset]),\n[data-theme="light"] [data-zest-preset="ink"]:not([data-theme="dark"]) {\n\t${trimmed.replace(/\n\s*/g, '\n\t')}\n}`
			)
		}
	}
	return `/* Preset: ink (derived from src/tokens.css) */\n${parts.join('\n\n')}`
}

export const buildThemes = () => ({
	name: 'build-themes',
	buildStart() {
		this.addWatchFile(srcThemesDir)
		this.addWatchFile(tokensPath)

		const presetFiles = readdirSync(srcThemesDir)
			.filter((name) => name.endsWith('.css'))
			.sort()
		const combinedSections = [
			`/*\n * Zest Theme Presets (scoped bundle — generated from src/tokens.css + src/themes/*.css).\n *\n * Import after @tasteee/zest/ink.css (or tokens.css) and set\n * data-zest-preset="ink | ${presetFiles.map((f) => f.slice(0, -4)).join(' | ')}"\n * on <html> or any container element.\n */`,
			buildInkResetFromTokens()
		]

		for (const file of presetFiles) {
			const source = readFileSync(join(srcThemesDir, file), 'utf8')
			this.emitFile({ type: 'asset', fileName: `themes/${file}`, source })
			combinedSections.push(scopePresetCss(file.slice(0, -4), source))
		}

		this.emitFile({
			type: 'asset',
			fileName: 'themes/presets.css',
			source: combinedSections.join('\n\n') + '\n'
		})

		const inkFamilies = extractThemeFontFamilies(readFileSync(tokensPath, 'utf8'))
		this.emitFile({
			type: 'asset',
			fileName: 'fonts/ink.css',
			source: buildFontStylesheet('Ink theme fonts', inkFamilies)
		})

		const allFamilies = [...inkFamilies]
		for (const file of presetFiles) {
			const presetName = file.slice(0, -4)
			const presetFamilies = extractThemeFontFamilies(readFileSync(join(srcThemesDir, file), 'utf8'))
			for (const family of presetFamilies) {
				if (!allFamilies.includes(family)) allFamilies.push(family)
			}
			this.emitFile({
				type: 'asset',
				fileName: `fonts/${file}`,
				source: buildFontStylesheet(`${presetName} theme fonts`, presetFamilies)
			})
		}

		this.emitFile({
			type: 'asset',
			fileName: 'fonts/presets.css',
			source: buildFontStylesheet('All Zest preset theme fonts', allFamilies)
		})
	}
})
