import { ComponentDoc, ComponentPart } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZToggleButtonGroupDoc = () => (
	<ComponentDoc
		tag="z-toggle-button-group"
		partTags={['z-toggle-button-group-item']}
		category="Actions"
		description="Let people choose between modes or combine formatting options. Use z-button-group for independent commands."
	>
		<DocExample
			demo="z-toggle-button-group/choose-one-mode"
			title="Choose one mode"
			description="Selecting a mode releases the previously pressed item."
		/>
		<DocExample
			demo="z-toggle-button-group/select-several-formatting-options"
			title="Select several formatting options"
			description="Add is-multiple to let people combine bold, italic and underline."
		/>
		<DocExample
			demo="z-toggle-button-group/soften-the-selected-item"
			title="Soften the selected item"
			description="In a quiet toolbar, set the item's CSS properties on the group. The border keeps the selected item clear without relying on the tint alone."
		/>
		<DocExample
			demo="z-toggle-button-group/persist-the-group-selection"
			title="Read the group selection"
			description="Read event.detail.value on change. With is-multiple, it contains an array of selected values. In single mode it holds the selected value or undefined."
		/>
		<ComponentPart
			tag="z-toggle-button-group-item"
			description="Give each item a unique value. The parent group tracks the selection and emits change."
		>
			<DocExample
				demo="z-toggle-button-group-item/give-every-item-a-stable"
				title="Give every item a stable value"
				description="Keep values stable so you can rename labels without breaking saved selections."
			/>
			<DocExample
				demo="z-toggle-button-group-item/set-initial-state-declaratively"
				title="Set initial state declaratively"
				description="Set value on the group to an array of initially selected values, even in single mode."
			/>
		</ComponentPart>
	</ComponentDoc>
)
