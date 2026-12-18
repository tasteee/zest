import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZChipDoc = () => (
	<ComponentDoc
		tag="z-chip"
		category="Forms"
		description="Let people toggle a filter or remove a tag. For a status that cannot change on click, use z-badge."
	>
		<DocExample
			demo="z-chip/toggle-and-remove"
			title="Toggle and remove"
			description="A chip toggles on click. is-removable adds an × and makes Delete fire remove; the listener takes it out."
		/>
	</ComponentDoc>
)
