import { afterEach, describe, expect, it } from 'vitest'
import '../../components/z-icon'
import { registerIconLibrary, unregisterIconLibrary } from '../../shared/icon-registry'
import { getShadowRoot, waitForRender } from '../test-helpers'

const waitForIconSvg = async (el: HTMLElement) => {
	await waitForRender()
	for (let i = 0; i < 20; i += 1) {
		if (getShadowRoot(el).querySelector('svg')) break
		await new Promise((r) => setTimeout(r, 10))
	}
}

describe('z-icon SVG fill and stroke rendering', () => {
	afterEach(() => {
		unregisterIconLibrary('outline-test')
		document.documentElement.removeAttribute('data-theme')
		document.body.innerHTML = ''
	})

	for (const theme of ['dark', 'light'] as const) {
		it(`renders bare slotted SVGs as tone-following outlines in ${theme} theme`, async () => {
			document.documentElement.setAttribute('data-theme', theme)
			document.body.innerHTML = `
				<z-icon id="bare" size="lg" tone="success" style="--z-icon-stroke-width: 2.5px">
					<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></svg>
				</z-icon>
				<z-icon id="outline" size="lg" tone="primary">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 6 9 17l-5-5"></path></svg>
				</z-icon>
				<z-icon id="filled" size="lg" tone="danger">
					<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8"></circle></svg>
				</z-icon>
			`
			await waitForRender()

			const bare = document.querySelector('#bare') as HTMLElement
			const bareSvg = bare.querySelector('svg') as SVGSVGElement
			const bareColor = getComputedStyle(bare).color
			const bareStyle = getComputedStyle(bareSvg)
			expect(bareStyle.fill).toBe('none')
			expect(bareStyle.stroke).toBe(bareColor)
			expect(bareStyle.strokeLinecap).toBe('round')
			expect(bareStyle.strokeLinejoin).toBe('round')
			expect(bareStyle.strokeWidth).toBe('2.5px')

			const outline = document.querySelector('#outline') as HTMLElement
			const outlineSvg = outline.querySelector('svg') as SVGSVGElement
			const outlineColor = getComputedStyle(outline).color
			const outlineStyle = getComputedStyle(outlineSvg)
			expect(outlineStyle.fill).toBe('none')
			expect(outlineStyle.stroke).toBe(outlineColor)

			const filled = document.querySelector('#filled') as HTMLElement
			const filledSvg = filled.querySelector('svg') as SVGSVGElement
			const filledColor = getComputedStyle(filled).color
			const filledStyle = getComputedStyle(filledSvg)
			expect(filledStyle.fill).toBe(filledColor)
			expect(filledStyle.stroke).toBe('none')
		})

		it(`applies outline defaults only to bare src/library SVGs in ${theme} theme`, async () => {
			document.documentElement.setAttribute('data-theme', theme)
			registerIconLibrary('outline-test', {
				resolver: (name) => {
					if (name === 'bare') return '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></svg>'
					if (name === 'filled') return '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8"></circle></svg>'
					return null
				}
			})

			document.body.innerHTML = `
				<z-icon id="src-bare" tone="warning"></z-icon>
				<z-icon id="lib-bare" library="outline-test" name="bare" tone="primary"></z-icon>
				<z-icon id="lib-filled" library="outline-test" name="filled" tone="danger"></z-icon>
			`
			const srcBare = document.querySelector('#src-bare') as HTMLElement
			srcBare.setAttribute('src', '<svg viewBox="0 0 24 24"><path d="M5 12h14"></path></svg>')
			const libBare = document.querySelector('#lib-bare') as HTMLElement
			const libFilled = document.querySelector('#lib-filled') as HTMLElement

			await Promise.all([waitForIconSvg(srcBare), waitForIconSvg(libBare), waitForIconSvg(libFilled)])

			const srcSvg = getShadowRoot(srcBare).querySelector('svg') as SVGSVGElement
			const srcStyle = getComputedStyle(srcSvg)
			expect(srcStyle.fill).toBe('none')
			expect(srcStyle.stroke).toBe(getComputedStyle(srcBare).color)
			expect(srcStyle.strokeLinecap).toBe('round')
			expect(srcStyle.strokeLinejoin).toBe('round')

			const libBareSvg = getShadowRoot(libBare).querySelector('svg') as SVGSVGElement
			const libBareStyle = getComputedStyle(libBareSvg)
			expect(libBareStyle.fill).toBe('none')
			expect(libBareStyle.stroke).toBe(getComputedStyle(libBare).color)

			const libFilledSvg = getShadowRoot(libFilled).querySelector('svg') as SVGSVGElement
			const libFilledStyle = getComputedStyle(libFilledSvg)
			expect(libFilledStyle.fill).toBe(getComputedStyle(libFilled).color)
			expect(libFilledStyle.stroke).toBe('none')
		})
	}
})
