import { convertToReact } from '@app/docs/frameworks/convert-react'
import { convertToSolid } from '@app/docs/frameworks/convert-solid'
import { convertToSvelte, convertToVue } from '@app/docs/frameworks/convert-sfc'
import { parseMarkup } from '@app/docs/frameworks/markup-tree'
import type { DemoFileT, DemoT } from '@app/docs/demos/registry'
import type { FrameworkT } from '@app/docs/frameworks/framework-storage'

/*
 * The files an example's Code tab shows for a framework. The live preview
 * always runs the demo's own HTML (+ JS), so this only decides what a
 * reader sees and copies:
 *
 *   1. a hand-written version beside the demo (`<name>.react.tsx`, `.vue`,
 *      `.svelte`, `.solid.tsx`) wins,
 *   2. markup-only demos are converted from their HTML,
 *   3. demos with a script and no hand-written version fall back to the
 *      HTML + JS, flagged so the Code tab can say so.
 */

type ComponentFrameworkT = Exclude<FrameworkT, 'html'>

type FrameworkFileT = { suffix: string; fileName: string; language: string }

export type DemoCodeT = { files: DemoFileT[]; isFallback: boolean }

const FRAMEWORK_FILES: Record<ComponentFrameworkT, FrameworkFileT> = {
	react: { suffix: '.react.tsx', fileName: 'Example.tsx', language: 'tsx' },
	vue: { suffix: '.vue', fileName: 'Example.vue', language: 'vue' },
	svelte: { suffix: '.svelte', fileName: 'Example.svelte', language: 'svelte' },
	solid: { suffix: '.solid.tsx', fileName: 'Example.tsx', language: 'tsx' }
}

const EAGER_AUTHORED_FILES = import.meta.glob(
	[
		'../demos/**/*.react.tsx',
		'../demos/**/*.solid.tsx',
		'../demos/**/*.vue',
		'../demos/**/*.svelte',
		'!../demos/blocks/**'
	],
	{ query: '?raw', import: 'default', eager: true }
) as Record<string, string>

const LAZY_AUTHORED_FILES = import.meta.glob(
	[
		'../demos/blocks/*.react.tsx',
		'../demos/blocks/*.solid.tsx',
		'../demos/blocks/*.vue',
		'../demos/blocks/*.svelte'
	],
	{ query: '?raw', import: 'default' }
) as Record<string, () => Promise<string>>

const cache = new Map<string, DemoCodeT>()

const getEagerAuthoredCode = (demoId: string, framework: ComponentFrameworkT): string | undefined => {
	const suffix = FRAMEWORK_FILES[framework].suffix
	return EAGER_AUTHORED_FILES[`../demos/${demoId}${suffix}`]
}

const loadLazyAuthoredCode = async (demoId: string, framework: ComponentFrameworkT): Promise<string | undefined> => {
	const suffix = FRAMEWORK_FILES[framework].suffix
	const loader = LAZY_AUTHORED_FILES[`../demos/${demoId}${suffix}`]
	if (!loader) return undefined
	return loader()
}

const convertMarkup = (demo: DemoT, framework: ComponentFrameworkT): string => {
	const hasStyles = Boolean(demo.css)
	const isVue = framework === 'vue'
	if (isVue) return convertToVue(demo.html, hasStyles)
	const isSvelte = framework === 'svelte'
	if (isSvelte) return convertToSvelte(demo.html, hasStyles)

	const nodes = parseMarkup(demo.html)
	const isSolid = framework === 'solid'
	if (isSolid) return convertToSolid(nodes, hasStyles)
	return convertToReact(nodes, hasStyles)
}

const buildComponentFiles = (demo: DemoT, framework: ComponentFrameworkT, code: string): DemoFileT[] => {
	const frameworkFile = FRAMEWORK_FILES[framework]
	const componentFile = { name: frameworkFile.fileName, language: frameworkFile.language, code }
	const hasStyles = Boolean(demo.css)
	if (!hasStyles) return [componentFile]

	const styleFile = { name: 'styles.css', language: 'css', code: demo.css ?? '' }
	return [componentFile, styleFile]
}

const finalizeDemoCode = (demo: DemoT, framework: FrameworkT, authoredCode: string | undefined): DemoCodeT => {
	if (framework === 'html') return { files: demo.files, isFallback: false }
	if (authoredCode !== undefined) return { files: buildComponentFiles(demo, framework, authoredCode), isFallback: false }
	if (demo.js) return { files: demo.files, isFallback: true }
	return { files: buildComponentFiles(demo, framework, convertMarkup(demo, framework)), isFallback: false }
}

/** Synchronous code resolver for eager element demos (and already-cached block demos). */
export const getDemoCode = (demo: DemoT, framework: FrameworkT): DemoCodeT => {
	const cacheKey = `${demo.id}:${framework}`
	const cachedCode = cache.get(cacheKey)
	if (cachedCode) return cachedCode

	const authoredCode = framework === 'html' ? undefined : getEagerAuthoredCode(demo.id, framework)
	const demoCode = finalizeDemoCode(demo, framework, authoredCode)
	cache.set(cacheKey, demoCode)
	return demoCode
}

/** Async code resolver for lazy block demos (loads hand-written framework files on demand). */
export const loadDemoCode = async (demo: DemoT, framework: FrameworkT): Promise<DemoCodeT> => {
	const cacheKey = `${demo.id}:${framework}`
	const cachedCode = cache.get(cacheKey)
	if (cachedCode) return cachedCode

	if (framework === 'html') {
		const demoCode = { files: demo.files, isFallback: false }
		cache.set(cacheKey, demoCode)
		return demoCode
	}

	const authoredCode = getEagerAuthoredCode(demo.id, framework) ?? (await loadLazyAuthoredCode(demo.id, framework))
	const demoCode = finalizeDemoCode(demo, framework, authoredCode)
	cache.set(cacheKey, demoCode)
	return demoCode
}
