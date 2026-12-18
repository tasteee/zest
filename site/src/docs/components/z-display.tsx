import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZDisplayDoc = () => (
	<ComponentDoc
		tag="z-display"
		category="Foundations"
		description="Give a landing page title or headline extra prominence. For section headings in an app, use z-heading."
	>
		<DocExample
			demo="z-display/establish-a-page-hero"
			title="Pair a headline with supporting text"
			description="Place a short category above the headline and a description below it."
		/>
		<DocExample
			demo="z-display/choose-the-semantic-heading"
			title="Set the heading level"
			description="The default is h1. Set tag to match the section’s level in the page outline."
		/>
	</ComponentDoc>
)
