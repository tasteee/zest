// Generates dist/react.d.ts: JSX typings so a React + TypeScript app can use
// every public zest element with its real props and typed event payloads, with
// no hand-written declarations and zero `unknown` fallbacks.
//
// Built from custom-elements.json + the TypeScript AST of src/, so every
// referenced prop/event type is emitted self-contained right in dist/react.d.ts
// and can also be imported directly from `@tasteee/zest/react`.
//
// Use it from the app:
//
//   /// <reference types="@tasteee/zest/react" />
//
// or import types directly:
//
//   import type { TableColumnT, ColorDetailT } from '@tasteee/zest/react'

import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const srcDir = join(root, 'src')
const manifest = JSON.parse(readFileSync(join(root, 'custom-elements.json'), 'utf8'))
const elements = manifest.modules.flatMap((module) => module.declarations ?? []).filter((declaration) => declaration.customElement)

// --- 1. Index exported types and `as const` objects across src/ ---------------

const sourceFiles = []
const walk = (dir) => {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		if (entry.name === '_tests') continue
		const full = join(dir, entry.name)
		if (entry.isDirectory()) walk(full)
		else if (/\.tsx?$/.test(entry.name)) sourceFiles.push(full)
	}
}
walk(srcDir)

const unwrap = (node) => {
	let current = node
	while (current && (ts.isAsExpression(current) || ts.isParenthesizedExpression(current) || ts.isSatisfiesExpression?.(current))) {
		current = current.expression
	}
	return current
}

const constObjects = new Map()
const rawTypeDecls = new Map()

