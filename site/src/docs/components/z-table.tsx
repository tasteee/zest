import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTableDoc = () => (
	<ComponentDoc
		tag="z-table"
		partTags={['z-table-head', 'z-table-row', 'z-table-cell']}
		category="Data Display"
		description="Composable data table supporting declarative <z-table-head>/<z-table-row>/<z-table-cell> slots as well as columns/rows arrays, with sorting, selection, sticky headers, skeleton loading, expandable rows, and column visibility."
	>
		<DocExample
			demo="z-table/composable"
			title="Composable markup with sorting, selection, and details"
			description="Slot avatars, badges, links, and expandable detail panels directly in HTML while z-table coordinates sorting, selection, and column visibility."
		/>
		<DocExample
			demo="z-table/overview"
			title="Data-driven columns and rows"
			description="Pass columns and rows arrays from JavaScript for quick tabular views."
		/>
	</ComponentDoc>
)
