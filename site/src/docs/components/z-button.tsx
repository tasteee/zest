import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZButtonDoc = () => (
	<ComponentDoc
		tag="z-button"
		category="Actions"
		description="Run an action, submit a form or open a panel. Use z-link for a destination that someone might open in another tab."
	>
		<DocExample
			demo="z-button/establish-action-hierarchy"
			title="Primary and secondary actions"
			description="Give the submit button a solid fill and use outline or plain for alternatives."
		/>
		<DocExample
			demo="z-button/choose-kind-before-color"
			title="Combine kind and tone"
			description="Change kind to adjust the fill and border. Change tone to apply a color role."
		/>
		<DocExample
			demo="theming/compact-editor-toolbar"
			title="Compact settings trigger"
			description="Set size=&quot;xs&quot; and place an icon or chevron in the start or end slot."
		/>
		<DocExample
			demo="z-button/represent-pending-work-honestly"
			title="Prevent repeat submissions"
			description="Set is-loading while the request runs. It disables the button until you clear it."
		/>
		<DocExample
			demo="z-button/use-a-button-inside-a"
			title="Submit a form"
			description="Set type=&quot;submit&quot; to submit the nearest form. The default type is button."
		/>
	</ComponentDoc>
)
