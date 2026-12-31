import type { ComponentType } from 'react'
import type { SidebarEntryT } from '@tasteee/zest'
import { ELEMENT_DOCS } from '@app/docs/components/manifest'
import { Introduction } from '@app/docs/setup/Introduction'
import { Installation } from '@app/docs/setup/Installation'
import { UsageHtml, UsageReact, UsageSolid, UsageSvelte, UsageVue } from '@app/docs/setup/Usage'
import { Theming } from '@app/docs/setup/Theming'
import { ServerRendering } from '@app/docs/setup/ServerRendering'
import { TypeScriptSetup } from '@app/docs/setup/TypeScriptSetup'
import { Rules } from '@app/docs/design-system/Rules'
import { Color } from '@app/docs/design-system/Color'
import { Typography } from '@app/docs/Typography'
import { Spacing } from '@app/docs/design-system/Spacing'
import { Layout } from '@app/docs/Layout'
import { Motion } from '@app/docs/design-system/Motion'
import { Accessibility } from '@app/docs/design-system/Accessibility'
import { Patterns } from '@app/docs/design-system/Patterns'
import { BLOCK_CATEGORIES, getBlocksByCategory } from '@app/blocks/catalog'

/*
 * The docs information architecture, one source for the top bar, every
 * section's sidebar, the routes, and ⌘K search.
 *
 *   Guide        get Zest running and wire it into your stack
 *   Foundations  the design language underneath: tokens, rules, motion
 *   Elements     every z element: demos, code, API
 *   Blocks       recipes composing elements into real interfaces
 */

export type DocPageT = { slug: string; label: string; Component: ComponentType; keywords?: string }
export type DocGroupT = { label: string; items: Array<DocPageT | DocGroupT> }
export type SectionIdT = 'guide' | 'foundations' | 'elements' | 'blocks'
export type SectionT = {
	id: SectionIdT
	label: string
	blurb: string
	/** Optional standalone top-level route (e.g. /blocks outside /docs). */
	href?: string
	// Sections with a landing page list it first in the sidebar.
	overviewLabel?: string
	// Sections with many pages can offer an A–Z list beside the groups.
	isSortable?: boolean
	nav: Array<DocPageT | DocGroupT>
}

export const isGroup = (entry: DocPageT | DocGroupT): entry is DocGroupT => 'items' in entry

// Child elements are documented on their parent's page, not their own.
export const ELEMENT_PART_PARENTS: Record<string, string> = {
	'z-command-item': 'z-command',
	'z-menu-item': 'z-menu',
	'z-menu-label': 'z-menu',
	'z-menu-separator': 'z-menu',
	'z-tab': 'z-tabs',
	'z-toggle-button-group-item': 'z-toggle-button-group',
	'z-bento-item': 'z-bento-grid',
	'z-dock-item': 'z-dock',
	'z-list-row': 'z-list',
	'z-toolbar-group': 'z-toolbar',
	'z-table-head': 'z-table',
	'z-table-row': 'z-table',
	'z-table-cell': 'z-table',
	'z-step': 'z-stepper',
	'z-timeline-item': 'z-timeline',
	'z-option': 'z-select',
	'z-option-group': 'z-select',
	'z-breadcrumb-item': 'z-breadcrumbs',
	'z-sidebar-group': 'z-sidebar',
	'z-sidebar-item': 'z-sidebar',
	'z-nav-item': 'z-nav-menu',
	'z-tree-item': 'z-tree',
	'z-panel': 'z-resizable-panels',
	'z-panel-handle': 'z-resizable-panels'
}

// Every page in the Elements section is a z element, so the "z-" prefix is
// noise in the nav. The URL and the search keywords keep it.
const getElementLabel = (slug: string): string => slug.replace(/^z-/, '')

const element = (slug: string): DocPageT => {
	const Component = ELEMENT_DOCS[slug]
	if (!Component) throw new Error(`docs nav: no element doc for ${slug}`)
	return { slug, label: getElementLabel(slug), Component, keywords: slug }
}

const elements = (...slugs: string[]) => slugs.map(element)

