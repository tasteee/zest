import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZVisuallyHiddenDoc = () => (
	<ComponentDoc
		tag="z-visually-hidden"
		category="Layout"
		description="Keep context available to screen readers, such as the item name in a repeated action. Use a focusable skip link for keyboard navigation."
	>
		<DocExample
			demo="z-visually-hidden/overview"
			title="Expose screen-reader context and skip links"
			description="Use z-visually-hidden for assistive text or combine with is-focusable so keyboard users reveal skip links on Tab."
		/>
	</ComponentDoc>
)
