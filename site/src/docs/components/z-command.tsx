import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZCommandDoc = () => (
	<ComponentDoc
		tag="z-command"
		partTags={['z-command-item']}
		description="Help keyboard users find an action by typing its name. Use z-menu for a short list tied to one object."
	>
		<DocExample
			demo="z-command/group-commands-for-scanning"
			title="Search commands"
			description="Set a stable value for each action. The search matches labels and keywords."
		/>
		<DocExample
			demo="z-command/compose-rows"
			title="Customize the results"
			description="Put markup in each item. Use the empty slot for no matches and footer for keyboard hints."
		/>
		<DocExample
			demo="z-command/open-from-an-application-shortcut"
			title="Open from a shortcut"
			description="Set isOpen in your keyboard handler to open the palette without a visible trigger."
		/>
		<DocExample
			demo="z-command/dispatch-the-selected-action"
			title="Run a command"
			description="Read the selected command from the select event and dispatch it in your app."
		/>
	</ComponentDoc>
)
