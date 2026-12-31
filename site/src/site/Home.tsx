import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'wouter'
import { ArrowRight, List, MagnifyingGlass } from '@phosphor-icons/react'
import zestPackage from '@tasteee/zest/package.json'
import { usePreset } from '@app/docs/preset-storage'
import { ColorPalette } from '@app/docs/ColorPalette'
import { FRAMEWORK_LABELS, useFramework } from '@app/docs/frameworks/framework-storage'
import { SECTIONS, pagesOf } from '@app/docs/nav'
import { ALL_BLOCKS, getBlockUrl } from '@app/blocks/catalog'
import { primeRoll } from '@app/site/Roll'
import {
	CategoryDirectory,
	FrameworkBand,
	LiveComponentShowcase,
	SellingPointsBand
} from '@app/site/HomeSections'
import '@app/docs/shell.css'
import './home.css'
import './artcraft.css'
import { brandHeroes } from './BrandHero'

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
			if (val) onNavigate(val.startsWith('/') ? val : `/docs/${val}`)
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
			{SECTIONS.filter((section) => section.id !== 'blocks').flatMap((section) =>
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
					value={getBlockUrl(block)}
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
	)
}

export const Home = () => {
	const [, navigate] = useLocation()
	const framework = useFramework()
	const preset = usePreset()
	const isArtCraft = preset === 'artcraft'
	const BrandHero = brandHeroes[preset]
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

	const actions = (
		<div className="HeroActions">
			<z-button size="lg" kind="solid" tone="primary" onClick={() => go('/docs/guide/installation')}>
				Install Zest
				<ArrowRight slot="end" size={16} weight="bold" aria-hidden="true" />
			</z-button>
			<z-button size="lg" kind="outline" onClick={() => go('/studio')}>
				Try Theme Studio
			</z-button>
			<div className="HeroInstall">
				<z-copy-field value="pnpm add @tasteee/zest" />
			</div>
		</div>
	)

	return (
		<div className="HomePage">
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
						{SECTIONS.map((section) => (
							<Link key={section.id} href={section.href ?? `/docs/${section.id}`}>
								{section.label}
							</Link>
						))}
					</nav>

					<div className="DocsTopbarEnd">
						<button
							type="button"
							className="DocsSearch HomeSearchBtn"
							aria-label="Search documentation"
							onClick={() => setIsSearchOpen(true)}
						>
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
				<section className="HomeHero" aria-labelledby="hero-heading">
					{!BrandHero ? (
						<>
							<div className="HomeHeroGridBg" aria-hidden="true" />
							<div className="HeroCopy">
								{isArtCraft && <z-eyebrow>01/Zest · v{zestPackage.version}</z-eyebrow>}
								<h1 id="hero-heading">
									{isArtCraft ? <>Web components.<br />Your brand.</> : (
										<>One design system. <br />Any framework, <em>or&nbsp;none.</em></>
									)}
								</h1>

								<p className="HeroLede">
									{isArtCraft
										? 'Use Zest with any framework or plain HTML. Bring your own type, color, and layout with CSS.'
										: 'Zest is built from custom elements, so the same components work in any JavaScript framework or plain HTML. Zero runtime dependencies, and a few CSS variables make it yours.'}
								</p>

								{actions}
								{isArtCraft && <p className="ArtCraftProof">Open source · MIT · Zero runtime dependencies</p>}
							</div>
							{isArtCraft && (
								<figure className="ArtCraftCrop">
									<figcaption>
										<Link href="/docs/elements/z-image-cropper">z-image-cropper <ArrowRight size={14} aria-hidden="true" /></Link>
										<span>dunes.jpg · 16:10</span>
									</figcaption>
									<z-image-cropper src={`${import.meta.env.BASE_URL}media/dunes.jpg`} alt="Sunset over dunes" aspect="16/10" zoom={1.25} />
								</figure>
							)}
						</>
					) : <BrandHero>{actions}</BrandHero>}
				</section>

				<LiveComponentShowcase />

				<CategoryDirectory />

				<FrameworkBand />

				<SellingPointsBand />

				<section className="HomeClosing" aria-labelledby="closing-heading">
					<div className="HomeClosingCopy">
						<h2 id="closing-heading" data-index="06/Blocks" className="HomeSectionHeading">
							Borrow our settings panel.
						</h2>
						<p>
							The tabs and notification switches already work. Copy the {FRAMEWORK_LABELS[framework]} example and connect the Save button to your API.
						</p>
					</div>
					<div className="HomeClosingActions">
						<z-button size="lg" tone="primary" onClick={() => go('/blocks/settings/account-profile#settings-panel')}>
							Try the settings panel
							<ArrowRight slot="end" size={16} weight="bold" aria-hidden="true" />
						</z-button>
						<Link className="HomeTextLink" href="/blocks">
							Browse all blocks <ArrowRight size={16} weight="bold" aria-hidden="true" />
						</Link>
					</div>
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
								{SECTIONS.map((section) => (
									<Link key={section.id} href={section.href ?? `/docs/${section.id}`} className="HomeFooterLink">
										{section.label}
									</Link>
								))}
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
					{SECTIONS.map((section) => (
						<Link key={section.id} href={section.href ?? `/docs/${section.id}`} onClick={() => setIsMobileMenuOpen(false)}>
							{section.label}
						</Link>
					))}
				</nav>
			</z-sheet>

			<HomeSearch isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} onNavigate={go} />
		</div>
	)
}
