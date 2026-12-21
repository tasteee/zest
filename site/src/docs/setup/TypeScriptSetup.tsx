import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'

export const TypeScriptSetup = () => (
	<Article eyebrow="Configuration" title="TypeScript" lede="TypeScript can check element properties and event payloads in your templates and JSX.">
		<z-text>Put the declaration for your framework in a file covered by your <code>tsconfig.json</code>. Keep your browser imports to register the elements at runtime.</z-text>

		<z-heading className="DocsHeading2" tag="h2" size="xs">React</z-heading>
		<z-text>Wrapper imports already include types. Here TypeScript infers that <code>checked</code> is a Boolean.</z-text>
		<Code language="tsx" filename="App.tsx" code={`import { ZSwitch } from '@tasteee/zest/react'

export const App = () => (
  <ZSwitch label="Dark mode" onChange={(event) => console.log(event.detail.checked)} />
)`} />
		<z-text>For raw <code>z-*</code> tags in React 19 JSX, add the reference below. Use lowercase event names such as <code>onchange</code> on those tags.</z-text>
		<Code language="ts" filename="src/zest.d.ts" code={`/// <reference types="@tasteee/zest/react" />`} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Vue</z-heading>
		<z-text>This enables template checks in Volar and <code>vue-tsc</code>. Keep <Link href="/guide/vue">isCustomElement</Link> in your compiler configuration.</z-text>
		<Code language="ts" filename="src/env.d.ts" code={`/// <reference types="@tasteee/zest/vue" />`} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Svelte</z-heading>
		<z-text>Include the element definitions in <code>svelte-check</code> for Svelte 5.</z-text>
		<Code language="ts" filename="src/app.d.ts" code={`/// <reference types="@tasteee/zest/svelte" />`} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Solid</z-heading>
		<z-text>Declare the tags and properties you use locally. This example accepts a Boolean loading state and restricts the button type.</z-text>
		<Code language="ts" filename="src/zest-solid.d.ts" code={`import 'solid-js'

declare module 'solid-js' {
  namespace JSX {
    interface IntrinsicElements {
      'z-button': JSX.HTMLAttributes<HTMLElement> & {
        'prop:isLoading'?: boolean
        type?: 'button' | 'submit' | 'reset'
      }
    }
  }
}`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Check data before passing it to an element</z-heading>
		<Code language="ts" code={`import type { SidebarEntryT } from '@tasteee/zest'

const items: SidebarEntryT[] = [
  { value: 'inbox', label: 'Inbox' }
]`} />
	</Article>
)
