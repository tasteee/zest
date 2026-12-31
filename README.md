# @tasteee/zest

A framework-agnostic web component library with dark and light themes. Use it in plain HTML, React, Vue, or Svelte.

The components are built with [Atomico](https://atomicojs.dev) and ship as a
self-contained bundle with **zero runtime dependencies**. Atomico and the syntax
highlighter are bundled in at build time, and all public `.d.ts` declarations
are self-contained with no Atomico type references.

## Install

```sh
npm install @tasteee/zest
# or: pnpm add @tasteee/zest
```

From GitHub. The `build` branch holds the built package, updated on every
push to `main`:

```sh
pnpm add github:tasteee/zest#build
```

## Usage

### Tree-shaken per-element imports (recommended)

Import only the elements you use. Every public element has its own subpath
export that self-registers itself and any sibling elements rendered inside its
shadow DOM:

```js
import '@tasteee/zest/ink.css'  // design tokens: CSS custom properties (~3.1 kB gz)
import '@tasteee/zest/z-button' // ~3.6 kB gz (+ ~5.4 kB shared core once)
import '@tasteee/zest/z-input'  // ~2.7 kB gz
import '@tasteee/zest/z-field'
```

### All-in-one import

For quick prototypes or apps using most of the catalog, one import registers
all 143 public elements:

```js
import '@tasteee/zest'          // registers every z element
import '@tasteee/zest/ink.css'  // design tokens: CSS custom properties
```

### Stylesheets & SSR

- **`@tasteee/zest/ink.css`** (`~3.1 kB` gz) — document-level design tokens
  plus page surface, scrollbar, and theme-fade styles. Use
  `@tasteee/zest/tokens.css` for custom properties only. Fonts are opt-in via
  `@tasteee/zest/fonts.css`.
- **`@tasteee/zest/tailwind.css`** (`~1.7 kB` gz) — maps Zest's semantic tokens
  into Tailwind CSS v4 `@theme inline` utility classes.
- **`@tasteee/zest/ssr.css`** (`~1.2 kB` gz) — zero-CLS / zero-FOUC
  `:not(:defined)` rules reserving control heights and concealing un-upgraded
  overlay bodies on SSR pages.
- **`@tasteee/zest/ssr`** — pure, DOM-free Declarative Shadow DOM helpers
  (`injectDeclarativeShadowDom`, `renderDeclarativeShadowDom`,
  `getFoucStyleTag`) for Node, Edge, Next.js, Remix, and Astro SSR.

### Brand presets

Ink is the default in light and dark. To use the [ArtCraft](https://getartcraft.com/)
study across your app, load its tokens after Ink. The font sheet is optional
if you serve Geist and Geist Mono yourself.

```js
import '@tasteee/zest/fonts/artcraft.css'
import '@tasteee/zest/ink.css'
import '@tasteee/zest/themes/artcraft.css'
```

To switch brands at runtime, load `themes/presets.css` and `fonts/presets.css`
in place of the two ArtCraft imports. Set `data-zest-preset="artcraft"` on
`<html>` or a section. Remove it to inherit the surrounding brand or set
`data-zest-preset="ink"` to reset that section. Use the same
`data-theme="light"` or `data-theme="dark"` with either preset.

| Brand study | CSS and font sheet name | Component treatment |
| --- | --- | --- |
| [ArtCraft](https://getartcraft.com/) | `artcraft.css` | Numbered sections and hairline grids |
| [PostHog](https://posthog.com/) | `posthog.css` | Beveled buttons and desktop windows |
| [Gumroad](https://gumroad.com/) | `gumroad.css` | Heavy outlines, offset shadows and press feedback |
| [Teenage Engineering](https://teenage.engineering/products/ep-133) | `teenage-engineering.css` | Raised keys and modular instrument panels |
| [Stripe](https://docs.stripe.com/) | `stripe.css` | Indigo actions, cool panels and crisp fields |
| [Spotify](https://open.spotify.com/) | `spotify.css` | Bold type, layered surfaces and responsive pills |
| [Material 3 Expressive](https://m3.material.io/) | `material-expressive.css` | Tonal groups, emphasized type and shape changes on press |
| [Vercel](https://vercel.com/geist/introduction) | `vercel.css` | Geist type, monochrome actions and hairline grids |

Use the filename without `.css` as the preset ID. These are independent
Zest studies with no brand affiliation. See [design notes](DESIGN.md#four-interface-studies)
for the references and how they translate to components.

### Bundle budgets

| Entry | Gzipped | Notes |
| --- | --- | --- |
| `@tasteee/zest/ink.css` | ~3.1 kB | Complete token + document stylesheet |
| `@tasteee/zest/z-button` | ~3.6 kB | + ~5.4 kB shared core runtime loaded once |
| `@tasteee/zest/z-input` | ~2.7 kB | Form-associated input with native validity |
| `@tasteee/zest/z-dialog` | ~1.2 kB | Modal `<dialog>` with focus trap |
| `@tasteee/zest/z-select` | ~6.1 kB | Searchable top-layer popover select |
| `@tasteee/zest` | ~314 kB | Full 143-element catalog + markdown & highlight core |
| `@tasteee/zest/languages` | ~43.9 kB | Opt-in extra syntax-highlighting grammars |

### React

Use the auto-generated React 18 & 19 wrappers from `@tasteee/zest/react` for
idiomatic camelCase event handlers (`onChange`, `onSelect`, `onRowClick`),
typed refs, and SSR/hydration safety:

```tsx
import '@tasteee/zest/ink.css'
import { ZButton, ZSwitch } from '@tasteee/zest/react'

export function App() {
  return (
    <>
      <ZSwitch label="Dark mode" onChange={(e) => console.log(e.detail.checked)} />
      <ZButton tone="primary" onClick={() => console.log('clicked')}>
        Click me
      </ZButton>
    </>
  )
}
```

Or use the raw custom elements directly in React 19 (`import '@tasteee/zest'` +
`/// <reference types="@tasteee/zest/react" />`).

### Plain HTML

(script must be `type="module"` since the bundle is ESM)

```html
<link rel="stylesheet" href="/node_modules/@tasteee/zest/dist/ink.css" />
<script type="module" src="/node_modules/@tasteee/zest/dist/zest.js"></script>
<z-button tone="primary">Click me</z-button>
```

### From a CDN (no build step)

A CDN resolves the package name for you, so here you can use it directly:

```html
<link rel="stylesheet" href="https://esm.sh/@tasteee/zest/ink.css" />
<script type="module" src="https://esm.sh/@tasteee/zest"></script>

<z-button tone="primary">Click me</z-button>
```

## TypeScript & editor support

The package ships type declarations (`dist/index.d.ts`) and a
[Custom Elements Manifest](https://github.com/webcomponents/custom-elements-manifest)
at `custom-elements.json` (referenced via the `customElements` field in
`package.json`). Every element, attribute and event in it has a description, so
editors that read the manifest show tag-name and attribute autocompletion with
docs on hover.

In React, import the typed component wrappers from `@tasteee/zest/react`, or
reference the typings once to enable raw `<z-*>` JSX across your project:

```ts
/// <reference types="@tasteee/zest/react" />
```

For **Vue 3 (Volar / `vue-tsc`)** and **Svelte 5 (`svelte-check`)**, add one
reference line for full template autocomplete and strict prop/event checking:

```ts
/// <reference types="@tasteee/zest/vue" />
/// <reference types="@tasteee/zest/svelte" />
```

Wrong values such as `kind="huge"` are compile errors, and custom events carry
their typed `detail` payload across React, Vue, and Svelte.

## Documentation

The docs site is the single source of truth: <https://tasteee.github.io/zest/docs>.
Every element has a page with live examples, its full API, and its keyboard map.

## Architecture

Every element follows one foundational rule set: one source of truth per
responsibility, and fields compose while controls operate. Read
[`docs/architecture.md`](./docs/architecture.md) before contributing. Known
gaps and the V2 plan are in
[`docs/v2-architecture-audit.md`](./docs/v2-architecture-audit.md).

## Components

### Complete catalog

The generated [`custom-elements.json`](./custom-elements.json) is the
machine-readable source for editor tooling; the docs component manifest mirrors
the public elements.

#### Foundations

`z-aspect-ratio` `z-box` `z-display` `z-eyebrow` `z-text` `z-heading` `z-subheading` `z-label` `z-inline` `z-card` `z-line` `z-separator` `z-visually-hidden`

#### Layout

`z-row` `z-column` `z-grid` `z-bento-grid` `z-bento-item` `z-center` `z-container` `z-section` `z-surface` `z-scroll-area` `z-spacer` `z-chassis` `z-panel` `z-panel-handle` `z-resizable-panels` `z-virtual-list`

#### Actions

`z-button` `z-button-group` `z-toggle-button` `z-toggle-button-group` `z-toggle-button-group-item` `z-toolbar` `z-toolbar-group` `z-swap` `z-link`

#### Forms

`z-field` `z-fieldset` `z-input` `z-number-input` `z-number-range-input` `z-date-input` `z-time-input` `z-datetime-input` `z-calendar` `z-textarea` `z-tag-input` `z-checkbox` `z-checkbox-group` `z-switch` `z-radio` `z-radio-group` `z-chip` `z-chip-group` `z-rating` `z-slider` `z-range` `z-select` `z-combobox` `z-option` `z-option-group` `z-filter` `z-color-picker` `z-color-panel` `z-color-swatch` `z-input-otp` `z-copy-field` `z-file-attachment` `z-attachment-chip` `z-image-cropper`

#### Data Display

`z-badge` `z-avatar` `z-avatar-stack` `z-image` `z-icon` `z-progress` `z-meter` `z-skeleton` `z-table` `z-table-head` `z-table-row` `z-table-cell` `z-pagination` `z-stat` `z-chart` `z-relative-time` `z-status-dot` `z-kbd` `z-list` `z-list-row` `z-tree` `z-tree-item` `z-timeline` `z-timeline-item` `z-markdown` `z-terminal`

#### Navigation

`z-breadcrumbs` `z-breadcrumb-item` `z-tabs` `z-tab` `z-stepper` `z-step` `z-collapsible` `z-accordion` `z-menu` `z-menu-item` `z-menu-label` `z-menu-separator` `z-menubar` `z-nav-menu` `z-nav-item` `z-sidebar` `z-sidebar-group` `z-sidebar-item` `z-dock` `z-dock-item`

#### Overlays

`z-tooltip` `z-popover` `z-hover-card` `z-dialog` `z-alert-dialog` `z-sheet` `z-drawer` `z-context-menu` `z-toaster` `z-command` `z-command-item`

#### Feedback & Specialized

`z-alert` `z-banner` `z-callout` `z-empty-state` `z-spinner` `z-theme-switcher` `z-code-block` `z-carousel` `z-marquee` `z-pointer-follow` `z-draggable` `z-drop-target` `z-sortable` `z-dropzone`

## Browser support

Zest supports Chrome/Edge 125+, Safari 17.5+, and Firefox 129+. Automated browser tests run in CI across Chromium, Firefox, and WebKit. See [SUPPORT.md](./SUPPORT.md) for the feature matrix, framework support, server rendering, and accessibility details.

## Local development

```sh
pnpm install
pnpm dev      # rebuilds dist/ on change (vite build --watch)
pnpm build    # dist/zest.js + dist/ink.css + dist/*.d.ts + custom-elements.json
```

## Publishing

```sh
pnpm build
npm publish
# prepublishOnly runs the package build
# publishConfig.access is "public"
```

## License

MIT
