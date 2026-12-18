import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZButtonGroupDoc = () => (
	<ComponentDoc
		tag="z-button-group"
		category="Actions"
		description="Keep related actions together, such as Save and a menu of save options. For mutually exclusive modes, use z-toggle-button-group."
	>
		<DocExample
			demo="z-button-group/pair-a-toggle-with-a-dropdown"
			title="Pair an icon toggle with a dropdown"
			description="Name the icon button with aria-label. Match its size to the adjacent grid selector so their edges line up."
		/>
		<DocExample
			demo="z-button-group/keep-sibling-actions-together"
			title="Group related actions"
			description="Each button keeps its own click handler and tab stop."
		/>
		<DocExample
			demo="z-button-group/use-a-vertical-group-for"
			title="Stack buttons vertically"
			description="Add is-vertical to stack buttons in a narrow tool rail."
		/>
	</ComponentDoc>
)
