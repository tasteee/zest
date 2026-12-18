import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZStatDoc = () => (
	<ComponentDoc
		tag="z-stat"
		category="Data Display"
		description="Highlight a single metric and its change. Use z-chart when the trend over time matters more than the latest value."
	>
		<DocExample demo="z-stat/overview" title="Label a metric" description="Pass the formatted number as value and give it a short label that identifies what was counted." />
	</ComponentDoc>
)
