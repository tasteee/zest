import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSkeletonDoc = () => (
	<ComponentDoc
		tag="z-skeleton"
		category="Data Display"
		description="Reserve the shape of content while it loads. Use z-empty-state once you know the result is empty."
	>
		<DocExample demo="z-skeleton/overview" title="Reserve space while loading" description="Match the shapes and widths to the content that will replace them." />
	</ComponentDoc>
)
