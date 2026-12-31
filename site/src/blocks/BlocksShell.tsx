import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'wouter'
import { ColorPalette } from '@app/docs/ColorPalette'
import { FrameworkSelect } from '@app/docs/frameworks/FrameworkPicker'
import { applyPreset, usePreset, THEME_PRESETS, type PresetIdT } from '@app/docs/preset-storage'
import { STUDIO_CHANGE_EVENT, readStoredStudio, saveStudioState, type StudioDensityT } from '@app/docs/theme-studio-storage'
import { SECTIONS, pagesOf } from '@app/docs/nav'
import {
	ACTIVE_BLOCK_DOMAINS,
	ALL_BLOCKS,
	getBlocksByCategory,
	getCategoriesByDomain,
	getCategoryUrl
} from '@app/blocks/catalog'
import '@app/docs/shell.css'
import '@app/docs/example.css'
import './blocks.css'

const GITHUB_URL = 'https://github.com/tasteee/zest'

const GithubIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<path
			fill="currentColor"
			d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
		/>
	</svg>
)

const SearchIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="11" cy="11" r="7" />
		<line x1="20.5" y1="20.5" x2="16" y2="16" />
	</svg>
)

const MenuIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<line x1="4" y1="8" x2="20" y2="8" />
		<line x1="4" y1="16" x2="20" y2="16" />
	</svg>
)

const BrandOrb = () => (
	<span className="DocsBrandOrb" aria-hidden="true">
		<span className="DocsBrandCore" />
		<span className="DocsBrandSparks">
			<span className="DocsBrandSpark" />
			<span className="DocsBrandSpark" />
			<span className="DocsBrandSpark" />
			<span className="DocsBrandSpark" />
			<span className="DocsBrandSpark" />
		</span>
	</span>
)

const BlocksSidebarNav = ({
	activeDomain,
	activeCategory,
	onNavigate
}: {
	activeDomain?: string
	activeCategory?: string
	onNavigate?: () => void
}) => (
	<nav className="BlocksSideNav" aria-label="Block categories">
		<Link
			href="/blocks"
			className={!activeDomain && !activeCategory ? 'BlocksSideLink is-active' : 'BlocksSideLink'}
			onClick={onNavigate}
		>
			<span>All blocks</span>
			<span className="BlocksSideCount">{ALL_BLOCKS.length}</span>
		</Link>
		{ACTIVE_BLOCK_DOMAINS.map((domain) => {
			const categories = getCategoriesByDomain(domain.id)
			return (
				<div key={domain.id} className="BlocksSideGroup">
					<Link href={`/blocks/${domain.id}`} className="BlocksSideGroupTitle" onClick={onNavigate}>
						{domain.title}
					</Link>
					{categories.map((category) => {
						const count = getBlocksByCategory(category.domain, category.id).length
						const isActive = activeDomain === category.domain && activeCategory === category.id
						return (
							<Link
								key={category.id}
								href={getCategoryUrl(category)}
								className={isActive ? 'BlocksSideLink is-active' : 'BlocksSideLink'}
								aria-current={isActive ? 'page' : undefined}
								onClick={onNavigate}
							>
								<span>{category.title}</span>
								<span className="BlocksSideCount">{count}</span>
							</Link>
						)
					})}
				</div>
			)
		})}
	</nav>
)

type BlocksShellPropsT = {
	children: ReactNode
	hasSidebar?: boolean
	activeDomain?: string
	activeCategory?: string
}

