import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSelectDoc = () => (
	<ComponentDoc
		tag="z-select"
		partTags={['z-option', 'z-option-group']}
		category="Forms"
		description="Choose from a fixed list while conserving space. Use z-combobox for typing to filter or z-radio-group to show every option."
	>
		<DocExample
			demo="z-select/supply-options-as-a-property"
			title="Supply options from JavaScript"
			description="Assign the array to the options property. For static HTML, use z-option children."
		/>
		<DocExample
			demo="z-select/handle-a-committed-choice"
			title="Read a single choice"
			description="Read the committed value from event.detail.value on change."
		/>
		<DocExample
			demo="z-select/nest-options-as-submenus"
			title="Nest options in submenus"
			description="An option with children opens a submenu. Choosing a leaf reports its value and the path to it."
		/>
		<DocExample
			demo="z-select/group-options-under-headings"
			title="Group options under headings"
			description="Set isGroup on a parent to show its children inline. The heading cannot be selected and stays out of the selection path."
		/>
		<DocExample
			demo="z-select/compare-sizes-and-kinds"
			title="Compare sizes and kinds"
			description="The first row shows xs, sm, md, and lg. The second shows outline, soft, and ghost at the default size."
		/>
	</ComponentDoc>
)
