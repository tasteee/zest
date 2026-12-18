import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZBadgeDoc = () => (
	<ComponentDoc
		tag="z-badge"
		category="Data Display"
		description="Mark a read-only status or count, such as “Draft” or “3 unread”. Use z-chip if the reader can select or remove it."
	>
		<DocExample demo="z-badge/tints-kinds" title="Choose a fill" description="Compare soft, solid and outline badges against the same background." />
		<DocExample
			demo="z-badge/interactive"
			title="Add an icon or count"
			description="Place content in the start and end slots. Use is-dot to add a status dot."
		/>
	</ComponentDoc>
)
