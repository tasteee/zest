# Changelog

All notable changes to `@tasteee/zest`. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/). A breaking change needs a major
version and a prior deprecation. See `SUPPORT.md`.

## [Unreleased]

### Added

- `is-hoverable` on `z-tooltip` keeps the tooltip open while the pointer rests on it, as WCAG 1.4.13 (AA) asks for.

### Changed

- `z-theme-switcher` is now exactly as tall as a `z-button` of the same size at `sm`, `md` and `lg`, for both kinds, as it already was at `xs`. The segmented kind gets 8px shorter (`sm` 40px to 32px, `md` 48px to 40px, `lg` 56px to 48px) and the icon kind 4px smaller. `md` is the default, so a switcher with no `size` shrinks too.
- `z-select kind="ghost"` always shows its dropdown arrow. It was hidden until hover or focus, which left an empty gap and showed nothing on touch. Hide it with `z-select::part(icon) { display: none }`.
- The pointer now passes through a `z-tooltip`, and the tooltip closes as soon as the pointer leaves its trigger. It no longer blocks what is under it. This default does not meet the hoverable part of WCAG 1.4.13 (AA); set `is-hoverable` where you need it.

### Fixed

- The `--z-toggle-button-*` properties now win on `z-toggle-button-group` items for every kind, tone and size. Eight of them were overwritten inside the item.
- A pressed `kind="soft"` item in a `z-toggle-button-group` no longer has a label in the color of its own fill. Pressed items without a tone are readable in the ArtCraft dark, Gumroad light and PostHog light themes.
- Escape dismisses a `z-tooltip` that the pointer opened, also when focus is elsewhere.
- Moving between neighboring tooltips opens the next one without the delay. Passing over a trigger whose tooltip never opened no longer makes the next one pop up at once.

## [2.0.0-rc.3] - 2026-12-30

### Breaking Changes

- `label` is removed on 30 elements where it was only an accessible name. Use `aria-label` or wrap form controls in `z-field`.
- `z-field` removes `is-required`, `error` (prop and slot), and `size`. Required, validity, and size are owned by the control and read by the field.
- `is-invalid` is removed on every control. Use native constraints and `custom-validity` (synced with `setCustomValidity()`). Invalid styling and `aria-invalid` wait for interaction or submit for native constraints; a non-empty `custom-validity` activates `:state(user-invalid)` immediately.
- `z-slider` and `z-range` header slots (`label`, `start`, `center`, `value`) move to `z-field`'s label row.
- Group children no longer accept writable state their group owns (inherited disabled, size, tone, and selection flow through the shared group context channel).
- `z-radio` and `z-switch` `label` props now render visible option text (matching `z-checkbox`).
- `is-focused` is removed on `z-input` and `z-textarea`. Style with `:state(focused)` or `:focus-within`.
- Row-edge slots unify on `start`, `end`, `center`, `below`, and `value` (replacing `prefix` / `suffix`).
- Browser floor raised to Chrome/Edge 125+, Safari 17.5+, and Firefox 129+.

### Added

- Interactive Theme Studio for previewing and exporting custom design tokens.
- Per-element subpath imports, Declarative Shadow DOM server rendering (`@tasteee/zest/ssr`, `@tasteee/zest/ssr.css`), and a Tailwind v4 bridge (`@tasteee/zest/tailwind.css`).
- Typed React wrappers (`@tasteee/zest/react`) plus Vue and Svelte template typings (`@tasteee/zest/vue`, `@tasteee/zest/svelte`), with zero Atomico references in public `.d.ts` files.
- Per-theme font stylesheets at `@tasteee/zest/fonts/<preset>.css` (including `ink.css`) and `@tasteee/zest/fonts/presets.css`.
- `should-blur-on-enter` and `should-blur-on-escape` on `z-input` and `z-number-input`.
- `size="xs|sm|md|lg"` on `z-tabs`, read from the shared `--control-height-*` scale so a tab list lines up with buttons and inputs. The default `md` list is now exactly as tall as an `md` button.
- `size="xs"` on `z-theme-switcher`, for both kinds. The whole control is exactly as tall as an `xs` button or select, so it lines up in a compact bar.
- `size="xs"` on `z-switch`. A switch that inherited `xs` from a group used the `sm` track; it now has its own.
- `size="xs|sm|md|lg"` on `z-color-picker`, `is-hidden` on `z-box` / `z-row` / `z-column` / `z-grid`, and `top-bar` / `right-bar` / `bottom-bar` slots on `z-chassis`.
- Packed-package bundle registration regression test (`pnpm test:bundle`), run in both CI and the release workflow.
- New core elements and declarative composition APIs (`z-icon`, `z-time-input`, `z-datetime-input`, `z-menubar`, `z-aspect-ratio`, `z-banner`, `z-visually-hidden`, `z-resizable-panels`, `z-panel`, `z-panel-handle`, `z-virtual-list`, `z-chart`, `z-file-attachment`, `z-attachment-chip`, `z-option`, `z-option-group`, composable `z-table`).

