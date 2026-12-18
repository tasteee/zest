import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZBannerDoc = () => (
	<ComponentDoc
		tag="z-banner"
		category="Feedback"
		description="Show a notice that affects the entire page, such as a service interruption. Use z-alert when only one section is affected."
	>
		<DocExample
			demo="z-banner/overview"
			title="Full-width announcements and status strips"
			description="Match tone to severity, slot trailing actions, and opt into is-dismissable for non-blocking notices."
		/>
	</ComponentDoc>
)