export const BlocksShell = ({ children, hasSidebar = false, activeDomain, activeCategory }: BlocksShellPropsT) => {
	const [, navigate] = useLocation()
	const [isSearchOpen, setIsSearchOpen] = useState(false)
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
	const preset = usePreset()
	const [density, setDensity] = useState<StudioDensityT>(() => readStoredStudio().density)
	const searchRef = useRef<HTMLElement>(null)
	const pageRef = useRef<HTMLDivElement>(null)
	const toolbarRef = useRef<HTMLDivElement>(null)
	const sheetRef = useRef<HTMLElement>(null)

	// The filter bar wraps at some widths; the sidebar and anchors clear its real height.
	useEffect(() => {
		const page = pageRef.current
		const toolbar = toolbarRef.current
		if (!page || !toolbar || typeof ResizeObserver === 'undefined') return
		const observer = new ResizeObserver(() => page.style.setProperty('--blocks-toolbar-h', `${toolbar.offsetHeight}px`))
		observer.observe(toolbar)
		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		const onStudioChange = () => setDensity(readStoredStudio().density)
		window.addEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
		return () => {
			window.removeEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
		}
	}, [])

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault()
				setIsSearchOpen((open) => !open)
			}
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [])

	useEffect(() => {
		const el = searchRef.current
		if (!el) return
		const onSelect = (event: Event) => {
			const val = (event as CustomEvent<{ value?: string }>).detail?.value
			if (!val) return
			setIsSearchOpen(false)
			navigate(val.startsWith('/') ? val : `/docs/${val}`)
		}
		const onClose = () => setIsSearchOpen(false)
		el.addEventListener('select', onSelect)
		el.addEventListener('close', onClose)
		return () => {
			el.removeEventListener('select', onSelect)
			el.removeEventListener('close', onClose)
		}
	}, [navigate])

	useEffect(() => {
		const el = sheetRef.current
		if (!el) return
		const onClose = () => setIsMenuOpen(false)
		el.addEventListener('close', onClose)
		return () => el.removeEventListener('close', onClose)
	}, [])

	const mainWrapClass = [
		'BlocksMainWrap',
		hasSidebar ? 'has-sidebar' : '',
		hasSidebar && isSidebarCollapsed ? 'is-sidebar-collapsed' : ''
	]
		.filter(Boolean)
		.join(' ')

	return (
		<div className="BlocksPage" ref={pageRef}>
			<div className="BlocksTopbarBand">
				<header className="DocsTopbar BlocksTopbar">
					<button
						type="button"
						className="DocsIconButton DocsMenuButton"
						aria-label="Open navigation"
						onClick={() => setIsMenuOpen(true)}
					>
						<MenuIcon />
					</button>
					<Link href="/" className="DocsBrand">
						<BrandOrb />
						<span className="DocsBrandWord">zest</span>
					</Link>
					<nav className="DocsSections" aria-label="Primary navigation">
						{SECTIONS.map((section) => {
							const href = section.href ?? `/docs/${section.id}`
							const isActive = section.id === 'blocks'
							return (
								<Link
									key={section.id}
									href={href}
									className={isActive ? 'is-active' : undefined}
									aria-current={isActive ? 'page' : undefined}
								>
									{section.label}
								</Link>
							)
						})}
					</nav>
					<z-row className="DocsTopbarEnd">
						<button type="button" className="DocsSearch" onClick={() => setIsSearchOpen(true)}>
							<SearchIcon />
							<span className="DocsSearchText">Search</span>
							<kbd>⌘K</kbd>
						</button>
						<ColorPalette />
						<a className="DocsIconButton" href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub">
							<GithubIcon />
						</a>
					</z-row>
				</header>
			</div>

			<div className="BlocksToolbarBand" ref={toolbarRef}>
				<div className="BlocksToolbarInner">
					<div className="BlocksToolbarGroup">
						{hasSidebar && (
							<button
								type="button"
								className="BlocksSidebarToggle"
								aria-expanded={!isSidebarCollapsed}
								onClick={() => setIsSidebarCollapsed((prev) => !prev)}
							>
								{isSidebarCollapsed ? 'Show categories' : 'Hide categories'}
							</button>
						)}
						<label className="BlocksToolbarControl">
							<span>Preset</span>
							<select
								className="BlocksToolbarSelect"
								aria-label="Theme preset"
								value={preset}
								onChange={(event) => applyPreset(event.currentTarget.value as PresetIdT)}
							>
								{THEME_PRESETS.map((item) => (
									<option key={item.id} value={item.id}>{item.name}</option>
								))}
							</select>
						</label>
						<div className="BlocksToolbarControl">
							<z-theme-switcher size="sm" />
						</div>
						<label className="BlocksToolbarControl">
							<span>Density</span>
							<select
								className="BlocksToolbarSelect"
								aria-label="Density"
								value={density}
								onChange={(event) =>
									saveStudioState({
										...readStoredStudio(),
										density: event.currentTarget.value as StudioDensityT
									})
								}
							>
								<option value="default">Comfortable</option>
								<option value="compact">Compact</option>
							</select>
						</label>
					</div>
					<div className="BlocksToolbarGroup">
						<div className="BlocksToolbarControl">
							<span>Framework</span>
							<FrameworkSelect size="xs" />
						</div>
					</div>
				</div>
			</div>

			<div className={mainWrapClass}>
				{hasSidebar && !isSidebarCollapsed && (
					<aside className="BlocksSidebar">
						<BlocksSidebarNav activeDomain={activeDomain} activeCategory={activeCategory} />
					</aside>
				)}
				<main className="BlocksContent">{children}</main>
			</div>

			<z-sheet ref={sheetRef as never} side="left" isOpen={isMenuOpen} heading="zest blocks" className="DocsMobileSheet">
				<z-column className="DocsMobileNav" gap="4">
					<nav className="DocsMobileSections" aria-label="Primary navigation">
						{SECTIONS.map((section) => {
							const href = section.href ?? `/docs/${section.id}`
							const isActive = section.id === 'blocks'
							return (
								<Link
									key={section.id}
									href={href}
									className={isActive ? 'DocsMobileSection is-active' : 'DocsMobileSection'}
									aria-current={isActive ? 'page' : undefined}
									onClick={() => setIsMenuOpen(false)}
								>
									{section.label}
								</Link>
							)
						})}
					</nav>
					<BlocksSidebarNav
						activeDomain={activeDomain}
						activeCategory={activeCategory}
						onNavigate={() => setIsMenuOpen(false)}
					/>
				</z-column>
			</z-sheet>

			<z-command ref={searchRef as never} isOpen={isSearchOpen} placeholder="Search docs, elements, and blocks…">
				{SECTIONS.filter((s) => s.id !== 'blocks').flatMap((section) =>
					pagesOf(section).map((page) => (
						<z-command-item
							key={`${section.id}/${page.slug}`}
							value={`${section.id}/${page.slug}`}
							label={page.label}
							group={section.label}
							keywords={[page.group, page.keywords].filter(Boolean).join(' ')}
						>
							<span className="DocsSearchLabel">{page.label}</span>
							{page.group && <span className="DocsSearchGroup">{page.group}</span>}
						</z-command-item>
					))
				)}
				{ALL_BLOCKS.map((block) => (
					<z-command-item
						key={`block/${block.id}`}
						value={`/blocks/${block.domain}/${block.category}#${block.id}`}
						label={block.title}
						group="Blocks"
						keywords={[block.domain, block.category, block.keywords, ...block.elements].filter(Boolean).join(' ')}
					>
						<span className="DocsSearchLabel">{block.title}</span>
						<span className="DocsSearchGroup">{block.domain}</span>
					</z-command-item>
				))}
				<span slot="footer" className="DocsSearchFooter">
					<span>
						<kbd>↑</kbd>
						<kbd>↓</kbd> to move
					</span>
					<span>
						<kbd>↵</kbd> to open
					</span>
					<span>
						<kbd>esc</kbd> to close
					</span>
				</span>
			</z-command>
		</div>
	)
}