### Changed

- Form controls own their validity, and fields present it. Control slots, component parts (`::part()`), and theme tokens (`--z-<component>-*`, `--layer-*`) follow unified architecture rules.
- Updated keyboard and focus behavior in menus, tabs, dialogs, and related controls.
- `@tasteee/zest/fonts.css` loads only the default Ink theme's three font families (`Google Sans`, `DM Mono`, `DM Serif Display`), and removed the unused `"Google Sans Fallback"` entry from `--font-sans`.
- Standalone `Enter` on `z-input` and `z-number-input` now commits edits without swallowing the key; inside a `<form>`, it commits/snaps before submitting.

### Fixed

- `z-heading` letter spacing now tightens as the size grows, from `-0.02em` at `xs` to `-0.055em` at `xxl` (`z-display` moves from `-0.03em` to `-0.055em` to match). ([#110](https://github.com/tasteee/zest/issues/110))
- `z-number-input` scrubbing now uses `.is-scrubbable` with `ew-resize` over the digits when unfocused, leaves focused input editing alone, accumulates incremental `Shift` sensitivity (10x finer on legal steps) with zero mid-drag jump, reverts on `Escape` and `pointercancel`, skips interactive adornments/steppers, and suppresses spurious `change` events on unchanged blur or clamped drag.
- `z-number-input` and `z-input` `should-blur-on-escape` now restore the pre-focus value (including valid typed digits in `z-number-input`), emit a restoring `input` event when changed, and never emit `change`.
- `z-number-input` snaps committed values to the configured step and uses the monospace font token.
- Added `./dist/chunks/*.js` to `package.json` `sideEffects` so bundlers never drop shared chunks that register `z-icon`, `z-calendar`, `z-color-panel`, and `z-theme-switcher`.
- `z-icon` applies outline defaults (`fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round;`) to bare `<svg>` elements without explicit `fill` or `stroke` attributes.
- The active tab of `z-tabs kind="pill"` stands out in dark themes. It used the same colour as popovers, so inside one it looked like a hole in the track. It is now a flat fill with an inset hairline, with no shadow.
- Vertical `pill` and `enclosed` tabs no longer show the thick bar that belongs to the `underline` kind.
- `z-switch`, `z-checkbox`, and `z-radio` no longer reserve space for a label they do not have, so one named by `z-field` or `aria-label` lines up with the controls around it.
- Clicking the text of a `z-combobox` opens its list whenever it is closed, also right after a pick. The list opens on the selected option, and screen readers follow the active `z-option`.
- `z-sidebar` now scrolls its active link into view, centered, when a hidden list is shown, such as a sidebar inside a closed drawer or sheet that opens. Before, a sidebar that changed `value` while hidden opened at the top of its list with the active link out of sight.
- React wrappers from `@tasteee/zest/react` now deliver props to elements that load after React renders them. Props were set before the element was registered, which hid its setters, so labels, kinds and arrays such as `tabs` never arrived unless the app imported the element first.
- React wrappers no longer throw on React 19 when given a number prop with a one-word name, such as `rows` on `ZTextarea` or `max` on `ZSlider`. The number was passed as text, which the element rejects.
- Fixed stale/truncated descriptions in `api-notes.json` for `z-input`, `z-number-input`, and `z-textarea`.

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
