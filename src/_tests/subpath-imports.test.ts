import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * Ensures every public element subpath entry (`@tasteee/zest/z-*`) registers
 * every sibling `<z-*>` custom element rendered inside its shadow DOM, and that
 * no component stylesheet falls back to `color-mix(in srgb, ...)` (Rule 24).
 */

const root = join(__dirname, '..', '..')
const componentsDir = join(root, 'src', 'components')
const elementsDir = join(root, 'src', 'elements')
const manifest = JSON.parse(readFileSync(join(root, 'custom-elements.json'), 'utf8')) as {
	modules: Array<{ path?: string; declarations?: Array<{ tagName?: string; customElement?: boolean }> }>
}

const stripComments = (source: string): string =>
	source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')

const resolveLocalImport = (fromFile: string, specifier: string): string | null => {
	if (!specifier.startsWith('.')) return null
	const base = join(dirname(fromFile), specifier)
	for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts'), join(base, 'index.tsx')]) {
		if (existsSync(candidate) && !candidate.endsWith('.css')) return candidate
	}
	return null
}

const collectRegisteredTags = (startFile: string): Set<string> => {
	const registered = new Set<string>()
	const visited = new Set<string>()
	const queue = [startFile]
	while (queue.length) {
		const file = queue.shift()
		if (!file || visited.has(file)) continue
		visited.add(file)
		const code = stripComments(readFileSync(file, 'utf8'))
		for (const match of code.matchAll(/define\w*Element\(\s*['"](z-[a-z0-9-]+)['"]/g)) {
			registered.add(match[1])
		}
		for (const match of code.matchAll(/(?:import|export)\s+(?:[^'"]+\s+from\s+)?['"]([^'"]+)['"]/g)) {
			const target = resolveLocalImport(file, match[1])
			if (target && !visited.has(target)) queue.push(target)
		}
	}
	return registered
}

describe('subpath self-containment and Rule 24 color-mix', () => {
	const publicEntries = manifest.modules.flatMap((mod) =>
		(mod.declarations ?? [])
			.filter((d) => d.customElement && d.tagName)
			.map((d) => ({ tag: d.tagName!, sourceFile: join(root, mod.path ?? '') }))
	)

	it('every public element subpath registers all <z-*> elements rendered in its shadow DOM', () => {
		const missing: string[] = []
		for (const { tag, sourceFile } of publicEntries) {
			if (!existsSync(sourceFile)) continue
			const code = stripComments(readFileSync(sourceFile, 'utf8'))
			const renderedTags = new Set([...code.matchAll(/<(z-[a-z0-9-]+)(?=[\s>/])/g)].map((m) => m[1]))
			renderedTags.delete(tag)
			if (!renderedTags.size) continue
			const entryFile = existsSync(join(elementsDir, `${tag}.ts`))
				? join(elementsDir, `${tag}.ts`)
				: sourceFile
			const registered = collectRegisteredTags(entryFile)
			for (const dep of renderedTags) {
				if (!registered.has(dep)) missing.push(`${tag} renders <${dep}> without registering it`)
			}
		}
		expect(missing).toEqual([])
	})

	it('no component uses color-mix(in srgb, ...) (Rule 24)', () => {
		const hits: string[] = []
		for (const file of readdirSync(componentsDir).filter((f) => f.endsWith('.tsx'))) {
			const code = stripComments(readFileSync(join(componentsDir, file), 'utf8'))
			if (/color-mix\(\s*in\s+srgb\b/.test(code)) hits.push(file)
		}
		expect(hits).toEqual([])
	})
})
