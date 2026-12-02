import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZVisuallyHiddenDoc = () => (
	<ComponentDoc
		tag="z-visually-hidden"
		category="Layout"
		description="A screen-reader-only utility element that keeps content in the accessibility tree while concealing it visually. Set is-focusable for skip links."
	>
		<DocExample
			demo="z-visually-hidden/overview"
			title="Expose screen-reader context and skip links"
			description="Use z-visually-hidden for assistive text or combine with is-focusable so keyboard users reveal skip links on Tab."
		/>
	</ComponentDoc>
)
