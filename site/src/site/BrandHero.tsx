import { useState, type ReactNode } from 'react'
import { Link } from 'wouter'
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Square } from '@phosphor-icons/react'
import type { PresetIdT } from '@app/docs/preset-storage'
import './brands.css'

// A little citrus desktop companion, drawn on a 48 × 44 pixel grid.
const Citrus = () => (
	<svg viewBox="0 0 48 44" shapeRendering="crispEdges" aria-hidden="true">
		<ellipse cx="24" cy="41" rx="19" ry="2" fill="#163432" opacity=".24" />
		<g fill="#202126">
			<path d="M20 10V5h-3V2h4v2h2v4h2V4h3V2h5V1h6v5h-2v2h-3v2h-7v3h-7z"/>
			<path d="M13 9h8v2h6V9h7v2h4v3h3v5h2v9h-2v5h-4v3h-5v4h6v2H27v-5h-6v5H10v-2h6v-4h-5v-3H8v-4H6V18h2v-4h2v-3h3z"/>
			<path d="M8 24H4v-3H2v-5H0v7h2v3h6zm33-1h4v-3h2v9h-2v-3h-4z"/>
		</g>
		<path fill="#69bc60" d="M26 9V6h3V4h5V3h3v2h-2v2h-3v1h-4v1z"/>
		<path fill="#fa561b" d="M14 11h6v2h8v-2h5v2h4v3h2v4h2v7h-2v5h-3v2h-6v1H17v-1h-5v-3h-2v-3H8v-9h2v-4h2v-2h2z"/>
		<path fill="#ffac25" d="M14 11h6v2h8v-2h5v2h3v4h2v8h-2v4h-4v2H15v-2h-5v-3H8v-7h2v-4h2v-2h2z"/>
		<path fill="#ffeb96" d="M12 17v-3h3v-2h4v2h-3v2h-2v1zM10 19h2v2h-2z"/>
		<path fill="#202126" d="M13 18h25v3h-2v4h-2v1h-6v-2h-1v-3h-3v3h-2v2h-6v-2h-1v-3h-2zM22 28h2v1h4v-1h2v2h-2v1h-4v-1h-2z"/>
		<path fill="white" d="M17 22v-2h2v2zm13 0v-2h2v2z"/>
	</svg>
)

const Desktop = ({ children }: { children: ReactNode }) => {
	const [expanded, setExpanded] = useState(false)
	return (
		<div className="ZestDesktop" data-expanded={expanded}>
			<div className="DeskWindow">
				<div className="DeskBar">
					<span>readme.txt</span>
					<button type="button" aria-label={expanded ? 'Restore window' : 'Maximize window'}
						onClick={() => setExpanded(!expanded)}>
						{expanded ? <Minus /> : <Square />}
					</button>
				</div>
				<div className="HeroCopy">
					<h1 id="hero-heading">Your UI,<br /> your rules.</h1>
					<p className="HeroLede">Build with Zest web components in any framework. Open the folders to explore, or make the whole desktop yours in Theme Studio.</p>
					{children}
				</div>
			</div>
			<div className="DeskScene">
				<Citrus />
				<nav aria-label="Desktop folders">
					{['Elements', 'Blocks', 'Guide'].map((name, i) => (
						<Link key={name} href={['/docs/elements', '/blocks', '/docs/guide/installation'][i]}>
							<svg viewBox="0 0 36 28" aria-hidden="true" shapeRendering="crispEdges">
								<path d="M1 26V2h13l3 4h15v20z" fill="#ff992b" stroke="#222" strokeWidth="2"/>
								<path d="M4 24V7h25v17z" fill="white" stroke="#222"/>
								<path d="M1 26l5-15h29l-5 15z" fill="#ffcd4d" stroke="#222" strokeWidth="2"/>
								<path d="M6 13h26" stroke="#fff1ae" strokeWidth="2"/>
							</svg>
							<span>{name}</span>
						</Link>
					))}
				</nav>
			</div>
		</div>
	)
}

const packs = [
	{ name: 'The component kit', href: '/docs/elements', color: '#23a094' },
	{ name: 'Ready-made blocks', href: '/blocks', color: '#ff90e8' },
	{ name: 'Theme Studio', href: '/studio', color: '#90a8ed' }
]

