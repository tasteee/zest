import { readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, join } from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * The colour and depth vocabulary is a contract, enforced on source:
 *
 *  - components read roles, never the numbered palette;
 *  - retired names stay retired;
 *  - every var() with no fallback resolves to a token someone declares;
 *  - the flat system has no resting shadows and no material hooks.
 */

const srcRoot = join(__dirname, '..')
const siteRoot = join(srcRoot, '..', 'site', 'src')
const sourceExtension = /\.(ts|tsx|css|html)$/

const collect = (directory: string, found: string[] = []): string[] => {
	for (const name of readdirSync(directory)) {
		if (name === '_tests' || name === 'node_modules') continue
		const path = join(directory, name)
		if (statSync(path).isDirectory()) collect(path, found)
		else if (sourceExtension.test(name)) found.push(path)
	}
	return found
}

const isThemePresetFile = (file: string) => file.includes(`${join('src', 'themes')}`)
const themePresetFiles = collect(srcRoot).filter(isThemePresetFile)
const libraryFiles = collect(srcRoot).filter((file) => !file.endsWith('tokens.css') && !isThemePresetFile(file))
const siteFiles = collect(siteRoot)
const allFiles = [...libraryFiles, ...themePresetFiles, ...siteFiles]
const text = new Map(allFiles.map((file) => [file, readFileSync(file, 'utf8')]))
const tokensCss = readFileSync(join(srcRoot, 'tokens.css'), 'utf8')

const filesMatching = (files: string[], pattern: RegExp): string[] => {
	return files.filter((file) => pattern.test(text.get(file) ?? '')).map((file) => file.replace(srcRoot, 'src'))
}

