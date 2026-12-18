import { ComponentDoc, ComponentPart } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZToolbarDoc = () => (
	<ComponentDoc
		tag="z-toolbar"
		partTags={['z-toolbar-group']}
		category="Actions"
		description="Make related controls a single stop in the tab order. Use z-row for actions that should each remain separate tab stops."
	>
		<DocExample
			demo="z-toolbar/build-a-compact-editor-toolbar"
			title="Build a compact editor toolbar"
			description="Press Tab to enter the toolbar, then use the arrow keys to move between controls."
		/>
		<DocExample
			demo="z-toolbar/collapse-overflow-into-a-menu"
			title="Collapse overflow into a menu"
			description="Set overflow='menu' to move controls into a menu when space runs out."
		/>
		<DocExample
			demo="z-toolbar/use-groups-to-name-relationships"
			title="Name each group"
			description="Wrap each set of controls in a z-toolbar-group and name it with aria-label."
		/>
		<DocExample
			demo="z-toolbar/choose-the-right-orientation"
			title="Stack tools vertically"
			description="Add is-vertical to stack tools in a side rail."
		/>
		<ComponentPart
			tag="z-toolbar-group"
			description="Group controls that act on the same part of a document."
		>
			<DocExample
				demo="z-toolbar-group/group-related-formatting-controls"
				title="Name the formatting controls"
				description="Use aria-label to name the group for screen readers without adding a visible heading."
			/>
			<DocExample
				demo="z-toolbar-group/separate-groups-not-every-control"
				title="Separate groups with a line"
				description="Place a vertical z-line between the History and Insert groups."
			/>
		</ComponentPart>
	</ComponentDoc>
)
