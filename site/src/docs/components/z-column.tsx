import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZColumnDoc = () => (
	<ComponentDoc
		tag="z-column"
		category="Layout"
		description="Stack items vertically and control the space between them. Use z-grid when items in adjacent columns must line up."
	>
		<DocExample
			demo="z-column/a-content-stack"
			title="Stack content"
			description="Set gap on the column to space all children evenly."
		/>
		<DocExample
			demo="z-column/vertical-distribution"
			title="Distribute extra space"
			description="Give the column a height before distributing unused vertical space."
		/>
		<DocExample
			demo="z-column/center-a-focused-state"
			title="Center a group"
			description="Use aligns-x=&quot;center&quot; to center children horizontally."
		/>
	</ComponentDoc>
)
