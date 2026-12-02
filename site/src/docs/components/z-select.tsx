import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSelectDoc = () => (
	<ComponentDoc
		tag="z-select"
		partTags={['z-option', 'z-option-group']}
		category="Forms"
		description="A compact dropdown supporting declarative <z-option>/<z-option-group> children or an options array, single or multi-select, and cascading submenus."
	>
		<DocExample
			demo="z-select/supply-options-as-a-property"
			title="Supply options from JavaScript"
			description="Array-valued props are passed from JavaScript or React, not written as an HTML attribute. Wrap standalone selects in z-field for their visible and accessible name."
		/>
		<DocExample
			demo="z-select/handle-a-committed-choice"
			title="Handle a committed choice"
			description="The change event reports the selected value."
		/>
		<DocExample
			demo="z-select/nest-options-as-submenus"
			title="Nest options as submenus"
			description="Give an option children to make it a branch that opens a cascading submenu. Only leaves can be selected, value stays a single string, and change also reports the path of values from the root down to the leaf."
		/>
		<DocExample
			demo="z-select/group-options-under-headings"
			title="Group options under headings"
			description="Add isGroup to an option with children to show them inline under a heading instead of in a submenu: one flat, scrollable list, every option one click away. A group is never selected and never part of the change path. Mix plain options and groups freely."
		/>
		<DocExample
			demo="z-select/compare-sizes-and-kinds"
			title="Compare sizes and kinds"
			description="The first row shows xs, sm, md, and lg. The second shows outline, soft, and ghost at the default size."
		/>
	</ComponentDoc>
)
