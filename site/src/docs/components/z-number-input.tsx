import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZNumberInputDoc = () => (
	<ComponentDoc
		tag="z-number-input"
		category="Forms"
		description="Collect an exact quantity with limits or a step. Keep identifiers such as postal codes in z-input to preserve leading zeros."
	>
		<DocExample
			demo="z-number-input/use-bounds-and-a-decimal"
			title="Set limits and precision"
			description="Set step for decimal increments. Typed values are clamped to min and max on blur."
		/>
		<DocExample
			demo="z-number-input/use-the-compact-size-beside"
			title="Match a button’s height"
			description="Give the input and adjacent button the same size to keep them aligned across density settings."
		/>
		<DocExample
			demo="z-number-input/show-a-unit-beside-the-value"
			title="Keep units visible"
			description="Put a unit in the start or end slot to keep it visible during editing. Include the unit in the field label too."
		/>
		<DocExample
			demo="z-number-input/stepper-and-scrub"
			title="Step with buttons or drag to scrub"
			description="Add has-stepper-buttons for increment and decrement controls, or can-scrub to adjust values by dragging horizontally."
		/>
		<DocExample
			demo="z-number-input/read-live-validity-commit-corrected"
			title="Read live validity, commit corrected values"
			description="input fires on every keystroke, including invalid intermediate text. change fires after blur or a step action with the normalized numeric value."
		/>
	</ComponentDoc>
)
