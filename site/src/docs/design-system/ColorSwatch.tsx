import { useRef, useState } from 'react'
import { Copy } from '@phosphor-icons/react'

// Read the painted swatch when the picker opens. A theme or palette change
// can alter its color without re-rendering the docs page.
const colorFormats = (token: string, fill: HTMLElement) => {
	const color = getComputedStyle(fill).backgroundColor
	const canvas = document.createElement('canvas')
	canvas.width = canvas.height = 1
	const ctx = canvas.getContext('2d')!
	ctx.fillStyle = color
	ctx.fillRect(0, 0, 1, 1)
	const bytes = ctx.getImageData(0, 0, 1, 1).data
	const [r, g, b, alpha] = Array.from(bytes, (v) => v / 255)
	const max = Math.max(r, g, b)
	const min = Math.min(r, g, b)
	const delta = max - min
	const lightness = (max + min) / 2
	const saturation = delta ? delta / (1 - Math.abs(2 * lightness - 1)) : 0
	const sector = max === r ? g - b : max === g ? b - r + 2 * delta : r - g + 4 * delta
	const hue = delta ? (60 * sector / delta + 360) % 360 : 0
	const round = (n: number) => Number(n.toFixed(2))
	const pct = (n: number) => `${round(n * 100)}%`
	const hex = Array.from(bytes.slice(0, alpha === 1 ? 3 : 4), (v) => v.toString(16).padStart(2, '0')).join('')
	const rgb = bytes.slice(0, 3).join(', ')
	const hsl = `${round(hue)}, ${pct(saturation)}, ${pct(lightness)}`
	const opacity = Number(alpha.toFixed(3))

	// Preserve the original gamut for perceptual formats, independently of
	// the canvas conversion to 8-bit sRGB above.
	const convert = (expression: string) => {
		const probe = document.createElement('span')
		probe.style.color = expression
		fill.append(probe)
		const result = getComputedStyle(probe).color
		probe.remove()
		return result
	}
	return {
		'Variable': token,
		'CSS': `var(${token})`,
		'HEX': '#' + hex,
		'RGB': alpha === 1 ? `rgb(${rgb})` : `rgba(${rgb}, ${opacity})`,
		'RGBA': `rgba(${rgb}, ${opacity})`,
		'HSB': `${round(hue)}°, ${pct(max ? delta / max : 0)}, ${pct(max)}`,
		'HSL': alpha === 1 ? `hsl(${hsl})` : `hsla(${hsl}, ${opacity})`,
		'HSLA': `hsla(${hsl}, ${opacity})`,
		'OKLab': convert(`oklab(from ${color} l a b)`),
		'OKLCH': convert(`oklch(from ${color} l c h)`)
	}
}

export const Swatch = ({ token, label, hint }: { token: string; label: string; hint?: string }) => {
	const fill = useRef<HTMLSpanElement>(null)
	const [values, setValues] = useState<Record<string, string>>({})
	const [active, setActive] = useState('CSS')
	const [message, setMessage] = useState('')
	const prepare = () => {
		setActive('CSS')
		setMessage('')
		setValues(colorFormats(token, fill.current!))
	}
	const copy = async (format: string, value: string) => {
		setActive(format)
		try {
			await navigator.clipboard.writeText(value)
			setMessage(`Copied ${format}`)
		} catch {
			setMessage('Copy failed. Select the value to copy it manually.')
		}
	}
	return (
		<z-popover placement="bottom-start" aria-label={`Copy ${token}`} className="DocsColorPopover">
			<button type="button" slot="trigger" className="swatch" onClickCapture={prepare} aria-label={`Copy ${token}`}>
				<span ref={fill} className="swatch-fill" style={{ backgroundColor: `var(${token})` }}>
					<Copy size={18} aria-hidden="true" />
				</span>
				<span className="swatch-label">{label}</span>
				<span className="swatch-token">{token}</span>
			</button>
			<z-box className="DocsColorOptions">
				{hint && <z-text>{hint}</z-text>}
				<code>{values[active]}</code>
				<z-grid className="DocsColorFormats">
					{Object.entries(values).map(([format, value]) => (
						<button key={format} type="button" aria-label={`Copy ${format}`}
							onFocus={() => setActive(format)} onMouseEnter={() => setActive(format)}
							onClick={() => copy(format, value)}>
							{format}
						</button>
					))}
				</z-grid>
				<small role="status">{message || 'Choose a format to copy'}</small>
			</z-box>
		</z-popover>
	)
}
