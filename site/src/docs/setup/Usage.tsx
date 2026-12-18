import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'
import { getDemo } from '@app/docs/demos/registry'
import { getDemoCode } from '@app/docs/frameworks/demo-code'
import type { FrameworkT } from '@app/docs/frameworks/framework-storage'

// The same working example in each language, shared with the select reference.
const SelectExample = ({ framework }: { framework: FrameworkT }) => {
	const demo = getDemo('z-select/handle-a-committed-choice')!
	const { files } = getDemoCode(demo, framework)
	return (
		<>
			{files.map((file) => (
				<Code key={file.name} filename={file.name} language={file.language} code={file.code} />
			))}
			<p>
				<Link href="/elements/z-select">Try the select</Link> or check its event details in the API table.
				{framework !== 'html' && <> See <Link href="/guide/typescript">TypeScript</Link> for editor setup.</>}
			</p>
		</>
	)
}

export const UsageHtml = () => (
	<Article eyebrow="Usage" title="Plain HTML">
		<h2>Set a loading state</h2>
		<p>
			Write attributes in kebab-case. A bare <code>is-loading</code> turns on the spinner and disables the button.
			Omit the attribute to start with an enabled button.
		</p>
		<Code code={'<z-button id="save" kind="outline" is-loading>Save</z-button>'} />
		<p>After the element loads, use its camelCase property or remove the attribute.</p>
		<Code language="js" code={`const save = document.querySelector('#save')
save.isLoading = false
// Equivalent: save.removeAttribute('is-loading')`} />
		<h2>Pass options and read a selection</h2>
		<p>
			Assign the array to <code>options</code> in a module script after registration. Use
			{' '}<code>addEventListener</code> to read the selected value from <code>event.detail.value</code>.
		</p>
		<SelectExample framework="html" />
	</Article>
)

export const UsageReact = () => (
	<Article eyebrow="Usage" title="React" lede="You can use React components in React 18 and 19, or write Zest tags directly in React 19.">
		<h2>React components</h2>
		<p>
			Import wrappers from <code>@tasteee/zest/react</code>. Each wrapper loads its element in the browser.
			Pass Boolean props as expressions and use camelCase event handlers.
		</p>
		<Code language="tsx" filename="SaveButton.tsx" code={`import { ZButton } from '@tasteee/zest/react'

export function SaveButton({ saving }: { saving: boolean }) {
  return <ZButton type="submit" isLoading={saving}>Save</ZButton>
}`} />
		<h2>Custom elements in React 19</h2>
		<p>
			The Code tab uses raw tags. Register them before rendering so React can assign properties such as
			{' '}<code>options</code> and <code>isLoading</code>. Use lowercase <code>onchange</code> on
			{' '}<code>&lt;z-select&gt;</code> and <code>onChange</code> on <code>ZSelect</code>.
			Both handlers receive the selected value in <code>event.detail.value</code>.
		</p>
		<SelectExample framework="react" />
	</Article>
)

export const UsageSvelte = () => (
	<Article eyebrow="Usage" title="Svelte">
		<h2>Bind a Boolean in Svelte 5</h2>
		<p>
			Register the element before mount so Svelte can find its properties.
			Use <code>is-loading</code> for a fixed loading state and bind a changing Boolean to <code>isLoading</code>.
		</p>
		<Code language="svelte" filename="SaveButton.svelte" code={`<script lang="ts">
  import '@tasteee/zest'
  let { saving }: { saving: boolean } = $props()
</script>

<z-button type="submit" isLoading={saving}>Save</z-button>`} />
		<h2>Update state on selection</h2>
		<p>Pass the options array as a property. The lowercase <code>onchange</code> handler writes the selected value to <code>$state</code>.</p>
		<SelectExample framework="svelte" />
	</Article>
)

export const UsageVue = () => (
	<Article eyebrow="Usage" title="Vue">
		<h2>Configure the Vue 3 compiler</h2>
		<p>Mark tags starting with <code>z-</code> as custom elements so Vue skips component resolution.</p>
		<Code language="ts" filename="vite.config.ts" code={`import vue from '@vitejs/plugin-vue'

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
}`} />
		<h2>Bind properties and events</h2>
		<p>
			Register Zest before mounting your app. Use a colon to bind an array or Boolean to the camelCase property.
			Use <code>.prop</code> to force a property assignment. A bare <code>is-loading</code> keeps the button busy.
		</p>
		<Code language="vue" code={'<z-button type="submit" :isLoading.prop="saving">Save</z-button>'} />
		<p>Listen for <code>@change</code> and assign the selection to a ref.</p>
		<SelectExample framework="vue" />
	</Article>
)

export const UsageSolid = () => (
	<Article eyebrow="Usage" title="Solid">
		<h2>Bind a signal to a property</h2>
		<p>
			Write fixed strings as attributes. Use <code>prop:</code> with a camelCase name for Boolean signals,
			arrays and objects so Solid assigns the value directly to the element.
		</p>
		<Code language="tsx" code={`import '@tasteee/zest'
import type { Accessor } from 'solid-js'

export function SaveButton(props: { saving: Accessor<boolean> }) {
  return <z-button type="submit" prop:isLoading={props.saving()}>Save</z-button>
}`} />
		<h2>Read the selected value</h2>
		<p>Use <code>onChange</code> to update a signal from <code>event.detail.value</code>. Calling the signal in JSX keeps the displayed value in sync.</p>
		<SelectExample framework="solid" />
	</Article>
)
