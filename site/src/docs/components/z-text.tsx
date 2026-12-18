import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTextDoc = () => (
	<ComponentDoc
		tag="z-text"
		category="Foundations"
		description="Write a paragraph, description or caption. Use z-inline for a phrase within it and z-heading to introduce a section."
	>
		<DocExample
			demo="z-text/write-the-supporting-sentence"
			title="Add supporting copy"
			description="Use a separate paragraph after the heading so the description stays out of the document outline."
		/>
		<DocExample
			demo="z-text/use-color-as-intent"
			title="Distinguish supporting details"
			description="Use color=&quot;muted&quot; for secondary text and weight to emphasize a value."
		/>
		<DocExample
			demo="z-text/use-semantic-tags-when-needed"
			title="Choose the HTML tag"
			description="The default is a paragraph. Set tag=&quot;span&quot; for text inside another element."
		/>
		<DocExample
			demo="z-text/apply-editorial-treatment-locally"
			title="Emphasize one phrase"
			description="Use z-inline to change the style of a few words within the paragraph."
		/>
	</ComponentDoc>
)
