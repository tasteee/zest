import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZDraggableDoc = () => (
	<ComponentDoc
		tag="z-draggable"
		category="Specialized"
		description="Let people move an item to a matching z-drop-target. Use z-sortable for reordering siblings."
	>
		<DocExample demo="z-draggable/overview" title="Send an item to a drop target" description="Match the group on both elements and include the draggable’s type in the target’s accept list." />
	</ComponentDoc>
)
