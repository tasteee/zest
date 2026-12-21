import { Link } from 'wouter'
import { Article } from '@app/docs/Prose'

export const Rules = () => (
	<Article eyebrow="Foundations" title="Principles" lede={<>Break them on purpose, <em>not by accident</em>.</>}>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Use depth to show what floats</z-heading>
		<z-text>
			A border separates a card from the page. A shadow tells the reader that a menu or dialog sits above it.
			Use <code>--shadow-overlay</code> for anchored menus and <code>--shadow-modal</code> for dialogs.
			Change the fill to show a pressed or selected state.
		</z-text>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Make the next action clear</z-heading>
		<z-text>
			When Save and Cancel appear together, give Save a solid fill and Cancel a quieter treatment.
			Reserve <code>tone="danger"</code> for errors and destructive actions. Label the action explicitly, such as “Delete project”.
		</z-text>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Preserve meaning across themes</z-heading>
		<z-text>
			Choose <Link href="/foundations/color">color roles</Link> by what the content does.
			A timestamp using <code>--text-secondary</code> follows the theme when the surrounding surface changes.
			Pair <code>--surface-inverse</code> with <code>--text-inverse</code>.
		</z-text>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Separate heading level from size</z-heading>
		<z-text>
			Choose the heading level from the document outline. A small card title can still be an
			{' '}<code>h2</code>. Set <code>tag="h2"</code> and choose a <Link href="/foundations/typography">size</Link> that fits the card.
		</z-text>
	</Article>
)
