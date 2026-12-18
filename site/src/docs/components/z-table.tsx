import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTableDoc = () => (
	<ComponentDoc
		tag="z-table"
		partTags={['z-table-head', 'z-table-row', 'z-table-cell']}
		category="Data Display"
		description="Compare records by column, sort rows or inspect row details. Use z-list when each item reads independently."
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
