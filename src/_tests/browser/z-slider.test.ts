import { describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import { innerOf, mount, settle } from './form-helpers'

type HostT = HTMLElement & Record<string, any>

const thumbPoint = (host: HTMLElement) => {
	const input = innerOf<HTMLInputElement>(host, 'input')
	const box = input.getBoundingClientRect()
	return { box, input }
}

// Double click at a horizontal fraction of the input, vertically centred.
const doubleClickAt = async (host: HTMLElement, fraction: number) => {
	const { box, input } = thumbPoint(host)
	const x = 8 + (box.width - 16) * fraction
	await userEvent.dblClick(input, { position: { x, y: box.height / 2 } })
}

const events = (host: HTMLElement, name: string) => {
	const seen: number[] = []
	host.addEventListener(name, (event) => seen.push((event as CustomEvent).detail.value))
	return seen
}

describe('<z-slider can-reset>', () => {
	it('double clicking the thumb restores the starting value and announces it', async () => {
		const wrapper = await mount('<z-slider can-reset aria-label="Volume" min="0" max="100" value="30"></z-slider>')
		const host = wrapper.querySelector<HostT>('z-slider')!
		host.value = 80
		await settle(wrapper)
		const inputs = events(host, 'input')
		const changes = events(host, 'change')
		await doubleClickAt(host, 0.8)
		await settle(wrapper)
		expect(host.value).toBe(30)
		expect(inputs).toEqual([30])
		expect(changes).toEqual([30])
	})

	it('exposes a public reset() method a z-field end-slot button can invoke', async () => {
		const wrapper = await mount(
			'<z-field label="Volume"><button slot="end" id="reset-btn" type="button">Reset</button><z-slider min="0" max="100" value="30"></z-slider></z-field>'
		)
		const host = wrapper.querySelector<HostT>('z-slider')!
		const button = wrapper.querySelector<HTMLButtonElement>('#reset-btn')!
		button.addEventListener('click', () => host.reset())
		host.value = 55
		await settle(wrapper)
		const inputs = events(host, 'input')
		const changes = events(host, 'change')
		button.click()
		await settle(wrapper)
		expect(host.value).toBe(30)
		expect(inputs).toEqual([30])
		expect(changes).toEqual([30])
	})

	it('double clicking the empty track does not reset', async () => {
		const wrapper = await mount('<z-slider can-reset aria-label="Volume" min="0" max="100" value="10"></z-slider>')
		const host = wrapper.querySelector<HostT>('z-slider')!
		host.value = 20
		await settle(wrapper)
		await doubleClickAt(host, 1)
		await settle(wrapper)
		expect(host.value).not.toBe(10)
	})

	it('does nothing on thumb double click without can-reset', async () => {
		const wrapper = await mount('<z-slider aria-label="Volume" min="0" max="100" value="30"></z-slider>')
		const host = wrapper.querySelector<HostT>('z-slider')!
		host.value = 80
		await settle(wrapper)
		await doubleClickAt(host, 0.8)
		await settle(wrapper)
		expect(host.value).toBe(80)
	})
})

describe('<z-slider> presentation and z-field label-row composition', () => {
	it('renders the formatted value pill at the inline end of the track row and exposes aria-valuetext', async () => {
		const wrapper = await mount(
			'<z-field label="Brightness"><span slot="center" id="mid">auto</span><z-slider does-show-value value-suffix="%" value="64"></z-slider></z-field>'
		)
		const field = wrapper.querySelector<HostT>('z-field')!
		const host = wrapper.querySelector<HostT>('z-slider')!
		await settle(wrapper)

		expect(innerOf(host, '.value').textContent).toContain('64%')
		expect(innerOf(host, 'input').getAttribute('aria-valuetext')).toBe('64%')
		expect(innerOf(host, 'input').getAttribute('aria-label')).toBe('Brightness')
		const trackBox = innerOf(host, 'input').getBoundingClientRect()
		const valueBox = innerOf(host, '.value').getBoundingClientRect()
		expect(trackBox.right).toBeLessThanOrEqual(valueBox.left + 1)
		const label = innerOf(field, '.label').getBoundingClientRect()
		const centerExtra = field.querySelector('#mid')!.getBoundingClientRect()
		expect(label.right).toBeLessThanOrEqual(centerExtra.left + 1)
		expect(centerExtra.height).toBeGreaterThan(0)
	})

	it('renders a custom value slot in place of the default value pill', async () => {
		const wrapper = await mount(
			'<z-slider aria-label="Gain" min="-12" max="12" value="3"><span slot="value" id="custom-val">+3 dB</span></z-slider>'
		)
		const host = wrapper.querySelector<HostT>('z-slider')!
		await settle(wrapper)

		expect(innerOf<HTMLElement>(host, '.value').hidden).toBe(false)
		expect(host.querySelector('#custom-val')!.getBoundingClientRect().width).toBeGreaterThan(0)
	})
})
