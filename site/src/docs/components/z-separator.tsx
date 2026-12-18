import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZSeparatorDoc = () => (
	<ComponentDoc
		tag="z-separator"
		category="Foundations"
		description="Label the break between alternatives, such as password and single sign-on. Use z-line for a plain divider."
	>
		<DocExample
			demo="z-separator/separate-alternative-actions"
			title="Separate alternative actions"
			description="Place “or” between sign-in methods so people know they can choose either one."
		/>
		<DocExample
			demo="z-separator/create-a-labeled-document-break"
			title="Create a labeled document break"
			description="Use a short label such as “Earlier” to mark the start of older activity."
		/>
		<DocExample
			demo="z-separator/use-an-unlabeled-separator-sparingly"
			title="Leave out the label"
			description="Omit label to draw a line across the available width."
		/>
	</ComponentDoc>
)
