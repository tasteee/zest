import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const sitePublicDir = join(root, 'site', 'public')
const siteLlmsDir = join(sitePublicDir, 'llms')

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const manifest = JSON.parse(readFileSync(join(root, 'custom-elements.json'), 'utf8'))
const apiNotes = JSON.parse(readFileSync(join(root, 'api-notes.json'), 'utf8'))
const architectureMd = readFileSync(join(root, 'docs', 'architecture.md'), 'utf8')
const tokensCss = readFileSync(join(root, 'src', 'tokens.css'), 'utf8')
const navSource = readFileSync(join(root, 'site', 'src', 'docs', 'nav.ts'), 'utf8')
const blocksSource = readFileSync(join(root, 'site', 'src', 'docs', 'blocks', 'blocks.tsx'), 'utf8')

const declarations = manifest.modules
	.flatMap((mod) => mod.declarations ?? [])
	.filter((decl) => decl.customElement)
const declarationByTag = new Map(declarations.map((decl) => [decl.tagName, decl]))

// ── helpers ───────────────────────────────────────────────────

const decodeEntities = (str) =>
	str
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&#39;/g, "'")
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&amp;/g, '&')

const escapeTableCell = (value) =>
	String(value ?? '')
		.replace(/\r?\n/g, ' ')
		.replace(/\|/g, '\\|')
		.trim()

const toPascalCase = (tag) =>
	tag
		.split('-')
		.map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
		.join('')

const toReactEventProp = (eventName) => {
	const camel = eventName.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase())
	return 'on' + camel[0].toUpperCase() + camel.slice(1)
}

const writeOutputFile = (filePath, content) => {
	mkdirSync(dirname(filePath), { recursive: true })
	writeFileSync(filePath, content.replace(/\r\n/g, '\n').trimEnd() + '\n', 'utf8')
}

// ── parse nav.ts for ELEMENT_PART_PARENTS & element groups ────

const parseElementPartParents = () => {
	const match = navSource.match(/export const ELEMENT_PART_PARENTS:\s*Record<string,\s*string>\s*=\s*\{([\s\S]*?)\}/)
	const map = new Map()
	if (!match) return map
	for (const entry of match[1].matchAll(/'(z-[a-z0-9-]+)'\s*:\s*'(z-[a-z0-9-]+)'/g)) {
		map.set(entry[1], entry[2])
	}
	return map
}

const parseElementGroups = () => {
	const start = navSource.indexOf('const ELEMENTS: SectionT = {')
	const end = navSource.indexOf('const BLOCKS_SECTION: SectionT = {', start)
	if (start < 0 || end < 0) return []
	const slice = navSource.slice(start, end)
	const navStart = slice.indexOf('nav: [')
	if (navStart < 0) return []

	// Walk the top-level object literals inside `nav: [ ... ]` by brace depth
	const groups = []
	const seenTags = new Set()
	let i = slice.indexOf('[', navStart) + 1
	let depth = 0
	let objStart = -1

	for (; i < slice.length; i++) {
		const ch = slice[i]
		if (ch === '{') {
			if (depth === 0) objStart = i
			depth++
		} else if (ch === '}') {
			depth--
			if (depth === 0 && objStart >= 0) {
				const block = slice.slice(objStart, i + 1)
				const labelMatch = block.match(/label:\s*'([^']+)'/)
				if (labelMatch) {
					const tags = []
					for (const tagMatch of block.matchAll(/'(z-[a-z0-9-]+)'/g)) {
						const tag = tagMatch[1]
						if (!seenTags.has(tag)) {
							seenTags.add(tag)
							tags.push(tag)
						}
					}
					if (tags.length) groups.push({ label: labelMatch[1], tags })
				}
				objStart = -1
			}
		} else if (ch === ']' && depth === 0) {
			break
		}
	}
	return groups
}

const elementPartParents = parseElementPartParents()
const elementGroups = parseElementGroups()

// Build child parts lookup: parentTag -> [childTag, ...]
const childrenByParent = new Map()
for (const [child, parent] of elementPartParents.entries()) {
	const list = childrenByParent.get(parent) ?? []
	list.push(child)
	childrenByParent.set(parent, list)
}

// ── parse demos ───────────────────────────────────────────────

const demosRoot = join(root, 'site', 'src', 'docs', 'demos')

const readDemo = (demoId) => {
	const htmlPath = join(demosRoot, `${demoId}.html`)
	if (!existsSync(htmlPath)) return null
	const html = readFileSync(htmlPath, 'utf8').trim()
	const jsPath = join(demosRoot, `${demoId}.js`)
	const cssPath = join(demosRoot, `${demoId}.css`)
	const js = existsSync(jsPath) ? readFileSync(jsPath, 'utf8').trim() : ''
	const css = existsSync(cssPath) ? readFileSync(cssPath, 'utf8').trim() : ''
	return { id: demoId, html, js, css }
}

const renderDemoMarkdown = (demo, title, description) => {
	const lines = []
	if (title) lines.push(`### ${title}`)
	if (description) lines.push('', description)
	if (demo.html) {
		lines.push('', '```html', demo.html, '```')
	}
	if (demo.js) {
		lines.push('', '```js', demo.js, '```')
	}
	if (demo.css) {
		lines.push('', '```css', demo.css, '```')
	}
	return lines.join('\n')
}

