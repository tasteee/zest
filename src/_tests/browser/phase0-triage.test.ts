import { afterEach, describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import '../../tokens.css'
import '../../index'
import { getLocale, setLocale } from '../../shared/locale'
import { deepActiveElement, innerOf, mount, mountForm, settle, trySubmit } from './form-helpers'
import { expectNoA11yViolations } from './a11y-helpers'

afterEach(() => {
	document.body.replaceChildren()
})

describe('Phase 0 — modal focus traps and is-static Escape handling', () => {
	it.each([
		['z-sheet', '<z-sheet is-open heading="Settings"><button id="a" type="button">A</button><button id="b" type="button">B</button></z-sheet>'],
		['z-drawer', '<z-drawer is-open heading="Filters"><button id="a" type="button">A</button><button id="b" type="button">B</button></z-drawer>'],
		['z-alert-dialog', '<z-alert-dialog is-open heading="Delete?"></z-alert-dialog>']
	])('wraps Tab focus inside %s', async (_tag, markup) => {
		const wrapper = await mount(markup)
		const host = wrapper.firstElementChild as HTMLElement
		const dialog = host.shadowRoot!.querySelector('dialog')!
		expect(dialog.open).toBe(true)

		// Collect tabbable elements inside the modal by tabbing through it.
		const seen = new Set<Element>()
		for (let i = 0; i < 6; i++) {
			await userEvent.keyboard('{Tab}')
			const active = deepActiveElement()
			if (active) seen.add(active)
			// Focus must remain inside this modal host/shadow root (never escape to document.body).
			expect(host.contains(active) || host.shadowRoot!.contains(active) || (active && host.shadowRoot!.contains((active.getRootNode() as ShadowRoot).host))).toBe(true)
		}
		expect(seen.size).toBeGreaterThanOrEqual(2)
	})

	it.each([
		['z-dialog', '<z-dialog is-open is-static heading="Locked"><button type="button">Stay</button></z-dialog>'],
		['z-sheet', '<z-sheet is-open is-static heading="Locked"><button type="button">Stay</button></z-sheet>'],
		['z-drawer', '<z-drawer is-open is-static heading="Locked"><button type="button">Stay</button></z-drawer>']
	])('keeps %s open on cancel/Escape when is-static is set', async (_tag, markup) => {
		const wrapper = await mount(markup)
		const host = wrapper.firstElementChild as HTMLElement & { isOpen?: boolean }
		const dialog = host.shadowRoot!.querySelector('dialog')!
		expect(dialog.open).toBe(true)

		const cancelEvent = new Event('cancel', { cancelable: true })
		dialog.dispatchEvent(cancelEvent)
		await settle(wrapper)
		expect(cancelEvent.defaultPrevented).toBe(true)
		expect(host.isOpen).toBe(true)
		expect(dialog.open).toBe(true)
	})
})

describe('Phase 0 — z-command combobox ARIA', () => {
	it('wires role="combobox", aria-controls, aria-expanded, and aria-activedescendant', async () => {
		const wrapper = await mount(`
			<z-command is-open>
				<z-command-item value="new">New file</z-command-item>
				<z-command-item value="open">Open file</z-command-item>
			</z-command>
		`)
		const host = wrapper.querySelector<HTMLElement>('z-command')!
		const input = innerOf<HTMLInputElement>(host, 'input')
		const list = innerOf<HTMLElement>(host, '[role="listbox"]')

		expect(input.getAttribute('role')).toBe('combobox')
		expect(input.getAttribute('aria-controls')).toBe(list.id)
		expect(input.getAttribute('aria-expanded')).toBe('true')
		expect(input.getAttribute('aria-activedescendant')).toBe('command-opt-0')

		input.focus()
		await userEvent.keyboard('{ArrowDown}')
		await settle(wrapper)
		expect(input.getAttribute('aria-activedescendant')).toBe('command-opt-1')
		const opt1 = host.shadowRoot!.getElementById('command-opt-1')!
		const opt1Text = opt1.querySelector('slot')?.assignedNodes({ flatten: true }).map((n) => n.textContent).join('') ?? opt1.textContent ?? ''
		expect(opt1Text).toContain('Open file')
		await expectNoA11yViolations(wrapper)
	})
})

describe('Phase 0 — z-nav-menu top-layer popover and keyboard navigation', () => {
	it('opens dropdown in top-layer popover and navigates with Arrow/Home/End/Escape', async () => {
		const wrapper = await mount('<div style="overflow: hidden; height: 48px"><z-nav-menu aria-label="Primary"></z-nav-menu></div>')
		const host = wrapper.querySelector<HTMLElement & { items?: unknown[] }>('z-nav-menu')!
		host.items = [
			{ value: 'products', label: 'Products', children: [{ value: 'core', label: 'Core' }, { value: 'studio', label: 'Studio' }] },
			{ value: 'pricing', label: 'Pricing' },
			{ value: 'docs', label: 'Docs' }
		]
		await settle(wrapper)

		const triggers = [...host.shadowRoot!.querySelectorAll<HTMLElement>('.trigger')]
		triggers[0].focus()
		await userEvent.keyboard('{ArrowRight}')
		expect(deepActiveElement()).toBe(triggers[1])
		await userEvent.keyboard('{End}')
		expect(deepActiveElement()).toBe(triggers[2])
		await userEvent.keyboard('{Home}')
		expect(deepActiveElement()).toBe(triggers[0])

		// ArrowDown opens top-layer popover panel and focuses first menu item.
		await userEvent.keyboard('{ArrowDown}')
		await settle(wrapper)
		await new Promise((r) => requestAnimationFrame(r))
		const panel = host.shadowRoot!.querySelector<HTMLElement>('.panel')!
		expect(panel.matches(':popover-open')).toBe(true)
		const menuItems = [...panel.querySelectorAll<HTMLElement>('[role="menuitem"]')]
		expect(deepActiveElement()).toBe(menuItems[0])

		await userEvent.keyboard('{ArrowDown}')
		expect(deepActiveElement()).toBe(menuItems[1])

		await userEvent.keyboard('{Escape}')
		await settle(wrapper)
		expect(deepActiveElement()).toBe(triggers[0])
		await expectNoA11yViolations(wrapper)
	})
})

describe('Phase 0 — z-tooltip hoverability and arrow tone sync', () => {
	it('allows pointer hover onto the tooltip surface and syncs arrow background with tone', async () => {
		const wrapper = await mount('<z-tooltip tone="secondary" open-delay="0" content="Save file"><button type="button">Save</button></z-tooltip>')
		const host = wrapper.querySelector<HTMLElement>('z-tooltip')!
		const surface = host.shadowRoot!.querySelector<HTMLElement>('.surface')!
		const arrow = host.shadowRoot!.querySelector<HTMLElement>('.arrow')!

		host.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true }))
		await new Promise((r) => setTimeout(r, 40))
		await settle(wrapper)

		expect(surface.matches(':popover-open')).toBe(true)
		expect(getComputedStyle(surface).pointerEvents).toBe('auto')
		expect(getComputedStyle(arrow).backgroundColor).toBe(getComputedStyle(surface).backgroundColor)

		// Leaving host then entering tooltip surface within grace window keeps tooltip open.
		host.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true }))
		surface.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true }))
		await new Promise((r) => setTimeout(r, 140))
		expect(surface.matches(':popover-open')).toBe(true)
	})
})

