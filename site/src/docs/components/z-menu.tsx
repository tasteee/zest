import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZMenuDoc = () => (
	<ComponentDoc
		tag="z-menu"
		partTags={['z-menu-item', 'z-menu-label', 'z-menu-separator']}
		description="Offer actions for the current object. Use z-select when the choice is a value to submit with a form."
	>
		<DocExample
			demo="z-menu/collect-object-actions"
			title="Group commands"
			description="Put the button in the trigger slot and separate groups of commands with z-menu-separator."
		/>
		<DocExample
			demo="z-menu/rich-rows"
			title="Customize a row"
			description="Put icons, avatars or badges inside a menu item."
		/>
		<DocExample
			demo="z-menu/offer-a-choice"
			title="Manage checked items"
			description="Use radio rows for a single choice and checkbox rows for independent options. Update is-checked when select fires."
		/>
		<DocExample
			demo="z-menu/align-to-the-trigger-edge"
			title="Align to the end"
			description="Set align=&quot;end&quot; near the edge of a card to align the menu with its trigger."
		/>
		<DocExample
			demo="z-menu/handle-the-selected-command"
			title="Run a command"
			description="Listen for select on the menu to handle pointer and keyboard choices in the same place."
		/>
		<DocExample
			demo="z-menu/from-data"
			title="Or drive it from data"
			description="For data-driven menus, set the items array instead of writing children."
		/>
	</ComponentDoc>
)
