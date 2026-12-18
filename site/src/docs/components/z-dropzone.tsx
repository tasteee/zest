import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZDropzoneDoc = () => (
	<ComponentDoc
		tag="z-dropzone"
		category="Specialized"
		description="Accept local files by drop or browse. Handle the upload in your app after the files pass validation."
	>
		<DocExample demo="z-dropzone/overview" title="Validate several files" description="This example accepts images and PDFs. Handle drop for accepted files and reject to explain failures." />
	</ComponentDoc>
)
