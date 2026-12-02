import { useEffect } from 'react'
import { Link } from 'wouter'
import { ELEMENT_PART_PARENTS, isGroup, sectionById, type DocGroupT, type DocPageT } from '@app/docs/nav'

const flatten = (entries: Array<DocPageT | DocGroupT>): DocPageT[] =>
	entries.flatMap((entry) => (isGroup(entry) ? flatten(entry.items) : [entry]))

export const elementCategorySlug = (label: string): string =>
	label
		.toLowerCase()
		.replace(/&/g, 'and')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')

// /docs/elements: every listed element, grouped the same way as the sidebar.
export const ElementsIndex = () => {
	const section = sectionById('elements')!
	const groups = section.nav.filter(isGroup)
	const pageCount = flatten(section.nav).length
	const partCount = Object.keys(ELEMENT_PART_PARENTS).length
	const total = pageCount + partCount

	useEffect(() => {
		const hash = window.location.hash.replace(/^#/, '')
		if (!hash) return
		const target = document.getElementById(hash)
		if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' })
	}, [])

	return (
		<div className="DocsArticle">
			<z-eyebrow hasRule>Reference</z-eyebrow>
			<h1>All elements</h1>
			<p className="DocsLede">
				{total} elements, grouped by what they do. Pick one to see it running, copy the code, and check its attributes.
			</p>

			<div className="DocsIndexGrid">
				{groups.map((group) => {
					const pages = flatten(group.items)
					const id = elementCategorySlug(group.label)
					return (
						<section key={group.label} id={id} className="DocsIndexCard">
							<header>
								<h2>{group.label}</h2>
								<span className="DocsIndexCount">{pages.length}</span>
							</header>
							<ul>
								{pages.map((page) => (
									<li key={page.slug}>
										<Link href={`/elements/${page.slug}`}>{page.label}</Link>
									</li>
								))}
							</ul>
						</section>
					)
				})}
			</div>
		</div>
	)
}
