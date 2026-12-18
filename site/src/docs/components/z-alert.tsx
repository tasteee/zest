import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZAlertDoc = () => (
	<ComponentDoc
		tag="z-alert"
		category="Feedback"
		description="Show a change that needs attention where it happened, such as a failed upload. For a note that was already on the page, use z-callout."
	>
		<DocExample
			demo="z-alert/match-tone-to-consequence"
			title="Choose the announcement priority"
			description="Warning and danger use the alert role. Other tones use status for a less urgent announcement."
		/>
		<DocExample
			demo="z-alert/compose-the-heading-and-actions"
			title="Add a heading and actions"
			description="Use the heading attribute for text or the heading slot for markup. Put buttons in the actions slot."
		/>
		<DocExample
			demo="z-alert/dismiss-only-nonessential-notices"
			title="Allow dismissal"
			description="With is-dismissable, closing the alert hides it and fires dismiss."
		/>
	</ComponentDoc>
)
