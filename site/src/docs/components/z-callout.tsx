import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZCalloutDoc = () => (
	<ComponentDoc
		tag="z-callout"
		category="Specialized"
		description="Set a tip or warning apart from surrounding prose. Use z-alert for new information that needs a live announcement."
	>
		<DocExample
			demo="z-callout/kinds"
			title="Choose a tone"
			description="The tone sets the accent bar and default icon."
		/>
		<DocExample demo="z-callout/no-heading" title="Omit the heading" description="Put the entire note in the default slot." />
		<DocExample
			demo="z-callout/expandable"
			title="Collapse a long note"
			description="Set is-expandable to show two lines and a control to reveal the rest."
		/>
	</ComponentDoc>
)
