import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZDatetimeInputDoc = () => (
	<ComponentDoc
		tag="z-datetime-input"
		category="Forms"
		description="Schedule an event that needs both a date and a time. Use z-time-input for a recurring time of day."
	>
		<DocExample
			demo="z-datetime-input/overview"
			title="Pick a date and time together"
			description="Wrap in z-field for a visible label and validation messaging. Values serialize as ISO local date-time strings (YYYY-MM-DDTHH:mm)."
		/>
	</ComponentDoc>
)
