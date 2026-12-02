import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'wouter'
import {
	ArrowRight,
	ArrowUpRight,
	Check,
	Copy,
	List,
	MagnifyingGlass
} from '@phosphor-icons/react'
import { toaster } from '@tasteee/zest'
import zestPackage from '@tasteee/zest/package.json'
import { ColorPalette } from '@app/docs/ColorPalette'
import { SECTIONS, pagesOf } from '@app/docs/nav'
import { primeRoll } from '@app/site/Roll'
import { ShowcaseWorkbench } from '@app/site/ShowcaseWorkbench'
import { ArchitectureBento, CatalogExplorer, FrameworkShowcase, IdentityStrip } from '@app/site/HomeSections'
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

type PkgManagerT = 'pnpm' | 'npm' | 'bun' | 'deno'

const INSTALL_COMMANDS: Record<PkgManagerT, string> = {
	pnpm: 'pnpm add @tasteee/zest',
	npm: 'npm install @tasteee/zest',
	bun: 'bun add @tasteee/zest',
	deno: 'deno add jsr:@tasteink/zest'
}

const SPEC_METRICS = [
	{ value: '143', label: 'Public elements', detail: '100% ::part() + CEM documented' },
	{ value: '0', label: 'Runtime deps', detail: '~3.1 kB ink.css · ~3.7 kB / element' },
	{ value: '7', label: 'Theme identities', detail: 'OKLCH tokens · Light & Dark' },
	{ value: '5+', label: 'Frameworks & SSR', detail: 'HTML · React · Vue · Svelte · Solid' }
] as const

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
		<z-command ref={ref as never} isOpen={isOpen} placeholder="Search elements, blocks, tokens…">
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

