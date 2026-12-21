import { DocsLede } from '@app/docs/DocsChrome'
import { Link } from 'wouter'
import { BLOCKS } from '@app/docs/blocks/blocks'

// /docs/blocks: every recipe, grouped, with its one-line summary.
export const BlocksIndex = () => (
	<z-box className="DocsArticle">
		<z-eyebrow hasRule>Blocks</z-eyebrow>
		<z-heading className="DocsHeading1" tag="h1" size="md">All blocks</z-heading>
		<DocsLede>Choose a recipe and open Code to copy the markup and event handlers for your framework.</DocsLede>

		{BLOCKS.map((group) => (
			<section key={group.label} className="DocsBlockGroup">
				<z-heading className="DocsHeading2" tag="h2" size="xs">{group.label}</z-heading>
				<z-grid className="DocsIndexGrid">
					{group.items.map((block) => (
						<Link key={block.slug} href={`/blocks/${block.slug}`} className="DocsBlockCard">
							<span className="DocsBlockTitle">{block.title}</span>
							<span className="DocsBlockSummary">{block.summary}</span>
							<span className="DocsBlockMore">View block →</span>
						</Link>
					))}
				</z-grid>
			</section>
		))}
	</z-box>
)
