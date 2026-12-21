import { Link } from 'wouter'
import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSortableDoc = () => (
	<ComponentDoc
		tag="z-sortable"
		category="Specialized"
		description="Let people reorder a list by dragging. Save the updated order in your application and offer a keyboard alternative."
	>
		<DocExample demo="z-sortable/overview" title="Save the new order" description="On sort, move the item from oldIndex to newIndex in your application data." />
		<z-text>To move cards across columns, give the lists the same group name. The sort event then includes from and to.
			See the <Link href="/blocks/kanban">Kanban board</Link>.</z-text>
	</ComponentDoc>
)
