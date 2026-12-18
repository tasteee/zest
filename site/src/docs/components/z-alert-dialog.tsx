import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAlertDialogDoc = () => (
	<ComponentDoc
		tag="z-alert-dialog"
		category="Overlays"
		description="Ask for a decision before an irreversible action. Run the action only after the confirm event."
	>
		<DocExample
			demo="z-alert-dialog/confirm-a-destructive-action"
			title="Confirm deletion"
			description="Clicking the backdrop or pressing Escape cancels the action. Add is-static to require a button choice."
		/>
		<DocExample
			demo="z-alert-dialog/perform-the-action-only-after"
			title="Handle the decision"
			description="Run the delete request on confirm. Use cancel to handle a declined action and close for cleanup after either choice."
		/>
	</ComponentDoc>
)
