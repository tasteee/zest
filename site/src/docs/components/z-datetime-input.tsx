import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZDatetimeInputDoc = () => (
	<ComponentDoc
		tag="z-datetime-input"
		category="Forms"
		description="A form-associated date and time picker combining a calendar grid and time controls with min, max, step, and 12h/24h formatting."
	>
		<DocExample
			demo="z-datetime-input/overview"
			title="Pick a date and time together"
			description="Wrap in z-field for a visible label and validation messaging. Values serialize as ISO local date-time strings (YYYY-MM-DDTHH:mm)."
		/>
	</ComponentDoc>
)
