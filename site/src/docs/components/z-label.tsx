import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZLabelDoc = () => (
	<ComponentDoc
		tag="z-label"
		category="Foundations"
		description="Style a short caption such as “Last updated”. Use z-field for a form label or wrap the caption in a native label linked to the control."
	>
		<DocExample
			demo="z-label/name-a-field"
			title="Focus an input on click"
			description="Match the native label’s for attribute to the input’s id. Using aria-labelledby alone supplies a name without click behavior."
		/>
		<DocExample
			demo="z-label/clarify-optionality"
			title="Keep optional text separate"
			description="Place “Optional” beside the label to keep it out of the input’s accessible name."
		/>
		<DocExample
			demo="z-label/use-labels-for-compact-metadata"
			title="Name a static value"
			description="For read-only metadata, use the caption on its own."
		/>
	</ComponentDoc>
)
