import { DocsLede } from '@app/docs/DocsChrome'
import { Link } from 'wouter'
import type { ReactNode } from 'react'
import { ApiReference } from '@app/docs/ApiReference'
import { elementGroupOf } from '@app/docs/nav'

type ComponentDocPropsT = {
	tag: string
	category?: string
	description?: string
	// Child elements documented on this page instead of their own.
	partTags?: string[]
	children: ReactNode
}

type ComponentPartPropsT = {
	tag: string
	description: string
	children: ReactNode
}

// A child element (z-list-row, z-dock-item…) documented inside its
// parent's page: its own heading, summary, and examples.
export const ComponentPart = (props: ComponentPartPropsT) => (
	<section className="DocsPart" aria-label={`${props.tag} element`}>
		<z-heading tag="h2" size="xs" className="DocsPartTag DocsHeading2">{props.tag}</z-heading>
		<z-text color="muted" className="DocsPartSummary">{props.description}</z-text>
		{props.children}
	</section>
)

// Keep tag references usable without repeating a second list of related elements.
const UsageLede = ({ text }: { text: string }) => (
	<DocsLede>{text.split(/\b(z-[a-z][a-z-]+)\b/).map((part, i) =>
			i % 2 ? <Link key={i} href={`/elements/${part}`}>{part}</Link> : part
		)}</DocsLede>
)

// Shared chrome for the one-page-per-z-element reference docs: a compact
// header (group eyebrow, tag, summary), the live examples, then the API.
export const ComponentDoc = (props: ComponentDocPropsT) => {
	const groupLabel = elementGroupOf(props.tag) ?? props.category
	const partTags = props.partTags ?? []

	return (
		<z-box className="DocsArticle DocsComponentPage">
			<header className="DocsElementHeader">
				<z-eyebrow hasRule>{groupLabel}</z-eyebrow>
				<z-heading tag="h1" size="md" className="DocsElementTag DocsHeading1" weight={600}>{props.tag}</z-heading>
				{props.description && <UsageLede text={props.description} />}
			</header>
			{props.children}
			<ApiReference tag={props.tag} />
			{partTags.map((partTag) => (
				<ApiReference key={partTag} tag={partTag} heading={`${partTag} API`} />
			))}
		</z-box>
	)
}
