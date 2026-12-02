import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZIconDoc = () => (
	<ComponentDoc
		tag="z-icon"
		category="Data Display"
		description="A zero-bundle icon primitive backed by registerIconLibrary(). Plug in Lucide, Phosphor, Tabler, Heroicons, or inline SVGs with unified size and --icon-stroke-width tokens."
	>
		<DocExample
			demo="z-icon/overview"
			title="Unified sizing, tone, and stroke weight"
			description="Slot inline SVG markup or resolve icons by name from any registered icon library."
		/>
	</ComponentDoc>
)
