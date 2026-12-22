import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'

export const Installation = () => (
	<Article eyebrow="Guide" title="Installation">
		<Code language="bash" code="pnpm add @tasteee/zest" />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Register the elements</z-heading>
		<z-text>Import Zest in your app’s browser entry point.</z-text>
		<Code language="js" filename="main.js" code={`import '@tasteee/zest'
import '@tasteee/zest/ink.css'
import '@tasteee/zest/fonts.css'`} />
		<z-text>
			<code>fonts.css</code> loads only the default Ink theme’s Google Fonts (Google Sans, DM Mono, and DM Serif Display).
			Preset themes have matching sheets at <code>@tasteee/zest/fonts/&lt;preset&gt;.css</code> (or <code>@tasteee/zest/fonts/presets.css</code> for all presets).
			Use <code>tokens.css</code> in place of <code>ink.css</code> to keep your page and scrollbar styles.
		</z-text>
		<z-text>
			For offline, embedded, or privacy-sensitive apps, omit <code>fonts.css</code> and self-host WOFF2 files with your own
			{' '}<code>@font-face</code> rules, or override <code>--base-sans-font-family</code>, <code>--base-mono-font-family</code>,
			and <code>--base-serif-font-family</code>.
		</z-text>
		<z-text>
			To limit the bundle to the elements you use, see <Link href="/elements#imports">individual imports</Link>.
			For server-rendered pages, see <Link href="/guide/ssr">Server rendering</Link>.
		</z-text>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Without a bundler</z-heading>
		<z-text>For a standalone HTML file, put these tags in <code>&lt;head&gt;</code> instead.</z-text>
		<Code code={`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/ink.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/fonts.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/zest.js"></script>`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Check the installation</z-heading>
		<z-text>In the browser console, this should return <code>true</code>. If it returns <code>false</code>, check that the module loaded.</z-text>
		<Code language="js" code="customElements.get('z-button') !== undefined" />
	</Article>
)