for (const file of sourceFiles) {
	const sourceText = readFileSync(file, 'utf8')
	const sf = ts.createSourceFile(file, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

	sf.forEachChild((node) => {
		if (ts.isVariableStatement(node)) {
			for (const decl of node.declarationList.declarations) {
				if (!decl.initializer || !ts.isIdentifier(decl.name)) continue
				const init = unwrap(decl.initializer)
				if (init && ts.isObjectLiteralExpression(init)) {
					constObjects.set(decl.name.text, init)
				}
			}
			return
		}

		const isExported = Boolean(node.modifiers?.some((mod) => mod.kind === ts.SyntaxKind.ExportKeyword))
		if (!isExported) return

		if (ts.isTypeAliasDeclaration(node)) {
			const name = node.name.text
			rawTypeDecls.set(name, { kind: 'type', name, node, sf })
		} else if (ts.isInterfaceDeclaration(node)) {
			const name = node.name.text
			rawTypeDecls.set(name, { kind: 'interface', name, node, sf })
		}
	})
}

// Resolve string values of a `const Foo = { a: 'a', ...Other } as const` object
// so `(typeof Foo)[keyof typeof Foo]` collapses cleanly to `'a' | ...`.
const collectConstStringValues = (name, seen = new Set()) => {
	if (seen.has(name)) return null
	seen.add(name)
	const obj = constObjects.get(name)
	if (!obj) return null
	const values = []
	for (const prop of obj.properties) {
		if (ts.isSpreadAssignment(prop) && ts.isIdentifier(prop.expression)) {
			const nested = collectConstStringValues(prop.expression.text, seen)
			if (!nested) return null
			values.push(...nested)
		} else if (ts.isPropertyAssignment(prop) && ts.isStringLiteral(prop.initializer)) {
			values.push(`'${prop.initializer.text}'`)
		} else {
			return null
		}
	}
	return values.length ? [...new Set(values)] : null
}

const printer = ts.createPrinter({ removeComments: true })

const formatTypeNode = (node, sf) =>
	printer
		.printNode(ts.EmitHint.Unspecified, node, sf)
		.replace(/\s*\n\s*/g, ' ')
		.replace(/\{\s+/g, '{ ')
		.replace(/\s+\}/g, ' }')
		.replace(/;\s+/g, '; ')
		.replace(/^\|\s*/, '')
		.trim()

const resolveTypeBody = (entry) => {
	if (entry.kind === 'interface') {
		return formatTypeNode(entry.node, entry.sf)
	}
	const typeNode = entry.node.type
	// Detect `(typeof Name)[keyof typeof Name]`
	if (ts.isIndexedAccessTypeNode(typeNode)) {
		const obj = ts.isParenthesizedTypeNode(typeNode.objectType) ? typeNode.objectType.type : typeNode.objectType
		const idx = typeNode.indexType
		if (
			ts.isTypeQueryNode(obj) &&
			ts.isIdentifier(obj.exprName) &&
			ts.isTypeOperatorNode(idx) &&
			idx.operator === ts.SyntaxKind.KeyOfKeyword &&
			ts.isTypeQueryNode(idx.type) &&
			ts.isIdentifier(idx.type.exprName) &&
			obj.exprName.text === idx.type.exprName.text
		) {
			const unionValues = collectConstStringValues(obj.exprName.text)
			if (unionValues) return `export type ${entry.name} = ${unionValues.join(' | ')}`
		}
	}
	const bodyText = formatTypeNode(typeNode, entry.sf)
	return `export type ${entry.name} = ${bodyText}`
}

// --- 2. Extract referenced type identifiers via TypeScript AST ----------------

const BUILTIN_TYPES = new Set([
	'Array',
	'ReadonlyArray',
	'Record',
	'Partial',
	'Required',
	'Readonly',
	'Pick',
	'Omit',
	'File',
	'Element',
	'HTMLElement',
	'Event',
	'CustomEvent'
])

const getReferencedTypeNames = (typeExprText) => {
	const sf = ts.createSourceFile('__expr.ts', `type __Probe = ${typeExprText}`, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
	const refs = new Set()
	const visit = (node) => {
		if (ts.isTypeReferenceNode(node)) {
			const name = ts.isIdentifier(node.typeName) ? node.typeName.text : node.typeName.getText(sf)
			if (!BUILTIN_TYPES.has(name)) refs.add(name)
		}
		ts.forEachChild(node, visit)
	}
	visit(sf)
	return [...refs]
}

// --- 3. Resolve all element prop & event types (fail on any unknown/missing) --

const usedTypes = new Map()
const unresolvedErrors = []

const ensureTypeResolved = (typeText, contextLabel) => {
	const normalized = typeText.replace(/\s+/g, ' ').trim()
	if (!normalized || normalized === 'unknown' || normalized === 'array' || normalized === 'object') {
		unresolvedErrors.push(`${contextLabel}: untyped "${normalized || '(empty)'}" — use listOf<T>(), tupleOf<T>(), objectOf<T>(), or event<DetailT>()`)
		return 'unknown'
	}

	const queue = getReferencedTypeNames(normalized)
	while (queue.length) {
		const typeName = queue.shift()
		if (usedTypes.has(typeName)) continue
		const entry = rawTypeDecls.get(typeName)
		if (!entry) {
			unresolvedErrors.push(`${contextLabel}: unresolved type "${typeName}" in "${normalized}" (export the type from src/)`)
			continue
		}
		const resolvedDecl = resolveTypeBody(entry)
		usedTypes.set(typeName, resolvedDecl)
		const rhs = entry.kind === 'type' ? resolvedDecl.slice(resolvedDecl.indexOf('=') + 1).trim() : resolvedDecl
		for (const nestedRef of getReferencedTypeNames(rhs)) {
			if (!usedTypes.has(nestedRef)) queue.push(nestedRef)
		}
	}

	return normalized
}

const getPropType = (tagName, attribute) => {
	const typeText = attribute.type?.text ?? ''
	return ensureTypeResolved(typeText, `${tagName}.${attribute.fieldName}`)
}

const getEventDetail = (tagName, event) => {
	const detail = (event.detail ?? 'void').replace(/\s+/g, ' ').trim()
	if (detail === 'void') return 'null'
	return ensureTypeResolved(detail, `${tagName}.on${event.name}`)
}

const renderElement = (declaration) => {
	const propLines = (declaration.attributes ?? []).map(
		(attribute) => `\t\t${attribute.fieldName}?: ${getPropType(declaration.tagName, attribute)}`
	)
	const eventLines = (declaration.events ?? []).map(
		(event) => `\t\ton${event.name}?: (event: CustomEvent<${getEventDetail(declaration.tagName, event)}>) => void`
	)
	const lines = [...propLines, ...eventLines]
	const body = lines.length ? `{\n${lines.join('\n')}\n\t}` : '{}'
	return `\t\t\t\t'${declaration.tagName}': ZestProps<${body.replace(/\n\t/g, '\n\t\t\t\t')}>`
}

const body = elements.map(renderElement).join('\n')

if (unresolvedErrors.length) {
	console.error(`build-jsx-types: ${unresolvedErrors.length} unresolved or untyped prop/event(s):`)
	for (const error of unresolvedErrors) console.error(`  - ${error}`)
	process.exit(1)
}

const exportedTypeDecls = [...usedTypes.entries()]
	.sort(([a], [b]) => a.localeCompare(b))
	.map(([, decl]) => decl)
	.join('\n')

const header = `// Generated by scripts/build-jsx-types.mjs from custom-elements.json. Do not edit.
//
// JSX typings for the zest elements in React. Add this once:
//
//   /// <reference types="@tasteee/zest/react" />
//
// Props are the element's camelCase properties (\`isOpen\`, not \`is-open\`).
// Events are lowercase handlers named after the event: \`onchange\`, \`onselect\`.

${exportedTypeDecls}

type ZestBaseProps = React.ClassAttributes<HTMLElement> & React.HTMLAttributes<HTMLElement> & { class?: string }
type ZestProps<Own> = ZestBaseProps & Own

declare global {
	interface Element {}
	interface HTMLElement {}
	namespace React {
		interface ClassAttributes<T> {}
		interface HTMLAttributes<T> {}
		namespace JSX {
			interface IntrinsicElements {
`

const footer = `\t\t\t}
		}
	}
}

export {}
`

writeFileSync(join(root, 'dist', 'react.d.ts'), header + body + '\n' + footer)
console.log(`react.d.ts: ${elements.length} elements, ${usedTypes.size} exported types, 0 unknown fallbacks`)
