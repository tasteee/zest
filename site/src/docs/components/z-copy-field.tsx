import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZCopyFieldDoc = () => {
	return (
		<ComponentDoc tag="z-copy-field" category="Forms" description="Display a value someone needs to paste elsewhere, such as an invitation URL or a project ID.">
			<DocExample demo="z-copy-field/overview" title="Copy a URL" description="Use aria-label to identify the value the button copies." />
		</ComponentDoc>
	)
}
