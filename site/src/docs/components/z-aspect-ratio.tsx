import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAspectRatioDoc = () => (
	<ComponentDoc
		tag="z-aspect-ratio"
		category="Layout"
		description="Reserve a consistent frame for images or video before the media loads, especially in a grid."
	>
		<DocExample
			demo="z-aspect-ratio/overview"
			title="Constrain media to a fixed ratio"
			description="Set ratio to any CSS aspect-ratio expression and combine with radius and fit for responsive frames."
		/>
	</ComponentDoc>
)
