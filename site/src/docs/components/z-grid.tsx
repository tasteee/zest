import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZGridDoc = () => (
	<ComponentDoc
		tag="z-grid"
		category="Layout"
		description="Line up items across rows and columns. Use z-row when items can wrap independently."
	>
		<DocExample
			demo="z-grid/use-a-known-track-count"
			title="Set the column count"
			description="Choose columns when every row should have the same number of cells."
		/>
		<DocExample
			demo="z-grid/let-available-space-decide"
			title="Fit columns to available space"
			description="Set min-column-width to fit as many equal columns as the container allows."
		/>
		<DocExample
			demo="z-grid/make-repeated-information-scannable"
			title="Compare repeated items"
			description="Keep each record’s title and value in the same position across cells."
		/>
	</ComponentDoc>
)
