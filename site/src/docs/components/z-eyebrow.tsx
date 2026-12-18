import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZEyebrowDoc = () => (
	<ComponentDoc
		tag="z-eyebrow"
		category="Foundations"
		description="Place a short category above a title, optionally with a rule. Use z-heading for the title itself."
	>
		<DocExample
			demo="z-eyebrow/introduce-a-section"
			title="Label a section"
			description="Set the gap between the category and title on the surrounding column."
		/>
		<DocExample
			demo="z-eyebrow/stretch-the-rule-across-a"
			title="Extend the rule"
			description="Use is-full-width to let the rule fill the space after the text."
		/>
	</ComponentDoc>
)
