import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'

const root = join(import.meta.dirname, '..', '..')
const distDir = join(root, 'dist')

const collectDtsFiles = (dir: string): string[] => {
	const files: string[] = []
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = join(dir, entry.name)
		if (entry.isDirectory()) files.push(...collectDtsFiles(full))
		else if (entry.name.endsWith('.d.ts')) files.push(full)
	}
	return files
}

const compileVirtualProgram = (files: Record<string, string>) => {
	const options: ts.CompilerOptions = {
		target: ts.ScriptTarget.ES2022,
		module: ts.ModuleKind.ESNext,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		strict: true,
		noEmit: true,
		skipLibCheck: false,
		types: [],
		lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
		paths: {
			'@tasteee/zest': [join(distDir, 'index.d.ts')],
			'@tasteee/zest/react': [join(distDir, 'react.d.ts')],
			'@tasteee/zest/vue': [join(distDir, 'vue.d.ts')],
			'@tasteee/zest/svelte': [join(distDir, 'svelte.d.ts')],
			'@tasteee/zest/*': [join(distDir, 'elements', '*.d.ts')]
		}
	}

	const normalizedVirtual = new Map<string, string>()
	for (const [name, content] of Object.entries(files)) {
		normalizedVirtual.set(name.replace(/\\/g, '/'), content)
	}

	const defaultHost = ts.createCompilerHost(options)
	const host: ts.CompilerHost = {
		...defaultHost,
		fileExists: (fileName) => normalizedVirtual.has(fileName.replace(/\\/g, '/')) || defaultHost.fileExists(fileName),
		readFile: (fileName) => normalizedVirtual.get(fileName.replace(/\\/g, '/')) ?? defaultHost.readFile(fileName),
		getSourceFile: (fileName, languageVersion, onError) => {
			const virtual = normalizedVirtual.get(fileName.replace(/\\/g, '/'))
			if (virtual !== undefined) {
				const kind = fileName.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
				return ts.createSourceFile(fileName, virtual, languageVersion, true, kind)
			}
			return defaultHost.getSourceFile(fileName, languageVersion, onError)
		}
	}

	const program = ts.createProgram(Object.keys(files), options, host)
	const byFile = new Map<string, string[]>()
	for (const diagnostic of ts.getPreEmitDiagnostics(program)) {
		const fileKey = (diagnostic.file?.fileName ?? '<global>').replace(/\\/g, '/')
		const list = byFile.get(fileKey) ?? []
		list.push(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
		byFile.set(fileKey, list)
	}
	return byFile
}

describe('Phase 2B framework DX & zero-Atomico public declarations', () => {
	it('ships zero runtime dependencies and strips atomico from every public .d.ts', () => {
		const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
		expect(pkg.dependencies).toBeUndefined()
		expect(pkg.devDependencies.atomico).toBeTruthy()
		expect(pkg.peerDependencies?.react).toBeTruthy()
		expect(pkg.peerDependenciesMeta?.react?.optional).toBe(true)

		expect(existsSync(join(distDir, 'components'))).toBe(false)
		expect(existsSync(join(distDir, 'shared'))).toBe(false)

		const dtsFiles = collectDtsFiles(distDir)
		expect(dtsFiles.length).toBeGreaterThan(100)
		for (const file of dtsFiles) {
			const content = readFileSync(file, 'utf8')
			expect(content, `${file} should not reference atomico`).not.toMatch(/atomico/i)
		}
	})

	it('generates SSR-safe, tree-shakeable React wrappers in dist/react.js for every public element', () => {
		const manifest = JSON.parse(readFileSync(join(root, 'custom-elements.json'), 'utf8'))
		const declarations = manifest.modules
			.flatMap((m: { declarations?: Array<{ customElement?: boolean; name: string; tagName: string }> }) => m.declarations ?? [])
			.filter((d: { customElement?: boolean }) => d.customElement)

		const reactJs = readFileSync(join(distDir, 'react.js'), 'utf8')
		expect(reactJs.startsWith('// @ts-self-types="./react.d.ts"')).toBe(true)
		expect(reactJs).not.toMatch(/^import\s+['"]\.\/(?:zest|elements\/)/m)

		for (const decl of declarations) {
			expect(reactJs).toContain(`export const ${decl.name} = /*#__PURE__*/ createZestReactComponent(`)
			expect(reactJs).toContain(`() => import('./elements/${decl.tagName}.js')`)
		}
	})

	it(
		'typechecks root, subpath, React, Vue, and Svelte declarations with skipLibCheck: false and rejects invalid props',
		() => {
			const indexGood = join(root, '__v_index_good.ts').replace(/\\/g, '/')
			const reactGood = join(root, '__v_react_good.ts').replace(/\\/g, '/')
			const reactBad = join(root, '__v_react_bad.ts').replace(/\\/g, '/')
			const vueGood = join(root, '__v_vue_good.ts').replace(/\\/g, '/')
			const vueBad = join(root, '__v_vue_bad.ts').replace(/\\/g, '/')
			const svelteGood = join(root, '__v_svelte_good.ts').replace(/\\/g, '/')
			const svelteBad = join(root, '__v_svelte_bad.ts').replace(/\\/g, '/')

			const diagnostics = compileVirtualProgram({
				[indexGood]: `
					import {
						ZButton,
						ZInput,
						ZTable,
						ZToaster,
						toaster,
						setLocale,
						toggleTheme,
						registerLanguage,
						type ZButtonElement,
						type ZInputElement,
						type ZSliderElement,
						type ZImageCropperElement,
						type TableColumnT,
						type TableRowT,
						type ToastOptionsT
					} from '@tasteee/zest'
					import { ZSelect, type NestedOptionT } from '@tasteee/zest/z-select'
					import { ZMenu, type MenuRowT } from '@tasteee/zest/z-menu'

					const btn: ZButtonElement = new ZButton()
					btn.kind = 'solid'
					btn.isLoading = true

					const input: ZInputElement = new ZInput()
					const valid: boolean = input.checkValidity()
					input.setCustomValidity('Required')

					const slider = null as unknown as ZSliderElement
					slider?.reset()

					const cropper = null as unknown as ZImageCropperElement
					const crop = cropper?.getCrop()

					const cols: TableColumnT[] = [{ key: 'name', label: 'Name', align: 'start' }]
					const rows: TableRowT[] = [{ id: 1, name: 'Ada' }]
					const opts: NestedOptionT[] = [{ value: 'a', label: 'A' }]
					const menuRows: MenuRowT[] = [{ value: 'copy', label: 'Copy' }]
					const toastOpts: ToastOptionsT = { title: 'Saved', tone: 'success' }

					void [ZTable, ZToaster, ZSelect, ZMenu, toaster, setLocale, toggleTheme, registerLanguage, valid, crop, cols, rows, opts, menuRows, toastOpts]
				`,
				[reactGood]: `
					import type {
						ZButtonProps,
						ZSelectProps,
						ZTableProps,
						ZSwitchProps,
						ZInputElement,
						TableColumnT,
						NestedOptionT
					} from '@tasteee/zest/react'
					import { ZButton, ZSelect, ZTable, ZSwitch } from '@tasteee/zest/react'

					const btnProps: ZButtonProps = { kind: 'solid', tone: 'primary', size: 'md', isLoading: true }
					const selectProps: ZSelectProps = {
						value: 'a',
						options: [{ value: 'a', label: 'A' }] satisfies NestedOptionT[],
						onChange: (event) => {
							const v: string = event.detail.value
							void v
						}
					}
					const tableProps: ZTableProps = {
						columns: [{ key: 'name', label: 'Name' }] satisfies TableColumnT[],
						rows: [{ id: 1, name: 'Ada' }],
						isClickable: true,
						onRowClick: (event) => {
							const idx: number = event.detail.index
							void idx
						}
					}
					const switchProps: ZSwitchProps = {
						label: 'Dark mode',
						isChecked: true,
						onChange: (event) => {
							const checked: boolean = event.detail.checked
							void checked
						}
					}
					const el = null as unknown as ZInputElement
					void [ZButton, ZSelect, ZTable, ZSwitch, btnProps, selectProps, tableProps, switchProps, el?.checkValidity]
				`,
				[reactBad]: `
					import type { ZButtonProps, ZSwitchProps } from '@tasteee/zest/react'
					const badBtn: ZButtonProps = { kind: 'huge' }
					const badSwitch: ZSwitchProps = { tone: 'purple' }
					void [badBtn, badSwitch]
				`,
				[vueGood]: `
					import type { ZButtonVueProps, ZSelectVueProps, ZTableVueProps, ZSwitchVueProps } from '@tasteee/zest/vue'

					const btn: ZButtonVueProps = { kind: 'solid', tone: 'secondary', 'is-loading': '', isDisabled: false }
					const sel: ZSelectVueProps = {
						value: 'a',
						options: [{ value: 'a', label: 'A' }],
						onChange: (event) => {
							const v: string = event.detail.value
							void v
						}
					}
					const tbl: ZTableVueProps = {
						columns: [{ key: 'name', label: 'Name' }],
						rows: [{ name: 'Ada' }],
						'is-striped': true,
						onRowclick: (event) => {
							const idx: number = event.detail.index
							void idx
						}
					}
					const sw: ZSwitchVueProps = {
						label: 'Dark mode',
						onChange: (event) => {
							const checked: boolean = event.detail.checked
							void checked
						}
					}
					void [btn, sel, tbl, sw]
				`,
				[vueBad]: `
					import type { ZButtonVueProps, ZSwitchVueProps } from '@tasteee/zest/vue'
					const badBtn: ZButtonVueProps = { kind: 'huge' }
					const badSwitch: ZSwitchVueProps = { tone: 'purple' }
					void [badBtn, badSwitch]
				`,
				[svelteGood]: `
					import type { ZButtonSvelteProps, ZSelectSvelteProps, ZTableSvelteProps, ZSwitchSvelteProps } from '@tasteee/zest/svelte'

					const btn: ZButtonSvelteProps = { kind: 'outline', tone: 'primary', 'is-loading': '', isDisabled: false }
					const sel: ZSelectSvelteProps = {
						value: 'a',
						options: [{ value: 'a', label: 'A' }],
						onchange: (event) => {
							const v: string = event.detail.value
							void v
						}
					}
					const tbl: ZTableSvelteProps = {
						columns: [{ key: 'name', label: 'Name' }],
						rows: [{ name: 'Ada' }],
						onrowclick: (event) => {
							const idx: number = event.detail.index
							void idx
						}
					}
					const sw: ZSwitchSvelteProps = {
						label: 'Dark mode',
						'on:change': (event) => {
							const checked: boolean = event.detail.checked
							void checked
						}
					}
					void [btn, sel, tbl, sw]
				`,
				[svelteBad]: `
					import type { ZButtonSvelteProps, ZSwitchSvelteProps } from '@tasteee/zest/svelte'
					const badBtn: ZButtonSvelteProps = { kind: 'huge' }
					const badSwitch: ZSwitchSvelteProps = { tone: 'purple' }
					void [badBtn, badSwitch]
				`
			})

			// Zero errors in any dist/*.d.ts or positive test files
			const badFiles = new Set([reactBad, vueBad, svelteBad])
			for (const [file, errors] of diagnostics.entries()) {
				if (badFiles.has(file)) continue
				expect(errors, `unexpected TS errors in ${file}`).toEqual([])
			}

			// Every negative file must catch both invalid literals
			for (const file of badFiles) {
				const errors = diagnostics.get(file) ?? []
				expect(errors.some((m) => m.includes('"huge"')), `${file} must reject kind="huge"`).toBe(true)
				expect(errors.some((m) => m.includes('"purple"')), `${file} must reject tone="purple"`).toBe(true)
			}
		},
		30_000
	)
})
