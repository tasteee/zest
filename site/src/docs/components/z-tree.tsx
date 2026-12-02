import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTreeDoc = () => (
	<ComponentDoc
		tag="z-tree"
		partTags={['z-tree-item']}
		category="Data Display"
		description="A hierarchical tree supporting declarative <z-tree-item> children or a recursive items array, with expand/collapse, single/multiple selection, and full keyboard navigation."
	>
		<DocExample demo="z-tree/overview" title="Overview" description="" />
	</ComponentDoc>
)
