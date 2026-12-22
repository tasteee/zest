import { afterEach, describe, expect, it } from 'vitest'
import '../../components/z-box'
import '../../components/z-row'
import '../../components/z-column'
import '../../components/z-grid'
import { waitForRender } from '../test-helpers'

const tags = ['z-box', 'z-row', 'z-column', 'z-grid'] as const

describe('layout primitives visibility (is-hidden and hidden)', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	for (const tag of tags) {
		it(`${tag} hides with is-hidden (even when is-inline is set) and native hidden`, async () => {
			document.body.innerHTML = `
				<${tag} id="visible">Visible</${tag}>
				<${tag} id="by-prop" is-hidden>Hidden</${tag}>
				<${tag} id="by-prop-inline" is-inline is-hidden>Hidden inline</${tag}>
				<${tag} id="by-native" hidden>Native hidden</${tag}>
			`
			await waitForRender()

			const visible = document.querySelector('#visible') as HTMLElement
			const byProp = document.querySelector('#by-prop') as HTMLElement & { isHidden?: boolean }
			const byPropInline = document.querySelector('#by-prop-inline') as HTMLElement
			const byNative = document.querySelector('#by-native') as HTMLElement

			expect(getComputedStyle(visible).display).not.toBe('none')
			expect(getComputedStyle(byProp).display).toBe('none')
			expect(getComputedStyle(byPropInline).display).toBe('none')
			expect(getComputedStyle(byNative).display).toBe('none')

			visible.setAttribute('is-hidden', '')
			await waitForRender()
			expect(getComputedStyle(visible).display).toBe('none')

			byProp.isHidden = false
			await waitForRender()
			expect(byProp.hasAttribute('is-hidden')).toBe(false)
			expect(getComputedStyle(byProp).display).not.toBe('none')
		})
	}
})
