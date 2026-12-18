import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZInputDoc = () => (
	<ComponentDoc
		tag="z-input"
		category="Forms"
		description="Collect a single line of text such as a name or email. Use z-textarea for line breaks or z-number-input for quantities."
	>
		<DocExample
			demo="z-input/name-the-field-with-z"
			title="Connect a label"
			description="Set label on the enclosing z-field and name on the input for form submission."
		/>
		<DocExample
			demo="z-input/show-validation-after-a-decision"
			title="Show an application error"
			description="Set custom-validity to show an error immediately. Clear the message with setCustomValidity('') when the problem is resolved."
		/>
		<DocExample
			demo="z-input/choose-a-focus-tone-sparingly"
			title="Change the focus color"
			description="Set tone=&quot;secondary&quot; and focus the input to see the accent."
		/>
		<DocExample
			demo="z-input/compare-sizes-and-kinds"
			title="Compare sizes and kinds"
			description="The first row shows xs, sm, md, and lg. The second shows outline and ghost at the default size."
		/>
	</ComponentDoc>
)
