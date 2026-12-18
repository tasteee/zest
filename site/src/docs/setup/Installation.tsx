import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'

export const Installation = () => (
	<Article eyebrow="Guide" title="Installation">
		<Code language="bash" code="pnpm add @tasteee/zest" />
		<h2>Register the elements</h2>
		<p>Import Zest in your app’s browser entry point.</p>
		<Code language="js" filename="main.js" code={`import '@tasteee/zest'
import '@tasteee/zest/ink.css'
import '@tasteee/zest/fonts.css'`} />
		<p>
			Skip <code>fonts.css</code> if you supply your own fonts. Use <code>tokens.css</code> in place of
			{' '}<code>ink.css</code> to keep your page and scrollbar styles.
		</p>
		<p>
			To limit the bundle to the elements you use, see <Link href="/elements#imports">individual imports</Link>.
			For server-rendered pages, see <Link href="/guide/ssr">Server rendering</Link>.
		</p>
		<h2>Without a bundler</h2>
		<p>For a standalone HTML file, put these tags in <code>&lt;head&gt;</code> instead.</p>
		<Code code={`<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/ink.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/fonts.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/@tasteee/zest@2/dist/zest.js"></script>`} />
		<h2>Check the installation</h2>
		<p>In the browser console, this should return <code>true</code>. If it returns <code>false</code>, check that the module loaded.</p>
		<Code language="js" code="customElements.get('z-button') !== undefined" />
	</Article>
)
