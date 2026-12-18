import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZPopoverDoc = () => (
	<ComponentDoc
		tag="z-popover"
		category="Overlays"
		description="Open a small panel beside its trigger while the rest of the page stays available. Use z-dialog for a task that must hold focus."
	>
		<DocExample
			demo="z-popover/anchor-compact-controls-to-a"
			title="Attach a panel to a button"
			description="Place the button in the trigger slot. Click outside or press Escape to dismiss the panel."
		/>
		<DocExample
			demo="z-popover/observe-open-state"
			title="Track open state"
			description="Read the resulting state from toggle to update the surrounding UI."
		/>
	</ComponentDoc>
)
