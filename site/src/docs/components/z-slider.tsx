import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSliderDoc = () => (
	<ComponentDoc
		tag="z-slider"
		category="Forms"
		description="Adjust a single bounded value while previewing the result. Use z-range for two handles or z-number-input for precise entry."
	>
		<DocExample
			demo="z-slider/select-a-bounded-value"
			title="Limit the interval"
			description="Set min and max for the bounds and step for the smallest adjustment."
		/>
		<DocExample
			demo="z-slider/show-the-current-value-nearby"
			title="Display the current value"
			description="Use a readout when people need the exact value while dragging."
		/>
		<DocExample
			demo="z-slider/reset-to-the-starting-value"
			title="Restore the starting value"
			description="Enable can-reset to support a double-click on the thumb. A separate reset button can call reset()."
		/>
	</ComponentDoc>
)
