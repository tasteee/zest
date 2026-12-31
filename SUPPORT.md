# Support

What zest runs in, what it promises, and what happens when it changes its mind.

## Browsers

**Supported: Chrome 125+, Edge 125+, Safari 17.5+, and Firefox 129+.** These
are minimum versions; automated browser tests run in CI across Playwright's
Chromium, Firefox (Ubuntu), and WebKit (macOS).

The floor is set by the platform features the library leans on (including
`:state()` custom-state pseudo-classes, Popover API, and `@starting-style`).
The oldest version of each engine that ships all of them is the minimum Zest
supports.

| Feature | Used for | Chrome / Edge | Safari | Firefox |
| --- | --- | --- | --- | --- |
| `ElementInternals` (form-associated custom elements) | every form control | 77 | 16.4 | 98 |
| `CustomStateSet` / `:state(...)` | `:state(invalid)`, `:state(user-invalid)`, `:state(focused)` | 125 | 17.4 | 126 |
| `adoptedStyleSheets` | every shadow root's styles | 73 | 16.4 | 101 |
| `color-mix(in oklch …)` / `oklab` | theme colours and tints | 111 | 16.2 | 113 |
| `popover` attribute / `showPopover()` | `z-select`, `z-combobox`, menus, popovers, tooltips | 114 | 17.0 | 125 |
| Relative color syntax | accent colors and syntax highlighting | 119 | 16.4 | 128 |
| `@starting-style` | overlay enter transitions (decorative; degrades) | 117 | 17.5 | 129 |
| `scrollbar-color` / `::-webkit-scrollbar` | themed scrollbars (decorative; degrades) | 121 | 17.5 | 64 |
| `text-box: trim-both` | optical cap-height centering (progressive enhancement via `@supports`) | 133 | 18.2 | fallback |
| Import maps | unbundled plain-HTML use only | 89 | 16.4 | 108 |

Older versions degrade gracefully where a decorative feature (`@starting-style`,
`scrollbar-color`, `text-box`) is absent.

## Frameworks

Each of these is built and driven in Chromium by the consumer smoke test
(`pnpm test:consumers`, and the `consumers` job in CI). It packs the real
tarball, installs it into a clean project, builds that project, clicks a
`z-switch`, and checks the framework's own event handler saw the change.

| Framework | Status | Notes |
| --- | --- | --- |
| Plain HTML / ES modules | Supported, tested | `dist/zest.js` bundles Atomico with zero runtime dependencies; per-element subpaths (`@tasteee/zest/z-button`) tree-shake cleanly. Fonts are opt-in (`fonts.css`). |
| React 18 & 19 + TypeScript | Supported, tested | Generated wrappers (`@tasteee/zest/react`) provide idiomatic `onChange`/`onSelect` handlers, typed refs, and SSR/hydration safety. Raw `<z-*>` JSX is also supported in React 19 via `/// <reference types="@tasteee/zest/react" />`. |
| Vue 3 + Volar | Supported, tested | Set `isCustomElement` for `z-*` tags; add `/// <reference types="@tasteee/zest/vue" />` for Volar / `vue-tsc` template autocomplete and strict prop/event checking. |
| Svelte 5 + svelte-check | Supported, tested | Listen with `onchange`; add `/// <reference types="@tasteee/zest/svelte" />` for `SvelteHTMLElements` template autocomplete and strict checking. |
| SSR & Declarative Shadow DOM | Supported, tested | `@tasteee/zest/ssr.css` prevents FOUC and CLS via `:not(:defined)` rules; `@tasteee/zest/ssr` injects Declarative Shadow DOM (`<template shadowrootmode="open">`) in Node/Edge without DOM globals, and `defineElement` upgrades DSD shells cleanly in place. |

## Stability

From 1.0, zest follows [Semantic Versioning](https://semver.org/).

- **Patch:** bug fixes only.
- **Minor:** new elements, props, values and events. Nothing that worked
  stops working.
- **Major:** the only release that may remove or rename something, and only
  after it was deprecated (see below).

The public surface is every element in `custom-elements.json`, with its
attributes, properties, events, slots, CSS custom properties and CSS parts.
The release gate (`scripts/check-release-surface.mjs`) and the unit and
browser test suites guard it.

## Languages and direction

Every string the library says is replaceable through `setLocale()`; layout
mirrors under `dir="rtl"`. The keys and their English defaults live in
`src/shared/locale.ts`. The one exception: overlay positioning is physical.

## Deprecation

- A deprecated attribute, property, value or event keeps working for at
  least one minor version after the deprecation lands.
- While it works, it warns once per page load in development builds and
  says what to use instead.
- The removal is listed under **Removed** in `CHANGELOG.md` in the version
  that removes it, and under **Deprecated** in the version that deprecated
  it.
- In code, a deprecation is one call to `warnDeprecated(subject,
  replacement)` from `src/shared/deprecate.ts`. It warns once per page load
  in development builds and never in a production bundle.
- Held-back elements (see `scripts/held-back.mjs`) are not part of the
  public surface and carry no such promise.

## Reporting problems

Open an issue at https://github.com/tasteee/zest/issues with the element,
the browser and version, and the smallest markup that shows it.
