import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'wouter'
import { BlocksShell } from '@app/blocks/BlocksShell'
import { BlockVariantCard } from '@app/blocks/BlockVariantCard'
import {
	BLOCK_CATEGORIES,
	getBlocksByCategory,
	getCategory,
	getCategoryUrl,
	getDomain
} from '@app/blocks/catalog'

export const BlocksCategoryPage = () => {
	const [, navigate] = useLocation()
	const { domain: domainId = '', category: categoryId = '' } = useParams<{ domain: string; category: string }>()
	const domain = getDomain(domainId)
	const category = getCategory(domainId, categoryId)
	const blocks = category ? getBlocksByCategory(domainId, categoryId) : []

	useEffect(() => {
		const hash = window.location.hash.replace(/^#/, '')
		if (!hash) {
			window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
			return
		}
		const target = document.getElementById(hash)
		if (target) {
			requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }))
		}
	}, [domainId, categoryId])

	if (!domain || !category) {
		return (
			<BlocksShell hasSidebar>
				<z-empty-state heading="Category not found">
					That block category does not exist. Browse all blocks to find what you need.
					<z-button slot="actions" tone="primary" onClick={() => navigate('/blocks')}>
						All blocks
					</z-button>
				</z-empty-state>
			</BlocksShell>
		)
	}

	const catIndex = BLOCK_CATEGORIES.findIndex((c) => c.domain === domainId && c.id === categoryId)
	const prevCategory = catIndex > 0 ? BLOCK_CATEGORIES[catIndex - 1] : undefined
	const nextCategory = catIndex >= 0 && catIndex < BLOCK_CATEGORIES.length - 1 ? BLOCK_CATEGORIES[catIndex + 1] : undefined

	return (
		<BlocksShell hasSidebar activeDomain={domainId} activeCategory={categoryId}>
			<nav className="BlocksBreadcrumbs" aria-label="Breadcrumb">
				<Link href="/blocks">Blocks</Link>
				<span aria-hidden="true">/</span>
				<Link href={`/blocks/${domain.id}`}>{domain.title}</Link>
				<span aria-hidden="true">/</span>
				<span aria-current="page">{category.title}</span>
			</nav>

			<header className="BlocksCatHeader">
				<div className="BlocksCatTitleRow">
					<h1 className="BlocksCatTitle">{category.title}</h1>
					<z-badge size="sm">
						{blocks.length} {blocks.length === 1 ? 'block' : 'blocks'}
					</z-badge>
				</div>
				<p className="BlocksCatDesc">{category.description}</p>
			</header>

			<div className="BlockVariantList">
				{blocks.map((block) => (
					<BlockVariantCard key={block.id} block={block} />
				))}
			</div>

			<nav className="BlocksPager" aria-label="Previous and next block category">
				{prevCategory ? (
					<Link href={getCategoryUrl(prevCategory)} className="BlocksPagerLink">
						<span className="BlocksPagerDir">Previous</span>
						<span className="BlocksPagerLabel">{prevCategory.title}</span>
					</Link>
				) : (
					<span />
				)}
				{nextCategory && (
					<Link href={getCategoryUrl(nextCategory)} className="BlocksPagerLink is-next">
						<span className="BlocksPagerDir">Next</span>
						<span className="BlocksPagerLabel">{nextCategory.title}</span>
					</Link>
				)}
			</nav>
		</BlocksShell>
	)
}
