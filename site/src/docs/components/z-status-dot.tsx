import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZStatusDotDoc = () => (
	<ComponentDoc
		tag="z-status-dot"
		category="Data Display"
		description="Show presence beside a name. Include a text label so the state is clear without relying on color."
	>
		<DocExample demo="z-status-dot/overview" title="Name each state" description="Use label to explain each status, including abbreviations such as dnd." />
		<DocExample demo="z-status-dot/overview-2" title="Adjust size and pulse" description="Compare the dot sizes beside the text and reserve animation for changes that need attention." />
	</ComponentDoc>
)
