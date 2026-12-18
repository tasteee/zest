import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSubheadingDoc = () => (
	<ComponentDoc
		tag="z-subheading"
		category="Foundations"
		description="Name a group of items with a compact caption. Use z-heading for a section that belongs in the document outline."
	>
		<DocExample
			demo="z-subheading/introduce-a-section"
			title="Introduce a section"
			description="Place the category above the heading that names the section."
		/>
		<DocExample
			demo="z-subheading/label-an-item-group"
			title="Group related items"
			description="Use a short category to distinguish adjacent groups."
		/>
		<DocExample
			demo="z-subheading/avoid-using-it-as-body"
			title="Pair a caption with a description"
			description="Use z-text for longer instructions below the caption."
		/>
	</ComponentDoc>
)
