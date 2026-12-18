import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSectionDoc = () => (
	<ComponentDoc
		tag="z-section"
		category="Layout"
		description="Separate page regions with vertical spacing and an optional content boundary. Use z-column for spacing within a group."
	>
		<DocExample
			demo="z-section/create-a-page-band"
			title="Set vertical spacing"
			description="Use space for equal spacing above and below a section."
		/>
		<DocExample
			demo="z-section/use-the-built-in-content"
			title="Align content within a section"
			description="Set container and gutter to limit width and add horizontal space inside the section."
		/>
		<DocExample
			demo="z-section/reserve-stronger-spacing-for-a"
			title="Separate major sections"
			description="Increasing space adds room above and below the section without changing gaps inside it."
		/>
	</ComponentDoc>
)
