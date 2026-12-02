import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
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

// ── parse theme presets & tokens ──────────────────────────────

const readThemePresets = () => {
	const themesDir = join(root, 'src', 'themes')
	if (!existsSync(themesDir)) return []
	return readdirSync(themesDir)
		.filter((f) => f.endsWith('.css'))
		.sort()
		.map((file) => {
			const name = file.replace(/\.css$/, '')
			const content = readFileSync(join(themesDir, file), 'utf8')
			const commentMatch = content.match(/\/\*([\s\S]*?)\*\//)
			const firstLine = commentMatch
				? commentMatch[1]
						.split('\n')
						.map((l) => l.replace(/^\s*\*?\s*/, '').trim())
						.filter(Boolean)
						.slice(0, 2)
						.join(' — ')
				: ''
			return { name, file, importPath: `@tasteee/zest/themes/${file}`, summary: firstLine }
		})
}

const themePresets = readThemePresets()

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

const AI_COMPOSITION_RULES = `## Critical Zest Composition Rules (Read Before Generating Code)

These architectural invariants prevent the most common LLM hallucinations when writing Zest code:

1. **One source of truth per responsibility (Rule 1):**
   - A **field** (\`z-field\`) composes: visible label, description, and error display.
   - A **control** (\`z-input\`, \`z-select\`, \`z-slider\`, etc.) operates: value, \`name\`, \`size\`, \`is-required\`, \`is-disabled\`, \`is-readonly\`, validation constraints, and \`custom-validity\`.
   - A **group** (\`z-fieldset\`, \`z-radio-group\`, \`z-checkbox-group\`, \`z-chip-group\`, \`z-toggle-button-group\`) organizes related controls and propagates inherited defaults via \`group-context\`.
   - A **layout primitive** (\`z-box\`, \`z-row\`, \`z-column\`, \`z-grid\`, \`z-center\`, \`z-spacer\`) arranges only — never carries field semantics.

2. **Boolean attributes ALWAYS use a question prefix & default to false:**
   - Use \`is-disabled\`, \`is-required\`, \`is-readonly\`, \`is-loading\`, \`is-open\`, \`is-checked\`, \`is-full-width\`, \`is-icon\`, \`is-multiple\`, \`can-clear\`, \`can-reveal\`, \`has-fade\`, \`does-wrap\`.
   - **Never** write \`disabled\`, \`required\`, \`readonly\`, \`loading\`, \`open\`, or \`checked\` on Zest elements.
   - In HTML attributes use kebab-case (\`is-disabled\`). In JS / React / Vue / Svelte dynamic bindings use camelCase (\`isDisabled\`).

3. **Visible field labels belong to \`z-field\`; standalone controls use \`aria-label\` (Rules 2, 3, 17):**
   - Wrap inputs, selects, textareas, sliders, and pickers in \`<z-field label="Email"><z-input name="email"></z-input></z-field>\`.
   - Do **not** pass \`label="..."\` on \`z-input\`, \`z-select\`, \`z-textarea\`, \`z-slider\`, etc. (Only intrinsic option controls — \`z-checkbox\`, \`z-radio\`, \`z-switch\`, \`z-chip\` — render their own visible \`label\`.)
   - Standalone controls without a \`z-field\` use \`aria-label="..."\`. Never rely on \`placeholder\` as an accessible name.

4. **One validity model — NO \`is-invalid\` and NO \`error\` prop on \`z-field\` (Rules 7, 18):**
   - Put native constraints (\`is-required\`, \`minlength\`, \`maxlength\`, \`pattern\`, \`min\`, \`max\`) or \`custom-validity="That email is taken."\` on the **control**, never on \`z-field\`.
   - Non-empty \`custom-validity\` enters \`:state(user-invalid)\` immediately (ideal for async/server validation).
   - \`z-field\` automatically displays the control's \`validationMessage\`. For actionable error links, use \`<z-link slot="error-action" href="...">...</z-link>\` inside \`z-field\`.

5. **Control owns \`is-required\`, \`is-disabled\`, \`is-readonly\`, and \`size\` (Rules 8, 19, 22):**
   - Put \`is-required\` and \`size="xs | sm | md | lg"\` on the control; \`z-field\` observes and matches them automatically.
   - Icon-only buttons use \`is-icon\` + \`aria-label="..."\`.
   - Dense editor regions apply \`data-density="compact"\` on a container.

6. **One slot vocabulary (Rules 26, 27):**
   - Row-edge and field-region slots use ONLY \`start\`, \`end\`, \`center\`, \`below\`, and \`value\`.
   - **Never** use \`prefix\`, \`suffix\`, \`leading\`, \`trailing\`, or \`leading-icon\`.
   - Overlays (\`z-dialog\`, \`z-alert-dialog\`, \`z-sheet\`, \`z-drawer\`, \`z-popover\`, \`z-tooltip\`, \`z-hover-card\`, \`z-menu\`, \`z-command\`) all share \`slot="trigger"\` for their opener and the default slot for panel content.

7. **Distinct pill/action roles (Rule 28):**
   - \`z-badge\` is strictly read-only status/metadata (not selectable/removable).
   - \`z-chip\` is interactive/toggleable/removable.
   - \`z-button\` uses \`kind="solid | outline | soft | ghost | plain"\` and \`start\`/\`end\` slots (no \`kind="chip"\`).
   - Color emphasis uses \`tone="primary | secondary | tertiary | success | warning | danger"\` (never \`accent\`).

8. **Four-element feedback taxonomy (Rule 29):**
   - \`z-alert\`: compact live in-flow UI status (optional \`actions\` slot and \`is-dismissable\`).
   - \`z-callout\`: static prose admonition (\`role="note"\`, leading 3px bar, never dismissable).
   - \`z-banner\`: full-bleed page announcement strip.
   - \`z-toaster\` + \`toaster.show()\` / \`toaster.promise()\`: transient action confirmations.

9. **Numeric spacing scale & clean box model (Rule 30):**
   - Spacing attributes (\`gap\`, \`padding\`, \`padding-x\`, \`padding-y\`, \`margin\`, etc.) use **numeric steps** (\`gap="2"\`, \`padding="4"\` mapping 1:1 to \`--space-N\`, where \`1 = 4px\`) or CSS lengths (\`1.5rem\`). **Never** use \`gap="sm"\` or \`gap="md"\`, and **never** use \`inset\`/\`inset-x\`/\`inset-y\`.
   - Use \`z-box\` for box model, \`z-row\` for horizontal flex, \`z-column\` for vertical flex, \`z-grid\` for CSS grid, \`z-center\` for centering, \`z-spacer can-grow\` to push trailing items.

10. **Styling shadow DOM (Rules 24, 31, 32, 33):**
    - Every public element exposes \`::part(base)\` plus semantic parts (\`control\`, \`trigger\`, \`panel\`, \`header\`, \`title\`, \`description\`, \`body\`, \`footer\`, \`label\`, \`icon\`, \`option\`, \`row\`, \`cell\`, \`close\`).
    - Component customization hooks use \`--z-<component>-*\`. Floating z-index uses \`--layer-toolbar | menu | overlay | toast\`.
    - Color tints: \`color-mix(in oklch, var(--accent-secondary) 12%, transparent)\` or \`color-mix(in oklab, var(--accent-secondary) 12%, var(--surface-default))\`. Never mix against opaque neutrals in \`oklch\`.`

// ── Guide pages content ───────────────────────────────────────

const totalPublicElements = declarations.length
const totalElementPages = elementGroups.reduce((acc, g) => acc + g.tags.length, 0)

const GUIDE_PAGES = [
	{
		slug: 'introduction',
		label: 'Introduction',
		group: 'Getting started',
		summary: 'What Zest is: framework-agnostic web components, token-driven styling, zero runtime dependencies, and core principles.',
		body: `# Zest — Introduction

> Zest (\`@tasteee/zest\` v${pkg.version}) is a framework-agnostic design system and web component library (${totalPublicElements} public custom elements, zero runtime dependencies). Works in plain HTML, React 18/19, Vue 3, Svelte 5, Solid, Astro, Next.js, and Remix.

- **Docs route:** \`/docs/guide/introduction\`
- **Package:** \`@tasteee/zest\` (npm) · \`jsr:@tasteink/zest\` (JSR)
- **Browser support:** Chrome 125+, Safari 17.5+, Firefox 129+

## What you get

- **${totalPublicElements} public custom elements** (\`<z-button>\`, \`<z-input>\`, \`<z-dialog>\`, \`<z-table>\`, \`<z-chart>\`, etc.) with shadow DOM encapsulation, native form participation (\`ElementInternals\`), and full WCAG 2.2 accessibility.
- **Design tokens in \`ink.css\`** (or \`tokens.css\` without document resets): OKLCH color system, dark + light themes, 6 drop-in theme presets, structural visual-identity dials, compact density mode, and a Tailwind CSS v4 \`@theme inline\` bridge.
- **Zero runtime dependencies:** Atomico is bundled internally and stripped from all shipped \`.d.ts\` files.
- **First-class framework ergonomics:** Auto-generated React 18/19 wrappers (\`@tasteee/zest/react\`), Vue Volar typings (\`@tasteee/zest/vue\`), Svelte 5 typings (\`@tasteee/zest/svelte\`), and DOM-free Declarative Shadow DOM SSR helpers (\`@tasteee/zest/ssr\`).

## Package Exports

\`\`\`json
{
  ".": "@tasteee/zest (all elements + toaster + registerIconLibrary + types)",
  "./z-*": "@tasteee/zest/z-button (tree-shaken single-element subpath)",
  "./react": "Typed React 18/19 wrappers (ZButton, ZSelect, ...) + JSX intrinsic types",
  "./vue": "Vue 3 / Volar template typings",
  "./svelte": "Svelte 5 / svelte-check template typings",
  "./ssr": "Declarative Shadow DOM SSR helpers (injectDeclarativeShadowDom, renderDeclarativeShadowDom, getFoucStyleTag)",
  "./ink.css": "All design tokens + document surface, scrollbar, selection, and theme fade",
  "./tokens.css": "Design tokens only (zero element selectors)",
  "./document.css": "Document surface, scrollbar, selection, and theme fade only",
  "./fonts.css": "Google Sans, DM Mono, and DM Serif Display font faces",
  "./tailwind.css": "Tailwind CSS v4 @theme inline bridge",
  "./ssr.css": "Zero-CLS / zero-FOUC :not(:defined) CSS rules",
  "./themes/*.css": "Drop-in theme presets (editorial, haze, soft-elevated, studio, brutalist, high-contrast, presets)",
  "./languages": "Opt-in extra highlight.js grammars for z-code-block",
  "./custom-elements.json": "Custom Elements Manifest"
}
\`\`\`

${AI_COMPOSITION_RULES}`
	},
	{
		slug: 'installation',
		label: 'Installation',
		group: 'Getting started',
		summary: 'Install @tasteee/zest, tree-shaken subpath imports, all-in-one setup, bundle budgets, SSR/DSD, and CDN usage.',
		body: `# Zest — Installation

- **Docs route:** \`/docs/guide/installation\`

## Install

\`\`\`bash
pnpm add @tasteee/zest
# or: npm install @tasteee/zest | yarn add @tasteee/zest | bun add @tasteee/zest
# JSR / Deno: deno add jsr:@tasteink/zest
\`\`\`

## Tree-shaken per-element imports (recommended for production)

Every public element has a self-contained subpath export that registers the element and any sibling element it renders inside its shadow DOM:

\`\`\`js
import '@tasteee/zest/ink.css'
import '@tasteee/zest/z-button'
import '@tasteee/zest/z-input'
import '@tasteee/zest/z-field'
\`\`\`

React wrappers from \`@tasteee/zest/react\` tree-shake automatically — each wrapper (\`ZButton\`, \`ZSelect\`, \`ZTable\`) imports only its own element subpath.

## All-in-one import (fastest setup)

\`\`\`js
import '@tasteee/zest'
import '@tasteee/zest/ink.css'
import '@tasteee/zest/fonts.css'
\`\`\`

Use \`@tasteee/zest/tokens.css\` instead of \`ink.css\` if your app manages its own \`html\`/\`body\` styles and scrollbars.

## Bundle budgets

Per-element imports share one \`~5.4 kB\` gzipped core runtime chunk:

| Import | Gzipped size | What you get |
| --- | --- | --- |
| \`@tasteee/zest/ink.css\` | ~3.1 kB | All design tokens + document surface, scrollbar, and theme-fade styles |
| \`@tasteee/zest/tailwind.css\` | ~1.7 kB | Tailwind CSS v4 \`@theme inline\` bridge for Zest semantic tokens |
| \`@tasteee/zest/ssr.css\` | ~1.2 kB | Zero-CLS / zero-FOUC \`:not(:defined)\` rules for SSR pages |
| \`@tasteee/zest/z-button\` | ~3.6 kB (+5.4 kB core once) | Single element subpath (typical element: 1.2–6.1 kB gzipped) |
| \`@tasteee/zest/z-input\` | ~2.7 kB (+core) | Form-associated input with full constraint validation |
| \`@tasteee/zest/z-dialog\` | ~1.2 kB (+core) | Native \`<dialog>\` modal with focus trap and exit choreography |
| \`@tasteee/zest\` | All ${totalPublicElements} elements | Complete catalog including markdown & syntax highlighting |
| \`@tasteee/zest/languages\` | ~43.9 kB | Opt-in extra highlight.js grammars for \`z-code-block\` |

## Server rendering (SSR, Declarative Shadow DOM & zero-FOUC)

Include \`@tasteee/zest/ssr.css\` in \`<head>\` to reserve control heights (zero CLS) and prevent FOUC. For styled first paint before JavaScript runs, use the DOM-free \`@tasteee/zest/ssr\` module:

\`\`\`ts
import { injectDeclarativeShadowDom, renderDeclarativeShadowDom, getFoucStyleTag } from '@tasteee/zest/ssr'

// Post-process SSR HTML from React renderToString, Astro, Remix, Vue, or Svelte:
const html = injectDeclarativeShadowDom(renderedAppHtml)
const head = getFoucStyleTag()
\`\`\`

When Zest upgrades each element on the client, \`[data-zest-dsd]\` placeholders are replaced in place with live shadow DOM with zero duplicate nodes.

## Without a bundler (CDN)

\`\`\`html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest/dist/ink.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest/dist/fonts.css" />
<script type="module" src="https://cdn.jsdelivr.net/npm/@tasteee/zest/dist/zest.js"></script>
\`\`\``
	},
	{
		slug: 'html',
		label: 'Plain HTML',
		group: 'Usage',
		summary: 'Using Zest in plain HTML and JavaScript: kebab-case attributes, slots, declarative children, properties, and DOM events.',
		body: `# Zest — Plain HTML Usage

- **Docs route:** \`/docs/guide/html\`

## Attributes

Options are kebab-case HTML attributes. Boolean attributes always use a question prefix (\`is-\`, \`has-\`, \`can-\`, \`should-\`, \`does-\`) and default to \`false\`:

\`\`\`html
<z-button kind="outline" tone="secondary" is-loading>Saving</z-button>
\`\`\`

## Content: slots and declarative child elements

Content goes inside the element. Named slots use \`slot="trigger"\`, \`slot="start"\`, \`slot="end"\`, \`slot="footer"\`, etc. Menus, selects, tables, breadcrumbs, sidebars, nav menus, and trees also support declarative child elements:

\`\`\`html
<z-menu>
  <z-button slot="trigger" kind="outline">Actions</z-button>
  <z-menu-item value="rename" shortcut="⌘R">Rename</z-menu-item>
  <z-menu-separator></z-menu-separator>
  <z-menu-item value="delete" is-danger>Delete</z-menu-item>
</z-menu>
\`\`\`

## Arrays and objects (JavaScript properties)

Because HTML attributes are strings, assign arrays, objects, and callbacks to the camelCase DOM property:

\`\`\`js
const sidebar = document.querySelector('z-sidebar')
sidebar.items = [
  { value: 'inbox', label: 'Inbox' },
  { value: 'drafts', label: 'Drafts' }
]
\`\`\`

## Events

Elements dispatch \`CustomEvent\` instances that bubble and cross shadow boundaries (\`composed: true\`). Read payloads from \`event.detail\`:

\`\`\`js
document.querySelector('z-menu').addEventListener('select', (event) => {
  console.log(event.detail.value)
})
\`\`\``
	},
	{
		slug: 'react',
		label: 'React',
		group: 'Usage',
		summary: 'Using Zest in React 18 & 19 with auto-generated @tasteee/zest/react wrappers or raw custom elements.',
		body: `# Zest — React Usage

- **Docs route:** \`/docs/guide/react\`

## React wrappers (recommended for React 18 & 19)

Every public element has a tree-shakeable, strongly typed wrapper exported from \`@tasteee/zest/react\` (\`ZButton\`, \`ZInput\`, \`ZField\`, \`ZSelect\`, \`ZTable\`, etc.):
- Idiomatic camelCase event handlers (\`onChange\`, \`onSelect\`, \`onRowClick\`) with typed \`CustomEvent<...>\` payloads
- Safe array/object property syncing on mount and hydration
- Safe SSR rendering without touching DOM globals
- Automatic per-element tree-shaking

\`\`\`tsx
import { useState } from 'react'
import '@tasteee/zest/ink.css'
import { ZButton, ZField, ZSelect, type NestedOptionT } from '@tasteee/zest/react'

const styleOptions: NestedOptionT[] = [
  { value: 'calm', label: 'Calm' },
  { value: 'electric', label: 'Electric' }
]

export const StylePicker = () => {
  const [selectedStyle, setSelectedStyle] = useState('electric')

  return (
    <>
      <ZField label="Style">
        <ZSelect
          value={selectedStyle}
          options={styleOptions}
          onChange={(event) => setSelectedStyle(event.detail.value)}
        />
      </ZField>
      <ZButton kind="outline">Save</ZButton>
    </>
  )
}
\`\`\`

## Raw custom elements (React 19)

React 19 supports custom elements natively. Use camelCase props (\`isLoading\`, \`items\`) and **lowercase** event handlers (\`onchange\`, \`onselect\`):

\`\`\`tsx
import '@tasteee/zest'
import '@tasteee/zest/ink.css'

// In src/zest.d.ts: /// <reference types="@tasteee/zest/react" />

export const Inbox = ({ route, saving }: { route: string; saving: boolean }) => (
  <>
    <z-sidebar value={route} items={[{ value: 'inbox', label: 'Inbox' }]} />
    <z-button kind="outline" isLoading={saving}>Save</z-button>
  </>
)
\`\`\``
	},
	{
		slug: 'svelte',
		label: 'Svelte',
		group: 'Usage',
		summary: 'Using Zest in Svelte 5: static kebab-case attributes, dynamic camelCase props, events, and svelte-check typings.',
		body: `# Zest — Svelte Usage

- **Docs route:** \`/docs/guide/svelte\`

Svelte 5 passes props straight to custom elements without wrappers.

\`\`\`svelte
<script lang="ts">
  import '@tasteee/zest'

  const items = [
    { value: 'inbox', label: 'Inbox' },
    { value: 'drafts', label: 'Drafts' }
  ]

  let value = $state('inbox')
  const handleSelect = (event: CustomEvent<{ value: string }>) => (value = event.detail.value)
</script>

<z-sidebar {items} {value} onselect={handleSelect}></z-sidebar>
<z-button kind="outline" is-loading>Saving</z-button>
\`\`\`

## Rules for Svelte 5

- Write static options as kebab-case attributes (\`kind="outline"\`, \`is-loading\`).
- Pass dynamic values, arrays, and objects using camelCase property names (\`items={items}\`, \`isOpen={isOpen}\`).
- Import \`@tasteee/zest\` before mount so Svelte sees the element's properties.
- Listen to DOM events with lowercase \`on<event>\` attributes (\`onselect\`, \`onchange\`).
- Add \`/// <reference types="@tasteee/zest/svelte" />\` to \`src/app.d.ts\` for full \`svelte-check\` autocomplete and strict prop/event typing.`
	},
	{
		slug: 'vue',
		label: 'Vue',
		group: 'Usage',
		summary: 'Using Zest in Vue 3: Vite isCustomElement config, dynamic camelCase bindings, @events, and Volar typings.',
		body: `# Zest — Vue 3 Usage

- **Docs route:** \`/docs/guide/vue\`

## Vite compiler configuration

Mark \`z-*\` tags as custom elements so Vue does not try to resolve them as Vue components:

\`\`\`ts
// vite.config.ts
import vue from '@vitejs/plugin-vue'

export default {
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('z-')
        }
      }
    })
  ]
}
\`\`\`

## Template usage

\`\`\`vue
<script setup lang="ts">
import '@tasteee/zest'
import { ref } from 'vue'

const items = [
  { value: 'inbox', label: 'Inbox' },
  { value: 'drafts', label: 'Drafts' }
]
const value = ref('inbox')
const handleSelect = (event: CustomEvent<{ value: string }>) => {
  value.value = event.detail.value
}
</script>

<template>
  <z-sidebar :value="value" :items="items" @select="handleSelect"></z-sidebar>
  <z-button kind="outline" is-loading>Saving</z-button>
</template>
\`\`\`

## Rules for Vue 3

- Use kebab-case for static attributes (\`is-loading\`) and camelCase for dynamic bindings (\`:items\`, \`:isOpen\`, or \`:items.prop="items"\`).
- Listen with \`@select\`, \`@change\`, etc. and read \`event.detail\`.
- Add \`/// <reference types="@tasteee/zest/vue" />\` to \`src/env.d.ts\` for Volar / \`vue-tsc\` autocomplete and type checking.`
	},
	{
		slug: 'solid',
		label: 'Solid',
		group: 'Usage',
		summary: 'Using Zest in Solid 1 and Solid 2: kebab-case static attributes, prop: dynamic bindings, and camelCase event handlers.',
		body: `# Zest — Solid Usage

- **Docs route:** \`/docs/guide/solid\`

\`\`\`tsx
import '@tasteee/zest'
import { createSignal } from 'solid-js'

const items = [
  { value: 'inbox', label: 'Inbox' },
  { value: 'drafts', label: 'Drafts' }
]

export const Inbox = () => {
  const [value, setValue] = createSignal('inbox')
  const handleSelect = (event: CustomEvent<{ value: string }>) => setValue(event.detail.value)

  return (
    <>
      <z-sidebar prop:value={value()} prop:items={items} onSelect={handleSelect} />
      <z-button kind="outline" is-loading="">Saving</z-button>
    </>
  )
}
\`\`\`

## Rules for Solid 1 & 2

- Write static options as plain kebab-case string attributes (\`kind="outline"\`, \`is-loading=""\`).
- Pass dynamic values, arrays, and objects with \`prop:\` and camelCase property names (\`prop:items\`, \`prop:isOpen\`).
- Use camelCase event handlers (\`onSelect\`, \`onChange\`) and read \`event.detail\`.`
	},
	{
		slug: 'theming',
		label: 'Theming',
		group: 'Configuration',
		summary: 'Retheming Zest: base dials, accent colors, 6 theme presets, structural identity dials, ::part(), --z-* tokens, scoped themes, compact density, and Tailwind CSS v4.',
		body: `# Zest — Theming

- **Docs route:** \`/docs/guide/theming\`

Every element reads its appearance from CSS custom properties in \`@tasteee/zest/ink.css\` (or \`@tasteee/zest/tokens.css\` without document resets).

## Base dials

\`\`\`css
:root {
  --base-neutral-hue: 146.4;
  --base-neutral-chroma: 0.0137;
  --base-radius: 0.625rem;
  --base-spacing: 0.25rem;
  --base-font-size: 16px;
  --accent-primary: #2563eb;
  --accent-secondary: oklch(0.72 0.19 295);
  --accent-tertiary: oklch(0.75 0.18 355);
}
\`\`\`

## Drop-in Theme Presets

Import a single preset stylesheet after \`ink.css\`, or import \`@tasteee/zest/themes/presets.css\` and set \`data-zest-preset="<name>"\` on \`<html>\` or a container:

| Preset | Import | Description |
| --- | --- | --- |
${themePresets.map((p) => `| \`${p.name}\` | \`${p.importPath}\` | ${escapeTableCell(p.summary)} |`).join('\n')}

## Structural Visual-Identity Dials (Rule 33)

Zest is flat and hairline-bordered by default. Override these tokens to change the material identity globally or in a scoped region:

\`\`\`css
:root {
  --control-surface: var(--surface-default); /* default: transparent */
  --control-border-width: 1.5px;             /* default: 1px */
  --card-surface: var(--surface-default);    /* default: transparent */
  --card-shadow: var(--shadow-card);         /* default: none */
  --focus-ring-offset: 2px;                  /* default: 0px */
  --icon-stroke-width: 1.5;                  /* default: 2 */
}
\`\`\`

Form controls also support \`kind="outline | filled | subtle | ghost"\`, and \`z-card\` supports \`kind="outline | filled | subtle | elevated"\`.

## Styling Shadow DOM (\`::part()\` & \`--z-*\` tokens)

Every public element exposes \`::part(base)\` plus semantic parts (\`control\`, \`trigger\`, \`panel\`, \`header\`, \`title\`, \`description\`, \`body\`, \`footer\`, \`label\`, \`icon\`, \`option\`, \`row\`, \`cell\`, \`close\`) and \`--z-<component>-*\` tokens:

\`\`\`css
z-card::part(title) { letter-spacing: -0.02em; }
z-input { --z-input-radius: var(--radius-full); }
\`\`\`

Floating z-index layers use \`--layer-toolbar\` (40), \`--layer-menu\` (50), \`--layer-overlay\` (60), and \`--layer-toast\` (1000).

## Light, Dark, Scoped Themes, and Compact Density

- Dark is default. Set \`data-theme="light"\` on \`<html>\` or any subtree, or use \`<z-theme-switcher>\`.
- To override \`--base-radius\`, \`--base-spacing\`, or \`--base-font-size\` on a subtree, add \`data-zest-scope\` so derived tokens re-evaluate inside that subtree.
- Add \`data-density="compact"\` on dense editor/studio regions (14px base font, 24/28/30/40px control heights).

## Tinting Colors (Rule 24)

Mix against \`transparent\` in \`oklch\`, or against an opaque neutral in \`oklab\`:

\`\`\`css
/* Correct */
background: color-mix(in oklch, var(--accent-secondary) 12%, transparent);
background: color-mix(in oklab, var(--accent-secondary) 12%, var(--surface-default));
\`\`\`

## Tailwind CSS v4 Bridge

\`\`\`css
@import "tailwindcss";
@import "@tasteee/zest/ink.css";
@import "@tasteee/zest/tailwind.css";
\`\`\`

Utilities like \`bg-surface-default\`, \`text-text-primary\`, \`border-border-default\`, \`bg-accent-secondary\`, \`rounded-md\`, and \`p-4\` dynamically follow dark/light themes, presets, scopes, and compact density.`
	},
	{
		slug: 'theme-studio',
		label: 'Theme Studio',
		group: 'Configuration',
		summary: 'Interactive Theme & Density Studio for tuning neutral hue/chroma, accents, surface material, radius, font stack, and exporting theme.css or Tailwind @theme.',
		body: `# Zest — Theme Studio

- **Docs route:** \`/docs/guide/theme-studio\`

The interactive Theme Studio in the docs lets you configure and export a complete \`theme.css\` or Tailwind CSS v4 \`@theme\` override sheet controlling:

- **Theme preset:** Ink (default), Editorial, Haze, Soft Elevated, Studio, Brutalist, High Contrast
- **Neutral ramp:** \`--base-neutral-hue\`, \`--base-neutral-chroma\`
- **Accents:** \`--accent-primary\`, \`--accent-secondary\`, \`--accent-tertiary\`
- **Structural material dials:** \`--control-surface\`, \`--control-border-width\`, \`--card-surface\`, \`--card-shadow\`, \`--focus-ring-offset\`, \`--icon-stroke-width\`
- **Scale & density:** \`--base-radius\`, \`--base-spacing\`, \`--base-font-size\`, \`data-density="compact"\`
- **Typography:** \`--base-sans-font-family\`, \`--base-mono-font-family\`, \`--base-serif-font-family\`, \`--font-heading-weight\``
	},
	{
		slug: 'typescript',
		label: 'TypeScript',
		group: 'Configuration',
		summary: 'Self-contained TypeScript declarations for React, Vue (Volar), Svelte (svelte-check), and Solid.',
		body: `# Zest — TypeScript Setup

- **Docs route:** \`/docs/guide/typescript\`

All public \`.d.ts\` files are self-contained with zero runtime dependencies (Atomico types are stripped at build time) and zero \`unknown\` prop/event fallbacks.

| Setup | Configuration |
| --- | --- |
| React wrappers (\`@tasteee/zest/react\`) | Automatic — import \`ZButton\`, \`ZSelect\`, \`ZTable\`, etc. directly |
| React raw \`<z-*>\` JSX | Add \`/// <reference types="@tasteee/zest/react" />\` in \`src/zest.d.ts\` |
| Vue 3 / Volar / \`vue-tsc\` | Add \`/// <reference types="@tasteee/zest/vue" />\` in \`src/env.d.ts\` |
| Svelte 5 / \`svelte-check\` | Add \`/// <reference types="@tasteee/zest/svelte" />\` in \`src/app.d.ts\` |
| Plain HTML / JS | No setup needed |

> **Important:** Do NOT set \`"compilerOptions": { "types": ["@tasteee/zest/react"] }\` in \`tsconfig.json\` unless you manage your full \`@types/*\` list manually — setting \`types\` disables automatic loading of \`@types/node\`, etc. Use a triple-slash reference in a \`.d.ts\` file included by \`tsconfig.json\` instead.

## Exported data & event types

All array, object, and event payload types (\`ToastOptionsT\`, \`HideToastT\`, \`TableColumnT\`, \`TableRowT\`, \`SidebarEntryT\`, \`TreeNodeT\`, \`NestedOptionT\`, \`ColorDetailT\`, \`RangeValueT\`, \`MenuRowT\`, etc.) are exported from both \`@tasteee/zest\` and \`@tasteee/zest/react\`.`
	}
]

