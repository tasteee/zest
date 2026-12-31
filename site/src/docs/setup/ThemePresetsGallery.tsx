import { useSyncExternalStore } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { getTheme, subscribeToTheme } from '@tasteee/zest'
import { Link } from 'wouter'
import { applyPreset, THEME_PRESETS, usePreset } from '@app/docs/preset-storage'
import './ThemePresetsGallery.css'

export const ThemePresetsGallery = () => {
	const active = usePreset()
	const mode = useSyncExternalStore(subscribeToTheme, getTheme, getTheme)

	return (
		<div className="PresetGallery">
			{THEME_PRESETS.map((preset, index) => {
				const isActive = active === preset.id
				return (
					<section
						key={preset.id}
						data-zest-preset={preset.id}
						data-theme={mode}
						className="PresetCard"
						aria-label={`${preset.name} preview`}
					>
						<z-eyebrow>{String(index + 1).padStart(2, '0')}/{preset.id === 'ink' ? 'Zest default' : 'Brand study'}</z-eyebrow>
						<img
							alt={`Fieldline sales dashboard in ${preset.name} ${mode} mode`}
							src={`${import.meta.env.BASE_URL}media/studio-${preset.id}-${mode}.jpg`}
							width="1360" height="850"
						/>
						<z-row gap="3" alignsY="center" doesWrap>
							<z-heading tag="h3" size="xs">{preset.name}</z-heading>
							{isActive && <z-badge kind="outline" size="sm">Active</z-badge>}
						</z-row>
						<z-text>{preset.tagline}</z-text>
						<span className="PresetType">{preset.dials}</span>
						<z-row gap="4" alignsY="center" doesWrap className="PresetActions">
							<z-button aria-label={isActive ? `Selected ${preset.name}` : `Apply preset ${preset.name}`} size="sm" tone="primary" isDisabled={isActive} onClick={() => applyPreset(preset.id)}>
								{isActive ? 'Selected' : 'Apply preset'}
							</z-button>
							<Link
								href={`~${import.meta.env.BASE_URL}studio`}
								className="PresetExplore"
								onClick={() => applyPreset(preset.id)}
							>
								Try in Studio <ArrowUpRight size={14} aria-hidden="true" />
							</Link>
						</z-row>
					</section>
				)
			})}
		</div>
	)
}
