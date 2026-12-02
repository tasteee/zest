// Shared Custom Elements Manifest + TypeScript AST type resolver used by
// build-element-types.mjs, build-jsx-types.mjs, and build-react-wrappers.mjs.
//
// Reads custom-elements.json and indexes every exported type / interface and
// `as const` object across src/, so every generated .d.ts (element subpaths,
// React, Vue, Svelte) emits real, self-contained TypeScript types with zero
// `unknown` fallbacks and zero Atomico references.

import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { getPublicElementEntries, projectRoot } from './public-element-entries.mjs'

export { projectRoot }

const srcDir = join(projectRoot, 'src')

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
	'Blob',
	'HTMLCanvasElement',
	'HTMLFormElement',
	'ValidityState',
	'Element',
	'HTMLElement',
	'Node',
	'ScrollBehavior',
	'Event',
	'CustomEvent',
	'Promise'
])

const MULTI_WORD_REACT_EVENTS = {
	collapsechange: 'onCollapseChange',
	dragend: 'onDragEnd',
	dragenter: 'onDragEnter',
	dragleave: 'onDragLeave',
	dragmove: 'onDragMove',
	dragover: 'onDragOver',
	dragstart: 'onDragStart',
	dropitem: 'onDropItem',
	endreached: 'onEndReached',
	formatchange: 'onFormatChange',
	layoutchange: 'onLayoutChange',
	linkclick: 'onLinkClick',
	monthchange: 'onMonthChange',
	pointclick: 'onPointClick',
	pointhover: 'onPointHover',
	rowclick: 'onRowClick',
	sizechange: 'onSizeChange',
	visiblerangechange: 'onVisibleRangeChange'
}

export const eventToReactProp = (eventName) =>
	MULTI_WORD_REACT_EVENTS[eventName] ?? `on${eventName[0].toUpperCase()}${eventName.slice(1)}`

export const eventToVueProp = (eventName) => `on${eventName[0].toUpperCase()}${eventName.slice(1)}`

const STRING_UNION_RE = /^\s*('[^']+'(\s*\|\s*'[^']+')*)\s*$/

export const isAttributeType = (typeText) => {
	const t = (typeText ?? '').trim()
	return t === 'string' || t === 'boolean' || t === 'number' || STRING_UNION_RE.test(t)
}

export const formatJsDoc = (text, indent = '\t') => {
	if (!text) return ''
	const cleaned = String(text).replace(/\*\//g, '*\\/').replace(/\s+/g, ' ').trim()
	if (!cleaned) return ''
	return `${indent}/** ${cleaned} */\n`
}

export const loadManifestElements = () => {
	const manifest = JSON.parse(readFileSync(join(projectRoot, 'custom-elements.json'), 'utf8'))
	const declarations = manifest.modules
		.flatMap((module) => module.declarations ?? [])
		.filter((declaration) => declaration.customElement)

	const entriesByTag = new Map(getPublicElementEntries().map((entry) => [entry.tag, entry]))

	return declarations.map((declaration) => {
		const entry = entriesByTag.get(declaration.tagName)
		const sourceCode = entry ? readFileSync(entry.sourceFile, 'utf8') : ''
		const entryCode = entry && entry.entryFile !== entry.sourceFile ? readFileSync(entry.entryFile, 'utf8') : ''
		const isFormAssociated = /defineFormElement\(/.test(sourceCode) || /defineFormElement\(/.test(entryCode)
		return {
			...declaration,
			entryFile: entry?.entryFile,
			sourceFile: entry?.sourceFile,
			isFormAssociated
		}
	})
}

const unwrap = (node) => {
	let current = node
	while (
		current &&
		(ts.isAsExpression(current) || ts.isParenthesizedExpression(current) || ts.isSatisfiesExpression?.(current))
	) {
		current = current.expression
	}
	return current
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

export const getReferencedTypeNames = (typeExprText) => {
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

export const createTypeResolver = () => {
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

	const constObjects = new Map()
	const rawTypeDecls = new Map()
	const exportedTypeNamesByFile = new Map()

	for (const file of sourceFiles) {
		const sourceText = readFileSync(file, 'utf8')
		const sf = ts.createSourceFile(file, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
		const fileExportedTypes = new Set()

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

			if (ts.isExportDeclaration(node) && node.exportClause && ts.isNamedExports(node.exportClause)) {
				for (const spec of node.exportClause.elements) {
					const exportedName = spec.name.text
					if (node.isTypeOnly || spec.isTypeOnly) {
						fileExportedTypes.add(exportedName)
					}
				}
				return
			}

			const isExported = Boolean(node.modifiers?.some((mod) => mod.kind === ts.SyntaxKind.ExportKeyword))
			if (!isExported) return

			if (ts.isTypeAliasDeclaration(node)) {
				const name = node.name.text
				rawTypeDecls.set(name, { kind: 'type', name, node, sf })
				fileExportedTypes.add(name)
			} else if (ts.isInterfaceDeclaration(node)) {
				const name = node.name.text
				rawTypeDecls.set(name, { kind: 'interface', name, node, sf })
				fileExportedTypes.add(name)
			}
		})

		exportedTypeNamesByFile.set(file, [...fileExportedTypes])
	}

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

	const usedTypes = new Map()
	const unresolvedErrors = []

	const ensureTypeName = (typeName, contextLabel) => {
		const queue = [typeName]
		while (queue.length) {
			const current = queue.shift()
			if (BUILTIN_TYPES.has(current) || usedTypes.has(current)) continue
			const entry = rawTypeDecls.get(current)
			if (!entry) {
				unresolvedErrors.push(`${contextLabel}: unresolved type "${current}" (export the type from src/)`)
				continue
			}
			const resolvedDecl = resolveTypeBody(entry)
			usedTypes.set(current, resolvedDecl)
			const rhs = entry.kind === 'type' ? resolvedDecl.slice(resolvedDecl.indexOf('=') + 1).trim() : resolvedDecl
			for (const nestedRef of getReferencedTypeNames(rhs)) {
				if (!usedTypes.has(nestedRef)) queue.push(nestedRef)
			}
		}
	}

	const ensureTypeResolved = (typeText, contextLabel) => {
		const normalized = (typeText ?? '').replace(/\s+/g, ' ').trim()
		if (!normalized || normalized === 'unknown' || normalized === 'array' || normalized === 'object') {
			unresolvedErrors.push(
				`${contextLabel}: untyped "${normalized || '(empty)'}" — use listOf<T>(), tupleOf<T>(), objectOf<T>(), or event<DetailT>()`
			)
			return 'unknown'
		}

		for (const ref of getReferencedTypeNames(normalized)) {
			ensureTypeName(ref, `${contextLabel} in "${normalized}"`)
		}

		return normalized
	}

	return {
		ensureTypeName,
		ensureTypeResolved,
		usedTypes,
		unresolvedErrors,
		getExportedTypeNamesForFile: (filePath) => exportedTypeNamesByFile.get(filePath) ?? [],
		getSortedDeclarations: () =>
			[...usedTypes.entries()]
				.sort(([a], [b]) => a.localeCompare(b))
				.map(([, decl]) => decl)
				.join('\n')
	}
}
