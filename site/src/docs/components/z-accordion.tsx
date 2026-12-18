import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAccordionDoc = () => (
	<ComponentDoc
		tag="z-accordion"
		category="Navigation"
		description="Group related questions when readers may need to compare answers. For a single expandable section, use z-collapsible."
	>
		<DocExample
			demo="z-accordion/keep-one-answer-in-focus"
			title="Single expansion"
			description="Opening a section closes its siblings by default."
		/>
		<DocExample
			demo="z-accordion/allow-comparison"
			title="Compare answers"
			description="Set type=&quot;multiple&quot; to keep several sections open."
		/>
	</ComponentDoc>
)
