import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZFieldDoc = () => (
	<ComponentDoc
		tag="z-field"
		category="Forms"
		description="Give one control a visible label, instructions and a place for validation errors. Group several fields with z-fieldset."
	>
		<DocExample
			demo="z-field/use-z-field-for-ordinary"
			title="Connect a label to an input"
			description="Click the label to focus the input. The input receives its accessible name from the field."
		/>
		<DocExample
			demo="z-field/use-the-same-pattern-for"
			title="Label different control types"
			description="Give each select, combobox or textarea its own field."
		/>
		<DocExample
			demo="z-field/make-required-state-and-errors"
			title="Show a validation error"
			description="Set is-required and custom-validity on the control. The error-action slot appears alongside the validation message."
		/>
		<DocExample
			demo="z-field/hide-a-label-only-when"
			title="Hide only the label text"
			description="Use is-label-hidden when nearby text already identifies the field. Screen readers still receive the label."
		/>
		<DocExample
			demo="z-field/put-the-label-beside-the-control"
			title="Put the label beside the control"
			description="Set is-horizontal to move the label alongside the control. Help and errors stay underneath."
		/>
		<DocExample
			demo="z-field/use-label-directly-for-compact"
			title="Name a standalone control"
			description="For a compact control without a visible label, set aria-label directly on the control."
		/>
	</ComponentDoc>
)