// Extract JSX string prop from an element tag body (handles "..." and {'...'} and {`...`})
const extractJsxProp = (tagText, propName) => {
	const doubleRe = new RegExp(`\\b${propName}="([^"]*)"`)
	const mDouble = tagText.match(doubleRe)
	if (mDouble) return decodeEntities(mDouble[1])

	const singleRe = new RegExp(`\\b${propName}='([^']*)'`)
	const mSingle = tagText.match(singleRe)
	if (mSingle) return decodeEntities(mSingle[1])

	const exprSingleRe = new RegExp(`\\b${propName}=\\{\\s*'((?:\\\\'|[^'])*)'\\s*\\}`)
	const mExprSingle = tagText.match(exprSingleRe)
	if (mExprSingle) return mExprSingle[1].replace(/\\'/g, "'")

	const exprDoubleRe = new RegExp(`\\b${propName}=\\{\\s*"((?:\\\\"|[^"])*)"\\s*\\}`)
	const mExprDouble = tagText.match(exprDoubleRe)
	if (mExprDouble) return mExprDouble[1].replace(/\\"/g, '"')

	const exprBacktickRe = new RegExp(`\\b${propName}=\\{\`([\\s\\S]*?)\`\\}`)
	const mExprBacktick = tagText.match(exprBacktickRe)
	if (mExprBacktick) return mExprBacktick[1]

	return ''
}

const parseComponentDocFile = (tag) => {
	const filePath = join(root, 'site', 'src', 'docs', 'components', `${tag}.tsx`)
	if (!existsSync(filePath)) return null
	const source = readFileSync(filePath, 'utf8')

	const docTagMatch = source.match(/<ComponentDoc\b([\s\S]*?)>/)
	const docAttrs = docTagMatch ? docTagMatch[1] : ''
	const description = extractJsxProp(docAttrs, 'description')
	const category = extractJsxProp(docAttrs, 'category')

	const partTagsMatch = docAttrs.match(/partTags=\{\[([\s\S]*?)\]\}/)
	const partTags = partTagsMatch
		? [...partTagsMatch[1].matchAll(/['"](z-[a-z0-9-]+)['"]/g)].map((m) => m[1])
		: childrenByParent.get(tag) ?? []

	const examples = []
	for (const match of source.matchAll(/<DocExample\b([\s\S]*?)\/>/g)) {
		const attrs = match[1]
		const demoId = extractJsxProp(attrs, 'demo')
		const title = extractJsxProp(attrs, 'title')
		const desc = extractJsxProp(attrs, 'description')
		if (!demoId) continue
		const demo = readDemo(demoId)
		if (demo) examples.push({ demo, title, description: desc })
	}

	return { tag, category, description, partTags, examples }
}

// ── parse blocks.tsx ──────────────────────────────────────────

const parseBlocks = () => {
	const groups = []
	// Split by top-level group objects in BLOCKS = [ ... ]
	const arrayStart = blocksSource.indexOf('export const BLOCKS: BlockGroupT[] = [')
	if (arrayStart < 0) return groups
	const body = blocksSource.slice(arrayStart)

	const groupRe = /\t\{\s*\n\t\tlabel:\s*'([^']+)',\s*\n\t\titems:\s*\[([\s\S]*?)\n\t\t\]\s*\n\t\}/g
	for (const gMatch of body.matchAll(groupRe)) {
		const groupLabel = gMatch[1]
		const itemsText = gMatch[2]
		const items = []

		// Match each block(...) invocation
		const blockRe = /block\(\s*'([^']+)',\s*'((?:\\'|[^'])*)',\s*'((?:\\'|[^'])*)',\s*\[([\s\S]*?)\](?:,\s*'((?:\\'|[^'])*)')?\s*\)/g
		for (const bMatch of itemsText.matchAll(blockRe)) {
			const slug = bMatch[1]
			const title = bMatch[2].replace(/\\'/g, "'")
			const summary = bMatch[3].replace(/\\'/g, "'")
			const demosText = bMatch[4]
			const keywords = (bMatch[5] ?? '').replace(/\\'/g, "'")

			const demos = []
			for (const dMatch of demosText.matchAll(/\{([\s\S]*?)\}/g)) {
				const dBody = dMatch[1]
				const demoId = dBody.match(/demo:\s*'([^']+)'/)?.[1]
				const dTitle = dBody.match(/title:\s*'((?:\\'|[^'])*)'/)?.[1]?.replace(/\\'/g, "'") ?? ''
				const dDesc = dBody.match(/description:\s*\n?\s*'((?:\\'|[^'])*)'/)?.[1]?.replace(/\\'/g, "'") ?? ''
				if (demoId) {
					const demo = readDemo(demoId)
					if (demo) demos.push({ demo, title: dTitle, description: dDesc })
				}
			}

			items.push({ slug, title, summary, keywords, demos, group: groupLabel })
		}

		if (items.length) groups.push({ label: groupLabel, items })
	}
	return groups
}

const blockGroups = parseBlocks()
const allBlocks = blockGroups.flatMap((g) => g.items)

const extractTokenSummaryFromCss = () => {
	// Collect unique custom property declarations from :where(:root) and dark/derived blocks
	const lines = tokensCss.split('\n')
	const seen = new Map()
	for (const line of lines) {
		const m = line.match(/^\s*(--[a-z0-9-]+)\s*:\s*([^;]+);/)
		if (!m) continue
		const [, name, value] = m
		if (!seen.has(name)) seen.set(name, value.trim())
	}
	return seen
}

const tokenMap = extractTokenSummaryFromCss()

const formatTokenTable = (prefixes, title) => {
	const rows = []
	for (const [name, val] of tokenMap.entries()) {
		if (prefixes.some((p) => name.startsWith(p))) {
			rows.push(`| \`${name}\` | \`${escapeTableCell(val)}\` |`)
		}
	}
	if (!rows.length) return ''
	return [`### ${title}`, '', '| Token | Default (dark theme) |', '| --- | --- |', ...rows].join('\n')
}

// ── element API markdown renderer ─────────────────────────────

const renderElementApiSection = (tag, headingLevel = '##') => {
	const decl = declarationByTag.get(tag)
	if (!decl) return ''
	const notes = apiNotes[tag] ?? {}
	const h = headingLevel
	const subH = headingLevel + '#'
	const sections = []

	const className = toPascalCase(tag)
	sections.push(
		`${h} \`<${tag}>\` API`,
		'',
		`- **Subpath import:** \`import '@tasteee/zest/${tag}'\``,
		`- **React wrapper:** \`import { ${className} } from '@tasteee/zest/react'\``,
		...(notes.summary ? [`- **Summary:** ${notes.summary}`] : [])
	)

	// Attributes / Properties
	const attributes = decl.attributes ?? []
	if (attributes.length) {
		const rows = attributes.map((attr) => {
			const note = notes.props?.[attr.name] ?? {}
			const propName = attr.fieldName && attr.fieldName !== attr.name ? `\`${attr.fieldName}\`` : `\`${attr.name}\``
			const typeStr = note.values?.length
				? note.values.map((v) => `'${v}'`).join(' | ')
				: note.type ?? attr.type?.text ?? 'unknown'
			const defVal = note.default ?? attr.default ?? (typeStr === 'boolean' ? 'false' : '—')
			const rangeStr = note.min || note.max ? ` (range: ${note.min ?? '…'}–${note.max ?? '…'})` : ''
			const desc = `${note.description ?? attr.description ?? ''}${rangeStr}`
			return `| \`${attr.name}\` | ${propName} | \`${escapeTableCell(typeStr)}\` | \`${escapeTableCell(defVal)}\` | ${escapeTableCell(desc)} |`
		})
		sections.push(
			'',
			`${subH} Attributes & Properties`,
			'',
			'| HTML Attribute | JS / React Prop | Type / Values | Default | Description |',
			'| --- | --- | --- | --- | --- |',
			...rows
		)
	}

	// Events
	const declaredEvents = decl.events ?? []
	const declaredEventNames = new Set(declaredEvents.map((e) => e.name))
	const noteOnlyEvents = Object.keys(notes.events ?? {})
		.filter((name) => !declaredEventNames.has(name))
		.map((name) => ({ name, detail: notes.events[name].detail }))
	const events = [...declaredEvents, ...noteOnlyEvents]

	if (events.length) {
		const rows = events.map((ev) => {
			const note = notes.events?.[ev.name] ?? {}
			const detail = note.detail ?? ev.detail ?? 'void'
			const desc = note.description ?? ev.description ?? ''
			return `| \`${ev.name}\` | \`${toReactEventProp(ev.name)}\` | \`${escapeTableCell(detail)}\` | ${escapeTableCell(desc)} |`
		})
		sections.push(
			'',
			`${subH} Events`,
			'',
			'| DOM Event | React Wrapper Prop | `event.detail` | Description |',
			'| --- | --- | --- | --- |',
			...rows
		)
	}

	// Slots
	const slots = notes.slots ?? {}
	const slotNames = Object.keys(slots)
	if (slotNames.length) {
		const rows = slotNames.map((name) => `| \`${name === 'default' ? '(default)' : name}\` | ${escapeTableCell(slots[name])} |`)
		sections.push('', `${subH} Slots`, '', '| Slot | Description |', '| --- | --- |', ...rows)
	}

	// CSS custom properties
	const cssProps = notes.cssProperties ?? {}
	const cssPropNames = Object.keys(cssProps)
	if (cssPropNames.length) {
		const rows = cssPropNames.map((name) => {
			const note = cssProps[name]
			return `| \`${name}\` | \`${escapeTableCell(note.default ?? '—')}\` | ${escapeTableCell(note.description ?? '')} |`
		})
		sections.push(
			'',
			`${subH} CSS Custom Properties`,
			'',
			'| Property | Default | Description |',
			'| --- | --- | --- |',
			...rows
		)
	}

	// CSS parts
	const cssParts = notes.cssParts ?? {}
	const cssPartNames = Object.keys(cssParts)
	if (cssPartNames.length) {
		const rows = cssPartNames.map((name) => `| \`::part(${name})\` | ${escapeTableCell(cssParts[name])} |`)
		sections.push('', `${subH} CSS Parts`, '', '| Part | Description |', '| --- | --- |', ...rows)
	}

	// Keyboard
	if (Array.isArray(notes.keyboard)) {
		if (notes.keyboard.length) {
			const rows = notes.keyboard.map((k) => `| \`${escapeTableCell(k.keys)}\` | ${escapeTableCell(k.action)} |`)
			sections.push('', `${subH} Keyboard`, '', '| Keys | Action |', '| --- | --- |', ...rows)
		} else {
			sections.push('', `${subH} Keyboard`, '', 'Non-interactive element; takes no keyboard input.')
		}
	}

	// Accessibility
	if (notes.accessibility) {
		sections.push('', `${subH} Accessibility`, '', notes.accessibility)
	}

	// Guidance
	if (notes.guidance?.length) {
		sections.push('', `${subH} Guidance`)
		for (const g of notes.guidance) {
			sections.push('', `- **${g.title}:** ${g.text}`)
		}
	}

	return sections.join('\n')
}

// ── architecture & composition cheat sheet ────────────────────

const totalPublicElements = declarations.length
const totalElementPages = elementGroups.reduce((acc, g) => acc + g.tags.length, 0)

const guide = (slug, label, summary, body) => ({
	slug,
	label,
	summary,
	body: `# Zest — ${label}\n\n/docs/guide/${slug}\n\n${body}`
})

// Use the same working select example as each framework page.
const selectDemo = 'z-select/handle-a-committed-choice'
const usage = (slug, label, summary, instructions, suffix, language) => {
	const example = suffix
		? ['```' + language, readFileSync(join(demosRoot, selectDemo + suffix), 'utf8').trim(), '```'].join('\n')
		: renderDemoMarkdown(readDemo(selectDemo))
	return guide(slug, label, summary, instructions + '\n\n' + example)
}

const allImports = `import '@tasteee/zest'
import '@tasteee/zest/ink.css'
import '@tasteee/zest/fonts.css'`

const GUIDE_PAGES = [
	guide('introduction', 'Introduction', 'Label a control and submit its value.',
		`Zest is a design system shipped as framework-agnostic web components with zero runtime dependencies.

\`\`\`html
<z-field label="Work email">
  <z-input type="email" name="email" is-required></z-input>
</z-field>
\`\`\`

The field displays the label and validation message. Put the submission name and constraints on the input.`),
	guide('installation', 'Installation', 'Install the package and register the elements in the browser.',
		`\`\`\`sh
pnpm add @tasteee/zest
\`\`\`

Browser entry point:

\`\`\`js
${allImports}
\`\`\`

fonts.css loads only the default Ink theme's Google Fonts (Google Sans, DM Mono, DM Serif Display). Preset themes have matching sheets at @tasteee/zest/fonts/<preset>.css (or @tasteee/zest/fonts/presets.css for all presets). For offline, embedded, or privacy-sensitive apps, omit fonts.css and self-host WOFF2 files with @font-face rules, or override --base-sans-font-family, --base-mono-font-family, and --base-serif-font-family. Replace ink.css with tokens.css to keep your page styles.
For individual imports see /docs/elements#imports. For server rendering see /docs/guide/ssr.

Without a bundler, add these tags to the document head:

\`\`\`html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/ink.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/fonts.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/zest.js"></script>
\`\`\``),
	usage('html', 'Plain HTML', 'Set attributes and listen for DOM events.',
		'Use kebab-case attributes. A bare `is-loading` enables loading. Remove the attribute or set `button.isLoading = false` to stop it. Assign arrays as properties after registration.'),
	usage('react', 'React', 'Choose wrappers or raw JSX tags.',
		'React 18 and 19 wrappers from `@tasteee/zest/react` accept `<ZButton isLoading={saving}>Save</ZButton>` and `<ZSelect onChange={handleChange} />`. For React 19 raw tags, register before rendering and use lowercase event names.',
		'.react.tsx', 'tsx'),
	usage('svelte', 'Svelte', 'Bind Svelte 5 state to custom elements.',
		'Register elements before mount. Bind Booleans as properties, e.g. `isLoading={saving}`. Listen with `onchange`.',
		'.svelte', 'svelte'),
	usage('vue', 'Vue', 'Configure Vue 3 and bind properties.',
		'In @vitejs/plugin-vue set `template.compilerOptions.isCustomElement` to `tag => tag.startsWith("z-")`. Register before mounting. Use `:isLoading.prop="saving"` for dynamic Booleans and `@change` for events.',
		'.vue', 'vue'),
	usage('solid', 'Solid', 'Pass signals and arrays to custom elements.',
		'Bind properties with `prop:`, e.g. `prop:isLoading={saving()}`. Read `event.detail.value` in the change handler.',
		'.solid.tsx', 'tsx'),
	guide('theming', 'Theming', 'Override global, scoped and component tokens.',
		`Load overrides after ink.css. Set base values on :root. Add data-zest-scope to a container to recompute derived scales there. Use data-theme="light" or "dark" to switch palettes and data-density="compact" to reduce control heights.

\`\`\`css
:root {
  --base-radius: 0.5rem;
  --accent-primary: #2563eb;
}

z-input { --z-input-radius: var(--radius-full); }
z-card::part(title) { letter-spacing: -0.02em; }
\`\`\`

For Tailwind v4, import tailwindcss, @tasteee/zest/ink.css and @tasteee/zest/tailwind.css in that order.
See /docs/guide/theming for the searchable token list and /studio for CSS export.

${formatTokenTable(['--base-neutral-', '--shadow-', '--layer-'], 'Neutrals, shadows and stacking')}`),
	guide('ssr', 'Server rendering', 'Reserve space and render shadow templates before registration.',
		`Include @tasteee/zest/ssr.css in the initial styles, or insert getFoucStyleTag() from @tasteee/zest/ssr in the document head. To add placeholders, process the rendered body on the server:

\`\`\`ts
import { injectDeclarativeShadowDom } from '@tasteee/zest/ssr'
const body = injectDeclarativeShadowDom(renderedAppHtml)
\`\`\`

Register the elements in the browser for interaction.`),
	guide('typescript', 'TypeScript', 'Enable template and JSX checks.',
		`React wrappers include types. For raw React 19 JSX, add the following to a .d.ts file included by tsconfig.json:

\`\`\`ts
/// <reference types="@tasteee/zest/react" />
\`\`\`

For Vue use @tasteee/zest/vue in src/env.d.ts. For Svelte 5 use @tasteee/zest/svelte in src/app.d.ts.
For Solid augment JSX.IntrinsicElements in the solid-js module with the tags and props you use.
Use type-only imports such as import type { SidebarEntryT } from '@tasteee/zest'.`)
]

const FOUNDATIONS_PAGES = [
	{
		slug: 'principles',
		label: 'Principles',
		summary: 'Choose surface depth, action priority, color roles and heading levels.',
		body: `# Zest — Principles

/docs/foundations/principles

- Separate resting surfaces with borders. Use --shadow-overlay for anchored menus and --shadow-modal for dialogs.
- Give the primary action a solid fill. Reserve danger for destructive actions and errors.
- Use color roles such as --text-secondary so text follows the theme.
- Set tag on z-heading to preserve the page outline independently of size.`
	},
	{
		slug: 'color',
		label: 'Color',
		group: 'Design language',
		summary: 'OKLCH color system: surface, text, border, accent, status, chart, and syntax role tokens plus contextual --tone.',
		body: `# Zest — Color Tokens

- **Docs route:** \`/docs/foundations/color\`

Zest uses a three-tier OKLCH color system:
- **Palette:** \`--neutral-0..9\` and derived tone ramps \`--{primary,secondary,tertiary,success,warning,danger}-0..9\`.
- **Roles:** Semantic tokens named for their job (\`--surface-*\`, \`--text-*\`, \`--border-*\`, \`--accent-*\`, \`--status-*\`). Components read roles, never palette steps.
- **Local:** \`--tone\` (contextual color inherited by descendants) and \`--z-<component>-*\` component hooks.

${formatTokenTable(['--surface-', '--text-', '--border-', '--accent-', '--on-accent', '--status-', '--tone'], 'Core Color Roles')}

${formatTokenTable(['--chart-', '--syntax-'], 'Chart & Syntax Tokens')}

## Tinting Rule (Rule 24)

Always mix tints against \`transparent\` in \`oklch\`, or against an opaque neutral in \`oklab\`:
\`\`\`css
color-mix(in oklch, var(--accent-secondary) 12%, transparent)
color-mix(in oklab, var(--accent-secondary) 12%, var(--surface-default))
\`\`\``
	},
	{
		slug: 'typography',
		label: 'Typography',
		group: 'Design language',
		summary: 'Font families, type scale (--font-size-2xs..7xl), weights, line heights, and typography elements.',
		body: `# Zest — Typography

- **Docs route:** \`/docs/foundations/typography\`

Typography elements: \`z-display\`, \`z-heading\`, \`z-subheading\`, \`z-eyebrow\`, \`z-text\`, \`z-label\`, \`z-inline\`, \`z-kbd\`.

${formatTokenTable(['--base-sans', '--base-mono', '--base-serif', '--font-'], 'Font Family, Size & Weight Tokens')}

${formatTokenTable(['--line-height-'], 'Line Height Tokens')}`
	},
	{
		slug: 'spacing',
		label: 'Spacing',
		group: 'Design language',
		summary: 'Numeric spacing scale (--space-N = N × 4px), control height scale (--control-height-xs..lg), and border radii.',
		body: `# Zest — Spacing, Control Heights & Radius

- **Docs route:** \`/docs/foundations/spacing\`

## Numeric spacing attributes (Rule 30)

For z-row, z-column and z-grid, set gap between children and padding inside the container. Use a step such as 3 or 1-5, or a CSS length such as 6px.

${formatTokenTable(['--base-spacing', '--base-radius', '--space-', '--radius-'], 'Spacing & Radius Tokens')}

${formatTokenTable(['--control-height-', '--control-surface', '--control-border-width', '--card-surface', '--card-shadow', '--focus-ring-offset', '--icon-stroke-width'], 'Control Metrics & Structural Dials')}`
	},
	{
		slug: 'layout',
		label: 'Layout',
		group: 'Design language',
		summary: 'Layout primitives (z-box, z-row, z-column, z-grid, z-center, z-spacer, z-container, z-section, z-surface, z-card, z-chassis, z-resizable-panels).',
		body: `# Zest — Layout Primitives

- **Docs route:** \`/docs/foundations/layout\`

Layout primitives arrange content only; they never carry form field semantics (Rule 1, Rule 30).

- \`z-box\`: Single-purpose box-model primitive (spacing & sizing only).
- \`z-row\`: Horizontal flex container (\`gap\`, \`aligns-x\`, \`aligns-y\`, \`does-wrap\`, \`stack-below\`, \`is-full-width\`).
- \`z-column\`: Vertical flex container (\`gap\`, \`aligns-x\`, \`aligns-y\`, \`is-full-width\`).
- \`z-grid\`: CSS Grid container (\`columns\`, \`min-column-width\`, \`gap\`, responsive column props).
- \`z-center\`: Centers children horizontally/vertically.
- \`z-spacer\`: Flexible space (\`can-grow\` pushes trailing siblings to the end of a row). To show outlines, load \`:root { --z-spacer-debug: 1; }\` in development CSS only.
- \`z-aspect-ratio\`: Locks child media to an aspect ratio.
- \`z-visually-hidden\`: Screen-reader-only utility.
- \`z-container\`, \`z-section\`, \`z-surface\`, \`z-card\`, \`z-bento-grid\`, \`z-scroll-area\`, \`z-chassis\`, \`z-resizable-panels\`: Higher-level structural containers.`
	},
	{
		slug: 'motion',
		label: 'Motion',
		group: 'Design language',
		summary: 'Motion durations, easing curves, travel distances, and automatic prefers-reduced-motion behavior.',
		body: `# Zest — Motion

- **Docs route:** \`/docs/foundations/motion\`

Under \`prefers-reduced-motion: reduce\`, \`--motion-travel\` becomes \`0\`, scale transitions collapse, and theme fades turn instant.

${formatTokenTable(['--motion-', '--ease-', '--theme-fade-'], 'Motion Tokens')}`
	},
	{
		slug: 'accessibility',
		label: 'Accessibility',
		group: 'Practice',
		summary: 'Check accessible names, focus order, validation and reduced motion.',
		body: `# Zest — Accessibility

/docs/foundations/accessibility

- Wrap a single input in z-field. Check that clicking the label focuses the control and its accessible name matches the visible label.
- Name icon-only buttons with aria-label. Hide decorative glyphs with aria-hidden="true".
- Test Tab order, arrow navigation in toolbars and Escape returning focus from a dialog.
- Submit an empty required field. Check the validation message with a screen reader.
- Test focus rings in both themes and enable reduced motion when checking custom transitions.`
	},
	{
		slug: 'patterns',
		label: 'Patterns',
		summary: 'Handle server errors and confirm destructive actions.',
		body: `# Zest — Patterns

/docs/foundations/patterns

## Show a server error until the next edit

\`\`\`html
<z-field label="Email">
  <z-input id="email" name="email" type="email" is-required></z-input>
  <z-link slot="error-action" href="/sign-in">Sign in</z-link>
</z-field>
\`\`\`

\`\`\`js
const email = document.querySelector('#email')
email.setCustomValidity('This email is already registered.')
email.addEventListener('input', () => email.setCustomValidity(''), { once: true })
\`\`\`

## Confirm a destructive action

Run the request only on confirm. Closing the dialog also occurs on cancel.

${renderDemoMarkdown(readDemo('z-alert-dialog/perform-the-action-only-after'))}`
	}
]

// ── build per-page element docs ───────────────────────────────

const parsedComponentDocs = new Map()
for (const group of elementGroups) {
	for (const tag of group.tags) {
		const parsed = parseComponentDocFile(tag)
		if (parsed) {
			parsedComponentDocs.set(tag, parsed)
			if (parsed.partTags.length) {
				const existing = new Set(childrenByParent.get(tag) ?? [])
				for (const pt of parsed.partTags) existing.add(pt)
				childrenByParent.set(tag, [...existing])
			}
		}
	}
}

const buildElementPageMarkdown = (tag) => {
	const parsed = parsedComponentDocs.get(tag) ?? parseComponentDocFile(tag)
	const notes = apiNotes[tag] ?? {}
	const group = elementGroups.find((g) => g.tags.includes(tag))?.label ?? parsed?.category ?? 'Elements'
	const description = parsed?.description || notes.summary || ''
	const partTags = childrenByParent.get(tag) ?? parsed?.partTags ?? []
	const lines = [
		`# ${tag}`,
		'',
		`> ${description}`,
		'',
		`- **Category:** ${group}`,
		`- **Docs route:** \`/docs/elements/${tag}\``
	]
	if (partTags.length) {
		lines.push(`- **Child elements documented here:** ${partTags.map((t) => `\`${t}\``).join(', ')}`)
	}

	if (parsed?.examples.length) {
		lines.push('', '## Examples')
		for (const ex of parsed.examples) {
			lines.push('', renderDemoMarkdown(ex.demo, ex.title, ex.description))
		}
	}

	lines.push('', renderElementApiSection(tag, '##'))

	for (const partTag of partTags) {
		lines.push('', renderElementApiSection(partTag, '##'))
	}

	return lines.join('\n')
}

// ── build per-page block docs ─────────────────────────────────

const buildBlockPageMarkdown = (block) => {
	const lines = [
		`# Block: ${block.title}`,
		'',
		`> ${block.summary}`,
		'',
		`- **Category:** ${block.group}`,
		`- **Docs route:** \`/docs/blocks/${block.slug}\``
	]
	if (block.keywords) lines.push(`- **Keywords:** ${block.keywords}`)

	for (const d of block.demos) {
		lines.push('', renderDemoMarkdown(d.demo, d.title, d.description))
	}
	return lines.join('\n')
}

// ── build index pages (elements.txt, blocks.txt) ──────────────

const buildElementsIndexMarkdown = () => {
	const lines = [
		`# Zest — All Elements (${totalPublicElements} public elements)`,
		'',
		'Register every element in the browser:',
		'', '```js', allImports, '```', '',
		'Or import every tag in your markup, including children such as z-tab inside z-tabs.',
		'Each element loads its internal dependencies and component styles. Use tokens.css instead of ink.css to keep existing page styles. Skip fonts.css if you supply your own fonts.',
		'', '```js',
		"import '@tasteee/zest/ink.css'",
		"import '@tasteee/zest/fonts.css'",
		"import '@tasteee/zest/z-field'",
		"import '@tasteee/zest/z-input'",
		"import '@tasteee/zest/z-button'",
		'```',
		''
	]
	for (const group of elementGroups) {
		lines.push(`## ${group.label}`, '')
		for (const tag of group.tags) {
			const summary = apiNotes[tag]?.summary ?? ''
			const parts = childrenByParent.get(tag)
			const partNote = parts?.length ? ` (includes ${parts.map((p) => `\`${p}\``).join(', ')})` : ''
			lines.push(`- [\`${tag}\`](elements/${tag}.txt): ${summary}${partNote}`)
		}
		lines.push('')
	}
	return lines.join('\n')
}

const buildBlocksIndexMarkdown = () => {
	const lines = [
		`# Zest — All Blocks (${allBlocks.length} recipes)`,
		'',
		'> Each recipe includes the markup and any scripts or styles it needs.',
		''
	]
	for (const group of blockGroups) {
		lines.push(`## ${group.label}`, '')
		for (const block of group.items) {
			lines.push(`- [${block.title}](blocks/${block.slug}.txt): ${block.summary}`)
		}
		lines.push('')
	}
	return lines.join('\n')
}

// ── build llms.txt (spec-compliant index) ─────────────────────

const buildLlmsIndex = () => {
	const lines = [
		`# Zest (@tasteee/zest)`,
		'',
		`> Zest v${pkg.version} is a design system of ${totalPublicElements} framework-agnostic web components.`,
		'',
		`- **Full single-file reference:** [llms-full.txt](llms-full.txt) — Complete guide, architecture rules, design tokens, all ${totalPublicElements} element APIs with examples, and all ${allBlocks.length} block recipes.`,
		`- **Install:** \`pnpm add @tasteee/zest\` · \`import '@tasteee/zest/ink.css'\` · \`import '@tasteee/zest'\` (or tree-shaken \`@tasteee/zest/z-button\` / \`@tasteee/zest/react\`).`,
		'',
		'## Using elements',
		'',
		'- Use HTML attributes such as `is-loading` and camelCase properties such as `isLoading`. Check the element API for defaults.',
		'- Put the visible label on `z-field`. Put `name`, `size`, `is-required` and `custom-validity` on its control.',
		'- Use numeric spacing steps or CSS lengths for gap and padding. Check the element’s slots and parts before customizing it.',
		'',
		'## Guide',
		'',
		...GUIDE_PAGES.map((p) => `- [${p.label}](llms/guide/${p.slug}.txt): ${p.summary}`),
		'',
		'## Foundations',
		'',
		...FOUNDATIONS_PAGES.map((p) => `- [${p.label}](llms/foundations/${p.slug}.txt): ${p.summary}`),
		'',
		`## Elements (${totalPublicElements})`,
		'',
		`- [All Elements Index](llms/elements.txt): Complete categorized index of all ${totalPublicElements} public elements.`,
		''
	]

	for (const group of elementGroups) {
		lines.push(`### ${group.label}`, '')
		for (const tag of group.tags) {
			const summary = apiNotes[tag]?.summary ?? ''
			const parts = childrenByParent.get(tag)
			const partNote = parts?.length ? ` (includes ${parts.join(', ')})` : ''
			lines.push(`- [${tag}](llms/elements/${tag}.txt): ${summary}${partNote}`)
		}
		lines.push('')
	}

	lines.push(
		`## Blocks (${allBlocks.length})`,
		'',
		`- [All Blocks Index](llms/blocks.txt): Complete categorized index of all ${allBlocks.length} composition recipes.`,
		''
	)

	for (const group of blockGroups) {
		lines.push(`### ${group.label}`, '')
		for (const block of group.items) {
			lines.push(`- [${block.title}](llms/blocks/${block.slug}.txt): ${block.summary}`)
		}
		lines.push('')
	}

	lines.push(
		'## Optional',
		'',
		'- [Custom Elements Manifest](custom-elements.json): Machine-readable Custom Elements Manifest for all public elements.',
		'- [Architecture Reference](llms/architecture.txt): Full Zest Field & Control Architecture specification (Rules 1–33).'
	)

	return lines.join('\n')
}

// ── build llms-full.txt (complete single-file context) ────────

const buildLlmsFull = (elementPageContents, blockPageContents) => {
	const parts = [
		`# Zest (@tasteee/zest) v${pkg.version} — Complete LLM Reference`,
		'',
		`> Includes setup, design tokens, ${totalPublicElements} element APIs, ${allBlocks.length} recipes and the architecture specification.`,
		'',
		'---',
		'',
		'# Part 1 — Guide & Setup',
		'',
		...GUIDE_PAGES.map((p) => p.body + '\n\n---'),
		'',
		'# Part 2 — Foundations & Design Tokens',
		'',
		...FOUNDATIONS_PAGES.map((p) => p.body + '\n\n---'),
		'',
		`# Part 3 — Public Elements Reference (${totalPublicElements} elements)`,
		''
	]

	for (const group of elementGroups) {
		parts.push(`## Category: ${group.label}`, '')
		for (const tag of group.tags) {
			const content = elementPageContents.get(tag)
			if (content) parts.push(content, '', '---', '')
		}
	}

	parts.push(`# Part 4 — Block Recipes (${allBlocks.length} recipes)`, '')
	for (const group of blockGroups) {
		parts.push(`## Block Category: ${group.label}`, '')
		for (const block of group.items) {
			const content = blockPageContents.get(block.slug)
			if (content) parts.push(content, '', '---', '')
		}
	}

	parts.push('# Part 5 — Authoritative Architecture Specification (`docs/architecture.md`)', '', architectureMd.trim())

	return parts.join('\n')
}

// ── execute generation ────────────────────────────────────────

// Clean site/public/llms/ so removed pages never leave stale files
rmSync(siteLlmsDir, { recursive: true, force: true })
mkdirSync(siteLlmsDir, { recursive: true })

let perPageCount = 0

// 1. Guide pages
for (const page of GUIDE_PAGES) {
	writeOutputFile(join(siteLlmsDir, 'guide', `${page.slug}.txt`), page.body)
	perPageCount++
}

// 2. Foundations pages
for (const page of FOUNDATIONS_PAGES) {
	writeOutputFile(join(siteLlmsDir, 'foundations', `${page.slug}.txt`), page.body)
	perPageCount++
}

// 3. Elements index + per-element pages
writeOutputFile(join(siteLlmsDir, 'elements.txt'), buildElementsIndexMarkdown())
perPageCount++

const elementPageContents = new Map()
for (const group of elementGroups) {
	for (const tag of group.tags) {
		const md = buildElementPageMarkdown(tag)
		elementPageContents.set(tag, md)
		writeOutputFile(join(siteLlmsDir, 'elements', `${tag}.txt`), md)
		perPageCount++
	}
}

// Verify every public element in custom-elements.json is covered either as a page or as a child part
const coveredTags = new Set(elementPageContents.keys())
for (const parts of childrenByParent.values()) {
	for (const child of parts) coveredTags.add(child)
}
const uncovered = declarations.map((d) => d.tagName).filter((t) => !coveredTags.has(t))
if (uncovered.length) {
	console.error(`build-llms: public elements not covered in docs nav: ${uncovered.join(', ')}`)
	process.exit(1)
}

// 4. Blocks index + per-block pages
writeOutputFile(join(siteLlmsDir, 'blocks.txt'), buildBlocksIndexMarkdown())
perPageCount++

const blockPageContents = new Map()
for (const block of allBlocks) {
	const md = buildBlockPageMarkdown(block)
	blockPageContents.set(block.slug, md)
	writeOutputFile(join(siteLlmsDir, 'blocks', `${block.slug}.txt`), md)
	perPageCount++
}

// 5. Full architecture spec piece
writeOutputFile(join(siteLlmsDir, 'architecture.txt'), architectureMd)
perPageCount++

// 6. llms.txt and llms-full.txt (written to BOTH repo root and site/public/)
const llmsIndex = buildLlmsIndex()
const llmsFull = buildLlmsFull(elementPageContents, blockPageContents)

writeOutputFile(join(root, 'llms.txt'), llmsIndex)
writeOutputFile(join(root, 'llms-full.txt'), llmsFull)
writeOutputFile(join(sitePublicDir, 'llms.txt'), llmsIndex)
writeOutputFile(join(sitePublicDir, 'llms-full.txt'), llmsFull)
writeFileSync(join(sitePublicDir, 'custom-elements.json'), readFileSync(join(root, 'custom-elements.json'), 'utf8'), 'utf8')

const kb = (str) => `${(Buffer.byteLength(str, 'utf8') / 1024).toFixed(1)} kB`
console.log(
	`llms: generated llms.txt (${kb(llmsIndex)}), llms-full.txt (${kb(llmsFull)}), and ${perPageCount} per-page files (${totalElementPages} element pages covering ${totalPublicElements} public elements, ${allBlocks.length} blocks)`
)
