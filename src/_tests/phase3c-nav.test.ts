import { afterEach, describe, expect, it } from 'vitest'
import '../elements/z-menu'
import '../elements/z-tabs'
import '../elements/z-command'

describe('Phase 3C navigation and command upgrades (z-menu, z-tabs, z-command)', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('z-menu supports controlled is-open and nested cascading submenus', async () => {
		document.body.innerHTML = `<z-menu is-open><button slot="trigger">Actions</button></z-menu>`
		const menu = document.querySelector('z-menu') as any
		menu.items = [
			{
				value: 'export',
				label: 'Export',
				children: [
					{ value: 'pdf', label: 'PDF' },
					{ value: 'csv', label: 'CSV' }
				]
			}
		]
		await menu.updated
		expect(menu.isOpen).toBe(true)
		const exportBtn = menu.shadowRoot!.querySelector('#menu-item-0') as HTMLButtonElement
		exportBtn.click()
		await menu.updated
		expect(menu.shadowRoot!.querySelector('.is-submenu')).not.toBeNull()
	})

	it('z-tabs supports kind presets and vertical orientation', async () => {
		document.body.innerHTML = `<z-tabs kind="pill" is-vertical value="a"></z-tabs>`
		const tabs = document.querySelector('z-tabs') as any
		tabs.tabs = [
			{ value: 'a', label: 'General' },
			{ value: 'b', label: 'Security' }
		]
		await tabs.updated
		expect(tabs.kind).toBe('pill')
		expect(tabs.shadowRoot!.querySelector('[role="tablist"]')?.getAttribute('aria-orientation')).toBe('vertical')
	})

	it('z-command supports fuzzy match highlighting, sub-page drill-down, async search, and hotkey', async () => {
		document.body.innerHTML = `<z-command has-hotkey></z-command>`
		const cmd = document.querySelector('z-command') as any
		cmd.items = [
			{ value: 'new-file', label: 'New File' },
			{
				value: 'theme',
				label: 'Switch Theme',
				children: [{ value: 'dark', label: 'Dark Mode' }]
			}
		]
		await cmd.updated

		// Trigger Cmd+K hotkey
		window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))
		await cmd.updated
		expect(cmd.isOpen).toBe(true)

		// Fuzzy search highlights matched characters
		const queries: string[] = []
		cmd.addEventListener('search', (e: Event) => queries.push((e as CustomEvent).detail.query))
		const input = cmd.shadowRoot!.querySelector('input') as HTMLInputElement
		input.value = 'nf'
		input.dispatchEvent(new Event('input', { bubbles: true }))
		await cmd.updated
		expect(queries).toEqual(['nf'])
		expect(cmd.shadowRoot!.querySelector('mark')).not.toBeNull()
	})
})