const Sticker = ({ index }: { index: number }) => (
	<svg aria-hidden="true" viewBox="0 0 380 285" stroke="#111" strokeWidth="4" strokeLinejoin="round">
		<g fill="#111" stroke="none">
			<path d="M48 36Q51 65 76 69Q51 71 48 104Q45 72 20 69Q45 65 48 36M334 181Q337 203 357 206Q337 208 334 234Q331 208 310 206Q331 203 334 181"/>
		</g>
		<g transform="translate(190 145) rotate(-13)">
			{index === 0 ? (
				<g fill="#fff8e7">
					{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx="0" cy="-79" rx="30" ry="51" transform={`rotate(${i * 36})`} />)}
					<circle r="69" fill="#ffcb05" />
				</g>
			) : index === 1 ? (
				<path fill="#faf8ee" d="M-94-100H96V90H-94Z M-94-100l24-17H120V73L96 90V-100l24-17 M-94-5H96 M0-100V90" />
			) : (
				<path fill="#ffcf06" d="M0-132l39 81 92 12-65 64 15 91L0 72l-81 44 15-91-65-64 92-12z"/>
			)}
			<g fill="#111" stroke="none" transform={index === 1 ? 'translate(48 -51) scale(.68)' : undefined}>
				<ellipse cx="-18" cy="-14" rx="7" ry="18"/><ellipse cx="18" cy="-14" rx="7" ry="18"/>
				<path d="M-35 13Q0 58 35 13M-39 17l9-8m60 0 9 8" stroke="#111" strokeLinecap="round" strokeWidth="5" fill="none"/>
			</g>
		</g>
		<path fill="#ff90e8" d="M265 177l69 33-30 7 15 28-16 8-15-28-17 23z"/>
		<path fill="#fff" d="M85 177l9 23 22 8-22 8-9 23-9-23-22-8 22-8z"/>
	</svg>
)

const Storefront = ({ children }: { children: ReactNode }) => {
	const [index, setIndex] = useState(0)
	const pack = packs[index]
	return (
		<div className="ZestShop">
			<div className="HeroCopy">
				<h1 id="hero-heading">Make it<br /> yours.</h1>
				<p className="HeroLede">Start with a web component or grab a whole layout. Give it your style and ship it in any framework.</p>
				{children}
			</div>
			<div className="ShopShelf">
				<div className="ShopPack">
					<Link href={pack.href} style={{ backgroundColor: pack.color }} aria-label={`Explore ${pack.name}`}>
						<Sticker index={index} />
						<span>$0</span>
					</Link>
					<div>
						<button type="button" aria-label="Previous pack" onClick={() => setIndex((index + packs.length - 1) % packs.length)}><ArrowLeft /></button>
						<Link href={pack.href} aria-live="polite">{pack.name} <ArrowUpRight /></Link>
						<button type="button" aria-label="Next pack" onClick={() => setIndex((index + 1) % packs.length)}><ArrowRight /></button>
					</div>
				</div>
			</div>
		</div>
	)
}

const pads = [
	['Slider', <z-slider aria-label="Level" value={68} doesShowValue tone="primary" />],
	['Range', <z-range aria-label="Frequency" value={[24, 85]} min={0} max={100} />],
	['Switch', <z-switch label="Monitor" isChecked />],
	['Rating', <z-rating value={4} aria-label="Rate this preset" />],
	['Chart', <z-chart type="area" height="70px" data={[12, 46, 32, 54, 19, 39, 64]} />],
	['Meter', <z-meter label="Output" value={72} min={0} max={100} segments={16} doesShowValue />],
	['Checkbox', <z-checkbox label="Loop selection" isChecked />],
	['Progress', <z-progress value={72} aria-label="Export" />]
] as const

const Instrument = ({ children }: { children: ReactNode }) => {
	const [active, setActive] = useState(0)
	const [name, preview] = pads[active]
	return (
		<div className="ZestInstrument">
			<div className="HeroCopy">
				<h1 id="hero-heading">component<br /> sampler.</h1>
				<p className="HeroLede">Press a key to try a Zest component. Wire it into your app with plain HTML or your favorite framework.</p>
				{children}
			</div>
			<div className="Sampler">
				<div className="SamplerHead"><b>zest / 08</b><i aria-hidden="true" />web components</div>
				<div className="SamplerScreen" data-theme="dark">
					<Link href={`/docs/elements/z-${name.toLowerCase()}`} aria-live="polite">0{active + 1} / z-{name.toLowerCase()} <ArrowUpRight /></Link>
					<div key={name}>{preview}</div>
				</div>
				<div className="SamplerPads" role="group" aria-label="Component sampler">
					{pads.map(([label], i) => (
						<button key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
							<b aria-hidden="true">0{i + 1}</b>{label}
						</button>
					))}
				</div>
			</div>
		</div>
	)
}

export const BrandHero = ({ preset, children }: { preset: PresetIdT, children: ReactNode }) => {
	const View = { posthog: Desktop, gumroad: Storefront, 'teenage-engineering': Instrument, ink: null, artcraft: null }[preset]
	return View && <View>{children}</View>
}
