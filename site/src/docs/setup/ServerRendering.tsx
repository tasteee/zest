import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'

export const ServerRendering = () => (
	<Article eyebrow="Configuration" title="Server rendering" lede="What readers see before the browser registers your elements depends on the HTML and CSS you send.">
		<h2>Reserve space for controls</h2>
		<p>
			Include <code>ssr.css</code> in the initial page styles. It sets minimum heights for controls
			and hides the contents of closed overlays while their triggers remain visible.
		</p>
		<Code language="css" filename="app.css" code={`@import "@tasteee/zest/ink.css";
@import "@tasteee/zest/ssr.css";`} />
		<p>If your server builds the document head as a string, <code>getFoucStyleTag()</code> from <code>@tasteee/zest/ssr</code> inlines the fallback rules in place of the second import.</p>
		<h2>Render placeholders on the server</h2>
		<p>
			For a styled preview before JavaScript loads, pass the rendered HTML through <code>injectDeclarativeShadowDom</code> before sending it.
			The helper inserts a shadow template for supported elements.
		</p>
		<Code language="ts" filename="server.ts" code={`import { injectDeclarativeShadowDom } from '@tasteee/zest/ssr'

export function renderBody(appHtml: string) {
  return injectDeclarativeShadowDom(appHtml)
}`} />
		<h2>Enable interaction</h2>
		<p>
			<Link href="/guide/installation">Register the elements</Link> in the browser entry point.
			The browser replaces the placeholders with working controls. Keep the server import limited to <code>@tasteee/zest/ssr</code> when rendering raw tags.
		</p>
	</Article>
)