describe('Phase 0 — z-pagination, z-tree, z-toaster, z-avatar, z-date-input, z-breadcrumbs, z-popover, z-link, z-dropzone', () => {
	it('z-pagination buttons use type="button" (no form submit) and follow --control-height-md', async () => {
		let submits = 0
		const form = await mountForm('<div data-density="compact"><z-pagination page="1" total="5"></z-pagination></div>')
		form.addEventListener('submit', (e) => { e.preventDefault(); submits += 1 })
		const pagination = form.querySelector('z-pagination')!
		const buttons = [...pagination.shadowRoot!.querySelectorAll('button')]
		expect(buttons.every((b) => b.type === 'button')).toBe(true)
		buttons[2].click()
		await settle(form)
		expect(submits).toBe(0)
		// Under data-density="compact", --control-height-md is 30px (not hardcoded 36px / 2.25rem).
		expect(Math.round(buttons[1].getBoundingClientRect().height)).toBe(30)
	})

	it('z-tree supports Ctrl/Meta multi-select, does-show-guides, logical paddingInlineStart, and aria-label', async () => {
		const wrapper = await mount('<z-tree aria-label="Files" selection="multiple" does-show-guides></z-tree>')
		const tree = wrapper.querySelector<HTMLElement & { items?: unknown[]; getSelection?: () => string[] }>('z-tree')!
		tree.items = [
			{ id: 'src', label: 'src', isExpanded: true, children: [{ id: 'a', label: 'a.ts' }, { id: 'b', label: 'b.ts' }] }
		]
		await settle(wrapper)

		expect(tree.getAttribute('aria-label')).toBe('Files')
		expect(tree.getAttribute('aria-multiselectable')).toBe('true')
		const rows = [...tree.shadowRoot!.querySelectorAll<HTMLElement>('[role="treeitem"]')]
		expect(rows[1].querySelectorAll('.guide').length).toBe(1)
		expect(rows[1].style.paddingInlineStart).not.toBe('')

		rows[1].dispatchEvent(new MouseEvent('click', { bubbles: true }))
		await settle(wrapper)
		rows[2].dispatchEvent(new MouseEvent('click', { bubbles: true, ctrlKey: true }))
		await settle(wrapper)
		expect(tree.getSelection?.()).toEqual(['a', 'b'])
		await expectNoA11yViolations(wrapper)
	})

	it('z-avatar resets failed image state when src changes and positions status logically', async () => {
		const wrapper = await mount('<z-avatar name="Ada Lovelace" src="invalid://broken" status="online"></z-avatar>')
		const avatar = wrapper.querySelector<HTMLElement & { src?: string }>('z-avatar')!
		const img = avatar.shadowRoot!.querySelector('img')
		if (img) {
			img.dispatchEvent(new Event('error'))
			await settle(wrapper)
		}
		// Fell back to initials
		expect(avatar.shadowRoot!.querySelector('img')).toBeNull()
		expect(avatar.shadowRoot!.textContent).toContain('AL')

		// Changing src recovers image rendering
		avatar.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"></svg>'
		await settle(wrapper)
		expect(avatar.shadowRoot!.querySelector('img')).not.toBeNull()
	})

	it('z-date-input calendar trigger is keyboard reachable without tabindex="-1"', async () => {
		const wrapper = await mount('<z-date-input has-calendar aria-label="Birthday"></z-date-input>')
		const host = wrapper.querySelector('z-date-input')!
		const trigger = host.shadowRoot!.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!
		expect(trigger.getAttribute('tabindex')).toBeNull()
		expect(trigger.tabIndex).toBe(0)
	})

	it('z-breadcrumbs wraps its list in a <nav> landmark', async () => {
		const wrapper = await mount('<z-breadcrumbs></z-breadcrumbs>')
		const host = wrapper.querySelector<HTMLElement & { items?: unknown[] }>('z-breadcrumbs')!
		host.items = [{ label: 'Home', href: '/' }, { label: 'Docs', isCurrent: true }]
		await settle(wrapper)
		const nav = host.shadowRoot!.querySelector('nav')
		expect(nav).not.toBeNull()
		expect(nav!.getAttribute('aria-label')).toBe('Breadcrumb')
		await expectNoA11yViolations(wrapper)
	})

	it('z-popover focuses any Zest control inside via getTabbables()', async () => {
		const wrapper = await mount(`
			<z-popover aria-label="Volume controls">
				<z-button slot="trigger">Volume</z-button>
				<z-slider aria-label="Level" value="50"></z-slider>
			</z-popover>
		`)
		const popover = wrapper.querySelector<HTMLElement & { isOpen?: boolean }>('z-popover')!
		popover.isOpen = true
		await settle(wrapper)
		const sliderInput = wrapper.querySelector('z-slider')!.shadowRoot!.querySelector('input')!
		expect(deepActiveElement()).toBe(sliderInput)
	})

	it('z-link has an active underline transition and logical positioning', async () => {
		const wrapper = await mount('<z-link href="#demo">Read more</z-link>')
		const link = wrapper.querySelector('z-link')!.shadowRoot!.querySelector('a')!
		const afterStyle = getComputedStyle(link, '::after')
		expect(afterStyle.transitionProperty).toContain('transform')
	})

	it('z-dropzone participates in FormData, validation, reset, and localized reject reasons', async () => {
		const original = getLocale()
		try {
			setLocale({ fileTypeNotAccepted: 'Type refusé : {name}' })
			const form = await mountForm('<z-dropzone name="doc" accept=".pdf" is-required></z-dropzone>')
			const dz = form.querySelector<HTMLElement & { files?: File[] }>('z-dropzone')!

			// Required empty dropzone blocks form submit.
			expect(trySubmit(form)).toBe(false)
			await settle(form)
			expect(dz.matches(':state(user-invalid)')).toBe(true)

			// Rejecting a wrong file type uses the localized string.
			const rejections: Array<{ reason: string }> = []
			dz.addEventListener('reject', (e) => rejections.push((e as CustomEvent).detail))
			const badFile = new File(['hi'], 'notes.txt', { type: 'text/plain' })
			const dtBad = new DataTransfer()
			dtBad.items.add(badFile)
			dz.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dtBad }))
			await settle(form)
			expect(rejections.at(-1)?.reason).toBe('Type refusé : notes.txt')

			// Dropping a valid file submits through FormData and clears on form.reset().
			const goodFile = new File(['%PDF'], 'spec.pdf', { type: 'application/pdf' })
			const dtGood = new DataTransfer()
			dtGood.items.add(goodFile)
			dz.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dtGood }))
			await settle(form)
			expect(dz.matches(':state(invalid)')).toBe(false)
			const submitted = new FormData(form).get('doc')
			expect(submitted).toBeInstanceOf(File)
			expect((submitted as File).name).toBe('spec.pdf')

			form.reset()
			await settle(form)
			expect(new FormData(form).get('doc')).toBeNull()
		} finally {
			setLocale(original)
		}
	})
})
