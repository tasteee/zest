import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAttachmentChipDoc = () => (
	<ComponentDoc
		tag="z-attachment-chip"
		category="Forms"
		description="Show files waiting to be sent in a compact composer. Use z-file-attachment when each file needs progress or retry controls."
	>
		<DocExample
			demo="z-attachment-chip/overview"
			title="Reflect upload state"
			description="Update progress during upload. Handle retry and remove using the file’s value."
		/>
	</ComponentDoc>
)
