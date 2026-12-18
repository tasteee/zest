import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZEmptyStateDoc = () => (
	<ComponentDoc
		tag="z-empty-state"
		category="Specialized"
		description="Explain why a collection has no items and offer the next useful action. Use z-skeleton while results are still loading."
	>
		<DocExample demo="z-empty-state/overview" title="Offer a next step" description="For a new workspace, give the reader a way to create the first project." />
	</ComponentDoc>
)