// ── Foundations pages content ─────────────────────────────────

const FOUNDATIONS_PAGES = [
	{
		slug: 'principles',
		label: 'Principles',
		group: 'Design language',
		summary: 'Core design and architectural principles: flat border-first surfaces, OKLCH dark/light, one typeface, deliberate accents, and single source of truth.',
		body: `# Zest — Design Principles & Architecture

- **Docs route:** \`/docs/foundations/principles\`

## Visual principles

1. **Flat, with shadows only where something floats:** Resting UI (cards, fields, buttons, switches) is a surface + 1px border (\`--border-default\`), no shadow. Floating overlays use \`--shadow-overlay\` (menus, popovers, tooltips, toasts) and \`--shadow-modal\` (dialogs, sheets, drawers). Opt-in elevation is available via structural dials (\`--card-shadow\`, \`kind="elevated"\`).
2. **Dark and light, OKLCH throughout:** Dark is default; light activates via \`data-theme="light"\` or \`<z-theme-switcher>\`.
3. **One typeface, one scale:** Google Sans for UI & headings, DM Mono for code/tokens/mono readouts.
4. **Use accent tones deliberately:** \`tone="primary | secondary | tertiary"\` for emphasis; \`tone="danger"\` is reserved exclusively for destructive actions and error states.
5. **Tokens, not literals:** Every color, space, radius, font size, and duration reads \`var(--token)\`.

${AI_COMPOSITION_RULES}`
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

All layout primitives (\`z-box\`, \`z-row\`, \`z-column\`, \`z-grid\`, \`z-center\`, \`z-surface\`, \`z-card\`, \`z-section\`) accept **numeric spacing steps** (\`gap="0"\`, \`gap="2"\`, \`gap="4"\`, \`padding="6"\`, \`padding-x="4"\`, \`padding-y="3"\`) mapping 1:1 to \`--space-N\` (\`N × --base-spacing\`, default \`0.25rem = 4px\`), or any CSS length. Never use \`xs..xl\` keywords for spacing or \`inset*\` attributes.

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
- \`z-spacer\`: Flexible space (\`can-grow\` pushes trailing siblings to the end of a row).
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

All entrances and exits share one scale. Under \`prefers-reduced-motion: reduce\`, \`--motion-travel\` becomes \`0\`, scale transitions collapse, and theme fades turn instant.

${formatTokenTable(['--motion-', '--ease-', '--theme-fade-'], 'Motion Tokens')}`
	},
	{
		slug: 'accessibility',
		label: 'Accessibility',
		group: 'Practice',
		summary: 'Accessibility guarantees: ARIA semantics, keyboard navigation, roving tabindex, focus trapping, coarse-pointer touch targets, and field-link contracts.',
		body: `# Zest — Accessibility

- **Docs route:** \`/docs/foundations/accessibility\`

Accessibility is a system invariant (Architecture §6):

- **Labeling:** \`z-field\` connects its visible label, description, and validation message to the control across shadow boundaries via the public \`field-link\` contract. Standalone controls accept \`aria-label\` / \`aria-labelledby\`.
- **Validation:** Controls expose \`:state(invalid)\` and \`:state(user-invalid)\` via \`ElementInternals.states\`, binding \`aria-invalid\` to \`user-invalid\`.
- **Keyboard & roving focus (Rule 23):** Composite groups (\`z-radio-group\`, \`z-tabs\`, \`z-toggle-button-group\`, \`z-toolbar\`, \`z-menubar\`, \`z-menu\`, \`z-tree\`) act as a single tab stop with arrow-key navigation.
- **Modals & overlays:** \`z-dialog\`, \`z-alert-dialog\`, \`z-sheet\`, and \`z-drawer\` trap Tab focus, restore focus on close, and respect \`Escape\` (unless \`is-static\`). \`z-tooltip\` is WCAG 1.4.13 hoverable and dismissible via \`Escape\`.
- **Touch targets (WCAG 2.2):** On \`@media (pointer: coarse)\`, compact \`xs\`/\`sm\` interactive controls expand their invisible hit area via \`::after { inset: -6px }\`.
- **Misuse reporting (Rule 21):** Invalid compositions (e.g. \`z-field\` with 0 or >1 controls, or conflicting \`aria-label\`) emit a clear \`console.warn\` via \`reportMisuse\`.`
	},
	{
		slug: 'patterns',
		label: 'Patterns',
		group: 'Practice',
		summary: 'Standard Zest composition patterns: trigger slot, labeled field, card grid, toolbar with trailing actions, and destructive confirmation.',
		body: `# Zest — Composition Patterns

- **Docs route:** \`/docs/foundations/patterns\`

## 1. The trigger slot (all overlays)

Every overlay (\`z-dialog\`, \`z-alert-dialog\`, \`z-sheet\`, \`z-drawer\`, \`z-popover\`, \`z-menu\`, \`z-tooltip\`, \`z-hover-card\`, \`z-command\`) takes \`slot="trigger"\` for its opener and default children for its panel:

\`\`\`html
<z-dialog heading="Edit profile">
  <z-button slot="trigger" kind="solid">Open dialog</z-button>
  <p>Dialog body content.</p>
</z-dialog>
\`\`\`

## 2. Labeled form field

\`\`\`html
<z-field label="Email" description="We'll never share this.">
  <z-input name="email" type="email" placeholder="you@example.com" is-required></z-input>
</z-field>
\`\`\`

With async/server validation error and optional actionable link:

\`\`\`html
<z-field label="Email">
  <z-input name="email" custom-validity="That email is already registered."></z-input>
  <z-link slot="error-action" href="/sign-in">Sign in instead</z-link>
</z-field>
\`\`\`

## 3. Card grid

\`\`\`html
<z-grid columns="2" gap="3">
  <z-card is-reactive gap="2">
    <z-heading size="xs" tag="h3">One</z-heading>
    <z-text size="sm" color="muted">Card content</z-text>
  </z-card>
  <z-card is-reactive gap="2">
    <z-heading size="xs" tag="h3">Two</z-heading>
    <z-text size="sm" color="muted">Card content</z-text>
  </z-card>
</z-grid>
\`\`\`

## 4. Toolbar with trailing actions

\`\`\`html
<z-row gap="3" aligns-y="center" is-full-width>
  <z-heading size="xs" tag="h3">Project Alpha</z-heading>
  <z-spacer can-grow></z-spacer>
  <z-button kind="outline" size="sm">Cancel</z-button>
  <z-button tone="secondary" kind="solid" size="sm">Save</z-button>
</z-row>
\`\`\`

## 5. Destructive confirmation

\`\`\`html
<z-alert-dialog
  tone="danger"
  heading="Delete project?"
  description="This permanently removes the project and all of its data."
  confirm-label="Delete"
>
  <z-button slot="trigger" kind="outline" tone="danger">Delete…</z-button>
</z-alert-dialog>
\`\`\``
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
		`- **Docs route:** \`/docs/elements/${tag}\``,
		`- **Subpath import:** \`import '@tasteee/zest/${tag}'\``,
		`- **React wrapper:** \`import { ${toPascalCase(tag)} } from '@tasteee/zest/react'\``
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
		'> Complete catalog of Zest custom elements grouped by category. Every element is also available as a tree-shaken subpath (`@tasteee/zest/<tag>`) and as a typed React wrapper (`@tasteee/zest/react`).',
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
		'> Production-ready UI recipes composed from Zest elements. Copy, paste, and adapt.',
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
		`> Zest v${pkg.version} is a framework-agnostic web component library and design system (${totalPublicElements} public custom elements, zero runtime dependencies). Works in plain HTML, React 18/19 (with auto-generated wrappers), Vue 3 (Volar), Svelte 5, Solid, and SSR/Declarative Shadow DOM.`,
		'',
		`- **Full single-file reference:** [llms-full.txt](llms-full.txt) — Complete guide, architecture rules, design tokens, all ${totalPublicElements} element APIs with examples, and all ${allBlocks.length} block recipes.`,
		`- **Install:** \`pnpm add @tasteee/zest\` · \`import '@tasteee/zest/ink.css'\` · \`import '@tasteee/zest'\` (or tree-shaken \`@tasteee/zest/z-button\` / \`@tasteee/zest/react\`).`,
		'',
		'## Essential Rules for AI Code Generation',
		'',
		'- **Boolean attributes always use a question prefix** (`is-disabled`, `is-required`, `is-loading`, `is-open`, `is-checked`, `is-full-width`, `can-clear`, `does-wrap`) and default to `false`. Never use bare `disabled`, `required`, `loading`, or `open`.',
		'- **Wrap form controls in `<z-field label="...">`:** `z-field` owns visible label, description, and error display; the control owns value, `name`, `size`, `is-required`, `is-disabled`, `is-readonly`, and `custom-validity`. Never put `label` on `z-input`/`z-select`/`z-textarea`/`z-slider`, and never use `is-invalid` or field `error`.',
		'- **One slot vocabulary:** Row-edge & field-region slots are ONLY `start`, `end`, `center`, `below`, and `value` (never `prefix`/`suffix`/`leading`/`trailing`). All overlays use `slot="trigger"` for their opener.',
		'- **Numeric spacing only:** Layout props (`gap`, `padding`, `padding-x`, `padding-y`) take numeric `--space-N` steps (`gap="2"`, `padding="4"`) or CSS lengths — never `xs..xl` keywords and never `inset*`.',
		'- **Distinct roles:** `z-badge` is read-only; `z-chip` is interactive/toggle/removable; `z-alert` is compact live status; `z-callout` is static prose (`role="note"`). Color emphasis uses `tone="primary | secondary | tertiary | success | warning | danger"` (never `accent`).',
		'- **Styling shadow DOM:** Use `::part(base)` and canonical semantic parts, `--z-<component>-*` component tokens, and `--layer-*` z-index tokens.',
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
		`> Auto-generated single-file reference for AI coding assistants. Covers installation, framework usage (HTML, React 18/19, Vue 3, Svelte 5, Solid, TypeScript, SSR/DSD), architectural rules (Rules 1–33), design tokens, all ${totalPublicElements} public custom elements with full API tables and examples, and all ${allBlocks.length} block recipes.`,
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
