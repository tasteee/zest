import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZFilterDoc = () => (
	<ComponentDoc
		tag="z-filter"
		category="Forms"
		description="Narrow a visible result set by a single category. Use z-select to collect a form value."
	>
		<DocExample
			demo="z-filter/filter-a-result-set"
			title="Filter results"
			description="Choose an option to collapse the filter into a pill. Clear it to restore the full result set."
		/>
		<DocExample
			demo="z-filter/drill-into-a-hierarchy"
			title="Drill into a hierarchy"
			description="Branches reveal their children while retaining the path needed to go back."
		/>
	</ComponentDoc>
)
