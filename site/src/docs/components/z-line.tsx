import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZLineDoc = () => (
	<ComponentDoc
		tag="z-line"
		category="Foundations"
		description="Separate adjacent groups with a visual divider. Use z-separator when the break needs a label such as “or”."
	>
		<DocExample
			demo="z-line/divide-stacked-sections"
			title="Divide stacked sections"
			description="A horizontal line stretches to the width of its containing layout."
		/>
		<DocExample
			demo="z-line/separate-inline-metadata"
			title="Separate inline metadata"
			description="A vertical line stretches to match its row."
		/>
		<DocExample
			demo="z-line/choose-the-right-divider"
			title="Choose the right divider"
			description="Use z-separator when the break needs a label; use spacing alone when the relationship remains clear."
		/>
	</ComponentDoc>
)
