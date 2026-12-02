import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZResizablePanelsDoc = () => (
	<ComponentDoc
		tag="z-resizable-panels"
		partTags={['z-panel', 'z-panel-handle']}
		category="Layout"
		description="Production-grade resizable split-pane layout coordinating z-panel panes and z-panel-handle separators, with multi-panel push/pull redistribution, % and px constraints, collapsible panes, arbitrary nesting, WAI-ARIA keyboard resizing, and auto-save persistence."
	>
		<DocExample
			demo="z-resizable-panels/overview"
			title="Nested IDE workspace with collapsible sidebar"
			description="Drag handles, double-click to toggle the collapsible sidebar, or focus a handle and use Arrow, Shift+Arrow, Home, End, and Enter keys."
		/>
	</ComponentDoc>
)
