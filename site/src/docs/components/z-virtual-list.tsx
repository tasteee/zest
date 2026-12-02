import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZVirtualListDoc = () => (
	<ComponentDoc
		tag="z-virtual-list"
		category="Data Display"
		description="High-performance virtualized list and multi-column grid container supporting fixed or ResizeObserver-driven dynamic row sizing, scroll anchoring, keyed DOM reuse, horizontal scrolling, and infinite-scroll detection."
	>
		<DocExample
			demo="z-virtual-list/overview"
			title="10,000-row virtualized list"
			description="Only the visible rows plus overscan are mounted in the DOM at any moment, keeping scroll smooth even on huge datasets."
		/>
	</ComponentDoc>
)
