import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTextareaDoc = () => (
	<ComponentDoc
		tag="z-textarea"
		category="Forms"
		description="Collect a response that may include line breaks. Use z-input when the answer fits on one line."
	>
		<DocExample
			demo="z-textarea/collect-a-short-message"
			title="Set the initial height"
			description="Choose rows for the expected answer length and supply a visible label with z-field."
		/>
		<DocExample
			demo="z-textarea/explain-validation-next-to-the"
			title="Explain how to fix an error"
			description="Set custom-validity on the textarea. Clear it when the response satisfies the rule."
		/>
	</ComponentDoc>
)
