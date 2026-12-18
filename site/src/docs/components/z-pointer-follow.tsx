import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZPointerFollowDoc = () => (
	<ComponentDoc
		tag="z-pointer-follow"
		category="Specialized"
		description="Add a pointer effect to a specific region. Keep actions usable without a mouse."
	>
		<DocExample
			demo="z-pointer-follow/scoped-default"
			title="Track a region"
			description="Wrap the region to keep the effect within its bounds."
		/>
		<DocExample
			demo="z-pointer-follow/fixed-page-level"
			title="Track the page"
			description="The fixed option replaces the page cursor. This example shows the markup only."
		/>
	</ComponentDoc>
)
