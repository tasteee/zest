import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZBoxDoc = () => (
	<ComponentDoc
		tag="z-box"
		category="Layout"
		description="Add padding, margins or size limits without changing how children flow. Use z-row or z-column to arrange them."
	>
		<DocExample
			demo="z-box/one-relationship"
			title="Spacing and sizing"
			description="Padding adds space inside the box. Margin separates it from neighboring elements."
		/>
		<DocExample
			demo="z-box/column"
			title="Directional spacing"
			description="Set padding-x and padding-y independently. A value of 4 uses --space-4."
		/>
		<DocExample
			demo="z-box/row-wrap"
			title="Inline boxes"
			description="Use is-inline to keep a sized box in the text flow."
		/>
		<DocExample
			demo="z-box/responsive-grid"
			title="Boxes inside a grid"
			description="Set columns on the grid and padding on the individual boxes."
		/>

		<z-heading className="DocsHeading2" tag="h2" size="xs">How numbers are interpreted</z-heading>
		<z-text>
			Padding and margin use spacing tokens. For example, <code>padding="1-5"</code> uses <code>var(--space-1-5)</code>.
			Width and height use pixels, so <code>width="40"</code> means <code>40px</code>. Both accept explicit CSS
			lengths such as <code>2rem</code>.
		</z-text>
	</ComponentDoc>
)
