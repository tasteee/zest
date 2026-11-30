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

From [JSR](https://jsr.io/@tasteink/zest):

```sh
deno add jsr:@tasteink/zest
# or: npx jsr add @tasteink/zest
```

From GitHub. The `build` branch holds the built package, updated on every
push to `main`:

```sh
pnpm add github:tasteee/zest#build
```

## Usage

```js
import '@tasteee/zest'          // registers every z element
import '@tasteee/zest/ink.css'  // design tokens: CSS custom properties
```

- **`@tasteee/zest`** runs the side-effectful registration. Importing it calls
  `customElements.define(...)` for all elements. There's nothing else to wire
  up. Each component carries its own encapsulated styles inside its shadow DOM.

- **`@tasteee/zest/ink.css`** defines the document-level design tokens (colors,
  spacing, typography custom properties) that the components read via
  `var(--token)`. Fonts are opt-in: add `import '@tasteee/zest/fonts.css'` for Google Sans / DM Mono.

- **`@tasteee/zest/tailwind.css`** maps Zest's semantic surface, text, border,
  accent, status, radius, spacing, typography, and shadow tokens into Tailwind
  CSS v4 `@theme inline` utility classes.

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

`z-box` `z-display` `z-eyebrow` `z-text` `z-heading` `z-subheading` `z-label` `z-inline` `z-card` `z-line` `z-separator`

#### Layout

`z-row` `z-column` `z-grid` `z-bento-grid` `z-bento-item` `z-center` `z-container` `z-section` `z-surface` `z-scroll-area` `z-spacer` `z-chassis` 

#### Actions

`z-button` `z-button-group` `z-toggle-button` `z-toggle-button-group` `z-toggle-button-group-item` `z-toolbar` `z-toolbar-group` `z-swap` `z-link`

#### Forms

`z-field` `z-fieldset` `z-input` `z-number-input` `z-number-range-input` `z-date-input` `z-calendar` `z-textarea` `z-tag-input` `z-checkbox` `z-checkbox-group` `z-switch` `z-radio` `z-radio-group` `z-chip` `z-chip-group` `z-rating` `z-slider` `z-range` `z-select` `z-combobox` `z-filter` `z-color-picker` `z-color-panel` `z-color-swatch` `z-input-otp` `z-image-cropper`

#### Data Display

`z-badge` `z-avatar` `z-avatar-stack` `z-image` `z-progress` `z-meter` `z-skeleton` `z-table` `z-pagination` `z-stat` `z-relative-time` `z-status-dot` `z-kbd` `z-list` `z-list-row` `z-tree` `z-timeline` `z-timeline-item` 

#### Navigation

`z-breadcrumbs` `z-tabs` `z-stepper` `z-step` `z-collapsible` `z-accordion` `z-menu` `z-nav-menu` `z-sidebar` `z-dock` `z-dock-item`

#### Overlays

`z-tooltip` `z-popover` `z-hover-card` `z-dialog` `z-alert-dialog` `z-sheet` `z-drawer` `z-context-menu` `z-toaster` `z-command`

#### Feedback & Specialized

`z-alert` `z-callout` `z-empty-state` `z-code-block` `z-carousel` `z-marquee` `z-pointer-follow` `z-draggable` `z-drop-target` `z-sortable` `z-dropzone`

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
pnpm publish:jsr
# prepublishOnly runs the build (including jsr.json generation)
# publishConfig.access is "public"
```

## License

MIT
