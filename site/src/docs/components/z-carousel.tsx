import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZCarouselDoc = () => (
	<ComponentDoc tag="z-carousel" category="Specialized" description="Let people browse a sequence of slides in a fixed space. Use z-grid when they need to compare items side by side.">
		<DocExample demo="z-carousel/overview" title="Loop through slides" description="Set autoplay in milliseconds. This example advances every five seconds and wraps to the first slide." />
	</ComponentDoc>
)
