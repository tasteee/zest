import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTimeInputDoc = () => (
	<ComponentDoc
		tag="z-time-input"
		category="Forms"
		description="A form-associated time picker with 12h/24h formatting, step/min/max constraints, and keyboard-accessible time selection."
	>
		<DocExample
			demo="z-time-input/overview"
			title="Pick a time of day"
			description="Wrap in z-field for a visible label and validation messaging. Values serialize as 24-hour HH:mm strings."
		/>
	</ComponentDoc>
)
