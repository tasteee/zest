import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'
import { DocExample } from '@app/docs/DocExample'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'
import { TokenReference } from '@app/docs/setup/TokenReference'

export const Theming = () => (
	<Article
		eyebrow="Configuration"
		title="Theming"
		lede="A theme can apply to the entire app, a section of a page, or a single element."
	>
		<z-callout>
			Preview changes in <Link href="~/studio">Theme Studio</Link> and export your settings as CSS or a Tailwind theme.
		</z-callout>

		<h2>Set the defaults</h2>
		<p>Load your overrides after <code>ink.css</code>. Set base values on <code>:root</code> to adjust the scales that depend on them.</p>
		<Code language="css" filename="theme.css" code={`:root {
  --base-neutral-hue: 245;
  --base-neutral-chroma: 0.02;
  --base-radius: 0.5rem;
  --base-spacing: 0.25rem;
  --base-font-size: 16px;
}`} />
		<TokenReference />

		<h2>Accent colors</h2>
		<p>Override <code>--accent-primary</code>, <code>--accent-secondary</code>, and <code>--accent-tertiary</code> to choose your own colors. Primary is neutral by default, but can be any color.</p>
		<Code language="css" code={`:root { --accent-primary: #2563eb; }`} />

		<h2>Control borders and card shadows</h2>
		<p>Change these defaults to fill inputs, raise cards or move the keyboard focus ring away from the border.</p>
		<Code
			language="css"
			code={`
:root {
  --control-surface: var(--surface-default);   /* resting input/select fill (default: transparent) */
  --control-border-width: 1.5px;               /* control, card, and panel border width (default: 1px) */
  --card-surface: var(--surface-default);      /* resting card fill (default: transparent) */
  --card-shadow: var(--shadow-card);           /* resting card elevation (default: none) */
  --focus-ring-offset: 2px;                    /* keyboard focus ring offset (default: 0px) */
  --icon-stroke-width: 1.5;                    /* stroke width for built-in UI icons (default: 2) */
}
`}
		/>
		<h2>Style a single element</h2>
		<p>
			For one raised card, use <code>kind="elevated"</code>. For finer control, check the element’s API
			for its CSS properties and exposed parts. This example rounds the input and tightens the spacing of the card title.
		</p>
		<Code
			language="css"
			code={`
z-card::part(title) {
  letter-spacing: -0.02em;
}

z-input {
  --z-input-radius: var(--radius-full);
}
`}
		/>

		<h2>Light and dark</h2>
		<p>
			Dark is the default. Set <code>data-theme="light"</code> on the root element to switch, or drop in a{' '}
			<Link href="/elements/z-theme-switcher">z-theme-switcher</Link>, which also follows the system preference and
			remembers the choice.
		</p>
		<Code language="html" code={`<html data-theme="light">`} />

		<h2>Scoped themes</h2>
		<p>
			Derived tokens (the radius, spacing and type scales, and every role token) are computed where they are declared, so
			a container that only changes <code>--base-radius</code> would still inherit the radius computed on the root. Add{' '}
			<code>data-zest-scope</code> to re-derive them for that subtree. A <code>data-theme</code> element does the same,
			and also swaps the palette. Both keep the scale values you set on <code>:root</code>.
		</p>
		<MarkupCode
			html={`
<section data-zest-scope style="--base-radius: 0; --base-font-size: 14px">
  <z-card>Only this section uses a 14px type scale.</z-card>
</section>
`}
		/>

		<h2>Dense regions</h2>
		<p>
			Set <code>data-density="compact"</code> on an editor region. It applies a 14px base type scale, 24/28/30/40px control
			heights at the default browser font size, 16px small button glyphs, and short vertical toolbar dividers.
			The surrounding page keeps its default density. To tune the scale further, override the control heights or base type
			size on the compact region.
		</p>
		<p>
			Use <code>size="xs"</code> on buttons and single-line form controls in the same row to give
			all of them the same height within the region. A tag input can grow when its tags wrap.
		</p>
		<DocExample
			demo="theming/compact-editor-toolbar"
			title="Compact editor toolbar"
			description="Open Grid or Output to compare the panel with the compact toolbar."
		/>

		<h2>Tint a background</h2>
		<p>Mix with transparency in OKLCH. For an opaque surface, use OKLab to avoid shifting the accent hue toward the neutral hue.</p>
		<Code language="css" code={`.highlight {
  background: color-mix(in oklch, var(--accent-secondary) 12%, transparent);
}

.panel {
  background: color-mix(in oklab, var(--accent-secondary) 12%, var(--surface-default));
}`} />

		<h2>Tailwind CSS v4</h2>
		<p>Load the bridge after <code>ink.css</code> to use utilities such as <code>bg-surface-default</code> and <code>rounded-md</code> with your theme.</p>
		<Code
			language="css"
			code={`
@import "tailwindcss";
@import "@tasteee/zest/ink.css";
@import "@tasteee/zest/tailwind.css";
`}
		/>

		<p>For transitions, see the <Link href="/foundations/motion">motion tokens</Link>.</p>
	</Article>
)
