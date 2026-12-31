import { beforeEach, describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import '../../tokens.css'
import { innerOf, mount, settle } from './form-helpers'

/*
 * A tooltip is a label, not a surface (Rule 34): the pointer passes through
 * it, leaving the trigger closes it, and Escape always dismisses it.
 */

type TooltipT = HTMLElement & { isHoverable?: boolean }

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const surfaceOf = (host: HTMLElement) => innerOf<HTMLElement>(host, '.surface')
const isShown = (host: HTMLElement) => {
	const surface = surfaceOf(host)
	return surface.matches(':popover-open') && surface.dataset.state !== 'closing'
}
const enter = (host: HTMLElement) => host.dispatchEvent(new PointerEvent('pointerenter'))
const leave = (host: HTMLElement) => host.dispatchEvent(new PointerEvent('pointerleave'))
const centerOf = (element: Element): [number, number] => {
	const box = element.getBoundingClientRect()
	return [box.left + box.width / 2, box.top + box.height / 2]
}

// The warm-up window is shared by every tooltip on the page, so each test
// starts after it has run out.
beforeEach(() => wait(450))

describe('<z-tooltip> and the pointer', () => {
	it('lets the pointer reach an element under the tip, and closes on the way', async () => {
		const wrapper = await mount(`
			<div style="padding: 80px">
				<z-tooltip content="Saves your draft" placement="bottom" open-delay="0"><button type="button">Save</button></z-tooltip>
			</div>
			<button type="button" id="under">Under</button>`)
		const host = wrapper.querySelector<TooltipT>('z-tooltip')!
		const under = wrapper.querySelector<HTMLButtonElement>('#under')!
		let clicks = 0
		under.addEventListener('click', () => { clicks += 1 })

		await userEvent.hover(host.querySelector('button')!)
		await settle(wrapper)
		expect(isShown(host)).toBe(true)

		// Lay the second button exactly under the open tip.
		const surface = surfaceOf(host)
		const box = surface.getBoundingClientRect()
		under.style.cssText = `position: fixed; left: ${box.left}px; top: ${box.top}px; width: ${box.width}px; height: ${box.height}px`
		expect(getComputedStyle(surface).pointerEvents).toBe('none')
		expect(document.elementFromPoint(...centerOf(surface))).toBe(under)

		await userEvent.click(under)
		await settle(wrapper)
		expect(clicks).toBe(1)
		expect(isShown(host)).toBe(false)
	})

	it('lets the pointer through slotted content too', async () => {
		const wrapper = await mount(`
			<z-tooltip content="Save" open-delay="0">
				<button type="button">Save</button>
				<span slot="content">Save <z-kbd>S</z-kbd></span>
			</z-tooltip>`)
		const host = wrapper.querySelector<TooltipT>('z-tooltip')!
		enter(host)
		await settle(wrapper)
		expect(isShown(host)).toBe(true)
		expect(getComputedStyle(host.querySelector('span')!).pointerEvents).toBe('none')
		expect(getComputedStyle(host.querySelector('z-kbd')!).pointerEvents).toBe('none')
	})

	it('opens the next tip at once after a tip that was on screen', async () => {
		const wrapper = await mount(`
			<z-tooltip id="a" content="A" open-delay="0"><button type="button">A</button></z-tooltip>
			<z-tooltip id="b" content="B" open-delay="5000"><button type="button">B</button></z-tooltip>`)
		const first = wrapper.querySelector<TooltipT>('#a')!
		const second = wrapper.querySelector<TooltipT>('#b')!
		enter(first)
		await settle(wrapper)
		expect(isShown(first)).toBe(true)
		leave(first)
		enter(second)
		await settle(wrapper)
		expect(isShown(first)).toBe(false)
		expect(isShown(second)).toBe(true)
	})

	it('keeps the open delay after a trigger whose tip never opened', async () => {
		const wrapper = await mount(`
			<z-tooltip id="a" content="A" open-delay="5000"><button type="button">A</button></z-tooltip>
			<z-tooltip id="b" content="B" open-delay="5000"><button type="button">B</button></z-tooltip>`)
		const first = wrapper.querySelector<TooltipT>('#a')!
		const second = wrapper.querySelector<TooltipT>('#b')!
		enter(first)
		leave(first)
		await wait(150)
		enter(second)
		await settle(wrapper)
		expect(isShown(second)).toBe(false)
	})

	it('Esc dismisses a tip the pointer opened while focus is elsewhere, and leaves the key to the page', async () => {
		const wrapper = await mount(`
			<button type="button" id="elsewhere">Elsewhere</button>
			<z-tooltip content="Help" open-delay="0"><button type="button">Save</button></z-tooltip>`)
		const host = wrapper.querySelector<TooltipT>('z-tooltip')!
		wrapper.querySelector<HTMLElement>('#elsewhere')!.focus()
		enter(host)
		await settle(wrapper)
		expect(isShown(host)).toBe(true)

		let seenByPage: boolean | undefined
		document.addEventListener('keydown', (event) => { seenByPage = event.defaultPrevented }, { once: true })
		await userEvent.keyboard('{Escape}')
		await settle(wrapper)
		expect(isShown(host)).toBe(false)
		expect(seenByPage).toBe(false)
	})

	it('is-hoverable keeps the tip while the pointer crosses the gap and rests on it', async () => {
		const wrapper = await mount('<z-tooltip is-hoverable content="Help" open-delay="0"><button type="button">Save</button></z-tooltip>')
		const host = wrapper.querySelector<TooltipT>('z-tooltip')!
		expect(host.isHoverable).toBe(true)
		enter(host)
		await settle(wrapper)
		expect(getComputedStyle(surfaceOf(host)).pointerEvents).toBe('auto')

		// The pointer leaves the trigger, crosses the gap, and enters the tip,
		// which is inside the host's shadow root: the host is entered again.
		leave(host)
		await wait(50)
		enter(host)
		await wait(450)
		expect(isShown(host)).toBe(true)

		leave(host)
		await wait(450)
		await settle(wrapper)
		expect(isShown(host)).toBe(false)
	})
})
