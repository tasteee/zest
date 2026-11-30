import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * The public API has two generated surfaces — custom-elements.json (what the
 * docs, the README catalog, and editors read) and the shipped declaration files
 * (dist/elements/<tag>.d.ts, dist/react.d.ts, dist/vue.d.ts, dist/svelte.d.ts).
 * This contract holds them in sync: every public element's fields and types
 * match its element interface, and every event is declared across all three
 * framework typing files.
 *
 * Needs a build: `pnpm build` produces these files.
 */

const root = join(__dirname, '..', '..')
const manifestPath = join(root, 'custom-elements.json')
const elementsDir = join(root, 'dist', 'elements')

type ManifestElementT = {
	tagName: string
	name: string
	members: Array<{ name: string; type?: { text: string } }>
	events: Array<{ name: string }>
}

const normalizeType = (text: string): string => {
	const trimmed = text.replace(/;$/, '').replace(/\s+/g, ' ').trim()
	if (/^'[^']+'(\s*\|\s*'[^']+')*$/.test(trimmed)) {
		return `union:${trimmed
			.split('|')
			.map((member) => member.trim().replace(/^["']|["']$/g, ''))
			.sort()
			.join('|')}`
	}
	return trimmed
}

const readElementInterfaceProps = (source: string, className: string): Map<string, string> | null => {
	const header = `export interface ${className}Element extends `
	const start = source.indexOf(header)
	if (start < 0) return null
	const braceStart = source.indexOf('{', start)
	if (braceStart < 0) return null
	const braceEnd = source.indexOf('\n}', braceStart)
	if (braceEnd < 0) {
		if (source.slice(braceStart, braceStart + 2) === '{}') return new Map()
		return null
	}
	const block = source.slice(braceStart + 1, braceEnd)
	const props = new Map<string, string>()
	for (const rawLine of block.split('\n')) {
		const line = rawLine.trim()
		if (!line || line.startsWith('/**') || line.startsWith('*') || line.startsWith('readonly ')) continue
		if (/^\w+\s*\(/.test(line)) continue // imperative methods like checkValidity(), reset()
		const match = /^(\w+)\?:\s*(.+);$/.exec(line)
		if (match) props.set(match[1], normalizeType(match[2]))
	}
	return props
}

describe('custom-elements.json agrees with the public declarations', () => {
	if (!existsSync(manifestPath)) throw new Error('custom-elements.json is missing — run `pnpm build` first')
	const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as { modules: Array<{ declarations?: ManifestElementT[] }> }
	const elements = manifest.modules.flatMap((module) => module.declarations ?? []).filter((declaration) => declaration.tagName)
	const reactDts = readFileSync(join(root, 'dist', 'react.d.ts'), 'utf8')
	const vueDts = readFileSync(join(root, 'dist', 'vue.d.ts'), 'utf8')
	const svelteDts = readFileSync(join(root, 'dist', 'svelte.d.ts'), 'utf8')

	it('has elements to check', () => {
		expect(elements.length).toBeGreaterThan(0)
	})

	it.each(elements.map((element) => [element.tagName, element] as const))('<%s>', (tag, element) => {
		const dtsPath = join(elementsDir, `${tag}.d.ts`)
		expect(existsSync(dtsPath), `missing ${tag}.d.ts`).toBe(true)
		const source = readFileSync(dtsPath, 'utf8')
		expect(source).toContain(`export declare const ${element.name}:`)

		const declared = readElementInterfaceProps(source, element.name)
		expect(declared, `no interface ${element.name}Element found in ${tag}.d.ts`).not.toBeNull()

		const problems: string[] = []
		for (const member of element.members) {
			const declaredType = declared!.get(member.name)
			if (declaredType === undefined) {
				problems.push(`manifest field "${member.name}" is not on ${element.name}Element`)
				continue
			}
			const manifestType = normalizeType(member.type?.text ?? '')
			if (manifestType && manifestType !== declaredType) {
				problems.push(`"${member.name}" is ${manifestType} in manifest but ${declaredType} on ${element.name}Element`)
			}
		}

		const known = new Set(element.members.map((member) => member.name))
		for (const propName of declared!.keys()) {
			if (!known.has(propName)) problems.push(`declared property "${propName}" is not in the manifest`)
		}

		for (const event of element.events) {
			if (!reactDts.includes(`on${event.name}?:`)) problems.push(`react.d.ts missing intrinsic event on${event.name}`)
			const vueHandler = `on${event.name[0].toUpperCase()}${event.name.slice(1)}?:`
			if (!vueDts.includes(vueHandler)) problems.push(`vue.d.ts missing event ${vueHandler}`)
			if (!svelteDts.includes(`on${event.name}?:`)) problems.push(`svelte.d.ts missing event on${event.name}`)
		}

		expect(problems).toEqual([])
	})
})
