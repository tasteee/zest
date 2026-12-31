import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'
import { DocExample } from '@app/docs/DocExample'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'
import { THEME_PRESETS, usePreset } from '@app/docs/preset-storage'
import { ThemePresetsGallery } from '@app/docs/setup/ThemePresetsGallery'
import { TokenReference } from '@app/docs/setup/TokenReference'

const BrandImports = () => {
	const id = usePreset()
	const brand = THEME_PRESETS.find((item) => item.id === id)
	if (!brand?.importPath) return <Code language="css" filename="theme.css" code={'@import "@tasteee/zest/ink.css";'} />
	return (
		<Code language="css" filename="theme.css" code={`@import "@tasteee/zest/fonts/${brand.id}.css";
@import "@tasteee/zest/ink.css";
@import "${brand.importPath}";`} />
	)
}

export const Theming = () => (
	<Article
		eyebrow="Configuration"
		title="Theming"
		lede="A theme can apply to the entire app, a section of a page, or a single element."
	>
		<z-callout>
			Preview changes in <Link href={`~${import.meta.env.BASE_URL}studio`}>Theme Studio</Link> and export your settings as CSS or a Tailwind theme.
		</z-callout>

		<z-heading className="DocsHeading2" tag="h2" size="xs">One dashboard, nine presets</z-heading>
		<z-text>
			Ink is the default. Try the same dashboard with a brand inspired by{' '}
			<a href="https://getartcraft.com/">ArtCraft</a>, <a href="https://posthog.com/">PostHog</a>,{' '}
			<a href="https://gumroad.com/">Gumroad</a>,{' '}
			<a href="https://teenage.engineering/products/ep-133">Teenage Engineering</a>,{' '}
			<a href="https://docs.stripe.com/">Stripe</a>, <a href="https://open.spotify.com/">Spotify</a>,{' '}
			<a href="https://m3.material.io/">Material 3 Expressive</a> or{' '}
			<a href="https://vercel.com/geist/introduction">Vercel</a>.
			These independent Zest studies have no affiliation with the brands.
			Choose a preset to apply it across the site. Switch modes in Settings.
		</z-text>
		<ThemePresetsGallery />
		<z-text>
			These imports follow your selection. Omit the font sheet if you host the fonts yourself.
		</z-text>
		<BrandImports />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Set the defaults</z-heading>
		<z-text>Load your overrides after <code>ink.css</code>. Set base values on <code>:root</code> to adjust the scales that depend on them.</z-text>
		<Code language="css" filename="theme.css" code={`:root {
  --base-neutral-hue: 245;
  --base-neutral-chroma: 0.02;
  --base-radius: 0.5rem;
  --base-spacing: 0.25rem;
  --base-font-size: 16px;
}`} />
		<TokenReference />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Accent colors</z-heading>
		<z-text>Override <code>--accent-primary</code>, <code>--accent-secondary</code>, and <code>--accent-tertiary</code> to choose your own colors. Primary is neutral by default, but can be any color.</z-text>
		<Code language="css" code={`:root { --accent-primary: #2563eb; }`} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Control borders and card shadows</z-heading>
		<z-text>Change these defaults to fill inputs, raise cards or move the keyboard focus ring away from the border.</z-text>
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
		<z-heading className="DocsHeading2" tag="h2" size="xs">Style a single element</z-heading>
		<z-text>
			For one raised card, use <code>kind="elevated"</code>. For finer control, check the element’s API
			for its CSS properties and exposed parts. This example rounds the input and tightens the spacing of the card title.
		</z-text>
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

		<z-heading className="DocsHeading2" tag="h2" size="xs">Light and dark</z-heading>
		<z-text>
			Dark is the default. Set <code>data-theme="light"</code> on the root element to switch, or drop in a{' '}
			<Link href="/elements/z-theme-switcher">z-theme-switcher</Link>, which also follows the system preference and
			remembers the choice.
		</z-text>
		<Code language="html" code={`<html data-theme="light">`} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Scoped themes</z-heading>
		<z-text>
			Derived tokens (the radius, spacing and type scales, and every role token) are computed where they are declared, so
			a container that only changes <code>--base-radius</code> would still inherit the radius computed on the root. Add{' '}
			<code>data-zest-scope</code> to re-derive them for that subtree. A <code>data-theme</code> element does the same,
			and also swaps the palette. Both keep the scale values you set on <code>:root</code>.
		</z-text>
		<MarkupCode
			html={`
<section data-zest-scope style="--base-radius: 0; --base-font-size: 14px">
  <z-card>Only this section uses a 14px type scale.</z-card>
</section>
`}
		/>

		<z-text>
			To mix brands, load <code>themes/presets.css</code> after Ink and use <code>fonts/presets.css</code>
			for all font sets. Mark the section with <code>data-zest-preset</code>. Local mode changes still
			work inside that section. Use <code>data-zest-preset="ink"</code> to return to the default.
		</z-text>
		<MarkupCode html={`
<section data-zest-preset="artcraft" data-theme="light"
         style="background: var(--surface-page); font-family: var(--font-sans)">
  <z-column gap="2-5">
    <z-eyebrow>01/Library</z-eyebrow>
    <z-heading tag="h2">Your files. Your machine.</z-heading>
    <z-button tone="primary">Open folder</z-button>
  </z-column>
</section>
`} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Dense regions</z-heading>
		<z-text>
			Set <code>data-density="compact"</code> on an editor region. It applies a 14px base type scale, 24/28/30/40px control
			heights at the default browser font size, 16px small button glyphs, and short vertical toolbar dividers.
			The surrounding page keeps its default density. To tune the scale further, override the control heights or base type
			size on the compact region.
		</z-text>
		<z-text>
			Use <code>size="xs"</code> on buttons and single-line form controls in the same row to give
			all of them the same height within the region. A tag input can grow when its tags wrap.
		</z-text>
		<DocExample
			demo="theming/compact-editor-toolbar"
			title="Compact editor toolbar"
			description="Open Grid or Output to compare the panel with the compact toolbar."
		/>

		<z-heading className="DocsHeading2" tag="h2" size="xs">Tint a background</z-heading>
		<z-text>Mix with transparency in OKLCH. For an opaque surface, use OKLab to avoid shifting the accent hue toward the neutral hue.</z-text>
		<Code language="css" code={`.highlight {
  background: color-mix(in oklch, var(--accent-secondary) 12%, transparent);
}

.panel {
  background: color-mix(in oklab, var(--accent-secondary) 12%, var(--surface-default));
}`} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Tailwind CSS v4</z-heading>
		<z-text>Load the bridge after <code>ink.css</code> to use utilities such as <code>bg-surface-default</code> and <code>rounded-md</code> with your theme.</z-text>
		<Code
			language="css"
			code={`
@import "tailwindcss";
@import "@tasteee/zest/ink.css";
@import "@tasteee/zest/tailwind.css";
`}
		/>

		<z-text>For transitions, see the <Link href="/foundations/motion">motion tokens</Link>.</z-text>
	</Article>
)
