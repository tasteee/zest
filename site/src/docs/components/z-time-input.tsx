import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZTimeInputDoc = () => (
	<ComponentDoc
		tag="z-time-input"
		category="Forms"
		description="Collect a time of day without a date, such as opening hours. For a specific appointment, use z-datetime-input."
	>
		<DocExample
			demo="z-time-input/overview"
			title="Pick a time of day"
			description="Wrap in z-field for a visible label and validation messaging. Values serialize as 24-hour HH:mm strings."
		/>
	</ComponentDoc>
)
