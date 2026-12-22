import { useEffect, useRef, useState } from 'react'
import { Link } from 'wouter'
import { ScaleControl } from '@app/docs/ScaleControl'
import { FrameworkSelect } from '@app/docs/frameworks/FrameworkPicker'
import { applyPreset, PRESET_CHANGE_EVENT, readStoredPreset, THEME_PRESETS, type PresetIdT } from '@app/docs/preset-storage'
import { STUDIO_CHANGE_EVENT, readStoredStudio, saveStudioState, type StudioDensityT } from '@app/docs/theme-studio-storage'
import './ColorPalette.css'

const SettingsIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
		<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
	</svg>
)

export const ColorPalette = () => {
	const [preset, setPreset] = useState(readStoredPreset)
	const [density, setDensity] = useState(() => readStoredStudio().density)
	const detailsRef = useRef<HTMLDetailsElement>(null)

	useEffect(() => {
		const details = detailsRef.current!
		const onPresetChange = () => setPreset(readStoredPreset())
		const onStudioChange = () => setDensity(readStoredStudio().density)
		const onOutside = (event: Event) => {
			if (details.open && !event.composedPath().includes(details)) details.open = false
		}
		const onKeyDown = (event: KeyboardEvent) => {
			if (!details.open || event.key !== 'Escape' || event.defaultPrevented) return
			if (details.querySelector('[aria-expanded="true"], z-select[is-open]')) return
			details.open = false
			details.querySelector('summary')?.focus()
		}
		window.addEventListener(PRESET_CHANGE_EVENT, onPresetChange)
		window.addEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
		document.addEventListener('pointerdown', onOutside)
		document.addEventListener('focusin', onOutside)
		document.addEventListener('keydown', onKeyDown)
		return () => {
			window.removeEventListener(PRESET_CHANGE_EVENT, onPresetChange)
			window.removeEventListener(STUDIO_CHANGE_EVENT, onStudioChange)
			document.removeEventListener('pointerdown', onOutside)
			document.removeEventListener('focusin', onOutside)
			document.removeEventListener('keydown', onKeyDown)
		}
	}, [])

	return (
		<>
			<Link href={`~${import.meta.env.BASE_URL}studio`} className="DocsIconButton DocsStudio" aria-label="Theme Studio" title="Theme Studio">
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.7-3l-.6-1a2 2 0 0 1 1.7-3H18a3 3 0 0 0 3-3c0-4.4-4-8-9-8Z" />
					<path strokeWidth="3" d="M7 13h.01M9 9h.01M14 8h.01" />
				</svg>
			</Link>
			<details className="colorPalette" ref={detailsRef}>
				<summary className="DocsIconButton" aria-label="Settings" title="Settings">
					<SettingsIcon />
				</summary>
				<z-grid className="colorPalettePanel">
					<z-grid className="colorPaletteRow">
						<span>Theme</span>
						<z-theme-switcher size="sm" />
					</z-grid>
					<label className="colorPaletteRow">
						<span>Preset</span>
						<select aria-label="Theme preset" value={preset}
							onChange={event => applyPreset(event.currentTarget.value as PresetIdT)}>
							{THEME_PRESETS.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
						</select>
					</label>
					<label className="colorPaletteRow">
						<span>Density</span>
						<select value={density} onChange={event => saveStudioState({
							...readStoredStudio(), density: event.currentTarget.value as StudioDensityT
						})}>
							<option value="default">Comfortable</option>
							<option value="compact">Compact</option>
						</select>
					</label>
					<z-grid className="colorPaletteRow">
						<span>Scale</span>
						<ScaleControl isInline />
					</z-grid>
					<z-grid className="colorPaletteRow">
						<span>Code examples</span>
						<FrameworkSelect size="sm" />
					</z-grid>
				</z-grid>
			</details>
		</>
	)
}
