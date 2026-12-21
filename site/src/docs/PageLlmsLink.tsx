import { useEffect, useState } from 'react'
import { pagesOf, type SectionT } from '@app/docs/nav'

const SparkleDocIcon = () => (
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<path
			d="M4 2.5h5.5L13 6v7.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.35"
			strokeLinejoin="round"
		/>
		<path d="M9.5 2.5V6H13" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
		<path d="M5.5 9h5M5.5 11.5h3.5" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
	</svg>
)

const CopyIcon = () => (
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<rect x="5.5" y="5.5" width="7.5" height="8" rx="1.25" fill="none" stroke="currentColor" strokeWidth="1.35" />
		<path
			d="M10.5 5.5V3.75A1.25 1.25 0 0 0 9.25 2.5H3.75A1.25 1.25 0 0 0 2.5 3.75v6.5a1.25 1.25 0 0 0 1.25 1.25H5.5"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.35"
		/>
	</svg>
)

const CheckIcon = () => (
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<path
			d="M3.5 8.5 6.5 11.5 12.5 4.5"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
)

const ExternalIcon = () => (
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<path
			d="M6.5 3.5h6v6M12.5 3.5l-7 7"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.35"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
)

/*
 * Compact utility bar at the top of every docs page linking to this page's
 * standalone llms.txt piece (plus a one-click copy button for AI assistants
 * and a link to the root llms.txt index).
 */
export const PageLlmsLink = ({ section, slug }: { section: SectionT; slug: string }) => {
	const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

	// Reset copy confirmation when navigating between pages
	useEffect(() => {
		setCopyState('idle')
	}, [section.id, slug])

	// Only render for valid pages or section index pages (Elements, Blocks)
	const hasOverview = Boolean(section.overviewLabel)
	const isKnownSlug = slug ? pagesOf(section).some((p) => p.slug === slug) : hasOverview
	if (!isKnownSlug) return null

	const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')
	const pagePath = slug ? `llms/${section.id}/${slug}.txt` : `llms/${section.id}.txt`
	const pageHref = `${base}${pagePath}`
	const indexHref = `${base}llms.txt`

	const handleCopy = async () => {
		try {
			const response = await fetch(pageHref)
			if (!response.ok) throw new Error(`HTTP ${response.status}`)
			const text = await response.text()
			await navigator.clipboard.writeText(text)
			setCopyState('copied')
			window.setTimeout(() => setCopyState('idle'), 2000)
		} catch {
			setCopyState('error')
			window.setTimeout(() => setCopyState('idle'), 2000)
		}
	}

	return (
		<z-row className="DocsLlmsBar" role="region" aria-label="LLM documentation">
			<a className="DocsLlmsAction" href={pageHref} target="_blank" rel="noreferrer" title={`Open ${pagePath}`}>
				<SparkleDocIcon />
				<span>Page llms.txt</span>
				<ExternalIcon />
			</a>
			<button type="button" className="DocsLlmsAction" onClick={handleCopy}>
				{copyState === 'copied' ? <CheckIcon /> : <CopyIcon />}
				<span>{copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy for LLM'}</span>
			</button>
			<a className="DocsLlmsIndexLink" href={indexHref} target="_blank" rel="noreferrer" title="Open full llms.txt index">
				llms.txt
			</a>
		</z-row>
	)
}
