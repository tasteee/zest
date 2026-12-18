import { Link } from 'wouter'
import { Article } from '@app/docs/Prose'

export const Rules = () => (
	<Article eyebrow="Foundations" title="Principles" lede={<>Break them on purpose, <em>not by accident</em>.</>}>
		<h2>Use depth to show what floats</h2>
		<p>
			A border separates a card from the page. A shadow tells the reader that a menu or dialog sits above it.
			Use <code>--shadow-overlay</code> for anchored menus and <code>--shadow-modal</code> for dialogs.
			Change the fill to show a pressed or selected state.
		</p>
		<h2>Make the next action clear</h2>
		<p>
			When Save and Cancel appear together, give Save a solid fill and Cancel a quieter treatment.
			Reserve <code>tone="danger"</code> for errors and destructive actions. Label the action explicitly, such as “Delete project”.
		</p>
		<h2>Preserve meaning across themes</h2>
		<p>
			Choose <Link href="/foundations/color">color roles</Link> by what the content does.
			A timestamp using <code>--text-secondary</code> follows the theme when the surrounding surface changes.
			Pair <code>--surface-inverse</code> with <code>--text-inverse</code>.
		</p>
		<h2>Separate heading level from size</h2>
		<p>
			Choose the heading level from the document outline. A small card title can still be an
			{' '}<code>h2</code>. Set <code>tag="h2"</code> and choose a <Link href="/foundations/typography">size</Link> that fits the card.
		</p>
	</Article>
)
