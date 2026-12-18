import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZVirtualListDoc = () => (
	<ComponentDoc
		tag="z-virtual-list"
		category="Data Display"
		description="Render the visible portion of a long scrolling collection. Use z-list when all items can fit comfortably in the DOM."
	>
		<DocExample
			demo="z-virtual-list/overview"
			title="Scroll through 10,000 rows"
			description="Match item-height to the rendered row height so the list can calculate which rows to mount."
		/>
	</ComponentDoc>
)