const GUIDE: SectionT = {
	id: 'guide',
	label: 'Guide',
	blurb: 'Installation, framework setup and theming.',
	nav: [
		{
			label: 'Getting started',
			items: [
				{ slug: 'introduction', label: 'Introduction', Component: Introduction },
				{ slug: 'installation', label: 'Installation', Component: Installation, keywords: 'npm pnpm cdn install' }
			]
		},
		{
			label: 'Usage',
			items: [
				{ slug: 'html', label: 'Plain HTML', Component: UsageHtml, keywords: 'attributes properties events' },
				{ slug: 'react', label: 'React', Component: UsageReact, keywords: 'jsx props' },
				{ slug: 'svelte', label: 'Svelte', Component: UsageSvelte },
				{ slug: 'vue', label: 'Vue', Component: UsageVue, keywords: 'vue3 custom elements iscustomelement' },
				{ slug: 'solid', label: 'Solid', Component: UsageSolid, keywords: 'solidjs prop solid2' }
			]
		},
		{
			label: 'Configuration',
			items: [
				{ slug: 'theming', label: 'Theming', Component: Theming, keywords: 'tokens css variables accent tailwind presets' },
				{ slug: 'ssr', label: 'Server rendering', Component: ServerRendering, keywords: 'ssr declarative shadow dom hydration' },
				{ slug: 'typescript', label: 'TypeScript', Component: TypeScriptSetup, keywords: 'types jsx intrinsic elements' }
			]
		}
	]
}

const FOUNDATIONS: SectionT = {
	id: 'foundations',
	label: 'Foundations',
	blurb: 'Design tokens and interaction patterns.',
	nav: [
		{
			label: 'Design language',
			items: [
				{ slug: 'principles', label: 'Principles', Component: Rules, keywords: 'rules design' },
				{ slug: 'color', label: 'Color', Component: Color, keywords: 'palette tokens accent' },
				{ slug: 'typography', label: 'Typography', Component: Typography, keywords: 'type scale fonts' },
				{ slug: 'spacing', label: 'Spacing', Component: Spacing, keywords: 'space radius' },
				{ slug: 'layout', label: 'Layout', Component: Layout, keywords: 'box row column grid' },
				{ slug: 'motion', label: 'Motion', Component: Motion, keywords: 'animation duration easing transition' }
			]
		},
		{
			label: 'Practice',
			items: [
				{ slug: 'accessibility', label: 'Accessibility', Component: Accessibility, keywords: 'a11y keyboard focus' },
				{ slug: 'patterns', label: 'Patterns', Component: Patterns, keywords: 'trigger slot composition' }
			]
		}
	]
}

const ELEMENTS: SectionT = {
	id: 'elements',
	label: 'Elements',
	blurb: 'Every z element, with live demos, code, and attributes.',
	overviewLabel: 'All elements',
	isSortable: true,
	nav: [
		{
			label: 'Typography',
			items: elements('z-text', 'z-heading', 'z-subheading', 'z-display', 'z-eyebrow', 'z-label', 'z-inline', 'z-kbd')
		},
		{
			label: 'Layout',
			items: [
				{
					label: 'Primitives',
					items: elements('z-box', 'z-row', 'z-column', 'z-center', 'z-grid', 'z-spacer', 'z-aspect-ratio', 'z-visually-hidden')
				},
				{
					label: 'Structure',
					items: elements(
						'z-container',
						'z-section',
						'z-surface',
						'z-card',
						'z-line',
						'z-separator',
						'z-scroll-area'
					)
				},
				{ label: 'Bento', items: elements('z-bento-grid') },
				{ label: 'Panels', items: elements('z-chassis', 'z-resizable-panels') }
			]
		},
		{
			label: 'Actions',
			items: elements(
				'z-button',
				'z-button-group',
				'z-link',
				'z-toggle-button',
				'z-toggle-button-group',
				'z-swap',
				'z-toolbar',
				'z-theme-switcher'
			)
		},
		{
			label: 'Forms',
			items: [
				{ label: 'Text', items: elements('z-field', 'z-fieldset', 'z-input', 'z-copy-field', 'z-textarea', 'z-number-input', 'z-number-range-input', 'z-input-otp', 'z-tag-input') },
				{ label: 'Date & time', items: elements('z-date-input', 'z-time-input', 'z-datetime-input', 'z-calendar') },
				{
					label: 'Choice',
					items: elements('z-checkbox', 'z-checkbox-group', 'z-switch', 'z-radio', 'z-radio-group', 'z-chip', 'z-chip-group', 'z-rating', 'z-select', 'z-combobox', 'z-filter')
				},
				{ label: 'Range & color', items: elements('z-slider', 'z-range', 'z-color-picker', 'z-color-panel', 'z-color-swatch') },
				{ label: 'Files & images', items: elements('z-dropzone', 'z-image-cropper', 'z-file-attachment', 'z-attachment-chip') }
			]
		},
		{
			label: 'Feedback',
			items: elements('z-alert', 'z-banner', 'z-callout', 'z-toaster', 'z-progress', 'z-meter', 'z-spinner', 'z-skeleton', 'z-status-dot', 'z-empty-state')
		},
		{
			label: 'Overlays',
			items: [
				{ label: 'Floating', items: elements('z-tooltip', 'z-popover', 'z-hover-card') },
				{ label: 'Modal', items: elements('z-dialog', 'z-alert-dialog', 'z-sheet', 'z-drawer') },
				{ label: 'Menus', items: elements('z-menu', 'z-menubar', 'z-context-menu', 'z-command') }
			]
		},
		{
			label: 'Navigation',
			items: elements(
				'z-tabs',
				'z-stepper',
				'z-breadcrumbs',
				'z-pagination',
				'z-nav-menu',
				'z-sidebar',
				'z-dock',
				'z-accordion',
				'z-collapsible'
			)
		},
		{
			label: 'Data display',
			items: [
				{ label: 'Identity', items: elements('z-icon', 'z-badge', 'z-avatar', 'z-avatar-stack', 'z-image', 'z-stat', 'z-relative-time') },
				{
					label: 'Collections',
					items: elements('z-list', 'z-virtual-list', 'z-table', 'z-tree', 'z-timeline', 'z-carousel', 'z-chart')
				},
				{ label: 'Content', items: elements('z-code-block', 'z-terminal', 'z-markdown') }
			]
		},
		{ label: 'Drag & drop', items: elements('z-draggable', 'z-drop-target', 'z-sortable') },
		{ label: 'Effects', items: elements('z-marquee', 'z-pointer-follow') },
	]
}

