import { Link } from 'wouter'
import { BLOCKS } from '@app/docs/blocks/blocks'

// /docs/blocks: every recipe, grouped, with its one-line summary.
export const BlocksIndex = () => (
	<div className="DocsArticle">
		<z-eyebrow hasRule>Blocks</z-eyebrow>
		<h1>All blocks</h1>
		<p className="DocsLede">Choose a recipe and open Code to copy the markup and event handlers for your framework.</p>

		{BLOCKS.map((group) => (
			<section key={group.label} className="DocsBlockGroup">
				<h2>{group.label}</h2>
				<div className="DocsIndexGrid">
					{group.items.map((block) => (
						<Link key={block.slug} href={`/blocks/${block.slug}`} className="DocsBlockCard">
							<span className="DocsBlockTitle">{block.title}</span>
							<span className="DocsBlockSummary">{block.summary}</span>
							<span className="DocsBlockMore">View block →</span>
						</Link>
					))}
				</div>
			</section>
		))}
	</div>
)
