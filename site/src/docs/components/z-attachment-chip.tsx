import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAttachmentChipDoc = () => (
	<ComponentDoc
		tag="z-attachment-chip"
		category="Forms"
		description="Compact staged-file chip for upload queues, dropzones, and composers with thumbnail or file-type icon, upload progress bar, error/retry state, and remove button."
	>
		<DocExample
			demo="z-attachment-chip/overview"
			title="Staged file chips"
			description="Compact inline chips for pending uploads, completed files, and failed transfers."
		/>
	</ComponentDoc>
)
