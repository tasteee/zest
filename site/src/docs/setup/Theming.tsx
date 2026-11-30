import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'
import { DocExample } from '@app/docs/DocExample'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'
import { ThemePresetsGallery } from '@app/docs/setup/ThemePresetsGallery'

export const Theming = () => (
	<Article
		eyebrow="Configuration"
		title="Theming"
		lede="Every element reads its look from CSS custom properties defined in ink.css. Override them on :root to retheme the whole system, or on any container to retheme just that subtree."
	>
		<h2>The base dials</h2>
		<p>A handful of base tokens drive the scales and the neutral ramp. Change one and every surface, border and size follows.</p>
		<Code
			language="css"
			code={`
:root {
  --base-neutral-hue: 146;                     /* tint of the neutral ramp */
  --base-neutral-chroma: 0.014;
  --base-radius: 0.625rem;
  --base-spacing: 0.25rem;
  --base-font-size: 16px;                      /* scales the whole type ramp */
}
`}
		/>

		<h2>Accent colors</h2>
		<p>Override <code>--accent-primary</code>, <code>--accent-secondary</code>, and <code>--accent-tertiary</code> to choose your own colors. Primary is neutral by default, but can be any color. Check contrast in both themes.</p>
		<Code language="css" code={`:root { --accent-primary: #2563eb; }`} />

		<h2>Interactive Theme Studio</h2>
		<p>
			Want to dial in neutral hue, chroma, brand accents, surface material, corner radius, font stack, and compact density
			against live mini-apps? Open the <Link href="/guide/theme-studio">Theme Studio</Link> (or click the gear icon in the
			top bar on any page) and export your finished <code>theme.css</code> or Tailwind CSS v4 <code>@theme</code> snippet
			in one click.
		</p>

		<h2>Theme presets</h2>
		<p>
			Zest ships six standalone, zero-JS CSS theme presets alongside the default <strong>Ink</strong> look — proving how
			far the same components stretch across completely different brand identities without touching markup. Import a
			single preset sheet after <code>ink.css</code>, or import <code>presets.css</code> and set{' '}
			<code>data-zest-preset</code> on <code>&lt;html&gt;</code> or any scoped container. Every preset includes tuned
			dark and light palettes.
		</p>
		<Code
			language="css"
			code={`
@import "@tasteee/zest/ink.css";
@import "@tasteee/zest/themes/haze.css"; /* or editorial, soft-elevated, studio, brutalist, high-contrast */
`}
		/>
		<ThemePresetsGallery />

		<h2>Structural visual-identity dials</h2>
		<p>
			Zest is flat and hairline-bordered by default. Override these structural tokens on <code>:root</code> (or a theme
			boundary) to shift the material feel of the entire system — filled inputs, elevated cards, thicker borders, offset
			focus rings, or lighter icon strokes — without rewriting components.
		</p>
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
		<p>
			Individual form controls (<code>z-input</code>, <code>z-textarea</code>, <code>z-select</code>,{' '}
			<code>z-combobox</code>, <code>z-number-input</code>, <code>z-number-range-input</code>,{' '}
			<code>z-date-input</code>, <code>z-tag-input</code>) also accept <code>kind="filled"</code> and{' '}
			<code>kind="subtle"</code> alongside <code>outline</code> and <code>ghost</code>. <code>z-card</code> accepts{' '}
			<code>kind="outline | filled | subtle | elevated"</code>.
		</p>

		<h2>Styling components</h2>
		<p>
			CSS custom properties inherit into shadow roots. Every public element exposes a documented{' '}
			<code>::part()</code> anatomy (always including <code>::part(base)</code> plus canonical regions such as{' '}
			<code>control</code>, <code>trigger</code>, <code>panel</code>, <code>header</code>, <code>title</code>,{' '}
			<code>body</code>, <code>footer</code>, <code>label</code>, <code>icon</code>, <code>option</code>,{' '}
			<code>row</code>, <code>cell</code>, and <code>close</code>) and component-scoped{' '}
			<code>--z-&lt;component&gt;-*</code> tokens. Stacking z-index layers use <code>--layer-toolbar</code>,{' '}
			<code>--layer-menu</code>, <code>--layer-overlay</code>, and <code>--layer-toast</code>.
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
  <z-card>Square, compact cards in here only.</z-card>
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
			description="Play, Loop, tempo, and two settings triggers share one density. Open Grid or Output to see the expanded treatment."
		/>

		<h2>Tinting a color</h2>
		<p>
			Mix a tint against <code>transparent</code> in oklch, or against an opaque neutral (a surface, border or text role) in
			oklab. Mixing in oklch against a neutral interpolates the hue too, so a violet mixed into the tinted neutrals comes out
			grey-green.
		</p>
		<Code
			language="css"
			code={`
/* good */
background: color-mix(in oklch, var(--accent-secondary) 12%, transparent);
background: color-mix(in oklab, var(--accent-secondary) 12%, var(--surface-default));

/* hue drifts toward the neutral */
background: color-mix(in oklch, var(--accent-secondary) 12%, var(--surface-default));
`}
		/>

		<h2>Tailwind CSS v4</h2>
		<p>
			Using Tailwind CSS v4? Import <code>@tasteee/zest/tailwind.css</code> right after <code>ink.css</code> to bind
			Zest’s semantic surface, text, border, accent, status, radius, spacing, typography, and shadow tokens via{' '}
			<code>@theme inline</code>. Utilities like <code>bg-surface-default</code>, <code>text-text-primary</code>,{' '}
			<code>border-border-default</code>, <code>bg-accent-secondary</code>, and <code>rounded-md</code> automatically
			follow light/dark mode, presets, and scoped themes at runtime.
		</p>
		<Code
			language="css"
			code={`
@import "tailwindcss";
@import "@tasteee/zest/ink.css";
@import "@tasteee/zest/tailwind.css";
`}
		/>

		<h2>Tokens only</h2>
		<p>
			<code>ink.css</code> is two files. <code>tokens.css</code> holds custom properties and never touches your page;{' '}
			<code>document.css</code> styles <code>html</code> and <code>body</code>, scrollbars, text selection and the theme
			fade. Import <code>@tasteee/zest/tokens.css</code> on its own when your application owns those.
		</p>

		<h2>Motion</h2>
		<p>
			Durations and curves are tokens too. See <Link href="/foundations/motion">Motion</Link> for the full scale. Reduced-motion
			users get no travel or scale, and the theme changes without a fade. Set{' '}
			<code>--theme-fade-out-duration</code> and <code>--theme-fade-in-duration</code> to bring the fade back.
		</p>
	</Article>
)
