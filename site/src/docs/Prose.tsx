import { DocsLede } from '@app/docs/DocsChrome'
import type { ReactNode } from 'react'

/* Long-form docs pages (Setup, parts of System): a measured column of prose
   with real headings, inline code, and code blocks. Styles: .DocsArticle in docs.css. */

export const Article = ({
	eyebrow,
	title,
	lede,
	children
}: {
	eyebrow: string
	title: string
	lede?: ReactNode
	children: ReactNode
}) => (
	<article className="DocsArticle">
		<z-eyebrow hasRule>{eyebrow}</z-eyebrow>
		<z-heading className="DocsHeading1" tag="h1" size="md">{title}</z-heading>
		{lede && <DocsLede>{lede}</DocsLede>}
		{children}
	</article>
)

export const Code = ({ code, language = 'html', filename }: { code: string; language?: string; filename?: string }) => (
	<z-box className="DocsCode">
		<z-code-block code={code.trim() + '\n'} language={language} filename={filename} />
	</z-box>
)

/** A plain reference table: first column rendered as code. */
export const RefTable = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
	<z-box className="DocsTable">
		<table>
			<thead>
				<tr>
					{head.map((h) => (
						<th key={h}>{h}</th>
					))}
				</tr>
			</thead>
			<tbody>
				{rows.map((row, i) => (
					<tr key={i}>
						{row.map((cell, j) => (
							<td key={j}>{j === 0 ? <code>{cell}</code> : cell}</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	</z-box>
)
