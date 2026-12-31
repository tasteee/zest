import { useMemo, useState } from 'react'
import { Link, useParams } from 'wouter'
import { BlocksShell } from '@app/blocks/BlocksShell'
import { BlockCategoryIllustration } from '@app/blocks/BlockCategoryIllustrations'
import {
	ACTIVE_BLOCK_DOMAINS,
	ALL_BLOCKS,
	getBlockUrl,
	getBlocksByCategory,
	getBlocksByDomain,
	getCategoriesByDomain,
	getCategoryUrl,
	getDomain,
	getUsedElementCounts
} from '@app/blocks/catalog'

export const BlocksHubPage = () => {
	const params = useParams<{ domain?: string }>()
	const activeDomainId = params.domain && getDomain(params.domain) ? params.domain : 'all'
	const [query, setQuery] = useState('')
	const [selectedElement, setSelectedElement] = useState('')

	const elementCounts = useMemo(() => getUsedElementCounts(), [])
	const normalizedQuery = query.trim().toLowerCase()
	const isFiltering = Boolean(normalizedQuery || selectedElement)

	const visibleDomains = useMemo(() => {
		if (activeDomainId === 'all') return ACTIVE_BLOCK_DOMAINS
		return ACTIVE_BLOCK_DOMAINS.filter((d) => d.id === activeDomainId)
	}, [activeDomainId])

	const filteredBlocks = useMemo(() => {
		if (!isFiltering) return []
		return ALL_BLOCKS.filter((block) => {
			if (activeDomainId !== 'all' && block.domain !== activeDomainId) return false
			if (selectedElement && !block.elements.includes(selectedElement)) return false
			if (!normalizedQuery) return true
			const haystack = `${block.id} ${block.title} ${block.summary} ${block.keywords} ${block.domain} ${block.category} ${block.elements.join(' ')}`.toLowerCase()
			return haystack.includes(normalizedQuery)
		})
	}, [activeDomainId, selectedElement, normalizedQuery, isFiltering])

	return (
		<BlocksShell activeDomain={activeDomainId === 'all' ? undefined : activeDomainId}>
			<header className="BlocksHubHero">
				<z-eyebrow hasRule>Blocks Gallery</z-eyebrow>
				<h1 className="BlocksHubTitle">
					{ALL_BLOCKS.length} composable UI blocks
				</h1>
				<p className="BlocksHubLede">
					Try these sections and app flows in any brand preset. Switch between light and dark, adjust density, and copy the code for your framework.
				</p>
			</header>

			<div className="BlocksFilterBar">
				<div className="BlocksFilterRow">
					<div className="BlocksSearchWrap">
						<z-input
							type="search"
							placeholder="Search blocks (pricing, sidebar, table, auth…)"
							aria-label="Search blocks"
							value={query}
							canClear
							oninput={(event: Event) => setQuery((event as CustomEvent<{ value: string }>).detail?.value ?? '')}
						/>
					</div>
					<select
						className="BlocksElementSelect"
						aria-label="Filter by element"
						value={selectedElement}
						onChange={(event) => setSelectedElement(event.currentTarget.value)}
					>
						<option value="">All elements ({elementCounts.length})</option>
						{elementCounts.map(({ tag, count }) => (
							<option key={tag} value={tag}>
								{tag} ({count})
							</option>
						))}
					</select>
				</div>

				<div className="BlocksDomainPills" role="navigation" aria-label="Filter by domain">
					<Link href="/blocks" className={activeDomainId === 'all' ? 'BlocksDomainPill is-active' : 'BlocksDomainPill'}>
						<span>All</span>
						<span className="BlocksSideCount">{ALL_BLOCKS.length}</span>
					</Link>
					{ACTIVE_BLOCK_DOMAINS.map((domain) => (
						<Link
							key={domain.id}
							href={`/blocks/${domain.id}`}
							className={activeDomainId === domain.id ? 'BlocksDomainPill is-active' : 'BlocksDomainPill'}
						>
							<span>{domain.title}</span>
							<span className="BlocksSideCount">{getBlocksByDomain(domain.id).length}</span>
						</Link>
					))}
				</div>
			</div>

			{isFiltering ? (
				<section aria-label="Filtered blocks">
					<div className="BlocksDomainHead">
						<div>
							<h2 className="BlocksDomainTitle">
								{filteredBlocks.length} matching {filteredBlocks.length === 1 ? 'block' : 'blocks'}
							</h2>
						</div>
						<button
							type="button"
							className="BlockToolBtn"
							onClick={() => {
								setQuery('')
								setSelectedElement('')
							}}
						>
							Clear filters
						</button>
					</div>
					{filteredBlocks.length === 0 ? (
						<z-empty-state heading="No matching blocks">
							Try clearing your search or picking a different element filter.
						</z-empty-state>
					) : (
						<div className="BlocksResultsGrid">
							{filteredBlocks.map((block) => (
								<Link key={block.id} href={getBlockUrl(block)} className="BlocksResultCard">
									<span className="BlocksResultPath">
										{block.domain} / {block.category}
									</span>
									<span className="BlocksResultTitle">{block.title}</span>
									<span className="BlocksResultSummary">{block.summary}</span>
									{block.elements.length > 0 && (
										<div className="BlocksElementPills">
											{block.elements.slice(0, 5).map((tag) => (
												<span key={tag} className="BlocksElementPill">{tag}</span>
											))}
											{block.elements.length > 5 && (
												<span className="BlocksElementPill">+{block.elements.length - 5}</span>
											)}
										</div>
									)}
								</Link>
							))}
						</div>
					)}
				</section>
			) : (
				visibleDomains.map((domain) => {
					const categories = getCategoriesByDomain(domain.id)
					if (!categories.length) return null
					return (
						<section key={domain.id} className="BlocksDomainSection" aria-labelledby={`domain-${domain.id}`}>
							<div className="BlocksDomainHead">
								<div>
									<h2 id={`domain-${domain.id}`} className="BlocksDomainTitle">{domain.title}</h2>
									<p className="BlocksDomainDesc">{domain.description}</p>
								</div>
								<z-badge size="sm">{getBlocksByDomain(domain.id).length} blocks</z-badge>
							</div>
							<div className="BlocksCategoryGrid">
								{categories.map((category) => {
									const count = getBlocksByCategory(category.domain, category.id).length
									return (
										<Link key={category.id} href={getCategoryUrl(category)} className="BlocksCategoryCard">
											<div className="BlocksThumbWrap">
												<BlockCategoryIllustration category={category.id} />
											</div>
											<div className="BlocksCategoryBody">
												<div className="BlocksCategoryMeta">
													<span className="BlocksCategoryTitle">{category.title}</span>
													<z-badge size="sm">
														{count} {count === 1 ? 'block' : 'blocks'}
													</z-badge>
												</div>
												<span className="BlocksCategoryDesc">{category.description}</span>
											</div>
										</Link>
									)
								})}
							</div>
						</section>
					)
				})
			)}
		</BlocksShell>
	)
}