const InstallPill = () => {
	const [pkg, setPkg] = useState<PkgManagerT>('pnpm')
	const [copied, setCopied] = useState(false)
	const command = INSTALL_COMMANDS[pkg]

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(command)
			setCopied(true)
			toaster.show({
				tone: 'success',
				title: 'Copied install command',
				description: command
			})
			window.setTimeout(() => setCopied(false), 1800)
		} catch {
			// clipboard unavailable
		}
	}

	return (
		<div className="HeroInstallPill">
			<div className="HeroInstallTabs" role="group" aria-label="Package manager">
				{(['pnpm', 'npm', 'bun', 'deno'] as const).map((pm) => (
					<button
						key={pm}
						type="button"
						aria-pressed={pkg === pm}
						className={pkg === pm ? 'HeroInstallTab is-active' : 'HeroInstallTab'}
						onClick={() => setPkg(pm)}
					>
						{pm}
					</button>
				))}
			</div>
			<div className="HeroInstallRow">
				<code className="HeroInstallCmd">
					<span className="HeroInstallPrompt" aria-hidden="true">$</span>
					{command}
				</code>
				<button
					type="button"
					className="HeroInstallCopy"
					aria-label={`Copy "${command}"`}
					onClick={handleCopy}
				>
					{copied ? <Check size={14} weight="bold" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
					<span>{copied ? 'Copied' : 'Copy'}</span>
				</button>
			</div>
		</div>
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
			{/* Top architectural navigation bar (shared visual DNA with Docs) */}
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

					<span className="HomeVersionPill">v{zestPackage.version}</span>

					<nav className="DocsSections HomeNavLinks" aria-label="Primary navigation">
						<Link href="/docs/guide/introduction">Guide</Link>
						<Link href="/docs/foundations/principles">Foundations</Link>
						<Link href="/docs/elements">Elements</Link>
						<Link href="/docs/blocks">Blocks</Link>
						<Link href="/docs/guide/theme-studio">Theme Studio</Link>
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
				{/* Hero */}
				<section className="HomeHero" aria-labelledby="hero-heading">
					<div className="HomeHeroGridBg" aria-hidden="true" />
					<div className="HomeHeroInner">
						<Link href="/docs/guide/introduction" className="HeroEyebrowPill">
							<z-status-dot status="online" doesPulse />
							<span>v{zestPackage.version}</span>
							<span className="HeroEyebrowSep" aria-hidden="true">·</span>
							<span>143 elements · Zero deps</span>
							<ArrowRight size={13} aria-hidden="true" />
						</Link>

						<h1 id="hero-heading" className="HeroHeadline">
							Crafted web components.
							<br />
							<span className="HeroHeadlineMuted">Built to outlast your stack.</span>
						</h1>

						<p className="HeroLede">
							A framework-agnostic design system engineered on architectural restraint and one source of truth.
							One OKLCH token engine that shifts seamlessly from quiet developer tools to dense audio studios—in
							React, Vue, Svelte, Solid, or plain HTML.
						</p>

						<div className="HeroActionRow">
							<z-button size="lg" kind="solid" tone="primary" onClick={() => go('/docs/guide/installation')}>
								Get started
								<ArrowRight slot="end" size={16} weight="bold" aria-hidden="true" />
							</z-button>
							<z-button size="lg" kind="outline" onClick={() => go('/docs/elements')}>
								Explore 143 elements
							</z-button>
							<z-button size="lg" kind="ghost" onClick={() => go('/docs/blocks')}>
								Browse blocks
							</z-button>
						</div>

						<InstallPill />

						<dl className="HeroSpecStrip" aria-label="Zest technical specifications">
							{SPEC_METRICS.map((spec) => (
								<div key={spec.label} className="HeroSpecCell">
									<dt className="HeroSpecLabel">{spec.label}</dt>
									<dd className="HeroSpecValue">{spec.value}</dd>
									<dd className="HeroSpecDetail">{spec.detail}</dd>
								</div>
							))}
						</dl>
					</div>
				</section>

				{/* Centerpiece Interactive Showcase Workbench */}
				<ShowcaseWorkbench />

				{/* Seven Curated Identities */}
				<IdentityStrip />

				{/* Architectural Bento */}
				<ArchitectureBento />

				{/* Multi-Framework Comparison */}
				<FrameworkShowcase />

				{/* Live Component Catalog Explorer */}
				<CatalogExplorer />

				{/* Closing Call to Action */}
				<section className="HomeCtaBand" aria-labelledby="cta-heading">
					<div className="HomeCtaInner">
						<z-eyebrow hasRule>Start Building</z-eyebrow>
						<h2 id="cta-heading" className="HomeCtaTitle">
							Two lines to install. Zero lock-in forever.
						</h2>
						<p className="HomeCtaCopy">
							Drop in <code>ink.css</code> and import the exact elements you need—or generate your own branded
							theme in Theme Studio and export straight to CSS or Tailwind v4.
						</p>
						<div className="HomeCtaActions">
							<z-button size="lg" kind="solid" tone="primary" onClick={() => go('/docs/guide/installation')}>
								Read installation guide
								<ArrowRight slot="end" size={16} weight="bold" aria-hidden="true" />
							</z-button>
							<z-button size="lg" kind="outline" onClick={() => go('/docs/guide/theme-studio')}>
								Open Theme Studio
							</z-button>
							<z-button size="lg" kind="ghost" onClick={() => go('/docs/foundations/principles')}>
								Architecture rules
							</z-button>
						</div>
					</div>
				</section>
			</main>

			{/* Architectural Footer */}
			<footer className="HomeFooter">
				<div className="HomeFooterGrid">
					<div className="HomeFooterBrandCol">
						<Link href="/" className="DocsBrand">
							<BrandOrb />
							<span className="DocsBrandWord">zest</span>
						</Link>
						<p className="HomeFooterAbout">
							Border-first, framework-agnostic web components built on restraint, accessibility, and single-source-of-truth
							architecture.
						</p>
						<span className="HomeMonoTag">MIT License · @tasteee/zest v{zestPackage.version}</span>
					</div>

					<div className="HomeFooterCol">
						<h3>Documentation</h3>
						<Link href="/docs/guide/introduction">Introduction</Link>
						<Link href="/docs/guide/installation">Installation</Link>
						<Link href="/docs/guide/theming">Theming &amp; Presets</Link>
						<Link href="/docs/guide/theme-studio">Theme Studio</Link>
						<Link href="/docs/guide/typescript">TypeScript &amp; SSR</Link>
					</div>

					<div className="HomeFooterCol">
						<h3>Design System</h3>
						<Link href="/docs/foundations/principles">33 Architecture Rules</Link>
						<Link href="/docs/foundations/color">OKLCH Color System</Link>
						<Link href="/docs/foundations/typography">Typography</Link>
						<Link href="/docs/foundations/motion">Motion Physics</Link>
						<Link href="/docs/foundations/accessibility">Accessibility</Link>
					</div>

					<div className="HomeFooterCol">
						<h3>Catalog &amp; Ecosystem</h3>
						<Link href="/docs/elements">All 143 Elements</Link>
						<Link href="/docs/blocks">Production Blocks</Link>
						<a href={`${import.meta.env.BASE_URL}llms.txt`}>
							llms.txt <ArrowUpRight size={12} aria-hidden="true" />
						</a>
						<a href={`${import.meta.env.BASE_URL}llms-full.txt`}>
							llms-full.txt <ArrowUpRight size={12} aria-hidden="true" />
						</a>
						<a href={GITHUB_URL} target="_blank" rel="noreferrer">
							GitHub <ArrowUpRight size={12} aria-hidden="true" />
						</a>
						<a href={NPM_URL} target="_blank" rel="noreferrer">
							npm <ArrowUpRight size={12} aria-hidden="true" />
						</a>
						<Link href="/docs/x" onClick={primeRoll}>
							Roll
						</Link>
					</div>
				</div>
			</footer>

			{/* Mobile navigation sheet */}
			<z-sheet ref={sheetRef as never} side="left" isOpen={isMobileMenuOpen} heading="zest">
				<nav className="HomeMobileDrawerNav" aria-label="Mobile navigation">
					<Link href="/docs/guide/introduction" onClick={() => setIsMobileMenuOpen(false)}>Guide</Link>
					<Link href="/docs/foundations/principles" onClick={() => setIsMobileMenuOpen(false)}>Foundations</Link>
					<Link href="/docs/elements" onClick={() => setIsMobileMenuOpen(false)}>Elements (143)</Link>
					<Link href="/docs/blocks" onClick={() => setIsMobileMenuOpen(false)}>Blocks</Link>
					<Link href="/docs/guide/theme-studio" onClick={() => setIsMobileMenuOpen(false)}>Theme Studio</Link>
				</nav>
			</z-sheet>

			<HomeSearch isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} onNavigate={go} />
		</div>
	)
}
