import { Link } from 'wouter'
import { Article } from '@app/docs/Prose'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'

export const Layout = () => (
	<Article eyebrow="Foundations" title="Layout" lede="Choose a layout by what should happen when the available width changes.">
		<z-heading className="DocsHeading2" tag="h2" size="xs">Keep actions together</z-heading>
		<z-text>Use a <Link href="/elements/z-row">row</Link> when items can wrap independently. A growing spacer pushes actions to the far edge.</z-text>
		<MarkupCode html={`<z-row aligns-y="center" gap="3" is-full-width does-wrap>
  <z-heading tag="h2" size="xs">Members</z-heading>
  <z-spacer can-grow></z-spacer>
  <z-button>Invite member</z-button>
</z-row>`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Align items across rows</z-heading>
		<z-text>Use a <Link href="/elements/z-grid">grid</Link> when columns should line up. Set a minimum track width to let the grid choose how many columns fit.</z-text>
		<MarkupCode html={`<z-grid min-column-width="16rem" gap="4">
  <z-card>Active projects</z-card>
  <z-card>Archived projects</z-card>
</z-grid>`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Decide where a group ends</z-heading>
		<z-text>
			Use a <Link href="/elements/z-column">column</Link> for a sequence of fields.
			Add a <Link href="/elements/z-box">box</Link> for padding alone or a <Link href="/elements/z-surface">surface</Link> for a background.
			Choose a <Link href="/elements/z-card">card</Link> when each group represents a separate object, such as a project.
		</z-text>
	</Article>
)
