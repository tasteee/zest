import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZInlineDoc = () => (
	<ComponentDoc
		tag="z-inline"
		category="Foundations"
		description="Style a word or phrase inside a sentence without starting a new paragraph. Use z-text for the surrounding copy."
	>
		<DocExample
			demo="z-inline/emphasize-within-a-sentence"
			title="Emphasize a phrase"
			description="The phrase inherits the surrounding font size."
		/>
		<DocExample
			demo="z-inline/add-a-quiet-aside"
			title="Add a qualification"
			description="Use the muted color to distinguish a qualification from the main statement."
		/>
		<DocExample
			demo="z-inline/preserve-heading-rhythm"
			title="Style part of a heading"
			description="Place the phrase inside the heading so it remains part of the same heading."
		/>
	</ComponentDoc>
)
