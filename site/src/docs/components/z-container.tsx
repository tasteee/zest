import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZContainerDoc = () => (
	<ComponentDoc
		tag="z-container"
		category="Layout"
		description="Limit content width and keep gutters aligned across page sections while the background spans the viewport."
	>
		<DocExample
			demo="z-container/set-a-readable-measure"
			title="Align page sections"
			description="Use the same container width and gutter to line up content across sections."
		/>
		<DocExample
			demo="z-container/use-a-smaller-measure-for"
			title="Limit paragraph width"
			description="Choose a narrower container for long passages."
		/>
		<DocExample
			demo="z-container/keep-bands-and-content-separate"
			title="Extend a background"
			description="Apply the background to the parent and constrain only the content inside it."
		/>
	</ComponentDoc>
)
