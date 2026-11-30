import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZBadgeDoc = () => (
	<ComponentDoc
		tag="z-badge"
		category="Data Display"
		description="Read-only status pill or metadata label in soft, solid, and outline kinds. For interactive toggles or removable tags, use z-chip."
	>
		<DocExample demo="z-badge/tints-kinds" title="Tints & kinds" description="" />
		<DocExample
			demo="z-badge/interactive"
			title="Status dots & slots"
			description="is-dot marks live status; start and end slots attach icons or counts."
		/>
	</ComponentDoc>
)
