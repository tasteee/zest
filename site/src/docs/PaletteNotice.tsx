import { useEffect, useState } from 'react'
import { resetAllThemeCustomizations } from '@app/docs/theme-studio-storage'

const PALETTE_ATTRIBUTE_PREFIX = 'data-palette-'

const getCustomSummary = (): string[] => {
	const root = document.documentElement
	const parts = root
		.getAttributeNames()
		.filter((name) => name.startsWith(PALETTE_ATTRIBUTE_PREFIX))
		.map((name) => name.slice(PALETTE_ATTRIBUTE_PREFIX.length))
	if (root.hasAttribute('data-studio-custom')) parts.push('Theme Studio dials')
	return parts
}

// Colors and tokens shown on a docs page come from live tokens, so changing
// them in Theme Studio repaints every swatch and element. This tells the reader
// when that has happened, so customized settings are never mistaken for the
// shipped defaults. It sticks under the top bar while the page scrolls.
export const PaletteNotice = () => {
	const [customizedItems, setCustomizedItems] = useState<string[]>(getCustomSummary)

	useEffect(() => {
		const observer = new MutationObserver(() => setCustomizedItems(getCustomSummary()))
		observer.observe(document.documentElement, { attributes: true })
		return () => observer.disconnect()
	}, [])

	const handleReset = () => resetAllThemeCustomizations()

	const isCustomized = customizedItems.length > 0
	if (!isCustomized) return null

	const itemList = customizedItems.join(', ')

	return (
		<div className="PaletteNoticeBar">
			<z-callout tone="warning" heading="Showing your custom theme">
				The visuals on this page are customized. You changed <strong>{itemList}</strong> in Theme Studio, and every live example here
				follows those choices.{' '}
				<button type="button" className="PaletteNoticeReset" onClick={handleReset}>
					Reset to defaults
				</button>
			</z-callout>
		</div>
	)
}
