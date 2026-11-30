// Copies standalone theme presets from src/themes/*.css to dist/themes/*.css
// and generates dist/themes/presets.css — a single scoped stylesheet exposing
// every preset via [data-zest-preset="<name>"] so applications and docs can
// switch presets at runtime or render multiple presets side-by-side without
// duplicating token definitions (Rule 1: one source of truth).
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const srcThemesDir = join(root, 'src', 'themes')
const distThemesDir = join(root, 'dist', 'themes')

mkdirSync(distThemesDir, { recursive: true })

const presetFiles = readdirSync(srcThemesDir)
	.filter((name) => name.endsWith('.css'))
	.sort()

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
	const tokensCss = readFileSync(join(root, 'src', 'tokens.css'), 'utf8')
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

const combinedSections = [
	`/*\n * Zest Theme Presets (scoped bundle — generated from src/tokens.css + src/themes/*.css).\n *\n * Import after @tasteee/zest/ink.css (or tokens.css) and set\n * data-zest-preset="ink | ${presetFiles.map((f) => f.slice(0, -4)).join(' | ')}"\n * on <html> or any container element.\n */`,
	buildInkResetFromTokens()
]

for (const file of presetFiles) {
	const name = file.slice(0, -4)
	const srcPath = join(srcThemesDir, file)
	const distPath = join(distThemesDir, file)
	copyFileSync(srcPath, distPath)
	combinedSections.push(scopePresetCss(name, readFileSync(srcPath, 'utf8')))
}

writeFileSync(join(distThemesDir, 'presets.css'), combinedSections.join('\n\n') + '\n', 'utf8')
console.log(`dist/themes: ${presetFiles.length} presets + presets.css`)
