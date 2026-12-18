import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSurfaceDoc = () => (
	<ComponentDoc
		tag="z-surface"
		category="Layout"
		description="Give a region a background or border while keeping its layout independent. Use z-card for a distinct item with a title."
	>
		<DocExample
			demo="z-surface/choose-quiet-elevation"
			title="Set the background level"
			description="Set level to 1 to distinguish the project details from the page background."
		/>
		<DocExample
			demo="z-surface/use-tone-for-a-meaningful"
			title="Tint a status message"
			description="Combine kind='soft' with tone='secondary' for a tinted background."
		/>
		<DocExample
			demo="z-surface/keep-the-content-layout-independent"
			title="Space the contents"
			description="Set padding on the surface and use a z-column inside it to space the heading and text."
		/>
	</ComponentDoc>
)
