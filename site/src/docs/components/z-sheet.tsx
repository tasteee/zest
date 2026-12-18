import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSheetDoc = () => (
	<ComponentDoc
		tag="z-sheet"
		category="Overlays"
		description="Open a panel from the edge for filters or navigation that need more room than a z-popover."
	>
		<DocExample
			demo="z-sheet/keep-filter-actions-available"
			title="Keep filter actions available"
			description="The trigger opens the sheet. The built-in close button, Escape and backdrop click all dismiss it. Listen for close to reset unsaved filters."
		/>
		<DocExample
			demo="z-sheet/choose-the-edge-to-match"
			title="Open from the left"
			description="Set side='left' for a navigation panel. Add is-static to ignore Escape and backdrop clicks. The close button stays available unless you set is-close-hidden."
		/>
	</ComponentDoc>
)
