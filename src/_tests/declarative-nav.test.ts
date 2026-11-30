import { afterEach, describe, expect, it } from 'vitest'
import '../components/z-breadcrumbs'
import '../components/z-breadcrumb-item'
import '../components/z-sidebar'
import '../components/z-sidebar-group'
import '../components/z-sidebar-item'
import '../components/z-nav-menu'
import '../components/z-nav-item'
import '../components/z-tree'
import '../components/z-tree-item'

describe('declarative navigation and SPA router link composition', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('mounts declarative breadcrumbs with SPA links and current item', async () => {
		document.body.innerHTML = `
			<z-breadcrumbs>
				<z-breadcrumb-item><a href="/">Home</a></z-breadcrumb-item>
				<z-breadcrumb-item is-current>Settings</z-breadcrumb-item>
			</z-breadcrumbs>
		`
		const items = document.querySelectorAll('z-breadcrumb-item')
		await Promise.all(Array.from(items).map((el: any) => el.updated))
		expect(items.length).toBe(2)
		expect(items[0].getAttribute('role')).toBe('listitem')
		expect(items[1].hasAttribute('is-current')).toBe(true)
	})

	it('mounts declarative sidebar groups and items with active value', async () => {
		document.body.innerHTML = `
			<z-sidebar value="billing">
				<z-sidebar-group label="Account">
					<z-sidebar-item value="profile" href="/profile">Profile</z-sidebar-item>
					<z-sidebar-item value="billing"><a href="/billing">Billing</a></z-sidebar-item>
				</z-sidebar-group>
			</z-sidebar>
		`
		const sidebar = document.querySelector('z-sidebar') as any
		const items = document.querySelectorAll('z-sidebar-item')
		await sidebar.updated
		await Promise.all(Array.from(items).map((el: any) => el.updated))
		expect(items[1].hasAttribute('data-active')).toBe(true)
		expect(items[0].hasAttribute('data-active')).toBe(false)
	})

	it('mounts declarative nav-menu items and tree items', async () => {
		document.body.innerHTML = `
			<z-nav-menu value="docs">
				<z-nav-item value="docs"><a href="/docs">Docs</a></z-nav-item>
			</z-nav-menu>
			<z-tree aria-label="Workspace">
				<z-tree-item value="src" is-expanded>
					src
					<z-tree-item slot="children" value="index"><a href="/src/index.ts">index.ts</a></z-tree-item>
				</z-tree-item>
			</z-tree>
		`
		const navItem = document.querySelector('z-nav-item') as any
		const treeItem = document.querySelector('z-tree-item') as any
		await navItem.updated
		await treeItem.updated
		expect(navItem.hasAttribute('data-active')).toBe(true)
		expect(treeItem.getAttribute('role')).toBe('treeitem')
	})
})
