import { Code } from '@app/docs/Prose'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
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

const categories = sectionById('elements')!.nav.filter(isGroup).map(group => ({
	id: elementCategorySlug(group.label),
	label: group.label,
	tags: flatten(group.items).flatMap(({ slug }) => [
		slug, ...Object.keys(ELEMENT_PART_PARENTS).filter(tag => ELEMENT_PART_PARENTS[tag] === slug)
	])
}))

const categoryFromHash = () => categories.find(group => group.id === window.location.hash.slice(1))?.id ?? ''

export const ElementsIndex = () => {
	const [category, setCategory] = useState(categoryFromHash)
	const [query, setQuery] = useState('')
	const [selected, setSelected] = useState<string[]>([])

	useEffect(() => {
		const updateCategory = () => {
			if (window.location.hash === '#import-code') return
			setCategory(categoryFromHash())
			setQuery('')
		}
		window.addEventListener('hashchange', updateCategory)
		return () => window.removeEventListener('hashchange', updateCategory)
	}, [])
	const tags = categories.filter(group => !category || group.id === category)
		.flatMap(group => group.tags)
		.filter(tag => tag.includes(query.trim().toLowerCase().replaceAll(' ', '-')))
		.sort()
	const imports = selected.length ? selected.map(tag => `import '@tasteee/zest/${tag}'`).join('\n') : "import '@tasteee/zest'"

	return (
		<article className="DocsArticle">
			<z-eyebrow hasRule>Reference</z-eyebrow>
			<h1>All elements</h1>
			<section id="imports" className="ElementImports" aria-label="Element imports">
				<p>Select tags to replace the full package import with individual imports.</p>
				<div className="ImportFilters">
					<input type="search" aria-label="Find an element" placeholder="Find an element" value={query}
						onChange={e => setQuery(e.currentTarget.value)} />
					<select aria-label="Filter by category" value={category} onChange={e => setCategory(e.currentTarget.value)}>
						<option value="">All categories</option>
						{categories.map(group => <option key={group.id} value={group.id}>{group.label}</option>)}
					</select>
				</div>
				<a className="ImportSkip" href="#import-code">Skip to imports</a>
				<div className="ImportChoices" key={category + ':' + query} role="group" aria-label="Individual imports">
					{tags.map(tag => (
						<div className="ImportChoice" key={tag}>
							<label>
								<input type="checkbox" checked={selected.includes(tag)}
									onChange={e => setSelected(e.currentTarget.checked
										? [...selected, tag].sort()
										: selected.filter(item => item !== tag))} />
								{tag}
							</label>
							<Link href={`/elements/${ELEMENT_PART_PARENTS[tag] ?? tag}`} aria-label={`Read ${tag} docs`} title={`Read ${tag} docs`}>
								<ArrowUpRight size={15} aria-hidden="true" />
							</Link>
						</div>
					))}
					{!tags.length && <span role="status">No matching elements</span>}
				</div>
				<div id="import-code" tabIndex={-1} className="ImportStatus">
					<span role="status">{selected.length ? `${selected.length} selected` : 'Full package'}</span>
					{selected.length > 0 && <button type="button" onClick={() => setSelected([])}>Clear selection</button>}
				</div>
				<Code language="js" filename="main.js" code={`${imports}
import '@tasteee/zest/ink.css'
import '@tasteee/zest/fonts.css'`} />
			</section>
			<h2>Which dependencies do I import?</h2>
			<p>
				Import each tag you write, including children. For example, a tab list needs both
				{' '}<Link href="/elements/z-tabs">z-tabs</Link> and <code>z-tab</code>.
				Internal dependencies load automatically. The built-in buttons in <Link href="/elements/z-alert-dialog">z-alert-dialog</Link>
				{' '}need no extra imports.
			</p>
			<p><Link href="/guide/react">React wrappers</Link> register their own elements on the client.</p>
			<h2>Which styles do I need?</h2>
			<p>
				Each element includes its own styles. Load <code>ink.css</code> once for shared tokens and page styles.
				Use <code>tokens.css</code> instead to keep your existing page styles.
				Skip <code>fonts.css</code> if you provide your own fonts.
			</p>
		</article>
	)
}
