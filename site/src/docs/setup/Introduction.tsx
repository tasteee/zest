import { Link } from 'wouter'
import { Article } from '@app/docs/Prose'
import { FrameworkSegments, FrameworkSelect } from '@app/docs/frameworks/FrameworkPicker'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'

export const Introduction = () => (
	<Article
		eyebrow="Guide"
		title="Introduction"
		lede="Zest is a design system shipped as framework-agnostic web components with zero runtime dependencies."
	>
		<z-grid className="DocsFrameworkChoice">
			<strong>Framework for code examples</strong>
			<FrameworkSegments />
			<FrameworkSelect className="DocsFrameworkMobile" />
			<small>Change this in Settings or in an example’s Code tab.</small>
		</z-grid>
		<MarkupCode html={`<z-field label="Work email">
  <z-input type="email" name="email" is-required></z-input>
</z-field>`} />
		<z-text>
			Click the label to focus the input. The field displays the label and any validation message.
			The input supplies the value and checks the email address.
		</z-text>
		<z-field label="Work email">
			<z-input type="email" name="email" isRequired />
		</z-field>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Next steps</z-heading>
		<z-grid className="DocsIndexGrid">
			<Link href="/guide/installation" className="DocsBlockCard">Install Zest →</Link>
			<Link href="/elements" className="DocsBlockCard">Browse elements →</Link>
			<Link href="/blocks" className="DocsBlockCard">Copy a block →</Link>
		</z-grid>
	</Article>
)
