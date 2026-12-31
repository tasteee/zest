import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTooltipDoc = () => (
	<ComponentDoc
		tag="z-tooltip"
		description="Add a short explanation on hover or focus. Give the trigger its own accessible name and keep required instructions visible."
	>
		<DocExample
			demo="z-tooltip/placements"
			title="Position a hint"
			description="Hover or focus a trigger. If the tooltip would run off screen, it flips or shifts to stay visible. The pointer passes through it, so it never blocks what is under it. Give icon buttons an aria-label."
		/>
	</ComponentDoc>
)
