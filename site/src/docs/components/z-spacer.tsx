import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'
import { Code } from '@app/docs/Prose'

export const ZSpacerDoc = () => (
	<ComponentDoc
		tag="z-spacer"
		category="Layout"
		description="Push trailing actions to the end of a row or add a single exceptional gap. Set gap on the parent for uniform spacing."
	>
		<DocExample
			demo="z-spacer/size-reference"
			title="Compare fixed gaps"
			description="The markers show the width of each spacing step at the default scale."
		/>
		<DocExample
			demo="z-spacer/push-a-trailing-action"
			title="Push an action to the end"
			description="Set can-grow to absorb the remaining room. The hatched area is the spacer."
		/>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Show every spacer during development</z-heading>
		<z-text>
			Put this rule in a stylesheet that your app loads only in development.
			The outline has no effect on layout. Set the variable to 0 on a container to hide its outlines.
		</z-text>
		<Code language="css" code={':root { --z-spacer-debug: 1; }'} />
		<DocExample
			demo="z-spacer/create-a-deliberate-fixed-gap"
			title="Add extra space between two items"
			description="Set size for a single gap that differs from the surrounding spacing."
		/>
		<DocExample
			demo="z-spacer/prefer-gap-for-ordinary-siblings"
			title="Space every item evenly"
			description="Use gap on the parent to avoid adding a spacer between each pair."
		/>
	</ComponentDoc>
)