describe('token contract', () => {
	it('never mixes a colour toward a neutral in oklch (the hue drifts toward the neutral)', () => {
		// Tints mix against transparent in oklch, or against an opaque
		// neutral (surface, border, text) in oklab. oklch interpolates hue, so a
		// violet mixed into the green-tinted neutrals comes out grey-green.
		const colour = String.raw`var\(--(?:tone|accent-[a-z]+|status-[a-z]+|z-toggle-button-accent)\b[^)]*\)\)?`
		const neutral = String.raw`var\(--(?:surface-[a-z]+|border-[a-z]+|text-[a-z]+|chip-rest-bg|z-toggle-button-surface)\b`
		const driftingMix = new RegExp(String.raw`color-mix\(in oklch,\s*${colour}\s*\d+%,\s*${neutral}`)
		expect(filesMatching(libraryFiles, driftingMix)).toEqual([])
	})

	it('library components never read the numbered neutral palette', () => {
		expect(filesMatching(libraryFiles, /var\(--color-neutral-/)).toEqual([])
	})

	it('retired colour and material names are gone everywhere', () => {
		const retired = [
			'bg',
			'paper',
			'paper-soft',
			'line',
			'background',
			'background-light',
			'foreground',
			'muted',
			'muted-foreground',
			'primary',
			'primary-foreground',
			'accent',
			'accent-foreground',
			'card',
			'card-foreground',
			'popover',
			'popover-foreground',
			'border',
			'input',
			'ring',
			'focus-ring',
			'purple',
			'pink',
			'neon-purple',
			'neon-pink',
			'success',
			'warning',
			'destructive',
			'inverse',
			'inverse-foreground',
			'selection-background',
			'selection-foreground',
			'tone-color',
			'skeleton',
			'material-page',
			'material-surface',
			'material-raised',
			'material-tone',
			'material-press-duration',
			'elevation-flush',
			'elevation-raised',
			'elevation-pressed',
			'elevation-overlay',
			'elevation-carved',
			'emissive-tone',
			'emissive-color',
			'emissive-focus',
			'base-pink-color',
			'base-purple-color',
			'space-xs',
			'space-sm',
			'space-md',
			'space-base',
			'space-lg',
			'space-xl',
			'space-2xl',
			'space-3xl',
			'font-size-caption',
			'font-size-small',
			'font-size-body',
			'font-size-display',
			'font-size-h1',
			'font-size-h2',
			'font-size-h3',
			'font-size-h4',
			'font-size-0',
			'font-size-1',
			'font-size-2',
			'font-size-3',
			'control-font-size-sm',
			'control-font-size-md',
			'control-font-size-lg',
			'line-height-body',
			'line-height-h4',
			'small-button-radius',
			'medium-button-radius',
			'large-button-radius',
			'z-toolbar',
			'z-menu',
			'z-overlay',
			'z-toast'
		]
		const pattern = new RegExp(`--(${retired.join('|')})(?![A-Za-z0-9_-])`)
		expect(filesMatching(allFiles, pattern)).toEqual([])
	})

	it('every var() without a fallback resolves to a declared token', () => {
		const declared = new Set<string>()
		const sources = [...text.values(), tokensCss]
		for (const source of sources) {
			for (const match of source.matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)) declared.add(match[1])
			for (const match of source.matchAll(/['"`](--[A-Za-z0-9_-]+)['"`]/g)) declared.add(match[1])
		}

		const unresolved = new Set<string>()
		for (const file of libraryFiles) {
			for (const match of (text.get(file) ?? '').matchAll(/var\((--[A-Za-z0-9_-]+)\s*\)/g)) {
				const name = match[1]
				// Names built from a prefix at runtime (--space-${n}) end in a dash.
				if (name.endsWith('-')) continue
				// --z-* are per-component hooks set by the host page or by props.
				if (name.startsWith('--z-')) continue
				if (!declared.has(name)) unresolved.add(`${name} in ${file.replace(srcRoot, 'src')}`)
			}
		}
		expect([...unresolved]).toEqual([])
	})

	it('components only use tokenized shadows or focus rings', () => {
		const shadow = /box-shadow:\s*([^;]+);/g
		const offenders: string[] = []
		for (const file of libraryFiles) {
			for (const match of (text.get(file) ?? '').matchAll(shadow)) {
				const value = match[1].trim()
				const isToken = /^var\(--(?:shadow-(?:card|overlay|modal)|card-shadow)\)$/.test(value)
					|| /^var\(--z-[a-z0-9-]+-shadow,\s*(?:none|var\(--(?:card-shadow|shadow-(?:card|overlay|modal))\))\)$/.test(value)
				const isRing = /^(inset )?0 0 0 \d+px/.test(value)
				const isReset = value === 'none'
				if (!isToken && !isRing && !isReset) offenders.push(`${file.replace(srcRoot, 'src')}: ${value}`)
			}
		}
		expect(offenders).toEqual([])
	})

	it('has one spacing scale and no spacing- prefix', () => {
		expect(filesMatching(allFiles, /--spacing-/)).toEqual([])
	})

	it('components set text from the type scale, not raw rem or px', () => {
		const offenders = filesMatching(libraryFiles, /(^|[\s;{])(font-size|--[a-z-]*font-size):\s*[0-9.]+(rem|px)/m)
		expect(offenders).toEqual([])
	})

	it('components use the line-height, weight, radius and tracking scales', () => {
		expect(filesMatching(libraryFiles, /line-height:\s*[0-9.]+(rem)?\s*[;}!]/)).toEqual([])
		expect(filesMatching(libraryFiles, /font-weight:\s*[0-9]{3}/)).toEqual([])
		expect(filesMatching(libraryFiles, /border-radius:\s*[0-9]+px\s*[;}]/)).toEqual([])
		expect(filesMatching(libraryFiles, /letter-spacing:[^;]*--base-font-size/)).toEqual([])
	})

	it('padding, margin and gap come from the spacing scale', () => {
		const allowed = new Set(['0.0625rem', '2.75rem'])
		const offenders: string[] = []
		const declaration = /(?:^|[\s;{])(?:padding|margin|gap|row-gap|column-gap)(?:-[a-z]+)*:\s*([^;{}\n]+)/g
		for (const file of libraryFiles) {
			for (const match of (text.get(file) ?? '').matchAll(declaration)) {
				if (/calc\(|var\(/.test(match[1])) continue
				for (const rem of match[1].match(/(?<![-0-9.])[0-9.]+rem/g) ?? []) {
					if (!allowed.has(rem)) offenders.push(file.replace(srcRoot, 'src') + ': ' + match[1].trim())
				}
			}
		}
		expect(offenders).toEqual([])
	})

	it('defines the documented roles', () => {
		const roles = [
			'surface-page',
			'surface-default',
			'surface-subtle',
			'surface-strong',
			'surface-overlay',
			'surface-inverse',
			'surface-selection',
			'surface-scrim',
			'text-primary',
			'text-secondary',
			'text-tertiary',
			'text-strong',
			'text-inverse',
			'text-selection',
			'border-default',
			'border-strong',
			'border-focus',
			'accent-primary',
			'accent-secondary',
			'accent-tertiary',
			'on-accent',
			'status-success',
			'status-warning',
			'status-danger',
			'shadow-card',
			'shadow-overlay',
			'shadow-modal',
			'control-surface',
			'control-border-width',
			'card-surface',
			'card-shadow',
			'focus-ring-offset',
			'icon-stroke-width',
			'layer-toolbar',
			'layer-menu',
			'layer-overlay',
			'layer-toast',
			'tone',
			'space-4',
			'font-size-md',
			'line-height-normal',
			'line-height-none',
			'line-height-tight',
			'line-height-snug',
			'line-height-relaxed',
			'radius-xs',
			'radius-full'
		]
		const missing = roles.filter((role) => !new RegExp(`--${role}\\s*:`).test(tokensCss))
		expect(missing).toEqual([])
	})

	it('theme presets stay inert (custom properties only) and declare both dark and light palettes', () => {
		expect(themePresetFiles.map((file) => basename(file)).sort()).toEqual([
			'artcraft.css', 'gumroad.css', 'material-expressive.css', 'posthog.css',
			'spotify.css', 'stripe.css', 'teenage-engineering.css', 'vercel.css'
		])
		for (const file of themePresetFiles) {
			const stripped = (text.get(file) ?? '').replace(/\/\*[\s\S]*?\*\//g, '')
			expect(stripped, `${file} must not contain element selectors`).not.toMatch(/(^|\})\s*(html|body|button|input|label|::)/m)
			expect(stripped, `${file} must define dark palette`).toContain('[data-theme="dark"]')
			expect(stripped, `${file} must define light palette`).toContain('[data-theme="light"]')
		}
	})

	it('tailwind.css bridges Zest tokens via @theme inline without element selectors', () => {
		const tailwindCss = readFileSync(join(srcRoot, 'tailwind.css'), 'utf8')
		const stripped = tailwindCss.replace(/\/\*[\s\S]*?\*\//g, '')
		expect(stripped).toContain('@theme inline')
		expect(stripped).not.toMatch(/(^|\})\s*(html|body|button|input|label|::)/m)
		const requiredBridges = [
			'--color-surface-page: var(--surface-page)',
			'--color-surface-default: var(--surface-default)',
			'--color-text-primary: var(--text-primary)',
			'--color-border-default: var(--border-default)',
			'--color-accent-primary: var(--accent-primary)',
			'--color-accent-secondary: var(--accent-secondary)',
			'--color-status-success: var(--status-success)',
			'--color-status-warning: var(--status-warning)',
			'--color-status-danger: var(--status-danger)',
			'--spacing: var(--base-spacing)',
			'--radius-md: var(--radius-md)',
			'--font-sans: var(--font-sans)',
			'--text-md: var(--font-size-md)',
			'--shadow-card: var(--shadow-card)'
		]
		for (const bridge of requiredBridges) {
			expect(stripped, `tailwind.css missing "${bridge}"`).toContain(bridge)
		}
	})
})
