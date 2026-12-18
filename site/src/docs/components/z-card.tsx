import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZCardDoc = () => (
	<ComponentDoc
		tag="z-card"
		category="Foundations"
		description="Group information about one object, such as a project and its actions. Use z-surface when you only need a background."
	>
		<DocExample
			demo="z-card/a-compact-project-summary"
			title="Group a project summary"
			description="Set gap on the card to separate its children."
		/>
		<DocExample
			demo="z-card/make-a-card-interactive"
			title="Add hover feedback"
			description="The is-reactive flag changes the appearance on hover. Supply a link or button for the action."
		/>
		<DocExample
			demo="z-card/use-plain-layout-for-ordinary"
			title="Group content without a border"
			description="Use a column to keep a heading and its supporting copy together."
		/>
	</ComponentDoc>
)
