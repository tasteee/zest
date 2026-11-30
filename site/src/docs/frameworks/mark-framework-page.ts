import type { SidebarEntryT } from '@tasteee/zest'
import type { FrameworkT } from '@app/docs/frameworks/framework-storage'

// Marks the reader's framework in the Guide sidebar: the Usage page whose
// slug matches the chosen framework (guide/react, guide/vue…) gets a badge.

const FRAMEWORK_BADGE = 'Yours'

const markEntry = (entry: SidebarEntryT, frameworkValue: string): SidebarEntryT => {
	if ('items' in entry) return { ...entry, items: markEntries(entry.items, frameworkValue) }
	const isFrameworkPage = entry.value === frameworkValue
	if (!isFrameworkPage) return entry
	return { ...entry, badge: FRAMEWORK_BADGE }
}

const markEntries = (entries: SidebarEntryT[], frameworkValue: string): SidebarEntryT[] => {
	return entries.map((entry) => markEntry(entry, frameworkValue))
}

export const markFrameworkPage = (items: SidebarEntryT[], sectionId: string, framework: FrameworkT): SidebarEntryT[] => {
	const isGuide = sectionId === 'guide'
	if (!isGuide) return items
	const frameworkValue = `guide/${framework}`
	return markEntries(items, frameworkValue)
}
