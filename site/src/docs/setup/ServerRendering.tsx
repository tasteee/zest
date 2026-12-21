import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'

export const ServerRendering = () => (
	<Article eyebrow="Configuration" title="Server rendering" lede="What readers see before the browser registers your elements depends on the HTML and CSS you send.">
		<z-heading className="DocsHeading2" tag="h2" size="xs">Reserve space for controls</z-heading>
		<z-text>
			Include <code>ssr.css</code> in the initial page styles. It sets minimum heights for controls
			and hides the contents of closed overlays while their triggers remain visible.
		</z-text>
		<Code language="css" filename="app.css" code={`@import "@tasteee/zest/ink.css";
@import "@tasteee/zest/ssr.css";`} />
		<z-text>If your server builds the document head as a string, <code>getFoucStyleTag()</code> from <code>@tasteee/zest/ssr</code> inlines the fallback rules in place of the second import.</z-text>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Render placeholders on the server</z-heading>
		<z-text>
			For a styled preview before JavaScript loads, pass the rendered HTML through <code>injectDeclarativeShadowDom</code> before sending it.
			The helper inserts a shadow template for supported elements.
		</z-text>
		<Code language="ts" filename="server.ts" code={`import { injectDeclarativeShadowDom } from '@tasteee/zest/ssr'

export function renderBody(appHtml: string) {
  return injectDeclarativeShadowDom(appHtml)
}`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Enable interaction</z-heading>
		<z-text>
			<Link href="/guide/installation">Register the elements</Link> in the browser entry point.
			The browser replaces the placeholders with working controls. Keep the server import limited to <code>@tasteee/zest/ssr</code> when rendering raw tags.
		</z-text>
	</Article>
)
