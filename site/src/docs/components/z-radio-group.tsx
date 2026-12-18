import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZRadioGroupDoc = () => (
	<ComponentDoc
		tag="z-radio-group"
		category="Forms"
		description="Ask for one answer from a visible set of options. Use z-select when the list needs to collapse."
	>
		<DocExample
			demo="z-radio-group/ask-one-clear-question"
			title="Name the group"
			description="Use aria-label on a standalone group. Give each option a distinct value."
		/>
		<DocExample
			demo="z-radio-group/persist-the-selected-value"
			title="Save the selection"
			description="Listen for change on the group and read event.detail.value."
		/>
	</ComponentDoc>
)
