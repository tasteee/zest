import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZToasterDoc = () => (
	<ComponentDoc
		tag="z-toaster"
		description="Acknowledge a completed action without interrupting the next task. Use z-alert when the message needs to stay visible."
	>
		<DocExample
			demo="z-toaster/show-a-toast"
			title="Show a timed message"
			description="Pass a string for a short message or an object for tone and duration in milliseconds. The default timeout is four seconds."
		/>
		<DocExample
			demo="z-toaster/hide-and-clear"
			title="Dismiss a message"
			description="Call the function returned by show() to hide that toast. Use toaster.hide(id) for a known ID or toaster.clear() for all messages."
		/>
		<DocExample
			demo="z-toaster/update-in-place"
			title="Update a running task"
			description="Reuse the same ID to replace the message and restart its timeout without adding another toast."
		/>
	</ComponentDoc>
)
