import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZResizablePanelsDoc = () => (
	<ComponentDoc
		tag="z-resizable-panels"
		partTags={['z-panel', 'z-panel-handle']}
		category="Layout"
		description="Let people divide space between panes, such as a file browser and editor. Use z-grid for a fixed layout."
	>
		<DocExample
			demo="z-resizable-panels/overview"
			title="Nested IDE workspace with collapsible sidebar"
			description="Drag handles, double-click to toggle the collapsible sidebar, or focus a handle and use Arrow, Shift+Arrow, Home, End, and Enter keys."
		/>
	</ComponentDoc>
)
