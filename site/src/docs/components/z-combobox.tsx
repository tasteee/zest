import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZComboboxDoc = () => (
	<ComponentDoc
		tag="z-combobox"
		category="Forms"
		description="Let people narrow a long list by typing. For a short list that fits in a dropdown, use z-select."
	>
		<DocExample
			demo="z-combobox/search-a-known-option-set"
			title="Filter by label"
			description="Pass an array to the options property. Typing narrows the list by label."
		/>
		<DocExample
			demo="z-combobox/store-the-committed-choice"
			title="Read the selection"
			description="Use the change event to store the selected value separately from the search text."
		/>
	</ComponentDoc>
)
