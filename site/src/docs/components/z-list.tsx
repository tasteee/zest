import { ComponentDoc, ComponentPart } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZListDoc = () => (
	<ComponentDoc
		tag="z-list"
		partTags={['z-list-row']}
		category="Data Display"
		description="Arrange records in rows with optional leading and trailing content. Use z-table when readers need to compare columns."
	>
		<DocExample demo="z-list/rows" title="Align row actions" description="The second child expands to keep the last action at the edge." />
		<DocExample
			demo="z-list/wrapping-content"
			title="Wrap a child"
			description="Add the is-wrap class to move a child onto its own line."
		/>
		<ComponentPart
			tag="z-list-row"
			description="A flexible row for the list. The second slotted child grows by default, keeping leading identity and trailing metadata or actions aligned."
		>
			<DocExample
				demo="z-list-row/build-a-compact-result-row"
				title="Build a compact result row"
				description="Use the first child for an icon or avatar, the second for the primary content, and the last child for metadata or an action."
			/>
			<DocExample
				demo="z-list-row/wrap-secondary-content"
				title="Wrap secondary content"
				description="Give a child class is-wrap to place it on a new full-width line; is-grow opts additional content into the flexible column behavior."
			/>
		</ComponentPart>
	</ComponentDoc>
)
