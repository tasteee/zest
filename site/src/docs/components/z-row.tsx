import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZRowDoc = () => (
	<ComponentDoc
		tag="z-row"
		category="Layout"
		description="Arrange actions or fields side by side. Allow wrapping for independent items or stack the row when the fields need more width."
	>
		<DocExample
			demo="z-row/a-calm-action-row"
			title="Space actions evenly"
			description="Set gap on the row to separate the buttons without adding outer margins."
		/>
		<DocExample
			demo="z-row/alignment-without-utility-classes"
			title="Align on both axes"
			description="Use aligns-x for horizontal alignment and aligns-y for vertical alignment."
		/>
		<DocExample
			demo="z-row/wrap-when-the-contents-are"
			title="Wrap items"
			description="Set does-wrap so items move to another line when the row runs out of room."
		/>
		<DocExample
			demo="z-row/stack-on-small-screens"
			title="Stack fields on narrow screens"
			description="This row switches to a column below the large breakpoint. Resize the window to compare layouts."
		/>
	</ComponentDoc>
)
