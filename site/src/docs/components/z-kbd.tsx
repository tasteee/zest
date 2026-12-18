import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZKbdDoc = () => (
	<ComponentDoc
		tag="z-kbd"
		category="Data Display"
		description="Show a key or shortcut in instructions. Your app must handle the key press separately."
	>
		<DocExample demo="z-kbd/chords" title="Keys pressed together"
			description="Give each key its own keycap. Put a plus sign between simultaneous keys and use “then” for a sequence." />
		<DocExample demo="z-kbd/sizes" title="Keycap sizes"
			description="Use sm inside a sentence. The default is md. Use the full key name for unfamiliar symbols." />
	</ComponentDoc>
)
