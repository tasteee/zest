import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'wouter'
import { ArrowRight, List, MagnifyingGlass } from '@phosphor-icons/react'
import zestPackage from '@tasteee/zest/package.json'
import { ColorPalette } from '@app/docs/ColorPalette'
import { SECTIONS, pagesOf } from '@app/docs/nav'
import { primeRoll } from '@app/site/Roll'
import { ShowcaseWorkbench } from '@app/site/ShowcaseWorkbench'
import { CategoryDirectory, FrameworkBand, LiveComponentShowcase } from '@app/site/HomeSections'
import '@app/docs/shell.css'
import './home.css'

const GITHUB_URL = 'https://github.com/tasteee/zest'
const NPM_URL = 'https://www.npmjs.com/package/@tasteee/zest'

const GithubIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<path
			fill="currentColor"
			d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
		/>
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

const HomeSearch = ({
	isOpen,
	setIsOpen,
	onNavigate
}: {
	isOpen: boolean
	setIsOpen: (open: boolean) => void
	onNavigate: (path: string) => void
}) => {
	const ref = useRef<HTMLElement>(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		const onSelect = (event: Event) => {
			const val = (event as CustomEvent<{ value?: string }>).detail?.value
			if (val) onNavigate(`/docs/${val}`)
		}
		const onClose = () => setIsOpen(false)
		el.addEventListener('select', onSelect)
		el.addEventListener('close', onClose)
		return () => {
			el.removeEventListener('select', onSelect)
			el.removeEventListener('close', onClose)
		}
	}, [onNavigate, setIsOpen])

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault()
				setIsOpen(!isOpen)
			}
		}
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [isOpen, setIsOpen])

	return (
		<z-command ref={ref as never} isOpen={isOpen} placeholder="Search docs and elements…">
			{SECTIONS.flatMap((section) =>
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
	)
}

export const Home = () => {
	const [, navigate] = useLocation()
	const [isSearchOpen, setIsSearchOpen] = useState(false)
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
	const sheetRef = useRef<HTMLElement>(null)

	useEffect(() => {
		const el = sheetRef.current
		if (!el) return
		const onClose = () => setIsMobileMenuOpen(false)
		el.addEventListener('close', onClose)
		return () => el.removeEventListener('close', onClose)
	}, [])

	const go = (path: string) => {
		setIsSearchOpen(false)
		setIsMobileMenuOpen(false)
		navigate(path)
	}

	return (
		<div className="HomePage">
			{/* 1. Focused header */}
			<div className="HomeTopbarBand">
				<header className="DocsTopbar HomeTopbar">
					<button
						type="button"
						className="DocsIconButton HomeMobileMenuBtn"
						aria-label="Open navigation"
						onClick={() => setIsMobileMenuOpen(true)}
					>
						<List size={18} aria-hidden="true" />
					</button>

					<Link href="/" className="DocsBrand">
						<BrandOrb />
						<span className="DocsBrandWord">zest</span>
					</Link>

					<nav className="DocsSections HomeNavLinks" aria-label="Primary navigation">
						<Link href="/docs/guide/introduction">Docs</Link>
						<Link href="/docs/elements">Components</Link>
						<Link href="/docs/blocks">Blocks</Link>
						<Link href="/docs/foundations/principles">Foundations</Link>
					</nav>

					<div className="DocsTopbarEnd">
						<button type="button" className="DocsSearch HomeSearchBtn" onClick={() => setIsSearchOpen(true)}>
							<MagnifyingGlass size={15} aria-hidden="true" />
							<span className="DocsSearchText">Search</span>
							<kbd>⌘K</kbd>
						</button>
						<ColorPalette />
						<a className="DocsIconButton" href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub">
							<GithubIcon />
						</a>
					</div>
				</header>
			</div>

			<main className="HomeMain">
				{/* 1. Hero — kept crisp, focused, and spacious */}
				<section className="HomeHero" aria-labelledby="hero-heading">
					<div className="HomeHeroGridBg" aria-hidden="true" />
					<z-column alignsX="center" gap="6" isFullWidth doesWrapText className="HomeHeroInner">
						<z-eyebrow hasRule tone="secondary">
							Design system · v{zestPackage.version}
						</z-eyebrow>

						<h1 id="hero-heading" className="HeroHeadline">
							Crafted web components.
							<br />
							<span className="HeroHeadlineMuted">Built to outlast your stack.</span>
						</h1>

						<z-text size="lg" color="muted" className="HeroLede">
							143 accessible, framework-agnostic custom elements with zero runtime dependencies—built on
							one CSS token system so you can easily apply any brand or visual identity.
						</z-text>

						<z-row gap="3" alignsX="center" doesWrap paddingTop="2" isFullWidth>
							<z-button size="lg" kind="solid" tone="primary" onClick={() => go('/docs/guide/installation')}>
								Get started
								<ArrowRight slot="end" size={16} weight="bold" aria-hidden="true" />
							</z-button>
							<z-button size="lg" kind="outline" onClick={() => go('/docs/elements')}>
								Browse components
							</z-button>
						</z-row>
					</z-column>
				</section>

				{/* 1b. Substantial Hero Product Preview */}
				<ShowcaseWorkbench />

				{/* 2. Signature Live Component Showcase (Tink split reference) */}
				<LiveComponentShowcase />

				{/* 3. Stationary Category Index matching real docs */}
				<CategoryDirectory />

				{/* 4a. Supporting capability: works in any framework & brand */}
				<FrameworkBand />

				{/* 4b. Closing next step */}
				<section aria-labelledby="closing-heading">
					<z-section space="16">
						<z-surface level="1" isBordered radius="xl" padding="8" isFullWidth>
							<z-column gap="5" alignsX="center" isFullWidth doesWrapText className="HomeClosingInner">
								<z-eyebrow hasRule tone="secondary">Get started</z-eyebrow>
								<z-heading id="closing-heading" tag="h2" size="lg">
									Install once. Ship anywhere.
								</z-heading>
								<z-text color="muted">
									Import the whole catalog or tree-shake down to individual elements, in plain HTML,
									React, Vue, Svelte, or Solid.
								</z-text>
								<div className="HomeCopyFieldWrap">
									<z-copy-field value="pnpm add @tasteee/zest" />
								</div>
								<z-row gap="3" alignsX="center" doesWrap paddingTop="2">
									<z-button size="lg" kind="solid" tone="primary" onClick={() => go('/docs/guide/installation')}>
										Read installation guide
										<ArrowRight slot="end" size={16} weight="bold" aria-hidden="true" />
									</z-button>
									<z-button size="lg" kind="outline" onClick={() => go('/docs/blocks')}>
										Browse blocks
									</z-button>
								</z-row>
							</z-column>
						</z-surface>
					</z-section>
				</section>
			</main>

			{/* Compact footer composed with Zest primitives */}
			<footer className="HomeFooter">
				<z-container size="xl" gutter="6">
					<z-line />
					<z-row alignsX="between" alignsY="center" doesWrap gap="4" paddingY="8" isFullWidth>
						<z-row alignsY="center" gap="3" doesWrap>
							<Link href="/" className="DocsBrand">
								<BrandOrb />
								<span className="DocsBrandWord">zest</span>
							</Link>
							<z-text tag="span" size="sm" color="muted">
								v{zestPackage.version} · MIT
							</z-text>
						</z-row>

						<nav aria-label="Footer navigation">
							<z-row alignsY="center" gap="5" doesWrap>
								<Link href="/docs/guide/introduction" className="HomeFooterLink">Docs</Link>
								<Link href="/docs/elements" className="HomeFooterLink">Components</Link>
								<Link href="/docs/blocks" className="HomeFooterLink">Blocks</Link>
								<Link href="/docs/foundations/principles" className="HomeFooterLink">Foundations</Link>
								<a href={`${import.meta.env.BASE_URL}llms.txt`} className="HomeFooterLink">llms.txt</a>
								<a href={GITHUB_URL} target="_blank" rel="noreferrer" className="HomeFooterLink">GitHub</a>
								<a href={NPM_URL} target="_blank" rel="noreferrer" className="HomeFooterLink">npm</a>
								<Link href="/docs/x" onClick={primeRoll} className="HomeFooterLink">Roll</Link>
							</z-row>
						</nav>
					</z-row>
				</z-container>
			</footer>

			{/* Mobile navigation sheet */}
			<z-sheet ref={sheetRef as never} side="left" isOpen={isMobileMenuOpen} heading="zest">
				<nav className="HomeMobileDrawerNav" aria-label="Mobile navigation">
					<Link href="/docs/guide/introduction" onClick={() => setIsMobileMenuOpen(false)}>Docs</Link>
					<Link href="/docs/elements" onClick={() => setIsMobileMenuOpen(false)}>Components</Link>
					<Link href="/docs/blocks" onClick={() => setIsMobileMenuOpen(false)}>Blocks</Link>
					<Link href="/docs/foundations/principles" onClick={() => setIsMobileMenuOpen(false)}>Foundations</Link>
				</nav>
			</z-sheet>

			<HomeSearch isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} onNavigate={go} />
		</div>
	)
}
