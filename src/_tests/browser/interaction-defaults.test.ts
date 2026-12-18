import { afterEach, describe, expect, it, vi } from 'vitest'
import '../../tokens.css'
import { mount, settle } from './form-helpers'

afterEach(() => document.body.replaceChildren())

const backdrop = (panel: HTMLDialogElement, startInside = false) => {
	const rect = panel.getBoundingClientRect()
	const outside = { clientX: rect.left - 2, clientY: rect.top + 10, detail: 1 }
	panel.dispatchEvent(new PointerEvent('pointerdown', startInside ? { ...outside, clientX: rect.left + 10 } : outside))
	panel.dispatchEvent(new MouseEvent('click', outside))
}

describe.each(['z-dialog', 'z-sheet', 'z-alert-dialog'])('%s dismissal', (tag) => {
	it('ignores drags, dismisses on a backdrop click and reports close once', async () => {
		const root = await mount(`<${tag} is-open heading="Test"></${tag}>`)
		const host = root.firstElementChild!
		const dialog = host.shadowRoot!.querySelector('dialog')!
		const events: string[] = []
		for (const name of ['cancel', 'confirm', 'close']) host.addEventListener(name, () => events.push(name))
		backdrop(dialog, true)
		await settle()
		expect(dialog.open).toBe(true)
		backdrop(dialog)
		await vi.waitFor(() => expect(events).toContain('close'))
		expect(events).toEqual(tag === 'z-alert-dialog' ? ['cancel', 'close'] : ['close'])
		expect(host.hasAttribute('is-open')).toBe(false)
	})

	it('keeps explicit dismissal available with is-static', async () => {
		const root = await mount(`<${tag} is-open is-static heading="Test"></${tag}>`)
		const shadow = root.firstElementChild!.shadowRoot!
		const dialog = shadow.querySelector('dialog')!
		backdrop(dialog)
		dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
		await settle()
		expect(dialog.open).toBe(true)
		shadow.querySelector<HTMLElement>(tag === 'z-alert-dialog' ? 'z-button' : '[part="close"]')!.click()
		await vi.waitFor(() => expect(dialog.open).toBe(false))
	})
})

it('keeps pending confirmations open and reports application dismissal without cancelling', async () => {
	const root = await mount('<z-alert-dialog is-open is-loading heading="Test"></z-alert-dialog>')
	const host = root.firstElementChild!
	const panel = host.shadowRoot!.querySelector('dialog')!
	const cancel = vi.fn()
	const close = vi.fn()
	host.addEventListener('cancel', cancel)
	host.addEventListener('close', close)
	backdrop(panel)
	await settle()
	expect(panel.open).toBe(true)
	host.removeAttribute('is-open')
	await vi.waitFor(() => expect(close).toHaveBeenCalledTimes(1))
	expect(cancel).not.toHaveBeenCalled()
})

it.each(['ltr', 'rtl'])('handles the wheel only when opted in and able to scroll (%s)', async (dir) => {
	const root = await mount(`<z-scroll-area dir="${dir}" direction="horizontal" style="width:100px">
		<div style="width:500px;height:50px"></div></z-scroll-area>`)
	const host = root.firstElementChild!
	const view = host.shadowRoot!.querySelector<HTMLElement>('[part~="viewport"]')!
	const wheel = (init: WheelEventInit = {}) => {
		const event = new WheelEvent('wheel', { cancelable: true, deltaY: 24, ...init })
		view.dispatchEvent(event)
		return event.defaultPrevented
	}
	expect(wheel()).toBe(false)
	host.setAttribute('is-wheel-horizontal', '')
	await settle()
	expect(wheel({ ctrlKey: true })).toBe(false)
	expect(wheel({ deltaX: 2 })).toBe(false)
	expect(wheel({ shiftKey: true })).toBe(false)
	expect(wheel({ deltaY: -24 })).toBe(false)
	expect(wheel()).toBe(true)
	expect(view.scrollLeft).toBe(dir === 'rtl' ? -24 : 24)
	expect(wheel({ deltaMode: WheelEvent.DOM_DELTA_PAGE, deltaY: 1 })).toBe(true)
	expect(Math.abs(view.scrollLeft)).toBe(124)
	expect(wheel({ deltaY: 900 })).toBe(true)
	expect(wheel()).toBe(false)
	host.setAttribute('direction', 'both')
	await settle()
	expect(wheel({ deltaY: -24 })).toBe(false)
})

it('shows inherited debug outlines without shifting fixed or growing spacers', async () => {
	const root = await mount('<div style="display:flex;width:200px;height:40px"><z-spacer size="4"></z-spacer><z-spacer can-grow></z-spacer></div>')
	const spacers = [...root.querySelectorAll('z-spacer')]
	const boxes = spacers.map(s => s.shadowRoot!.querySelector<HTMLElement>('[part="base"]')!)
	const widths = () => spacers.map(s => s.getBoundingClientRect().width)
	const before = widths()
	expect(boxes.map(b => getComputedStyle(b).opacity)).toEqual(['0', '0'])
	root.style.setProperty('--z-spacer-debug', '1')
	expect(boxes.map(b => getComputedStyle(b).opacity)).toEqual(['1', '1'])
	expect(boxes.map(b => b.offsetWidth)).toEqual(before)
	expect(widths()).toEqual(before)
})
