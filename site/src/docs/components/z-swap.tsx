import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSwapDoc = () => (
	<ComponentDoc
		tag="z-swap"
		category="Actions"
		description="Switch between two visible faces of the same control, such as play and pause. Use z-toggle-button for a stable label with a pressed state."
	>
		<DocExample
			demo="z-swap/provide-two-explicit-faces"
			title="Provide two explicit faces"
			description="Put the inactive face in off and the active face in on."
		/>
		<DocExample
			demo="z-swap/choose-a-motion-that-communicates"
			title="Compare transition effects"
			description="The default effect is fade. Set effect to rotate or flip to change how the two faces switch places."
		/>
		<DocExample
			demo="z-swap/observe-the-value"
			title="Observe the value"
			description="Listen for change and read event.detail.active to find out which face is visible."
		/>
	</ComponentDoc>
)
