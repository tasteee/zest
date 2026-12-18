import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZMarkdownDoc = () => (
	<ComponentDoc
		tag="z-markdown"
		category="Specialized"
		description="Render Markdown supplied as text, such as a release note or message. Use z-text for plain text."
	>
		<DocExample demo="z-markdown/overview" title="Render a document" description="Set the content property to the Markdown source." />
		<DocExample
			demo="z-markdown/anchors"
			title="Link to a heading"
			description="Use has-heading-anchors to generate heading IDs and permalinks."
		/>
		<DocExample demo="z-markdown/links" title="Handle links" description="Read the destination from the linkclick event." />
	</ComponentDoc>
)
