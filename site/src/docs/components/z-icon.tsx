import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZIconDoc = () => (
	<ComponentDoc
		tag="z-icon"
		category="Data Display"
		description="Align an icon with nearby text or controls. Give icon-only actions a name on the enclosing button."
	>
		<DocExample
			demo="z-icon/overview"
			title="Unified sizing, tone, and stroke weight"
			description="Slot inline SVG markup or resolve icons by name from any registered icon library."
		/>
	</ComponentDoc>
)
