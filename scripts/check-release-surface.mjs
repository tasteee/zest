import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPublicElementEntries } from './public-element-entries.mjs'
import { heldBackTags as heldBackList } from './held-back.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const manifest = JSON.parse(readFileSync(join(root, 'custom-elements.json'), 'utf8'))
const declarations = manifest.modules.flatMap((module) => module.declarations ?? [])
const tags = declarations.filter((declaration) => declaration.customElement).map((declaration) => declaration.tagName)
const elementEntries = getPublicElementEntries()
const entryTags = elementEntries.map((entry) => entry.tag)

// Elements that exist in source but are not public (scripts/held-back.mjs):
// no manifest entry, no subpath, no docs promise.
const heldBackTags = new Set(heldBackList)

const failures = []
const rootEntrySource = readFileSync(join(root, 'src', 'index.ts'), 'utf8')
for (const tag of heldBackTags) {
	if (rootEntrySource.includes(`./components/${tag}'`) || rootEntrySource.includes(`./elements/${tag}'`)) failures.push(`${tag} is held back but src/index.ts exports it`)
}
const duplicates = tags.filter((tag, index) => tags.indexOf(tag) !== index)
if (duplicates.length) failures.push(`duplicate manifest tags: ${[...new Set(duplicates)].join(', ')}`)

const leakedTags = tags.filter((tag) => heldBackTags.has(tag))
if (leakedTags.length) failures.push(`held-back tags in manifest: ${leakedTags.join(', ')}`)

if (JSON.stringify(tags.slice().sort()) !== JSON.stringify(entryTags.slice().sort())) {
	failures.push('manifest tags and package element subpaths do not match')
}

for (const tag of entryTags) {
	if (!existsSync(join(root, 'dist', 'elements', `${tag}.js`))) failures.push(`missing JavaScript subpath for ${tag}`)
	if (!existsSync(join(root, 'dist', 'elements', `${tag}.d.ts`))) failures.push(`missing declaration subpath for ${tag}`)
}

for (const declaration of declarations) {
	for (const attribute of declaration.attributes ?? []) {
		const type = attribute.type?.text
		// Arrays, objects and callbacks are listed on purpose: the docs
		// site reads this list as the element's whole configurable surface.
		const isUntyped = !type
		if (isUntyped) failures.push(`${declaration.tagName}.${attribute.name} has no type`)
	}
	const eventNames = new Set((declaration.events ?? []).map((event) => event.name))
	for (const member of declaration.members ?? []) {
		if (eventNames.has(member.name)) failures.push(`${declaration.tagName}.${member.name} is both an event and a field`)
	}
}


for (const declaration of declarations) {
	for (const member of declaration.members ?? []) {
		const isBoolean = member.type?.text === 'boolean'
		const hasQuestionPrefix = /^(is|has|can|should|was|will|does)[A-Z]/.test(member.name)
		const isUnprefixedBoolean = isBoolean && !hasQuestionPrefix
		if (isUnprefixedBoolean) failures.push(`${declaration.tagName} boolean ${member.name} needs an is/has/can/should/was/will/does prefix`)
		// An HTML attribute can only switch a boolean on, so one that
		// defaults to true could never be turned off from markup.
		const isDefaultTrue = isBoolean && member.default === 'true'
		if (isDefaultTrue) failures.push(`${declaration.tagName} boolean ${member.name} defaults to true; invert it so markup can set it`)
		if (member.name === 'accent') failures.push(`${declaration.tagName} exposes accent instead of tone`)
	}
}

