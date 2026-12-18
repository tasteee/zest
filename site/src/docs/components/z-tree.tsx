import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTreeDoc = () => (
	<ComponentDoc
		tag="z-tree"
		partTags={['z-tree-item']}
		category="Data Display"
		description="Browse nested items such as folders and files. Use z-list when the items have no parent-child relationships."
	>
		<DocExample demo="z-tree/overview" title="Expand a file tree" description="Pass nested children in the items array. Use stable IDs so selection survives a change of label." />
	</ComponentDoc>
)
