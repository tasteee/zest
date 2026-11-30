import { createInheritedChannel } from './group-context'

/*
 * Shared inherited-state channels for declarative navigation and tree items:
 *   - z-breadcrumbs / z-breadcrumb-item
 *   - z-sidebar / z-sidebar-group / z-sidebar-item
 *   - z-nav-menu / z-nav-item
 *   - z-tree / z-tree-item
 *
 * Per Rules 1 & 20, the parent container owns selection/open/collapse state
 * and publishes it downward over these channels; child items observe the
 * channel and never have their public props mutated by the parent.
 */

export type BreadcrumbChannelT = {
	inBreadcrumbs: boolean
	navigate?: (value: string, index: number) => void
}

export const BreadcrumbContext = createInheritedChannel<BreadcrumbChannelT>('breadcrumbs', {
	inBreadcrumbs: false
})

export type SidebarChannelT = {
	inSidebar: boolean
	value?: string
	isCollapsed: boolean
	select?: (value: string) => void
}

export const SidebarContext = createInheritedChannel<SidebarChannelT>('sidebar', {
	inSidebar: false,
	value: undefined,
	isCollapsed: false
})

export type NavMenuChannelT = {
	inNavMenu: boolean
	value?: string
	openKey: string | null
	isCompact: boolean
	select?: (value: string) => void
	setOpenKey?: (key: string | null) => void
}

export const NavMenuContext = createInheritedChannel<NavMenuChannelT>('nav-menu', {
	inNavMenu: false,
	value: undefined,
	openKey: null,
	isCompact: false
})

export type TreeChannelT = {
	inTree: boolean
	selectionMode: 'single' | 'multiple' | 'none'
	selectedIdsKey: string
	expandedIdsKey: string
	doesShowGuides: boolean
	toggleExpand?: (id: string) => void
	selectNode?: (id: string, additive: boolean, label: string) => void
	activateNode?: (id: string, label: string) => void
}

export const TreeContext = createInheritedChannel<TreeChannelT>('tree', {
	inTree: false,
	selectionMode: 'single',
	selectedIdsKey: '[]',
	expandedIdsKey: '[]',
	doesShowGuides: false
})

export const hasNavKey = (serialized: string, key: string | undefined): boolean => {
	if (!key || !serialized || serialized === '[]') return false
	try {
		const parsed = JSON.parse(serialized) as unknown
		return Array.isArray(parsed) && parsed.includes(key)
	} catch {
		return false
	}
}

export const hasSlottedLink = (el: HTMLElement): boolean =>
	Boolean(el.querySelector(':scope > a, :scope > z-link'))
