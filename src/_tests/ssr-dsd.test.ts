import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
	ZEST_FOUC_CSS,
	getFoucStyleTag,
	injectDeclarativeShadowDom,
	renderDeclarativeShadowDom
} from '../ssr'

const root = join(import.meta.dirname, '..', '..')

describe('Declarative Shadow DOM SSR helpers & zero-FOUC stylesheet', () => {
	it('ships zero-FOUC ssr.css with :not(:defined) geometry and overlay concealment rules', () => {
		expect(ZEST_FOUC_CSS).toContain(':not(:defined)')
		expect(ZEST_FOUC_CSS).toContain('--control-height-md')
		expect(ZEST_FOUC_CSS).toContain(':not(:has(> template[shadowrootmode]))')
		expect(ZEST_FOUC_CSS).toContain('z-dialog')

		const styleTag = getFoucStyleTag()
		expect(styleTag.startsWith('<style data-zest-ssr>')).toBe(true)
		expect(styleTag.endsWith('</style>')).toBe(true)
	})

	it('renders Declarative Shadow DOM templates for Zest elements with data-zest-dsd markers', () => {
		const buttonHtml = renderDeclarativeShadowDom('z-button', { kind: 'solid', isLoading: true }, 'Save')
		expect(buttonHtml).toContain('<z-button kind="solid" is-loading>')
		expect(buttonHtml).toContain('<template shadowrootmode="open" shadowrootdelegatesfocus>')
		expect(buttonHtml).toContain('data-zest-dsd')
		expect(buttonHtml).toContain('<slot></slot>')
		expect(buttonHtml).toContain('Save</z-button>')

		const inputHtml = renderDeclarativeShadowDom('z-input', { placeholder: 'you@example.com', size: 'sm' })
		expect(inputHtml).toContain('shadowrootdelegatesfocus')
		expect(inputHtml).toContain('you@example.com')

		const dialogHtml = renderDeclarativeShadowDom(
			'z-dialog',
			{ heading: 'Confirm' },
			'<z-button slot="trigger">Open</z-button><p>Body</p>'
		)
		expect(dialogHtml).toContain('<slot name="trigger" data-zest-dsd></slot>')
	})

	it('injects Declarative Shadow DOM into SSR HTML while skipping code/script blocks and existing DSD', () => {
		const input = [
			'<main>',
			'<z-card kind="elevated"><z-button kind="solid">Save</z-button></z-card>',
			'<pre><code><z-button>literal example</z-button></code></pre>',
			'<script>const x = "<z-input></z-input>"</script>',
			'</main>'
		].join('')

		const out = injectDeclarativeShadowDom(input)
		// Card and button inside <main> receive DSD templates
		expect(out).toContain('<z-card kind="elevated"><template shadowrootmode="open">')
		expect(out).toContain('<z-button kind="solid"><template shadowrootmode="open" shadowrootdelegatesfocus>')
		// Raw code/script blocks remain completely untouched
		expect(out).toContain('<pre><code><z-button>literal example</z-button></code></pre>')
		expect(out).toContain('<script>const x = "<z-input></z-input>"</script>')
		// Idempotent: running a second time never double-injects
		expect(injectDeclarativeShadowDom(out)).toBe(out)
	})

	it('builds dist/ssr.js and dist/ssr.d.ts with zero Atomico or DOM global requirements', () => {
		const ssrJsPath = join(root, 'dist', 'ssr.js')
		const ssrDtsPath = join(root, 'dist', 'ssr.d.ts')
		expect(existsSync(ssrJsPath)).toBe(true)
		expect(existsSync(ssrDtsPath)).toBe(true)
		expect(readFileSync(ssrJsPath, 'utf8')).not.toMatch(/atomico/i)
		expect(readFileSync(ssrDtsPath, 'utf8')).not.toMatch(/atomico/i)
	})
})
