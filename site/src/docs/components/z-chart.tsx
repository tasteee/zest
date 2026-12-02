import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZChartDoc = () => (
	<ComponentDoc
		tag="z-chart"
		category="Data Display"
		description="Dependency-free, interactive, multi-series SVG chart supporting bar, line, area, donut, and sparkline visualizations with auto-scaled axes, floating tooltips, toggleable legends, and keyboard scrubbing."
	>
		<DocExample
			demo="z-chart/overview"
			title="Multi-series area chart with interactive legend"
			description="Hover or focus the chart and use Left/Right arrows to scrub values. Click legend items to toggle individual series."
		/>
	</ComponentDoc>
)
