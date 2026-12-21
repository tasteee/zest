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
			<z-text>
				<Link href="/elements/z-select">Try the select</Link> or check its event details in the API table.
				{framework !== 'html' && <> See <Link href="/guide/typescript">TypeScript</Link> for editor setup.</>}
			</z-text>
		</>
	)
}

export const UsageHtml = () => (
	<Article eyebrow="Usage" title="Plain HTML">
		<z-heading className="DocsHeading2" tag="h2" size="xs">Set a loading state</z-heading>
		<z-text>
			Write attributes in kebab-case. A bare <code>is-loading</code> turns on the spinner and disables the button.
			Omit the attribute to start with an enabled button.
		</z-text>
		<Code code={'<z-button id="save" kind="outline" is-loading>Save</z-button>'} />
		<z-text>After the element loads, use its camelCase property or remove the attribute.</z-text>
		<Code language="js" code={`const save = document.querySelector('#save')
save.isLoading = false
// Equivalent: save.removeAttribute('is-loading')`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Pass options and read a selection</z-heading>
		<z-text>
			Assign the array to <code>options</code> in a module script after registration. Use
			{' '}<code>addEventListener</code> to read the selected value from <code>event.detail.value</code>.
		</z-text>
		<SelectExample framework="html" />
	</Article>
)

export const UsageReact = () => (
	<Article eyebrow="Usage" title="React" lede="You can use React components in React 18 and 19, or write Zest tags directly in React 19.">
		<z-heading className="DocsHeading2" tag="h2" size="xs">React components</z-heading>
		<z-text>
			Import wrappers from <code>@tasteee/zest/react</code>. Each wrapper loads its element in the browser.
			Pass Boolean props as expressions and use camelCase event handlers.
		</z-text>
		<Code language="tsx" filename="SaveButton.tsx" code={`import { ZButton } from '@tasteee/zest/react'

export function SaveButton({ saving }: { saving: boolean }) {
  return <ZButton type="submit" isLoading={saving}>Save</ZButton>
}`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Custom elements in React 19</z-heading>
		<z-text>
			The Code tab uses raw tags. Register them before rendering so React can assign properties such as
			{' '}<code>options</code> and <code>isLoading</code>. Use lowercase <code>onchange</code> on
			{' '}<code>&lt;z-select&gt;</code> and <code>onChange</code> on <code>ZSelect</code>.
			Both handlers receive the selected value in <code>event.detail.value</code>.
		</z-text>
		<SelectExample framework="react" />
	</Article>
)

export const UsageSvelte = () => (
	<Article eyebrow="Usage" title="Svelte">
		<z-heading className="DocsHeading2" tag="h2" size="xs">Bind a Boolean in Svelte 5</z-heading>
		<z-text>
			Register the element before mount so Svelte can find its properties.
			Use <code>is-loading</code> for a fixed loading state and bind a changing Boolean to <code>isLoading</code>.
		</z-text>
		<Code language="svelte" filename="SaveButton.svelte" code={`<script lang="ts">
  import '@tasteee/zest'
  let { saving }: { saving: boolean } = $props()
</script>

<z-button type="submit" isLoading={saving}>Save</z-button>`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Update state on selection</z-heading>
		<z-text>Pass the options array as a property. The lowercase <code>onchange</code> handler writes the selected value to <code>$state</code>.</z-text>
		<SelectExample framework="svelte" />
	</Article>
)

export const UsageVue = () => (
	<Article eyebrow="Usage" title="Vue">
		<z-heading className="DocsHeading2" tag="h2" size="xs">Configure the Vue 3 compiler</z-heading>
		<z-text>Mark tags starting with <code>z-</code> as custom elements so Vue skips component resolution.</z-text>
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
		<z-heading className="DocsHeading2" tag="h2" size="xs">Bind properties and events</z-heading>
		<z-text>
			Register Zest before mounting your app. Use a colon to bind an array or Boolean to the camelCase property.
			Use <code>.prop</code> to force a property assignment. A bare <code>is-loading</code> keeps the button busy.
		</z-text>
		<Code language="vue" code={'<z-button type="submit" :isLoading.prop="saving">Save</z-button>'} />
		<z-text>Listen for <code>@change</code> and assign the selection to a ref.</z-text>
		<SelectExample framework="vue" />
	</Article>
)

export const UsageSolid = () => (
	<Article eyebrow="Usage" title="Solid">
		<z-heading className="DocsHeading2" tag="h2" size="xs">Bind a signal to a property</z-heading>
		<z-text>
			Write fixed strings as attributes. Use <code>prop:</code> with a camelCase name for Boolean signals,
			arrays and objects so Solid assigns the value directly to the element.
		</z-text>
		<Code language="tsx" code={`import '@tasteee/zest'
import type { Accessor } from 'solid-js'

export function SaveButton(props: { saving: Accessor<boolean> }) {
  return <z-button type="submit" prop:isLoading={props.saving()}>Save</z-button>
}`} />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Read the selected value</z-heading>
		<z-text>Use <code>onChange</code> to update a signal from <code>event.detail.value</code>. Calling the signal in JSX keeps the displayed value in sync.</z-text>
		<SelectExample framework="solid" />
	</Article>
)
