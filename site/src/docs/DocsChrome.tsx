import type { ReactNode } from 'react'

/*
 * Shared docs page chrome, composed entirely from z elements, the repeated
 * hero / section-head / footer that every docs page used to hand-roll in raw
 * HTML against docs.css. These are app-level compositions of the design system,
 * which is exactly where a page-specific pattern belongs: built from z elements, not
 * bespoke CSS.
 */

type Tone = 'primary' | 'secondary' | 'tertiary'

export const DocsLede = ({ children }: { children: ReactNode }) => (
	<z-text size="lg" color="muted" className="DocsLede">{children}</z-text>
)

// Hero: the same header every docs page uses (eyebrow with rule, h1, lede),
// so System pages match Setup, Elements, and Blocks.
// `children` slots extra content under the lede (e.g. a section subnav).
export const DocsHero = (props: { eyebrow: string; title: string; lede?: ReactNode; children?: ReactNode }) => (
	<header className="DocsArticle DocsHero">
		<z-eyebrow hasRule>{props.eyebrow}</z-eyebrow>
		<z-heading className="DocsHeading1" tag="h1" size="md">{props.title}</z-heading>
		{props.lede && <DocsLede>{props.lede}</DocsLede>}
		{props.children}
	</header>
)

// Section header: accent status dot (z-badge dot mode) + heading, with an
// optional right-aligned mono tag (e.g. a token range).
export const DocsSectionHead = (props: { tone: Tone; children: ReactNode; tag?: string }) => (
	<z-row alignsY="center" gap="2" isFullWidth>
		<z-badge isDot tone={props.tone} />
		<z-heading className="DocsHeading2" size="xs" tag="h2">
			{props.children}
		</z-heading>
		{props.tag && (
			<>
				<z-spacer can-grow />
				<z-text tag="span" size="xs" color="muted" style={{ fontFamily: 'var(--font-mono)' }}>
					{props.tag}
				</z-text>
			</>
		)}
	</z-row>
)

// A demo well: padded, subtly separated from the surrounding documentation by a
// soft fill (not a hard outline) so examples read as their own surface.
export const DocsDemo = (props: { children: ReactNode }) => (
	<z-surface kind="soft" padding="6" radius="lg">
		{props.children}
	</z-surface>
)

// A titled section band: header + optional sub copy, then the section body.
export const DocsSection = (props: {
	id?: string
	tone: Tone
	title: ReactNode
	tag?: string
	sub?: ReactNode
	children: ReactNode
}) => (
	<z-section id={props.id} spaceTop="12">
		<z-column gap="3">
			<DocsSectionHead tone={props.tone} tag={props.tag}>
				{props.title}
			</DocsSectionHead>
			{props.sub && (
				<z-text color="muted" size="sm" style={{ maxWidth: '60ch' }}>
					{props.sub}
				</z-text>
			)}
			{props.children}
		</z-column>
	</z-section>
)

// Footer: a closing rule, then a caption on the left and nav links on the right.
export const DocsFooter = (props: { children: ReactNode; links: ReactNode }) => (
	<z-section spaceTop="24">
		<z-line />
		<z-row does-wrap isFullWidth alignsX="between" alignsY="center" gap="3" style={{ paddingTop: '2rem' }}>
			<z-text tag="span" size="xs" color="muted">
				{props.children}
			</z-text>
			<z-text tag="span" size="xs" color="muted">
				{props.links}
			</z-text>
		</z-row>
	</z-section>
)
