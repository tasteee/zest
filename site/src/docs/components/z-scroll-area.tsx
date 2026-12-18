import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZScrollAreaDoc = () => (
	<ComponentDoc
		tag="z-scroll-area"
		category="Layout"
		description="Keep a long collection within a bounded panel. Set a height or width limit so overflow has somewhere to scroll."
	>
		<DocExample
			demo="z-scroll-area/constrain-a-vertical-collection"
			title="Limit list height"
			description="Set max-height to keep the list compact while leaving short lists at their natural height."
		/>
		<DocExample
			demo="z-scroll-area/use-horizontal-scrolling-sparingly"
			title="Scroll a wide strip"
			description="Add is-wheel-horizontal to a horizontal strip to scroll it with a vertical mouse wheel. At the ends, the page scrolls again."
		/>
		<DocExample
			demo="z-scroll-area/keep-the-boundary-visible-in"
			title="Keep a heading visible"
			description="Put the heading outside the scroll area so it stays visible as the list moves."
		/>
	</ComponentDoc>
)
