import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZRangeDoc = () => (
	<ComponentDoc
		tag="z-range"
		category="Forms"
		description="One track with two handles, set through the value and handles array attributes. Handles never cross, making it suited to filters and bounded intervals."
	>
		<DocExample
			demo="z-range/set-a-price-interval"
			title="Set a price interval"
			description="Give the range a domain, then set value to the selected [lower, upper] pair."
		/>
		<DocExample
			demo="z-range/constrain-an-individual-handle"
			title="Constrain an individual handle"
			description="A handles entry's min/max limits that handle's travel while the range still prevents crossing."
		/>
<DocExample
demo="z-range/field-and-slots"
title="Field slots, custom value, and disabled state"
description="Pair with z-field header slots (center, end) and description, supply custom readout markup in the value slot, or disable interaction with is-disabled."
/>
<DocExample
demo="z-range/styling-with-parts"
title="Styling with parts and tokens"
description="Customize track geometry and colors with --z-range-* tokens and ::part(bar), ::part(track), and ::part(value)."
/>
	</ComponentDoc>
)
