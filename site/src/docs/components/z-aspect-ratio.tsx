import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAspectRatioDoc = () => (
	<ComponentDoc
		tag="z-aspect-ratio"
		category="Layout"
		description="A media frame primitive that constrains its child to a fixed aspect ratio (16/9, 4/3, 1, 21/9) with configurable object-fit and corner radius."
	>
		<DocExample
			demo="z-aspect-ratio/overview"
			title="Constrain media to a fixed ratio"
			description="Set ratio to any CSS aspect-ratio expression and combine with radius and fit for responsive frames."
		/>
	</ComponentDoc>
)
