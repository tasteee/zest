import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZThemeSwitcherDoc = () => (
	<ComponentDoc
		tag="z-theme-switcher"
		category="Actions"
		description="Let people choose a color theme and remember it across visits. Set data-theme directly for a fixed theme."
	>
		<DocExample
			demo="z-theme-switcher/segmented"
			title="Segmented"
			description="Light, dark and system as one joined control. System follows the operating system."
		/>
		<DocExample
			demo="z-theme-switcher/icon-toggle"
			title="Icon toggle"
			description='Use kind="icon" for a crowded header. It flips between light and dark and has no system state.'
		/>
		<DocExample demo="z-theme-switcher/sizes" title="Sizes" description="Match the switcher size to adjacent controls in the header." />
		<DocExample
			demo="z-theme-switcher/read-the-theme"
			title="Read the theme"
			description="The change event fires on a user choice. getTheme(), setThemePreference() and subscribeToTheme() let an app read or set the same state."
		/>
	</ComponentDoc>
)
