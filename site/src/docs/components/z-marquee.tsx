import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZMarqueeDoc = () => (
	<ComponentDoc
		tag="z-marquee"
		category="Specialized"
		description="Scroll a repeating strip of nonessential content such as partner logos. Keep information people must read stationary."
	>
		<DocExample demo="z-marquee/default" title="Pause on hover" description="Set does-pause-on-hover to stop the strip while the pointer is over it." />
		<DocExample demo="z-marquee/reverse-faster" title="Reverse direction" description="Set is-reversed to change direction. A shorter duration speeds up the animation." />
		<DocExample
			demo="z-marquee/vertical"
			title="Scroll vertically"
			description="Constrain the parent’s height and set is-vertical."
		/>
	</ComponentDoc>
)
