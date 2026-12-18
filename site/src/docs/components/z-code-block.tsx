import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZCodeBlockDoc = () => (
	<ComponentDoc
		tag="z-code-block"
		category="Specialized"
		description="Show source code that readers can copy. Use z-terminal for a sequence of commands and their output."
	>
		<DocExample demo="z-code-block/overview" title="Show source with line numbers" description="Set language for syntax highlighting and has-line-numbers to number each line." />
		<DocExample
			demo="z-code-block/files"
			title="Switch between files"
			description="Pass a files array to create tabs. Each file can specify its own language."
		/>
		<DocExample
			demo="z-code-block/languages"
			title="Load additional languages"
			description="Import @tasteee/zest/languages for grammars including Python, Ruby, PHP, Rust and Go."
		/>
	</ComponentDoc>
)
