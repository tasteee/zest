import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZHeadingDoc = () => (
	<ComponentDoc
		tag="z-heading"
		category="Foundations"
		description="Introduce a section in the document outline. Set the tag explicitly when the heading level differs from the default for its size."
	>
		<DocExample
			demo="z-heading/choose-hierarchy-before-scale"
			title="Default heading levels"
			description="The largest size maps to h1 and the smallest to h6."
		/>
		<DocExample
			demo="z-heading/decouple-visual-size-from-document"
			title="Override the heading level"
			description="Set tag=&quot;h2&quot; to keep a section at the same level when you change its size."
		/>
		<DocExample
			demo="z-heading/pair-titles-with-body-copy"
			title="Add a description"
			description="Put supporting text in a sibling z-text so it stays out of the heading’s accessible name."
		/>
	</ComponentDoc>
)
