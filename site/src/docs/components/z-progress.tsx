import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZProgressDoc = () => (
	<ComponentDoc
		tag="z-progress"
		category="Data Display"
		description="Show how much work has finished. Use z-spinner when the total is unknown or z-meter for a measurement."
	>
		<DocExample demo="z-progress/overview" title="Report task completion" description="Update value as work finishes. Give each progress bar an accessible name with aria-label." />
	</ComponentDoc>
)
