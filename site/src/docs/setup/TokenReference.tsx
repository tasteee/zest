import { useState } from 'react'
import tokens from '@tasteee/zest/tokens.css?raw'

// Read the published stylesheet so the reference includes new tokens and every override.
const readTokens = (rules: CSSRuleList, context = ''): string[] => {
	const lines: string[] = []
	for (const rule of rules) {
		if (rule instanceof CSSMediaRule) {
			lines.push(...readTokens(rule.cssRules, rule.conditionText))
		} else if (rule instanceof CSSStyleRule) {
			for (const name of rule.style) {
				if (!name.startsWith('--')) continue
				const scope = context || (rule.selectorText.includes('[data-zest-scope]') ? 'derived' : rule.selectorText)
				lines.push(`${name}: ${rule.style.getPropertyValue(name).trim()}; /* ${scope} */`)
			}
		}
	}
	return lines
}

const TokenSearch = () => {
	const [query, setQuery] = useState('')
	const [lines] = useState(() => {
		const sheet = new CSSStyleSheet()
		sheet.replaceSync(tokens)
		return readTokens(sheet.cssRules)
	})
	const matches = lines.filter((line) => line.split(':')[0].includes(query.trim().toLowerCase()))
	return (
		<z-grid className="DocsTokenSearch">
			<input type="search" aria-label="Filter tokens by name" placeholder="Filter by name, e.g. radius"
				value={query} onChange={(event) => setQuery(event.target.value)} />
			<small role="status">{matches.length} declarations</small>
			{matches.length > 0 && <pre tabIndex={0}><code>{matches.join('\n')}</code></pre>}
		</z-grid>
	)
}

export const TokenReference = () => {
	const [open, setOpen] = useState(false)
	return (
		<details className="DocsDisclosure" onToggle={(event) => setOpen(event.currentTarget.open)}>
			<summary>Browse all tokens in tokens.css</summary>
			{open && <TokenSearch />}
		</details>
	)
}
