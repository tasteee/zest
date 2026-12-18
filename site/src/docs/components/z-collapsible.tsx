import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZCollapsibleDoc = () => (
	<ComponentDoc
		tag="z-collapsible"
		category="Navigation"
		description="Hide optional detail behind a single disclosure. Use z-accordion when opening a section should close another."
	>
		<DocExample
			demo="z-collapsible/reveal-optional-detail"
			title="Keep the width stable"
			description="Set the parent’s width so a shrink-to-fit container stays the same size when you open the section."
		/>
		<DocExample
			demo="z-collapsible/start-open-or-unavailable"
			title="Set the initial state"
			description="Use is-open to start expanded or is-disabled to prevent toggling."
		/>
		<DocExample
			demo="z-collapsible/listen-for-disclosure-state"
			title="Save expansion state"
			description="Listen for toggle to store the new state."
		/>
	</ComponentDoc>
)
