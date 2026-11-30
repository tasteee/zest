import { Link } from 'wouter'
import { Article, Code, RefTable } from '@app/docs/Prose'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'

export const Installation = () => (
	<Article
		eyebrow="Guide"
		title="Installation"
		lede="Install once with zero runtime dependencies. Import the whole catalog for quick starts, or tree-shake down to individual elements."
	>
		<h2>Install</h2>
		<Code language="bash" code={`pnpm add @tasteee/zest`} />
		<p>npm, yarn, bun, and JSR (<code>deno add jsr:@tasteink/zest</code>) work the same way.</p>

		<h2>Tree-shaken per-element imports (recommended for production)</h2>
		<p>
			Every public element has its own subpath export (<code>@tasteee/zest/z-button</code>,{' '}
			<code>@tasteee/zest/z-input</code>, <code>@tasteee/zest/z-dialog</code>). Importing a subpath registers that element
			and any sibling element it renders inside its shadow DOM, and nothing else—verified automatically in CI.
		</p>
		<Code
			language="js"
			filename="main.js"
			code={`
import '@tasteee/zest/ink.css'
import '@tasteee/zest/z-button'
import '@tasteee/zest/z-input'
import '@tasteee/zest/z-field'
`}
		/>
		<p>
			React users importing wrappers from <code>@tasteee/zest/react</code> get the same tree-shaking automatically: each
			wrapper (<code>ZButton</code>, <code>ZSelect</code>, <code>ZTable</code>) lazily loads only its own element subpath on
			the client.
		</p>

		<h2>All-in-one import (fastest setup)</h2>
		<p>
			For prototypes, internal tools, or apps using most of the catalog, one import registers all public elements alongside
			the document-level token stylesheet:
		</p>
		<Code
			language="js"
			filename="main.js"
			code={`
import '@tasteee/zest'
import '@tasteee/zest/ink.css'
import '@tasteee/zest/fonts.css'
`}
		/>
		<p>
			Tokens live at the document level as CSS custom properties and pierce every shadow root. Use{' '}
			<code>@tasteee/zest/tokens.css</code> instead of <code>ink.css</code> if your app owns its own page resets and
			scrollbars.
		</p>

		<h2>Bundle budgets</h2>
		<p>
			Zest bundles Atomico internally and ships zero runtime dependencies. Per-element imports share one small core runtime
			chunk (<code>~5.4 kB</code> gzipped once across your entire app):
		</p>
		<RefTable
			head={['Import', 'Gzipped size', 'What you get']}
			rows={[
				['@tasteee/zest/ink.css', '~3.1 kB', 'All design tokens + document surface, scrollbar, and theme-fade styles'],
				['@tasteee/zest/tailwind.css', '~1.7 kB', 'Tailwind CSS v4 @theme bridge for Zest semantic tokens'],
				['@tasteee/zest/ssr.css', '~1.2 kB', 'Zero-CLS / zero-FOUC :not(:defined) rules for SSR pages'],
				['@tasteee/zest/z-button', '~3.6 kB (+5.4 kB core once)', 'Single element subpath (typical element: 1.2–6.1 kB gzipped)'],
				['@tasteee/zest/z-input', '~2.7 kB (+core)', 'Form-associated input with full constraint validation'],
				['@tasteee/zest/z-dialog', '~1.2 kB (+core)', 'Native <dialog> modal with focus trap and exit choreography'],
				['@tasteee/zest', 'All 119 elements', 'Complete catalog including markdown & syntax highlighting (~314 kB total)'],
				['@tasteee/zest/languages', '~43.9 kB', 'Opt-in extra highlight.js grammars for z-code-block']
			]}
		/>

		<h2>Server rendering (SSR &amp; zero-FOUC)</h2>
		<p>
			Include <code>@tasteee/zest/ssr.css</code> in <code>&lt;head&gt;</code> on Next.js, Remix, Astro, or SvelteKit pages to
			reserve exact control heights (zero CLS), hide un-upgraded overlay bodies, and eliminate flash of unstyled content. For
			styled first paint before JavaScript runs, use the DOM-free <code>@tasteee/zest/ssr</code> helpers to emit Declarative
			Shadow DOM (<code>&lt;template shadowrootmode="open"&gt;</code>):
		</p>
		<Code
			language="ts"
			filename="server.ts"
			code={`
import { injectDeclarativeShadowDom, getFoucStyleTag } from '@tasteee/zest/ssr'

// Post-process SSR HTML from React renderToString, Astro, Remix, Vue, or Svelte:
const html = injectDeclarativeShadowDom(renderedAppHtml)
const head = getFoucStyleTag()
`}
		/>
		<p>
			When Zest upgrades each custom element in the browser, its SSR placeholders are replaced in place with live interactive
			shadow DOM with zero duplicate nodes. See <Link href="/guide/typescript">TypeScript</Link> for framework setup.
		</p>

		<h2>Without a bundler</h2>
		<p>Load the same files from a CDN.</p>
		<Code
			language="html"
			code={`
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest/dist/ink.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest/dist/fonts.css" />
<script type="module" src="https://cdn.jsdelivr.net/npm/@tasteee/zest/dist/zest.js"></script>
`}
		/>

		<h2>Check it works</h2>
		<MarkupCode html={`<z-button tone="secondary">It works</z-button>`} />
	</Article>
)