const BLOCKS_SECTION: SectionT = {
	id: 'blocks',
	label: 'Blocks',
	blurb: 'Recipes that compose elements into real interfaces. Copy, paste, adapt.',
	href: '/blocks',
	overviewLabel: 'All blocks',
	nav: BLOCK_CATEGORIES.map((category) => ({
		slug: `${category.domain}/${category.id}`,
		label: category.title,
		Component: () => null,
		keywords: getBlocksByCategory(category.domain, category.id).map((b) => b.keywords).join(' ')
	}))
}

export const SECTIONS: SectionT[] = [GUIDE, FOUNDATIONS, ELEMENTS, BLOCKS_SECTION]

// Sections renamed in the docs IA pass; old links redirect.
export const LEGACY_SECTION_IDS: Record<string, SectionIdT> = {
	setup: 'guide',
	system: 'foundations'
}

export const sectionById = (id: string): SectionT | undefined => SECTIONS.find((s) => s.id === id)

/** Every page of a section, in nav order. */
export const pagesOf = (section: SectionT): Array<DocPageT & { group: string }> => {
	const out: Array<DocPageT & { group: string }> = []
	const walk = (entries: Array<DocPageT | DocGroupT>, group: string) =>
		entries.forEach((entry) => (isGroup(entry) ? walk(entry.items, group || entry.label) : out.push({ ...entry, group })))
	walk(section.nav, '')
	return out
}

/** Top-level group label for an element slug ("Overlays", "Forms", …). */
export const elementGroupOf = (slug: string): string | undefined => pagesOf(ELEMENTS).find((p) => p.slug === slug)?.group

export type SidebarSortT = 'grouped' | 'alphabetical'

/** z-sidebar `items` for a section: values are "<section>/<slug>" paths. */
export const sidebarItemsOf = (section: SectionT, sortMode: SidebarSortT = 'grouped'): SidebarEntryT[] => {
	const map = (entries: Array<DocPageT | DocGroupT>): SidebarEntryT[] =>
		entries.map((entry) =>
			isGroup(entry)
				? { label: entry.label, items: map(entry.items) }
				: { value: `${section.id}/${entry.slug}`, label: entry.label }
		)
	const getAlphabeticalItems = (): SidebarEntryT[] => {
		const sortedPages = [...pagesOf(section)].sort((a, b) => a.label.localeCompare(b.label))
		return sortedPages.map((page) => ({ value: `${section.id}/${page.slug}`, label: page.label }))
	}
	const isAlphabetical = Boolean(section.isSortable) && sortMode === 'alphabetical'
	const pageItems = isAlphabetical ? getAlphabeticalItems() : map(section.nav)
	const hasOverview = Boolean(section.overviewLabel)
	if (!hasOverview) return pageItems

	// the landing page's value is the bare section id: "elements"
	const overviewItem: SidebarEntryT = { value: section.id, label: section.overviewLabel ?? section.label }
	return [overviewItem, ...pageItems]
}
