import { Link } from 'wouter'
import { Article, Code, RefTable } from '@app/docs/Prose'

export const TypeScriptSetup = () => (
	<Article
		eyebrow="Configuration"
		title="TypeScript"
		lede="Zest ships self-contained, zero-dependency TypeScript declarations plus generated template typings for React, Vue (Volar), and Svelte."
	>
		<h2>Do I need this?</h2>
		<RefTable
			head={['Your setup', 'Required?', 'What it adds']}
			rows={[
				['Plain HTML or JavaScript', 'No', 'Nothing. There is no template or JSX to type.'],
				['React + TypeScript (wrappers)', 'Automatic', 'Import ZButton, ZSelect, ZTable from @tasteee/zest/react with full prop, event, and ref types.'],
				['React + TypeScript (raw z-* tags)', 'Recommended', '/// <reference types="@tasteee/zest/react" /> adds JSX autocomplete and strict checking.'],
				['Vue 3 + Volar / vue-tsc', 'Recommended', '/// <reference types="@tasteee/zest/vue" /> adds template autocomplete, prop checks, and typed @events.'],
				['Svelte 5 + svelte-check', 'Recommended', '/// <reference types="@tasteee/zest/svelte" /> adds template autocomplete, prop checks, and typed events.'],
				['Solid + TypeScript', 'Optional', 'Declare the elements yourself (see below).']
			]}
		/>
		<p>
			Public declaration files are completely self-contained with zero runtime dependencies (Atomico is stripped from every
			shipped <code>.d.ts</code>).
		</p>

		<h2>React</h2>
		<p>
			Import the generated React 18 &amp; 19 wrappers directly from <code>@tasteee/zest/react</code> for idiomatic camelCase
			event handlers (<code>onChange</code>, <code>onSelect</code>, <code>onRowClick</code>), typed <code>ref</code>s, and
			SSR/hydration safety with zero extra configuration:
		</p>
		<Code
			language="tsx"
			filename="App.tsx"
			code={`import '@tasteee/zest/ink.css'
import { ZButton, ZSwitch } from '@tasteee/zest/react'

export const App = () => (
  <>
    <ZButton kind="solid" tone="secondary">Save</ZButton>
    <ZSwitch label="Dark mode" onChange={(event) => console.log(event.detail.checked)} />
  </>
)`}
		/>
		<p>
			If you prefer raw <code>&lt;z-*&gt;</code> tags in React 19 JSX, reference the typings once in any <code>.d.ts</code>{' '}
			file included by your <code>tsconfig.json</code>. Avoid setting <code>compilerOptions.types</code> unless you already
			manage that list yourself: specifying <code>"types"</code> disables TypeScript's automatic loading of other{' '}
			<code>@types/*</code> packages such as <code>@types/node</code>.
		</p>
		<Code
			language="ts"
			filename="src/zest.d.ts"
			code={`/// <reference types="@tasteee/zest/react" />`}
		/>
		<Code
			language="json"
			filename="tsconfig.json"
			code={`{
  "include": ["src"]
}`}
		/>
		<Code
			language="tsx"
			filename="RawJsx.tsx"
			code={`import '@tasteee/zest'
import '@tasteee/zest/ink.css'

export const App = () => (
  <>
    <z-button kind="solid" tone="secondary">Save</z-button>
    <z-switch label="Dark mode" onchange={(event) => console.log(event.detail.checked)} />
    <z-button kind="huge">Error: "huge" is not a kind</z-button>
  </>
)`}
		/>
		<p>
			On raw custom elements, props are camelCase (<code>isOpen</code>) and events are lowercase (<code>onchange</code>,{' '}
			<code>onselect</code>) with typed <code>detail</code>. On the <code>@tasteee/zest/react</code> wrappers, events use
			idiomatic React camelCase (<code>onChange</code>, <code>onSelect</code>, <code>onRowClick</code>).
		</p>

		<h2>Vue (Volar / vue-tsc)</h2>
		<p>
			Add one reference line in your project's <code>env.d.ts</code> to register every Zest element in Vue's{' '}
			<code>GlobalComponents</code> and <code>IntrinsicElementAttributes</code>. You get full Volar autocomplete, strict
			prop validation (catching typos like <code>kind="huge"</code>), and typed <code>@change</code> / <code>@select</code>{' '}
			handlers. Keep <code>isCustomElement</code> in your Vite config (see <Link href="/guide/vue">Vue</Link>).
		</p>
		<Code
			language="ts"
			filename="src/env.d.ts"
			code={`/// <reference types="@tasteee/zest/vue" />`}
		/>

		<h2>Svelte (svelte-check)</h2>
		<p>
			Add one reference line in your project's <code>src/app.d.ts</code> to augment <code>SvelteHTMLElements</code> for
			every Zest element. Both camelCase properties (<code>options</code>, <code>isDisabled</code>), kebab-case attributes
			(<code>is-loading</code>), and Svelte 5 event handlers (<code>onchange</code>, <code>onselect</code>) are strictly
			typed (see <Link href="/guide/svelte">Svelte</Link>).
		</p>
		<Code
			language="ts"
			filename="src/app.d.ts"
			code={`/// <reference types="@tasteee/zest/svelte" />`}
		/>

		<h2>Solid</h2>
		<p>
			Zest ships no Solid typings. Without them, TypeScript flags every z tag. To opt in, declare only the tags you use.
			This is optional, and it is hand-written, so it will not catch a wrong prop.
		</p>
		<Code
			language="ts"
			filename="src/zest-solid.d.ts"
			code={`
import 'solid-js'

declare module 'solid-js' {
  namespace JSX {
    interface IntrinsicElements {
      'z-button': JSX.HTMLAttributes<HTMLElement> & Record<string, unknown>
      'z-sidebar': JSX.HTMLAttributes<HTMLElement> & Record<string, unknown>
    }
  }
}
`}
		/>

		<h2>The rest of the API</h2>
		<p>
			The <code>toaster</code> API, option types (<code>ToastOptionsT</code>, <code>HideToastT</code>), and every array,
			tuple, object, and event payload type (<code>TableColumnT</code>, <code>TableRowT</code>, <code>SidebarEntryT</code>,{' '}
			<code>TreeNodeT</code>, <code>ColorDetailT</code>, <code>RangeValueT</code>, <code>MenuRowT</code>, and more) are
			exported from both <code>@tasteee/zest</code> and <code>@tasteee/zest/react</code>.
		</p>
	</Article>
)
