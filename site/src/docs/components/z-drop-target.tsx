import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZDropTargetDoc = () => (
	<ComponentDoc
		tag="z-drop-target"
		category="Specialized"
		description="Mark where a z-draggable item can land. For files dragged from the desktop, use z-dropzone."
	>
		<DocExample demo="z-drop-target/overview" title="Accept a card" description="Choose which types to accept from the same group. A mismatched item puts the target in the reject state." />
	</ComponentDoc>
)
