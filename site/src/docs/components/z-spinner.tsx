import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSpinnerDoc = () => {
	return (
		<ComponentDoc tag="z-spinner" category="Feedback" description="Show that work is in progress when the total is unknown. For a pending button action, use the loading state on z-button.">
			<DocExample demo="z-spinner/overview" title="Choose a size" description="Set aria-label to name the operation that is still running." />
		</ComponentDoc>
	)
}
