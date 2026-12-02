import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZBannerDoc = () => (
	<ComponentDoc
		tag="z-banner"
		category="Feedback"
		description="A full-bleed page-level announcement, status, or cookie strip. Use z-alert for in-flow section status and z-toaster for transient confirmations."
	>
		<DocExample
			demo="z-banner/overview"
			title="Full-width announcements and status strips"
			description="Match tone to severity, slot trailing actions, and opt into is-dismissable for non-blocking notices."
		/>
	</ComponentDoc>
)
