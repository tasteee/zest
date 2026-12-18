import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAvatarStackDoc = () => (
	<ComponentDoc
		tag="z-avatar-stack"
		category="Data Display"
		description="Show who shares a project when there is room for only a few faces. Offer a member list if readers need every name."
	>
		<DocExample demo="z-avatar-stack/overview" title="Limit visible avatars" description="Set max to limit visible faces and total to include members whose photos you haven’t loaded." />
	</ComponentDoc>
)
