import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZDialogDoc = () => (
	<ComponentDoc
		tag="z-dialog"
		category="Overlays"
		description="Keep focus on a short task without leaving the page. Use z-alert-dialog when the task is simply to confirm or cancel."
	>
		<DocExample
			demo="z-dialog/structure-an-editing-task"
			title="Open from a trigger"
			description="Put the opener in the trigger slot. The dialog provides a close button and closes on Escape or a backdrop click. Set is-static to block Escape and backdrop clicks."
		/>
		<DocExample
			demo="z-dialog/control-state-from-the-application"
			title="Control a dialog from your app"
			description="Set isOpen to true to open the dialog and false after a successful save. Listen for close to catch every dismissal, including the built-in close button."
		/>
		<DocExample
			demo="z-dialog/adapt-into-a-mobile-drawer"
			title="Switch to a drawer"
			description="Set drawer-below to use a bottom drawer on narrow screens."
		/>
	</ComponentDoc>
)
