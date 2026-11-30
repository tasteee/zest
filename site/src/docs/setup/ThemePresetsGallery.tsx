import { useEffect, useState } from 'react'
import {
	applyPreset,
	PRESET_CHANGE_EVENT,
	readStoredPreset,
	THEME_PRESETS,
	type PresetIdT
} from '@app/docs/preset-storage'
import './ThemePresetsGallery.css'

export const ThemePresetsGallery = () => {
	const [activePreset, setActivePreset] = useState<PresetIdT>(readStoredPreset)

	useEffect(() => {
		const onPresetChange = () => setActivePreset(readStoredPreset())
		window.addEventListener(PRESET_CHANGE_EVENT, onPresetChange)
		return () => window.removeEventListener(PRESET_CHANGE_EVENT, onPresetChange)
	}, [])

	return (
		<div className="PresetGallery">
			{THEME_PRESETS.map((preset) => {
				const isActive = activePreset === preset.id
				return (
					<section
						key={preset.id}
						data-zest-preset={preset.id}
						className={isActive ? 'PresetCard isActive' : 'PresetCard'}
						aria-label={`${preset.name} theme preset preview`}
					>
						<div className="PresetCardHeader">
							<div className="PresetCardMeta">
								<z-heading tag="h3" size="xs">
									{preset.name}
								</z-heading>
								<p>{preset.tagline}</p>
								<span className="PresetCardDials">{preset.dials}</span>
							</div>
							<z-button
								size="xs"
								kind={isActive ? 'solid' : 'outline'}
								tone="primary"
								onClick={() => applyPreset(preset.id)}
							>
								{isActive ? 'Active' : 'Try on site'}
							</z-button>
						</div>

						<z-card gap="3" style={{ padding: 'var(--space-4)' }}>
							<div className="PresetSpecimen">
								<div className="PresetSpecimenRow">
									<z-badge tone="primary" size="sm">
										Primary
									</z-badge>
									<z-badge tone="secondary" size="sm">
										Secondary
									</z-badge>
									<z-switch size="sm" is-checked label="Sync" />
								</div>
								<z-input size="sm" aria-label={`${preset.name} sample input`} placeholder="Search workspace…" />
								<z-progress value={68} size="sm" aria-label={`${preset.name} sample progress`} />
								<div className="PresetSpecimenRow">
									<z-button size="sm" kind="solid" tone="primary">
										Continue
									</z-button>
									<z-button size="sm" kind="outline" tone="secondary">
										Inspect
									</z-button>
									<z-button size="sm" kind="ghost">
										Cancel
									</z-button>
								</div>
							</div>
						</z-card>

						<pre className="PresetImport">
							<code>{preset.importPath ? `@import "${preset.importPath}";` : `@import "@tasteee/zest/ink.css"; /* default */`}</code>
						</pre>
					</section>
				)
			})}
		</div>
	)
}