// Every public element, attribute and event carries a written description in
// custom-elements.json, so editor hover docs are never empty. The text lives in
// api-notes.json. A note for something that no longer exists is stale, so it
// fails too: the docs and the shipped surface cannot drift apart.
const apiNotes = JSON.parse(readFileSync(join(root, 'api-notes.json'), 'utf8'))
for (const declaration of declarations) {
	if (!declaration.description) failures.push(`${declaration.tagName} has no description (add "summary" to api-notes.json)`)
	for (const attribute of declaration.attributes ?? []) {
		if (!attribute.description) failures.push(`${declaration.tagName}.${attribute.name} has no description (api-notes.json)`)
	}
	for (const event of declaration.events ?? []) {
		if (!event.description) failures.push(`${declaration.tagName} event ${event.name} has no description (api-notes.json)`)
	}
}
// The allowed values the docs list for a prop must be the values its type
// allows, in both directions. A closed type with no list in the notes, a list
// that differs from the type, and a list on a plain `string` are all drift.
// A prop that is open on purpose says so with "open": true in its note.
const unionPattern = /^\s*('[^']+'\s*\|\s*)*'[^']+'(\s*\|\s*undefined)?\s*$/
const getUnionValues = (typeText) => [...typeText.matchAll(/'([^']+)'/g)].map((match) => match[1])
for (const declaration of declarations) {
	const propNotes = apiNotes[declaration.tagName]?.props ?? {}
	for (const attribute of declaration.attributes ?? []) {
		const note = propNotes[attribute.name]
		const typeText = attribute.type?.text ?? ''
		const isClosed = unionPattern.test(typeText)
		const listedValues = note?.values
		const label = `${declaration.tagName}.${attribute.name}`
		if (isClosed && !listedValues) failures.push(`${label} is typed ${typeText} but api-notes.json lists no values`)
		if (isClosed && listedValues) {
			const typeValues = getUnionValues(typeText).sort().join(' | ')
			const noteValues = [...listedValues].sort().join(' | ')
			if (typeValues !== noteValues) failures.push(`${label} docs list [${noteValues}] but the type allows [${typeValues}]`)
		}
		if (!isClosed && listedValues && !note.open) failures.push(`${label} docs list values but the type is ${typeText}; type it, or mark the note "open": true`)
	}
}

// Every element page carries an accessibility note and a keyboard decision: a
// list of keys, or an empty list that says the element takes no keyboard input.
// What the docs call a slot, a CSS property or a part also has a description.
for (const declaration of declarations) {
	const notes = apiNotes[declaration.tagName] ?? {}
	if (!notes.accessibility) failures.push(`${declaration.tagName} has no accessibility note (api-notes.json)`)
	if (!Array.isArray(notes.keyboard)) failures.push(`${declaration.tagName} has no keyboard entry (api-notes.json; use [] if it takes no keys)`)
	for (const entry of notes.keyboard ?? []) {
		if (!entry.keys || !entry.action) failures.push(`${declaration.tagName} has a keyboard entry without keys or an action`)
	}
	for (const group of ['slots', 'cssProperties', 'cssParts']) {
		for (const item of declaration[group] ?? []) {
			if (!item.description) failures.push(`${declaration.tagName} ${group} "${item.name}" has no description`)
		}
	}
	if (!(declaration.cssParts ?? []).some((part) => part.name === 'base')) {
		failures.push(`${declaration.tagName} must document cssParts "base" (Rule 31)`)
	}
}
// Documented slots, CSS parts, and CSS custom properties must exist in the
// element's source (or its local shared style/render helpers).
const readSourceWithSharedImports = (filePath) => {
	const source = readFileSync(filePath, 'utf8')
	let combined = source
	for (const match of source.matchAll(/import\s+(?:[^'"]*from\s+)?['"](\.\.\/shared\/[^'"]+|\.\/z-[^'"]+)['"]/g)) {
		const base = join(dirname(filePath), match[1])
		for (const candidate of [`${base}.ts`, `${base}.tsx`, base]) {
			if (existsSync(candidate)) {
				combined += '\n' + readFileSync(candidate, 'utf8')
				break
			}
		}
	}
	return combined
}
for (const entry of elementEntries) {
	const source = readFileSync(entry.sourceFile, 'utf8')
	const combinedSource = readSourceWithSharedImports(entry.sourceFile)
	const slotNames = Object.keys(apiNotes[entry.tag]?.slots ?? {})
	if (slotNames.length) {
		const hasDynamicSlots = /<slot\s+name=\{/.test(source)
		for (const name of slotNames) {
			const isDefault = name === 'default'
			const hasDefaultSlot = /<slot(?![^>]*\bname=)/.test(source)
			const hasNamedSlot = new RegExp(`<slot[^>]*\\bname=["']${name}["']`).test(source)
			const exists = isDefault ? hasDefaultSlot : hasNamedSlot || hasDynamicSlots
			if (!exists) failures.push(`${entry.tag} documents slot "${name}", which its source does not render`)
		}
	}
	const partNames = Object.keys(apiNotes[entry.tag]?.cssParts ?? {})
	for (const partName of partNames) {
		const hasStaticPart = new RegExp(`\\bpart=["'](?:[^"']*\\s)?${partName}(?:\\s[^"']*)?["']`).test(combinedSource)
		const hasExprPart = new RegExp(`\\bpart=\\{[^}]*['"](?:[^'"]*\\s)?${partName}(?:\\s[^'"]*)?['"][^}]*\\}`).test(combinedSource)
		if (!hasStaticPart && !hasExprPart) failures.push(`${entry.tag} documents cssPart "${partName}", which its source does not render`)
	}
	const cssPropNames = Object.keys(apiNotes[entry.tag]?.cssProperties ?? {})
	for (const propName of cssPropNames) {
		const hasLiteral = combinedSource.includes(propName)
		const prefixMatch = propName.match(/^(--z-[a-z0-9-]+?)-([a-z0-9-]+)$/)
		const hasTemplated = Boolean(
			prefixMatch &&
			combinedSource.includes(`'${prefixMatch[1]}'`) &&
			combinedSource.includes(`\${prefix}-${prefixMatch[2]}`)
		)
		if (!hasLiteral && !hasTemplated) {
			failures.push(`${entry.tag} documents cssProperty "${propName}", which does not appear in its source`)
		}
	}
}
const declarationsByTag = new Map(declarations.map((declaration) => [declaration.tagName, declaration]))
for (const [tag, notes] of Object.entries(apiNotes)) {
	const declaration = declarationsByTag.get(tag)
	if (!declaration) {
		failures.push(`api-notes.json describes ${tag}, which is not a public element`)
		continue
	}
	const attributeNames = new Set((declaration.attributes ?? []).map((attribute) => attribute.name))
	const eventNames = new Set((declaration.events ?? []).map((event) => event.name))
	for (const propName of Object.keys(notes.props ?? {})) {
		if (!attributeNames.has(propName)) failures.push(`api-notes.json describes ${tag}.${propName}, which does not exist`)
	}
	for (const eventName of Object.keys(notes.events ?? {})) {
		if (!eventNames.has(eventName)) failures.push(`api-notes.json describes ${tag} event ${eventName}, which does not exist`)
	}
}

const bundle = readFileSync(join(root, 'dist', 'zest.js'), 'utf8')
for (const tag of heldBackTags) {
	if (bundle.includes(`"${tag}"`) || bundle.includes(`'${tag}'`)) {
		failures.push(`${tag} leaked into dist/zest.js`)
	}
}

const componentDir = join(root, 'src', 'components')
const inventoriedFiles = new Set(elementEntries.map((entry) => entry.sourceFile))
const indexSource = readFileSync(join(root, 'src', 'index.ts'), 'utf8')
for (const name of readdirSync(componentDir).filter((entry) => entry.endsWith('.tsx'))) {
	const path = join(componentDir, name)
	const source = readFileSync(path, 'utf8')
	if (source.includes('customElements.define(')) failures.push(`${name} bypasses defineElement`)
	// A component the root entry exports must register at least one element
	// the inventory can see. The inventory is a source pattern; a new way of
	// registering (defineFormElement was one) must be taught to it, or the
	// element silently drops out of the manifest, the catalog and dist/elements.
	const isExported = indexSource.includes(`./components/${name.slice(0, -4)}'`)
	const registers = /define\w*Element\(/.test(source)
	if (isExported && registers && !inventoriedFiles.has(path)) failures.push(`${name} registers an element the inventory does not see (scripts/public-element-entries.mjs)`)
}

// Subpath self-containment: any public element that renders another <z-*>
// tag in its shadow DOM must import and register that sibling element in its
// own subpath graph, so tree-shaken `@tasteee/zest/z-*` imports never leave
// un-upgraded custom elements inside shadow roots.
const stripComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
const resolveLocalImport = (fromFile, specifier) => {
	if (!specifier.startsWith('.')) return null
	const base = join(dirname(fromFile), specifier)
	for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts'), join(base, 'index.tsx')]) {
		if (existsSync(candidate) && !candidate.endsWith('.css')) return candidate
	}
	return null
}
const collectRegisteredTags = (startFile) => {
	const registered = new Set()
	const visited = new Set()
	const queue = [startFile]
	while (queue.length) {
		const file = queue.shift()
		if (!file || visited.has(file)) continue
		visited.add(file)
		const code = stripComments(readFileSync(file, 'utf8'))
		for (const match of code.matchAll(/define\w*Element\(\s*['"](z-[a-z0-9-]+)['"]/g)) {
			registered.add(match[1])
		}
		for (const match of code.matchAll(/import\s+(?:[^'"]+\s+from\s+)?['"]([^'"]+)['"]/g)) {
			const target = resolveLocalImport(file, match[1])
			if (target && !visited.has(target)) queue.push(target)
		}
		for (const match of code.matchAll(/export\s+[^'"]*\s+from\s+['"]([^'"]+)['"]/g)) {
			const target = resolveLocalImport(file, match[1])
			if (target && !visited.has(target)) queue.push(target)
		}
	}
	return registered
}
for (const entry of elementEntries) {
	const code = stripComments(readFileSync(entry.sourceFile, 'utf8'))
	const renderedTags = new Set([...code.matchAll(/<(z-[a-z0-9-]+)(?=[\s>/])/g)].map((m) => m[1]))
	renderedTags.delete(entry.tag)
	if (!renderedTags.size) continue
	const entryFile = existsSync(join(root, 'src', 'elements', `${entry.tag}.ts`))
		? join(root, 'src', 'elements', `${entry.tag}.ts`)
		: entry.sourceFile
	const registered = collectRegisteredTags(entryFile)
	for (const dep of renderedTags) {
		if (!registered.has(dep)) {
			failures.push(`${entry.tag} renders <${dep}> in its shadow DOM without importing/registering it in its subpath entry`)
		}
	}
}

const elementDeclarationDir = join(root, 'dist', 'elements')
if (existsSync(elementDeclarationDir)) {
	const declarationNames = new Set(readdirSync(elementDeclarationDir).filter((name) => name.endsWith('.d.ts')).map((name) => name.slice(0, -5)))
	for (const tag of heldBackTags) {
		if (declarationNames.has(tag)) failures.push(`${tag}.d.ts leaked into the public declaration output`)
	}
}
if (existsSync(join(root, 'dist', 'components')) || existsSync(join(root, 'dist', 'shared'))) {
	failures.push('intermediate dist/components or dist/shared declaration folders must be removed before publish')
}

// Every public .d.ts file under dist/ must be 100% free of Atomico type references.
const collectDtsFiles = (dir) => {
	const files = []
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = join(dir, entry.name)
		if (entry.isDirectory()) files.push(...collectDtsFiles(full))
		else if (entry.name.endsWith('.d.ts')) files.push(full)
	}
	return files
}
for (const dtsPath of collectDtsFiles(join(root, 'dist'))) {
	const content = readFileSync(dtsPath, 'utf8')
	if (/atomico/i.test(content)) {
		failures.push(`${dtsPath.slice(root.length + 1)} references atomico; public declarations must be self-contained`)
	}
}

const packageJson = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
if (packageJson.dependencies?.atomico) failures.push('atomico must not be a runtime dependency; public declarations are self-contained')
if (packageJson.dependencies && Object.keys(packageJson.dependencies).length > 0) {
	failures.push(`@tasteee/zest should have zero runtime dependencies (found: ${Object.keys(packageJson.dependencies).join(', ')})`)
}
if (!packageJson.peerDependencies?.react || !packageJson.peerDependenciesMeta?.react?.optional) {
	failures.push('react must be listed as an optional peerDependency for @tasteee/zest/react')
}
if (packageJson.dependencies?.['@tasteee/wired']) failures.push('@tasteee/wired is internalized; it must not be a dependency')
if (packageJson.exports?.['./fonts.css'] !== './dist/fonts.css') failures.push('package fonts.css subpath is missing')
if (!existsSync(join(root, 'dist', 'fonts.css'))) failures.push('dist/fonts.css is missing')
for (const name of ['tokens.css', 'document.css', 'tailwind.css', 'ssr.css']) {
	if (packageJson.exports?.[`./${name}`] !== `./dist/${name}`) failures.push(`package ${name} subpath is missing`)
	if (!existsSync(join(root, 'dist', name))) failures.push(`dist/${name} is missing`)
}
if (packageJson.exports?.['./ssr']?.import !== './dist/ssr.js') failures.push('package ssr runtime subpath is missing')
if (packageJson.exports?.['./ssr']?.types !== './dist/ssr.d.ts') failures.push('package ssr typings subpath is missing')
if (!existsSync(join(root, 'dist', 'ssr.js'))) failures.push('dist/ssr.js is missing')
else if (!readFileSync(join(root, 'dist', 'ssr.js'), 'utf8').startsWith('// @ts-self-types="./ssr.d.ts"')) failures.push('dist/ssr.js is missing @ts-self-types pragma')
if (!existsSync(join(root, 'dist', 'ssr.d.ts'))) failures.push('dist/ssr.d.ts is missing')
if (packageJson.exports?.['./themes/*.css'] !== './dist/themes/*.css') failures.push('package themes/*.css subpath is missing')
const srcThemesDir = join(root, 'src', 'themes')
if (existsSync(srcThemesDir)) {
	for (const file of readdirSync(srcThemesDir).filter((name) => name.endsWith('.css'))) {
		if (!existsSync(join(root, 'dist', 'themes', file))) failures.push(`dist/themes/${file} is missing`)
		const presetRules = readFileSync(join(srcThemesDir, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
		if (/(^|\})\s*(html|body|button|input|label|::)/m.test(presetRules)) failures.push(`src/themes/${file} must not contain element selectors; custom properties only`)
	}
	if (!existsSync(join(root, 'dist', 'themes', 'presets.css'))) failures.push('dist/themes/presets.css is missing')
}
// tokens.css must stay inert: any rule with an element selector belongs in document.css.
const tokenRules = readFileSync(join(root, 'src', 'tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
if (/(^|\})\s*(html|body|button|input|label|::)/m.test(tokenRules)) failures.push('tokens.css must not contain element selectors; move them to document.css')
if (readFileSync(join(root, 'dist', 'ink.css'), 'utf8').includes('fonts.googleapis.com')) failures.push('ink.css loads fonts from Google; that belongs to fonts.css')
if (packageJson.exports?.['./react']?.types !== './dist/react.d.ts') failures.push('package react typings subpath is missing')
if (packageJson.exports?.['./react']?.import !== './dist/react.js') failures.push('package react wrappers runtime subpath is missing')
if (!existsSync(join(root, 'dist', 'react.js'))) {
	failures.push('dist/react.js is missing')
} else {
	const reactJs = readFileSync(join(root, 'dist', 'react.js'), 'utf8')
	if (!reactJs.startsWith('// @ts-self-types="./react.d.ts"')) failures.push('dist/react.js is missing @ts-self-types pragma')
	for (const entry of elementEntries) {
		if (!reactJs.includes(`export const ${entry.className} =`)) failures.push(`dist/react.js has no wrapper export for ${entry.className}`)
	}
}
if (!existsSync(join(root, 'dist', 'react.d.ts'))) {
	failures.push('dist/react.d.ts is missing')
} else {
	const reactTypes = readFileSync(join(root, 'dist', 'react.d.ts'), 'utf8')
	for (const entry of elementEntries) {
		if (!reactTypes.includes(`'${entry.tag}':`)) failures.push(`dist/react.d.ts has no intrinsic typing for ${entry.tag}`)
		if (!reactTypes.includes(`export declare const ${entry.className}:`)) failures.push(`dist/react.d.ts has no React wrapper typing for ${entry.className}`)
	}
	if (/\?:\s*unknown\b/.test(reactTypes) || /CustomEvent<unknown>/.test(reactTypes)) {
		failures.push('dist/react.d.ts contains fallback unknown prop or event types')
	}
}
for (const framework of ['vue', 'svelte']) {
	if (packageJson.exports?.[`./${framework}`]?.types !== `./dist/${framework}.d.ts`) {
		failures.push(`package ${framework} typings subpath is missing`)
	}
	const dtsPath = join(root, 'dist', `${framework}.d.ts`)
	if (!existsSync(dtsPath)) {
		failures.push(`dist/${framework}.d.ts is missing`)
	} else {
		const content = readFileSync(dtsPath, 'utf8')
		for (const tag of entryTags) {
			if (!content.includes(`'${tag}':`)) failures.push(`dist/${framework}.d.ts has no typing for ${tag}`)
		}
		if (/\?:\s*unknown\b/.test(content) || /CustomEvent<unknown>/.test(content)) {
			failures.push(`dist/${framework}.d.ts contains fallback unknown prop or event types`)
		}
	}
}
if (packageJson.exports?.['./*']?.import !== './dist/elements/*.js') failures.push('package element import wildcard is missing')
if (packageJson.exports?.['./*']?.types !== './dist/elements/*.d.ts') failures.push('package element types wildcard is missing')
for (const file of ['llms.txt', 'llms-full.txt']) {
	if (packageJson.exports?.[`./${file}`] !== `./${file}`) failures.push(`package ${file} subpath is missing`)
	if (!existsSync(join(root, file))) failures.push(`${file} is missing`)
}

if (!existsSync(join(root, 'jsr.json'))) {
	failures.push('jsr.json is missing')
} else {
	const jsrJson = JSON.parse(readFileSync(join(root, 'jsr.json'), 'utf8'))
	if (jsrJson.name !== '@tasteink/zest') failures.push(`jsr.json name must be @tasteink/zest (found ${jsrJson.name})`)
	if (jsrJson.version !== packageJson.version) failures.push(`jsr.json version (${jsrJson.version}) does not match package.json (${packageJson.version})`)
	if (jsrJson.exports?.['.'] !== './dist/zest.js') failures.push('jsr.json root export is missing')
	if (jsrJson.exports?.['./ssr'] !== './dist/ssr.js') failures.push('jsr.json ./ssr export is missing')
	if (jsrJson.exports?.['./react'] !== './dist/react.js') failures.push('jsr.json ./react export must point to ./dist/react.js')
	if (jsrJson.exports?.['./vue'] !== './dist/vue.d.ts') failures.push('jsr.json ./vue export is missing')
	if (jsrJson.exports?.['./svelte'] !== './dist/svelte.d.ts') failures.push('jsr.json ./svelte export is missing')
	for (const tag of entryTags) {
		if (jsrJson.exports?.[`./${tag}`] !== `./dist/elements/${tag}.js`) failures.push(`jsr.json missing export for ./${tag}`)
		const elementJs = readFileSync(join(root, 'dist', 'elements', `${tag}.js`), 'utf8')
		if (!elementJs.startsWith(`// @ts-self-types="./${tag}.d.ts"`)) failures.push(`dist/elements/${tag}.js is missing @ts-self-types pragma`)
	}
	for (const tag of heldBackTags) {
		if (jsrJson.exports?.[`./${tag}`]) failures.push(`held-back tag ${tag} leaked into jsr.json exports`)
	}
	if (!bundle.startsWith('// @ts-self-types="./index.d.ts"')) failures.push('dist/zest.js is missing @ts-self-types pragma')
}

if (failures.length) {
	console.error(failures.map((failure) => `- ${failure}`).join('\n'))
	process.exit(1)
}

console.log(`release surface: ${tags.length} public elements and individual subpaths, held-back elements absent`)
