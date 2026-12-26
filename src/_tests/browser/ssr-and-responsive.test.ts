import { afterEach, describe, expect, it } from 'vitest'
import { page } from 'vitest/browser'
import { mount } from './form-helpers'
import { renderDeclarativeShadowDom } from '../../ssr'

const waitFrames = async (count = 3) => {
	for (let i = 0; i < count; i += 1) {
		await new Promise((resolve) => requestAnimationFrame(resolve))
	}
}

describe('DSD hydration & responsive app-shell navigation', () => {
	afterEach(async () => {
		await page.viewport(1280, 800)
	})

	it('hydrates a Declarative Shadow DOM z-button cleanly with zero duplicate placeholders', async () => {
		const html = renderDeclarativeShadowDom('z-button', { kind: 'solid', tone: 'primary' }, 'Save')
		const host = document.createElement('div')
		// setHTMLUnsafe parses <template shadowrootmode="open"> into a live shadow root
		host.setHTMLUnsafe(html)
		document.body.appendChild(host)
		await waitFrames(4)

		const button = host.querySelector('z-button') as HTMLElement
		expect(button).toBeTruthy()
		expect(button.shadowRoot).toBeTruthy()
		// defineElement stripped SSR placeholders before Atomico rendered the live <button>
		expect(button.shadowRoot!.querySelectorAll('[data-zest-dsd]').length).toBe(0)
		expect(button.shadowRoot!.querySelector('button')).toBeTruthy()

		host.remove()
	})

	it('z-chassis collapses rail into an accessible drawer below collapse-below and restores on wide container', async () => {
		const wrapper = await mount(`
			<div id="box" style="width: 420px; height: 420px;">
				<z-chassis collapse-below="medium" rail-width="14rem">
					<div slot="sidebar"><a href="#home">Home</a></div>
					<p>Main view</p>
				</z-chassis>
			</div>
		`)
		await waitFrames(4)

		const box = wrapper.querySelector('#box') as HTMLDivElement
		const chassis = wrapper.querySelector('z-chassis') as HTMLElement & { isDrawerOpen?: boolean }
		const toggles: boolean[] = []
		chassis.addEventListener('toggle', (e) => toggles.push((e as unknown as CustomEvent<{ isOpen: boolean }>).detail.isOpen))

		const base = chassis.shadowRoot!.querySelector('.base')!
		expect(base.classList.contains('is-compact')).toBe(true)

		const trigger = chassis.shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!
		expect(trigger.getAttribute('aria-expanded')).toBe('false')

		trigger.click()
		await waitFrames(3)
		expect(chassis.hasAttribute('is-drawer-open')).toBe(true)
		expect(toggles).toEqual([true])
		expect(chassis.shadowRoot!.querySelector('[part~="panel"]')?.getAttribute('role')).toBe('dialog')

		// Escape closes the drawer and restores focus to the toggle trigger
		document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
		await waitFrames(3)
		expect(chassis.hasAttribute('is-drawer-open')).toBe(false)
		expect(toggles).toEqual([true, false])
		expect(chassis.shadowRoot!.activeElement).toBe(trigger)

		// Widening container exits compact mode cleanly
		box.style.width = '900px'
		await waitFrames(5)
		expect(base.classList.contains('is-compact')).toBe(false)

		wrapper.remove()
	})

	it('z-sidebar adapts to narrow viewport in both drawer mode and rail mode', async () => {
		await page.viewport(480, 800)

		const wrapper = await mount(`
			<z-sidebar id="drawer-sb" collapse-below="medium"></z-sidebar>
			<z-sidebar id="rail-sb" collapse-below="medium" collapse-mode="rail"></z-sidebar>
		`)
		const drawerSb = wrapper.querySelector('#drawer-sb') as HTMLElement & { items: unknown[]; isCollapsed?: boolean }
		const railSb = wrapper.querySelector('#rail-sb') as HTMLElement & { items: unknown[]; isCollapsed?: boolean }
		const navItems = [{ value: 'inbox', label: 'Inbox' }, { value: 'settings', label: 'Settings' }]
		drawerSb.items = navItems
		railSb.items = navItems
		await waitFrames(4)

		// Rail mode shrinks to icon rail WITHOUT mutating consumer isCollapsed prop (Rule 1)
		expect(railSb.dataset.compactMode).toBe('rail')
		expect(railSb.hasAttribute('is-collapsed')).toBe(false)
		expect(railSb.shadowRoot!.querySelector('.base')?.classList.contains('is-rail')).toBe(true)

		// Drawer mode exposes trigger, opens modal drawer, and closes on item selection
		expect(drawerSb.dataset.compactMode).toBe('drawer')
		const selected: string[] = []
		drawerSb.addEventListener('select', (e) => selected.push((e as CustomEvent<{ value: string }>).detail.value))

		const trigger = drawerSb.shadowRoot!.querySelector<HTMLButtonElement>('.mobile-trigger')!
		trigger.click()
		await waitFrames(3)
		expect(drawerSb.hasAttribute('is-drawer-open')).toBe(true)

		const option = drawerSb.shadowRoot!.querySelector<HTMLButtonElement>('[part="option"]')!
		option.click()
		await waitFrames(3)
		expect(selected).toEqual(['inbox'])
		expect(drawerSb.hasAttribute('is-drawer-open')).toBe(false)

		wrapper.remove()
	})

	it('z-sidebar centers the active link when a hidden list is shown', async () => {
		const wrapper = await mount(`<div id="panel" style="display: none; height: 300px"><z-sidebar id="hidden-sb"></z-sidebar></div>`)
		const panel = wrapper.querySelector('#panel') as HTMLElement
		const sidebar = wrapper.querySelector('#hidden-sb') as HTMLElement & { items: unknown[]; value: string }
		sidebar.items = Array.from({ length: 60 }, (_, index) => ({ value: `page-${index}`, label: `Page ${index}` }))
		sidebar.value = 'page-50'
		await waitFrames(4)

		panel.style.display = 'block'
		await waitFrames(4)

		const nav = sidebar.shadowRoot!.querySelector('nav')!
		const active = sidebar.shadowRoot!.querySelector('.is-active')!
		const bounds = nav.getBoundingClientRect()
		const rect = active.getBoundingClientRect()
		expect(nav.scrollTop).toBeGreaterThan(0)
		expect(rect.top).toBeGreaterThanOrEqual(bounds.top)
		expect(rect.bottom).toBeLessThanOrEqual(bounds.bottom)

		wrapper.remove()
	})

	it('z-nav-menu collapses into a mobile menu drawer below collapse-below and selects nested items', async () => {
		await page.viewport(480, 800)

		const wrapper = await mount(`<z-nav-menu collapse-below="medium" aria-label="Primary"></z-nav-menu>`)
		const nav = wrapper.querySelector('z-nav-menu') as HTMLElement & { items: unknown[] }
		nav.items = [
			{ value: 'home', label: 'Home' },
			{
				value: 'products',
				label: 'Products',
				children: [{ value: 'analytics', label: 'Analytics', description: 'Realtime charts' }]
			}
		]
		await waitFrames(4)

		const selected: string[] = []
		nav.addEventListener('select', (e) => selected.push((e as CustomEvent<{ value: string }>).detail.value))

		const trigger = nav.shadowRoot!.querySelector<HTMLButtonElement>('.mobile-trigger')!
		expect(trigger).toBeTruthy()
		trigger.click()
		await waitFrames(3)
		expect(nav.hasAttribute('is-drawer-open')).toBe(true)

		// Expand the Products group inside the mobile drawer and select Analytics
		const groupTrigger = Array.from(nav.shadowRoot!.querySelectorAll<HTMLButtonElement>('.mobile-drawer button')).find(
			(btn) => btn.textContent?.includes('Products')
		)!
		groupTrigger.click()
		await waitFrames(3)

		const childOption = Array.from(nav.shadowRoot!.querySelectorAll<HTMLButtonElement>('.mobile-drawer .child')).find(
			(btn) => btn.textContent?.includes('Analytics')
		)!
		childOption.click()
		await waitFrames(3)

		expect(selected).toEqual(['analytics'])
		expect(nav.hasAttribute('is-drawer-open')).toBe(false)

		wrapper.remove()
	})
})
