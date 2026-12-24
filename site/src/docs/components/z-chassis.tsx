import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZChassisDoc = () => (
	<ComponentDoc
		tag="z-chassis"
		description="Frame an application preview with a rail and an inset screen. Use z-surface for a plain panel."
	>
		<DocExample
			demo="z-chassis/device"
			title="Place navigation in the rail"
			description="Use the sidebar and sidebar-footer slots for navigation, and optional top-bar, right-bar, and bottom-bar slots around the screen. The default slot fills the screen."
		/>
		<DocExample
			demo="z-chassis/expand-on-hover"
			title="Expand the rail on hover"
			description="Use rail-width and rail-collapsed-width to set the two widths."
		/>
	</ComponentDoc>
)
