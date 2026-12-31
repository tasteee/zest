import * as zest from '@tasteee/zest'

/*
 * Demo files. Every live example in the docs is a folder-free pair of files
 * under demos/: `<page>/<name>.html` (+ optional `.js` and `.css`). The same
 * text is both rendered into the preview and shown in the code view, so the
 * code a reader copies is exactly the code that's running.
 *
 * Element demos load eagerly for synchronous docs rendering. Block demos live
 * under `demos/blocks/` and load lazily on demand so the gallery scales to
 * hundreds of recipes without bloating the main site chunk.
 *
 * Scripts are written as ordinary page code (`document.querySelector`,
 * `import { toaster } from '@tasteee/zest'`). They run with `document`
 * scoped to their own preview, so two demos on one page can both say
 * `document.querySelector('#open')` without ever touching each other's
 * elements.
 */

const eagerFiles = import.meta.glob(['./**/*.{html,js,css}', '!./blocks/**'], {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>

const lazyBlockFiles = import.meta.glob('./blocks/*.{html,js,css}', {
	query: '?raw',
	import: 'default'
}) as Record<string, () => Promise<string>>

export type DemoFileT = { name: string; language: string; code: string }
export type DemoT = { id: string; html: string; js?: string; css?: string; files: DemoFileT[] }

const cache = new Map<string, DemoT>()
const inflight = new Map<string, Promise<DemoT | undefined>>()

const buildDemo = (id: string, html: string, js?: string, css?: string): DemoT => {
	const demoFiles: DemoFileT[] = [{ name: 'index.html', language: 'html', code: html }]
	if (js) demoFiles.push({ name: 'main.js', language: 'js', code: js })
	if (css) demoFiles.push({ name: 'styles.css', language: 'css', code: css })
	return { id, html, js, css, files: demoFiles }
}

/** Synchronous lookup for eager element demos (and already-cached block demos). */
export const getDemo = (id: string): DemoT | undefined => {
	const cached = cache.get(id)
	if (cached) return cached
	const html = eagerFiles[`./${id}.html`]
	if (html == null) return undefined
	const demo = buildDemo(id, html, eagerFiles[`./${id}.js`], eagerFiles[`./${id}.css`])
	cache.set(id, demo)
	return demo
}

/** Async lookup for lazy block demos (falls back to eager/cached demos). */
export const loadDemo = async (id: string): Promise<DemoT | undefined> => {
	const existing = getDemo(id)
	if (existing) return existing
	const pending = inflight.get(id)
	if (pending) return pending

	const htmlLoader = lazyBlockFiles[`./${id}.html`]
	if (!htmlLoader) return undefined

	const jsLoader = lazyBlockFiles[`./${id}.js`]
	const cssLoader = lazyBlockFiles[`./${id}.css`]

	const promise = Promise.all([
		htmlLoader(),
		jsLoader ? jsLoader() : Promise.resolve(undefined),
		cssLoader ? cssLoader() : Promise.resolve(undefined)
	])
		.then(([html, js, css]) => {
			const demo = buildDemo(id, html, js, css)
			cache.set(id, demo)
			inflight.delete(id)
			return demo
		})
		.catch((error) => {
			inflight.delete(id)
			console.error(`[docs] failed to load demo "${id}"`, error)
			return undefined
		})

	inflight.set(id, promise)
	return promise
}

// A side-effect import of an opt-in zest module. The docs site loads these once
// itself (see zest.ts); the demo shows the line a reader would write.
const SIDE_EFFECT_IMPORT = /^\s*import\s+['"]@tasteee\/zest\/[\w-]+['"];?\s*$/gm

const ZEST_IMPORT = /^\s*import\s*\{([^}]*)\}\s*from\s*['"]@tasteee\/zest['"];?\s*$/gm

// `document`, narrowed to one preview: lookups only see that preview's
// elements, everything else (createElement, addEventListener, …) is the real one.
const scopeDocument = (stage: HTMLElement): Document =>
	new Proxy(document, {
		get(target, key) {
			if (key === 'querySelector') return (selector: string) => stage.querySelector(selector)
			if (key === 'querySelectorAll') return (selector: string) => stage.querySelectorAll(selector)
			if (key === 'getElementById') return (id: string) => stage.querySelector(`#${CSS.escape(id)}`)
			const value = Reflect.get(target, key, target)
			return typeof value === 'function' ? value.bind(target) : value
		}
	})

/** Run a demo script against its preview element. */
export const runDemoScript = (code: string, stage: HTMLElement): void => {
	const names: string[] = []
	const body = code.replace(SIDE_EFFECT_IMPORT, '').replace(ZEST_IMPORT, (_, list: string) => {
		names.push(...list.split(',').map((name) => name.trim()).filter(Boolean))
		return ''
	})
	const prelude = names.length ? `const { ${names.join(', ')} } = zest;\n` : ''
	try {
		new Function('document', 'zest', prelude + body)(scopeDocument(stage), zest)
	} catch (error) {
		console.error(`[docs] demo script failed`, error)
	}
}
