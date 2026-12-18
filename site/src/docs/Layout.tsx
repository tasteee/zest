import { Link } from 'wouter'
import { Article } from '@app/docs/Prose'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'

export const Layout = () => (
	<Article eyebrow="Foundations" title="Layout" lede="Choose a layout by what should happen when the available width changes.">
		<h2>Keep actions together</h2>
		<p>Use a <Link href="/elements/z-row">row</Link> when items can wrap independently. A growing spacer pushes actions to the far edge.</p>
		<MarkupCode html={`<z-row aligns-y="center" gap="3" is-full-width does-wrap>
  <z-heading tag="h2" size="xs">Members</z-heading>
  <z-spacer can-grow></z-spacer>
  <z-button>Invite member</z-button>
</z-row>`} />
		<h2>Align items across rows</h2>
		<p>Use a <Link href="/elements/z-grid">grid</Link> when columns should line up. Set a minimum track width to let the grid choose how many columns fit.</p>
		<MarkupCode html={`<z-grid min-column-width="16rem" gap="4">
  <z-card>Active projects</z-card>
  <z-card>Archived projects</z-card>
</z-grid>`} />
		<h2>Decide where a group ends</h2>
		<p>
			Use a <Link href="/elements/z-column">column</Link> for a sequence of fields.
			Add a <Link href="/elements/z-box">box</Link> for padding alone or a <Link href="/elements/z-surface">surface</Link> for a background.
			Choose a <Link href="/elements/z-card">card</Link> when each group represents a separate object, such as a project.
		</p>
	</Article>
)
