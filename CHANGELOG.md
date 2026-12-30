# Changelog

All notable changes to `@tasteee/zest`. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/). A breaking change needs a major
version and a prior deprecation. See `SUPPORT.md`.

## [Unreleased]

### Fixed

- `z-sidebar` now scrolls its active link into view, centered, when a hidden list is shown, such as a sidebar inside a closed drawer or sheet that opens. Before, a sidebar that changed `value` while hidden opened at the top of its list with the active link out of sight.
- `z-heading` letter spacing now tightens as the size grows, from `-0.02em` at `xs` to `-0.055em` at `xxl`. Every size from `sm` up used about `-0.014em`, so large headings looked loose. `z-display` moves from `-0.03em` to `-0.055em` to match. A page that raised `--font-heading-tracking-scale` to tighten its headings should remove the override. ([#110](https://github.com/tasteee/zest/issues/110))
- React wrappers from `@tasteee/zest/react` now deliver props to elements that load after React renders them. Props were set before the element was registered, which hid its setters, so labels, kinds and arrays such as `tabs` never arrived unless the app imported the element first.
- React wrappers no longer throw on React 19 when given a number prop with a one-word name, such as `rows` on `ZTextarea` or `max` on `ZSlider`. The number was passed as text, which the element rejects.

## [2.0.0-rc.2] - 2026-12-24

### Added

- Per-theme font stylesheets at `@tasteee/zest/fonts/<preset>.css` (including `ink.css`) and `@tasteee/zest/fonts/presets.css` for all preset font families.
- `is-hidden` on `z-box`, `z-row`, `z-column`, and `z-grid` (via shared `boxProps` and `boxModelStyles`), matching the rest of the component library while keeping native `hidden` support.
- Packed-package bundle registration regression test (`pnpm test:bundle`), run in CI to verify every element registers through both its subpath import and the root import when bundled with esbuild.
- `size="xs|sm|md|lg"` on `z-color-picker`, using the shared control height scale.
- `should-blur-on-escape` on `z-input` and `z-number-input` to leave editing without a blur-commit event.
- `top-bar`, `right-bar`, and `bottom-bar` slots on `z-chassis` and documentation.

### Changed

- `@tasteee/zest/fonts.css` now loads only the default Ink theme's three font families (`Google Sans`, `DM Mono`, `DM Serif Display`) instead of all six preset families, and installation docs explain per-theme font sheets and self-hosting WOFF2 files.
- Removed the unused `"Google Sans Fallback"` entry from `--font-sans` in `tokens.css`.

### Fixed

- Number input scrubbing now uses reliable pointer capture, cleanup and click-to-edit behavior, snaps committed values to the configured step, and uses the monospace font token.
- Added `./dist/chunks/*.js` to `package.json` `sideEffects` so bundlers no longer drop shared chunks that register `z-icon`, `z-calendar`, `z-color-panel`, and `z-theme-switcher`. All public elements now register reliably from both subpath imports and `@tasteee/zest`.
- `z-icon` now applies outline defaults (`fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round;`) to bare `<svg>` elements without explicit `fill` or `stroke` attributes (both slotted and mounted via `src`/icon library), so the documented example and bare outline SVGs follow `tone` and `--z-icon-stroke-width` without affecting explicit filled icons.

## [2.0.0-rc.1]

### Added

- Interactive Theme Studio for previewing and exporting custom design tokens.
- Per-element imports, Declarative Shadow DOM server rendering, and a Tailwind v4 bridge.
- Typed React wrappers and Vue and Svelte integrations, plus runnable examples for React, Vue, Svelte, and Solid.

### Changed

- Form controls own their validity, and fields present it. Control slots, component parts, and theme tokens now follow consistent naming rules.
- Updated keyboard and focus behavior in menus, tabs, dialogs, and related controls.

### Removed

- JSR distribution. Install `@tasteee/zest` from npm.

## [1.2.0]

### Added

- Use `kind="ghost"` on input and select for a quiet resting state. Select
  also supports `kind="soft"` for a tinted surface. Both default to `outline`.
- Use `size="xs"` on input, select, combobox, number input, number range input,
  date input, and tag input to align with extra-small buttons. The shared
  height is 28px by default and 24px at compact density at the default font
  size. Tag inputs grow as tags wrap.

- Apply data-density="compact" to give editor controls shared compact heights, type, and toolbar metrics.
- Use kind="chip" on z-button for a compact settings trigger with a leading-icon slot, a chevron, and an expanded treatment.

### Fixed

- Fields follow their extra-small control's height when sizing the control
  band and horizontal label.
- Menus and popovers set popup ARIA on the slotted trigger. Zest buttons forward it to their native control.

## [1.1.3] - 2026-11-23

### Fixed

- Text in `z-badge`, `z-chip` (and the chip family) and text-only
  `z-button` sits in the exact vertical middle on every platform. Labels
  are trimmed to cap height and baseline (`text-box`), so centering no
  longer depends on the font's ascent and descent, which Windows reads
  from other tables. Removes the 1px nudges in chips and buttons that
  were tuned for one platform. Badges now have fixed heights (26px md,
  21px sm, as before).

## [1.1.2] - 2026-11-23

### Fixed

- `z-sortable` only starts a drag on the primary button. A right-click,
  or a synthetic `pointerdown` with no real pointer behind it, started a
  drag that never ended, so the item followed the mouse.

## [1.1.1] - 2026-11-22

### Added

- Dense editor primitives (Rules 22–24):
  - `--control-height-xs` (1.75rem). `z-toggle-button` and
    `z-toggle-button-group` `size="xs"` now read it instead of a
    hardcoded height.
  - `z-button` `size="xs"` and `is-icon`, the square icon-only shape
    `z-toggle-button` already had. An unnamed `is-icon` button warns.
  - `z-toggle-button-group` `columns`: a grid of items (a 12-note root
    picker is `columns="6"`). The group is now one tab stop with roving
    focus: arrow keys move (in two dimensions with `columns`), Home/End
    jump, disabled items are skipped, and arrows never press.
  - `z-menu` / `z-context-menu` choice rows: `z-menu-item` `type`
    (`action | radio | checkbox`) with `is-checked`, a `description`
    line, and the new `z-menu-label` section heading that groups the
    rows after it. The app owns `is-checked`.
  - `z-select` headed groups: an option with `isGroup: true` shows its
    children inline under a non-selectable heading instead of opening a
    submenu.
  - `z-number-input` `prefix` and `suffix` slots, matching `z-input`: an
    adornment such as a unit that stays visible while editing.
  - `reportMisuse` (`src/shared/misuse.ts`), one reporter for Rule 21.
  - Docs: "Dense regions" and "Tinting a color" on the theming page.

### Fixed

- Tints that mixed a tone toward a neutral in oklch rotated its hue
  toward the neutral's green tint (message bubbles, timeline markers,
  badges, avatars, post meta, fieldset errors, solid toggle buttons on
  a custom surface). They now mix in oklab. A token contract test guards
  it.

- `z-fieldset`: a titled group of controls with a group description and
  error. `is-disabled` disables every control inside, as a native
  fieldset does, and restores only what it disabled.
- `z-checkbox-group`: many-of-many selection over z-checkbox children.
  `value` is a `string[]`; `min`, `max` and `is-required` validate;
  `has-select-all` adds a parent with a mixed state.
- A chip family that shares one chip: `z-chip` (a toggle, optionally
  removable), `z-chip-group` (single or `is-multiple` choice, `value`
  is a `string[]`) and `z-tag-input` (typed entries become chips;
  delimiter, paste, suggestions, `max`, keyboard editing).
- `z-rating`: stars, hearts or dots; half steps, `can-clear`, and a
  read-only display that renders fractions.
- `z-meter`: a level in a range, coloured by `low`, `high` and
  `optimum` as the native meter is; `segments` for cell bars.
- `z-stepper` and `z-step`: progress through an ordered flow,
  horizontal or vertical, with `is-navigable` back-steps.
- `z-timeline` and `z-timeline-item`: events down a rail, with icon
  markers and pending items.
- `z-image`: reserved ratio box, loading shimmer, fade-in, captions
  and a fallback slot.
- `z-image-cropper`: pan, zoom and pinch under a fixed frame, rect or
  circle, with `getCrop()`, `toCanvas()`, `toBlob()`, `toDataURL()`.
- `listOf<T>()` for typed array props, so `value` reaches the manifest
  and the React typings as `string[]` instead of `unknown`.
- `z-checkbox` reads `--z-checkbox-group-accent`, so a group's tone
  reaches its boxes.

- `z-calendar`, a month grid for picking one day or, with `is-range`, a
  range of days, and `z-date-input`, a typed date field (or range) with an
  optional calendar. Values are ISO dates; a range is an ISO interval.
- Boolean orientation flags. `is-vertical` on `z-box`, `z-toolbar`,
  `z-toggle-button-group` and `z-marquee`; `is-horizontal` on `z-card`,
  `z-radio-group` and `z-sortable`. Each names the non-default layout.
- Short color ramps: `--neutral-0…9`, and `--primary`, `--secondary`,
  `--tertiary`, `--success`, `--warning` and `--danger` `-0…9`.
- Color formats in `z-color-picker`: hex, rgb, hsl, hsb, hwb, oklch,
  oklab, lch, lab and display-p3. A format menu sits in the value field;
  switching converts the value and swaps the 2D area (HSB, HSL,
  chroma × lightness, or the a × b plane). Per-format channel fields,
  a copy button, `has-alpha`, `has-eyedropper`, `formats`,
  `is-channels-hidden`, `is-copy-hidden`, and `input` / `formatchange`
  / `copy` events.
- `z-color-panel`: the picker body without a trigger, for inline use.
- `z-color-swatch`: a read-only color chip with its value.
- `z-color-picker` takes any focusable element in `slot="trigger"` and
  publishes `--z-color-value` on its host.

### Changed

- `z-color-picker` swatches are opt-in; none show by default. `change`
  now fires when a drag ends; `input` fires on every move.

### Deprecated

- `presets` on `z-color-picker`. Use `swatches`.
- `direction` on `z-box`, `z-toolbar`, `z-toggle-button-group`,
  `z-marquee`, `z-card` and `z-radio-group`, and `axis` on `z-sortable`.
  Use the boolean flag above; the default value needs no attribute.
  `direction` stays on `z-scroll-area` and `z-progressive-blur`, which
  take more than two values.
- `--color-neutral-0…9` as a name to read. Themes still set it; read
  `--neutral-0…9`.

## [1.0.0]

The first release. Chrome and Edge 117+.
