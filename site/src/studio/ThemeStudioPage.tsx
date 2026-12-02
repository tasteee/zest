import { useEffect } from 'react'
import { setThemePreference } from '@tasteee/zest'
import '@app/docs/ColorPalette.css'
import { CrmScene } from './crm/CrmScene'
import { StudioDock } from './StudioDock'

const THEME_STORAGE_KEY = 'zest-theme-preference'

/*
 * Standalone full-screen Theme Studio page.
 * Renders the live Sales CRM scene at 100% viewport with the floating
 * Theme Studio dock anchored at bottom-center. Defaults to light theme
 * when the visitor has not saved a theme preference yet.
 */
export const ThemeStudioPage = () => {
	useEffect(() => {
		try {
			if (!window.localStorage.getItem(THEME_STORAGE_KEY)) {
				setThemePreference('light')
			}
		} catch {
			setThemePreference('light')
		}
	}, [])

	return (
		<div className="ThemeStudioStandalone">
			<CrmScene />
			<StudioDock />
		</div>
	)
}
