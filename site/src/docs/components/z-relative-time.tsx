import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZRelativeTimeDoc = () => (
	<ComponentDoc
		tag="z-relative-time"
		category="Data Display"
		description="Show how recently something happened, such as the last sync. Include the exact date when a deadline matters."
	>
		<DocExample demo="z-relative-time/overview" title="Show elapsed time" description="Pass an ISO timestamp to datetime. Include a time zone offset or UTC to identify the same instant for every reader." />
	</ComponentDoc>
)
