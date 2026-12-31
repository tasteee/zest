import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Pause, Play, SkipBack, SkipForward, Waveform } from '@phosphor-icons/react'
import './spotify-hero.css'

const covers = [
	{ name: 'Citrus Bloom', paper: '#edff71', ink: '#17da69', petals: 12 },
	{ name: 'After Hours', paper: '#ffcee4', ink: '#9572ff', petals: 5 },
	{ name: 'Solar Flare', paper: '#ffe486', ink: '#ff5e43', petals: 8 }
]

const Sleeve = ({ index, twist }: { index: number, twist: number }) => {
	const { paper, ink, petals } = covers[index]
	// Rotate successive contours of a polar rose to cut a spiral into the print.
	const points = useMemo(() => Array.from({ length: petals * 24 }, (_, i) => {
		const angle = i * 2 * Math.PI / (petals * 24)
		const radius = 124 + 32 * Math.cos(angle * petals)
		return (radius * Math.cos(angle)).toFixed(2) + ',' + (radius * Math.sin(angle)).toFixed(2)
	}).join(' '), [petals])

	return (
		<svg viewBox="0 0 400 400" aria-hidden="true">
			<defs>
				<linearGradient id="mix-paper" x2="30%" y2="100%">
					<stop stopColor={paper} />
					<stop offset="1" stopColor={ink} />
				</linearGradient>
				<polygon id="mix-cut" points={points} />
			</defs>
			<rect width="400" height="400" fill="url(#mix-paper)" />
			<g fill="#101511">
				<text x="20" y="58" fontSize="60" letterSpacing="-4" fontWeight="950">zest</text>
				<text x="377" y="40" textAnchor="end" fontSize="14" fontWeight="850" letterSpacing="1">VOL. 0{index + 1}</text>
				<g transform="translate(200 226)">
					<g id="mix-print" className="MixPrint">
						{Array.from({ length: 16 }, (_, i) => (
							<use key={i} href="#mix-cut" transform={`rotate(${i * twist / 12}) scale(${1 - i * 0.06})`}
								fill={i % 2 ? paper : '#101511'} />
						))}
					</g>
				</g>
			</g>
		</svg>
	)
}

export const SpotifyHero = ({ children }: { children: ReactNode }) => {
	const [index, setIndex] = useState(0)
	const [twist, setTwist] = useState(42)
	const [playing, setPlaying] = useState(false)
	const cover = covers[index]
	const toggleLabel = playing ? 'Pause cover slideshow' : 'Play cover slideshow'

	useEffect(() => {
		if (!playing) return
		const timer = window.setTimeout(() => setIndex((index + 1) % covers.length), 6000)
		return () => window.clearTimeout(timer)
	}, [playing, index])

	return (
		<div className="ZestMix" data-playing={playing}>
			<div className="HeroCopy">
				<h1 id="hero-heading">Your UI.<br />Your mix<span>.</span></h1>
				<p className="HeroLede">Zest web components work in any framework. Remix the cover with the buttons and slider.</p>
				{children}
			</div>
			<div className="MixRecord" aria-hidden="true">
				<div className="MixVinyl"><div style={{ backgroundColor: cover.ink }} /></div>
				<div className="MixSleeve"><Sleeve index={index} twist={twist} /></div>
			</div>
			<div className="MixDeck" role="group" aria-label="Cover remix">
				<div className="MixTrack">
					<div className="MixThumbnail" aria-hidden="true">
						<svg viewBox="0 0 400 400">
							<rect width="400" height="400" fill="url(#mix-paper)" />
							<use href="#mix-print" transform="translate(200 200)" />
						</svg>
					</div>
					<div aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
						<strong>{cover.name}</strong>
						<small>Cover {index + 1} of {covers.length}</small>
					</div>
				</div>
				<div className="MixTransport">
					<z-button kind="ghost" isIcon aria-label="Previous cover" onClick={() => setIndex((index + covers.length - 1) % covers.length)}>
						<SkipBack size={22} weight="fill" aria-hidden="true" />
					</z-button>
					<z-button kind="solid" tone="primary" size="lg" isIcon aria-label={toggleLabel} title={toggleLabel} onClick={() => setPlaying(!playing)}>
						{playing ? <Pause size={23} weight="fill" aria-hidden="true" /> : <Play size={23} weight="fill" aria-hidden="true" />}
					</z-button>
					<z-button kind="ghost" isIcon aria-label="Next cover" onClick={() => setIndex((index + 1) % covers.length)}>
						<SkipForward size={22} weight="fill" aria-hidden="true" />
					</z-button>
				</div>
				<div className="MixTwist">
					<Waveform size={20} weight="bold" aria-hidden="true" />
					Twist
					<z-slider aria-label="Cover twist" value={twist} min={0} max={100} valueSuffix="%" doesShowValue tone="primary"
						onInput={event => setTwist(Number(event.currentTarget.value))} />
				</div>
			</div>
		</div>
	)
}
