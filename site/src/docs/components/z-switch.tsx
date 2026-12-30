import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSwitchDoc = () => (
	<ComponentDoc
		tag="z-switch"
		category="Forms"
		description="Apply an on or off setting immediately. Use z-checkbox when the choice waits for form submission."
	>
		<DocExample
			demo="z-switch/use-for-immediate-settings"
			title="Label a setting"
			description="Name the setting so the same label makes sense in both positions."
		/>
		<DocExample
			demo="z-switch/sizes"
			title="Match the controls beside it"
			description="Each size is as tall as a button of the same size. Use xs in a dense panel, with z-field for the label."
		/>
		<DocExample
			demo="z-switch/save-the-new-value-on"
			title="Persist the new state"
			description="Read event.detail.checked from the change event to save the Boolean setting."
		/>
	</ComponentDoc>
)
