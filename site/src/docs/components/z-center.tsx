import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZCenterDoc = () => (
	<ComponentDoc
		tag="z-center"
		category="Layout"
		description="Center a single block such as an empty state within the available space. Use z-container to limit page width."
	>
		<DocExample
			demo="z-center/center-an-empty-state"
			title="Center an empty state"
			description="Give the parent a minimum height so the content has room to center vertically."
		/>
		<DocExample
			demo="z-center/constrain-the-inner-measure"
			title="Limit line length"
			description="Use max-width to keep a centered paragraph readable on wide screens."
		/>
		<DocExample
			demo="z-center/do-not-center-routine-page"
			title="Align a reading column"
			description="Use a column to keep the label and instructions aligned at the start."
		/>
	</ComponentDoc>
)
