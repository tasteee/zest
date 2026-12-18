import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZHoverCardDoc = () => (
	<ComponentDoc
		tag="z-hover-card"
		category="Overlays"
		description="Preview details about a person or link without leaving the page. Keep essential information available at the destination."
	>
		<DocExample
			demo="z-hover-card/preview-a-profile"
			title="Preview a profile"
			description="Keep the trigger link usable so readers can open the profile directly."
		/>
		<DocExample
			demo="z-hover-card/tune-for-intentional-hover"
			title="Tune for intentional hover"
			description="A modest open delay avoids flicker while scanning. Leave enough close delay to move the pointer into the preview."
		/>
	</ComponentDoc>
)
