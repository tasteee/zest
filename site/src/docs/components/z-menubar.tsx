import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZMenubarDoc = () => (
	<ComponentDoc
		tag="z-menubar"
		category="Navigation"
		description="Group an application’s commands into persistent menus such as File and Edit. For page destinations, use z-nav-menu."
	>
		<DocExample
			demo="z-menubar/overview"
			title="Compose application menu bars"
			description="Place z-menu children inside z-menubar. ArrowLeft and ArrowRight move across top-level triggers in one tab stop."
		/>
	</ComponentDoc>
)
