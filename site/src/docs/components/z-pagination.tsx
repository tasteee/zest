import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZPaginationDoc = () => (
	<ComponentDoc
		tag="z-pagination"
		category="Data Display"
		description="Split results into pages people can revisit. Use z-virtual-list for continuous scrolling through a large list."
	>
		<DocExample demo="z-pagination/overview" title="Move between pages" description="Set total to the page count and page to the current page. Read event.detail.page on change to load the next results." />
	</ComponentDoc>
)
