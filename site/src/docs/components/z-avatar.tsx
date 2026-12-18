import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAvatarDoc = () => (
	<ComponentDoc
		tag="z-avatar"
		category="Data Display"
		description="Identify a person or team beside their work. Supply a name so initials can stand in for a missing photo."
	>
		<DocExample demo="z-avatar/overview" title="Photo and initials" description="Set name for the initials fallback. Use size to match the surrounding row." />
	</ComponentDoc>
)
