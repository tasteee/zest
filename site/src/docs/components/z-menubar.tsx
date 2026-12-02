import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZMenubarDoc = () => (
	<ComponentDoc
		tag="z-menubar"
		category="Navigation"
		description="A desktop-grade horizontal menu bar (File / Edit / View) composing z-menu children with roving tabindex, RTL-aware arrow movement, and hover switching."
	>
		<DocExample
			demo="z-menubar/overview"
			title="Compose application menu bars"
			description="Place z-menu children inside z-menubar. ArrowLeft and ArrowRight move across top-level triggers in one tab stop."
		/>
	</ComponentDoc>
)
