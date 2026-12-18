import { ComponentDoc, ComponentPart } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZBentoGridDoc = () => (
	<ComponentDoc
		tag="z-bento-grid"
		partTags={['z-bento-item']}
		category="Layout"
		description="Give a featured item more room than its neighbors. For a list of equal-sized results, use z-grid."
	>
		<DocExample
			demo="z-bento-grid/compose-an-intentional-feature-grid"
			title="Set the row height"
			description="The grid sets a shared row height. Each tile can span several rows."
		/>
		<DocExample
			demo="z-bento-grid/use-spans-to-prioritize-not"
			title="Size a featured item"
			description="Set col-span and row-span on the item that needs extra space."
		/>
		<DocExample
			demo="z-bento-grid/make-linked-items-explicit"
			title="Link a tile"
			description="Set href to make the tile a link."
		/>
		<ComponentPart
			tag="z-bento-item"
			description="Place a z-bento-item directly inside z-bento-grid for each tile."
		>
			<DocExample
				demo="z-bento-item/in-a-grid"
				title="Cells in a bento grid"
				description="Set the tile dimensions with col-span and row-span. Use the icon and background slots for artwork."
			/>
		</ComponentPart>
	</ComponentDoc>
)
