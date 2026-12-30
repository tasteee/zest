import { afterEach, describe, expect, it } from 'vitest'
import '../../tokens.css'
import { mount, settle } from './form-helpers'

/* An intrinsic-label control without a label takes no space for one. */

afterEach(() => {
	document.body.replaceChildren()
})

type HostT = HTMLElement & { label?: string }

const widthOf = (element: Element) => element.getBoundingClientRect().width
const partOf = (host: HTMLElement, part: string) => host.shadowRoot!.querySelector(`[part~="${part}"]`)!

describe.each(['z-switch', 'z-checkbox', 'z-radio'])('<%s> label space', (tag) => {
	it('is exactly as wide as its control without a label', async () => {
		const wrapper = await mount(`<${tag} aria-label="On"> </${tag}>`)
		const host = wrapper.querySelector<HostT>(tag)!
		expect(widthOf(partOf(host, 'base'))).toBe(widthOf(partOf(host, 'control')))
	})

	it.each([
		['the label prop', (host: HostT) => { host.label = 'Snap' }, (host: HostT) => { host.label = undefined }],
		['slotted text', (host: HostT) => { host.append('Snap') }, (host: HostT) => { host.replaceChildren() }]
	])('makes room when %s is added, and gives it back', async (_name, add, remove) => {
		const wrapper = await mount(`<${tag} aria-label="On"></${tag}>`)
		const host = wrapper.querySelector<HostT>(tag)!
		const gapBeforeText = () => partOf(host, 'label').getBoundingClientRect().left - partOf(host, 'control').getBoundingClientRect().right

		add(host)
		await settle()
		await settle()
		expect(gapBeforeText()).toBe(10)

		remove(host)
		await settle()
		await settle()
		expect(widthOf(partOf(host, 'base'))).toBe(widthOf(partOf(host, 'control')))
	})
})

describe('<z-switch> sizes', () => {
	it.each(['xs', 'sm', 'md', 'lg'])('is as tall as a button at %s', async (size) => {
		const wrapper = await mount(`<z-switch size="${size}" aria-label="On"></z-switch><z-button size="${size}">Go</z-button>`)
		const height = (selector: string) => wrapper.querySelector(selector)!.getBoundingClientRect().height
		expect(height('z-switch')).toBe(height('z-button'))
	})

	it('has a smaller track at xs than at sm', async () => {
		const wrapper = await mount(`<z-switch size="xs" aria-label="A"></z-switch><z-switch size="sm" aria-label="B"></z-switch>`)
		const [xs, sm] = [...wrapper.querySelectorAll<HTMLElement>('z-switch')].map((host) => widthOf(partOf(host, 'track')))
		expect(xs).toBe(28)
		expect(sm).toBe(34)
	})
})
