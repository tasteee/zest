import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZFileAttachmentDoc = () => (
	<ComponentDoc
		tag="z-file-attachment"
		category="Forms"
		description="A file attachment card with MIME/extension icon or image thumbnail, formatted size, upload progress, error and retry states, download link, remove action, and custom trailing actions slot."
	>
		<DocExample
			demo="z-file-attachment/overview"
			title="Ready, uploading, and error attachment cards"
			description="Automatic MIME and file-extension icon resolution with optional download, retry, and remove actions."
		/>
	</ComponentDoc>
)
