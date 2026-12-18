import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZFileAttachmentDoc = () => (
	<ComponentDoc
		tag="z-file-attachment"
		category="Forms"
		description="Show an individual file with upload progress, recovery actions or a download link. Use z-attachment-chip in a compact draft."
	>
		<DocExample
			demo="z-file-attachment/overview"
			title="Track an upload"
			description="Set progress while uploading and show a retry action if the transfer fails."
		/>
	</ComponentDoc>
)
