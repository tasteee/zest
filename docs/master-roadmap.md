# Zest — Master Roadmap to Next-Level Adoption

> [!NOTE]
> Ordered by leverage and dependency. Phase 0–1 establishes trust and correctness; Phase 2 unlocks visual adaptability and React/TS/SSR ergonomics; Phase 3 upgrades the everyday workhorse components; Phase 4 turns Zest's breadth into a category-defining moat.
>
> For the post-1.0 domain element catalog, see [`ROADMAP.md`](../ROADMAP.md). For the V2 architecture audit details, see [`docs/v2-architecture-audit.md`](./v2-architecture-audit.md).

---

## Phase 0 — Immediate Triage: Bugs, Accessibility & Docs Drift (Highest Priority)

All 17 verified issues from [`docs/ux-audit-review.md`](./ux-audit-review.md) bundled as one focused hardening milestone *(PR #58)*:

- [x] **Modal focus trapping & `is-static` Escape fix:** Add `trapTab` to [`z-sheet`](../src/components/z-sheet.tsx), [`z-drawer`](../src/components/z-drawer.tsx), and [`z-alert-dialog`](../src/components/z-alert-dialog.tsx); make `oncancel` respect `is-static` on `z-dialog`, `z-sheet`, and `z-drawer`.
- [x] **`z-command` combobox ARIA:** Add `role="combobox"`, `aria-controls`, `aria-expanded`, and `aria-activedescendant` to the search `<input>` in [`z-command.tsx`](../src/components/z-command.tsx#L314-L324).
- [x] **`z-nav-menu` overlay & keyboard overhaul:** Move dropdown panels to top-layer Popover API (`shared/overlay.ts`) and add full arrow/Home/End keyboard navigation in [`z-nav-menu.tsx`](../src/components/z-nav-menu.tsx).
- [x] **`z-tooltip` WCAG 1.4.13 & arrow tint fix:** Make tooltips hoverable (pointer can move onto tooltip without dismissing) and sync `.arrow` background with toned `.surface` in [`z-tooltip.tsx`](../src/components/z-tooltip.tsx#L98-L106). _Superseded on 2026-12-31 by Rule 34: hoverable is now the `is-hoverable` opt-in._
- [x] **`z-pagination` form safety & Rule 22 height:** Add `type="button"` to all `<button>` elements and replace hardcoded `2.25rem` with `--control-height-*` in [`z-pagination.tsx`](../src/components/z-pagination.tsx#L153-L180).
- [x] **`z-tree` bugs & RTL:** Pass `e.metaKey || e.ctrlKey` on row click for multi-select, implement or remove dead `doesShowGuides` prop, switch `paddingLeft` to `paddingInlineStart`, and support `aria-label` on `role="tree"` in [`z-tree.tsx`](../src/components/z-tree.tsx#L256-L305).
- [x] **`z-toaster` neutral gradient bug:** Fix `.toast:not(.is-primary)` → `.toast:not(.is-neutral)` in [`z-toaster.tsx`](../src/components/z-toaster.tsx#L271).
- [x] **`z-avatar` recovery & RTL:** Reset `failed` state when `props.src` changes; switch `.status` `right: 0` to `inset-inline-end: 0` in [`z-avatar.tsx`](../src/components/z-avatar.tsx#L89-L131).
- [x] **`z-date-input` keyboard discoverability:** Remove `tabindex="-1"` from the calendar trigger button in [`z-date-input.tsx`](../src/components/z-date-input.tsx#L488).
- [x] **`z-breadcrumbs` landmark:** Wrap `<ol>` in `<nav aria-label="...">` in [`z-breadcrumbs.tsx`](../src/components/z-breadcrumbs.tsx#L138-L147).
- [x] **`z-popover` focus finder:** Replace hardcoded `FOCUSABLE` tag list in [`z-popover.tsx`](../src/components/z-popover.tsx#L52) with shared `getTabbables()`.
- [x] **`z-link` & `z-slider` RTL & underline motion:** Restore underline transition and use logical `inset-inline-start` / `transform-origin: inline-start` in [`z-link.tsx`](../src/components/z-link.tsx#L64-L76); make track fill RTL-aware in [`z-slider.tsx`](../src/components/z-slider.tsx#L119-L125).
- [x] **`z-dropzone` form & locale parity:** Convert to `defineFormElement` (`FormData` participation) and route rejection messages through `useLocale()` in [`z-dropzone.tsx`](../src/components/z-dropzone.tsx#L133-L141).
- [x] **Rule 24 color-mix sweep:** Migrate remaining `color-mix(in srgb, ...)` calls across 10 components to `oklch` (against `transparent`) or `oklab` (against opaque neutrals).
- [x] **Cross-element subpath import audit & CI check:** Explicitly import sibling elements rendered in shadow DOM (e.g. `./z-button` in [`z-alert-dialog.tsx`](../src/components/z-alert-dialog.tsx)) and add a release-gate test verifying every subpath entry upgrades cleanly in isolation.
- [x] **Docs drift fixes:** Fix the `"types": [...]` `tsconfig.json` footgun in [`TypeScriptSetup.tsx`](../site/src/docs/setup/TypeScriptSetup.tsx#L38-L46). *(Stale form-field/box/spacer advice in `Patterns.tsx` and `z-alert` recategorization in `README.md` completed in PR #57.)*

---

## Phase 1 — V2 Architecture Completion, Vocabulary Cleanup & Cross-Browser Baseline

### A. Completing the Remaining ~65% of `architecture.md` (V2 Core Pass)
- [x] **`field-link` contract (`src/shared/field-link.ts`):** Build the public field ↔ control link channel so `z-field` never writes consumer props or reaches into `control.shadowRoot.querySelector(...)`. *(Done in PR #53.)*
- [x] **`group-context` inherited-state channel (`src/shared/group-context.ts`):** Implement Rule 20 context so parent groups publish `isDisabled`, default `size`, `tone`, and `kind` without overwriting child public props (restrictive state combines, presentation defaults yield). *(Done in PR #53.)*
- [x] **Rule 18 single validity model across `form-control.ts` & all 22 controls:** Remove `is-invalid` and `error` props; unify `custom-validity` attribute, `customValidity` property, and `setCustomValidity()`; expose `:state(invalid)` and `:state(user-invalid)` via `ElementInternals.states`; bind `aria-invalid` to `user-invalid`. *(Done in PR #53 & PR #54.)*
- [x] **SPA/AJAX `custom-validity` & rich error UX:** Ensure setting a non-empty `custom-validity` immediately activates `:state(user-invalid)` (so async server errors show without a native submit event) and design a sanctioned pattern for actionable/rich validation messages (e.g. links) without breaking Rule 18. *(Done in PR #56.)*
- [x] **Rewrite `z-field`:** Drop `is-required`, `error` (prop & slot), `size`, and shadow-root queries; read control state via `field-link`; add `<slot name="header">`; fire `reportMisuse()` on 0 or >1 controls or conflicting `aria-label`. *(Done in PR #54; label-row `start`/`center`/`end` and `below` slots completed in PR #56.)*
- [x] **Rule 17 naming sweep (30 elements):** Drop name-only `label` props across all 30 elements (`aria-label` / `z-field` instead); make `label` render visible option text on `z-radio` and `z-switch` (matching `z-checkbox`). *(Done in PR #54 & PR #55.)*
- [x] **Remove writable `is-focused` prop:** Drop `is-focused` on `z-input` and `z-textarea`; expose `:state(focused)` / `:focus-within` instead. *(Done in PR #54.)*
- [x] **Move `z-slider` / `z-range` headers to `z-field`:** Remove `label`, `start`, `center`, and `value` header slots from `z-slider`/`z-range`; add a public `reset()` method on `z-slider`. *(Done in PR #54.)*
- [x] **Migrate groups & coordinators to single-owner state:** Refactor `z-fieldset`, `z-radio-group`, `z-checkbox-group`, `z-chip-group`, `z-toggle-button-group`, `z-stepper`, `z-timeline`, and `z-accordion` so group-owned state is read-only on children and inherited state flows via `group-context` / `group-channels`. *(Done in PR #55.)*
- [x] **Unified slot vocabulary (`start`/`end`/`center`/`below`/`value`):** Record slot rules in `architecture.md` and rename `prefix`/`suffix` to `start`/`end` on `z-input`, `z-tag-input`, `z-badge`, `z-chip`, and `z-number-input` (plus `z-field` label-row `start`/`center`/`end` and `below` slots). *(Done in PR #56.)*
- [x] **V2 contract tests & docs alignment:** Contract tests and `api-notes.json` are synced *(PRs #53–#55)*; update ~170 docs demos under `site/` and pass `pnpm check:docs` with zero warnings. *(Done in PR #56.)*

### B. Vocabulary, Feedback, Layout & Cross-Browser Baseline
- [x] **Resolve `z-badge` / `z-chip` / `z-button` overlap:** *(PR #57.)*
  - Strip `is-selectable`, `is-selected`, `is-removable`, `select`, and `remove` from `z-badge` (making it strictly read-only status/metadata).
  - Keep `z-chip` as the interactive toggle/filter/removable chip.
  - Remove `kind="chip"` (and its one-off `leading-icon` slot & hardcoded chevron) from `z-button`; add universal `start` / `end` slots on `z-button` so trigger-chip UX composes cleanly.
- [x] **Define feedback taxonomy rules (`architecture.md`) & update `z-alert`, `z-callout`, `z-toaster`, `z-banner`:** *(PR #57.)*
  - Record the 4-element rule distinguishing live UI status (`z-alert`), static prose admonitions (`z-callout`), full-bleed page strips (`z-banner`), and transient action confirmations (`z-toaster`).
  - Tighten `z-alert` to a crisp single-row compact layout by default (expanding to two rows only when both `heading` and body are set), with inline trailing `actions` and optional `is-dismissable`.
  - Keep `z-callout` strictly for static prose admonitions (leading 3px bar, `role="note"`, `is-expandable`, never dismissable, no action footer).
- [x] **Standardize layout primitives, drop `inset*`, & use numeric-only `gap` scale:** *(PR #57.)*
  - Update `z-box` and `z-card` to use `coerceSize()` instead of `SPACE_SCALE_STEPS` so `gap="N"` maps 1:1 to `--space-N`.
  - Standardize on **numeric-only `gap` / spacing attributes** (`gap="0"`, `gap="2"`, `gap="4"`, etc. mapping 1:1 to `--space-N`, removing `xs..xl` keyword drift across layout primitives, docs, and blocks).
  - Drop all redundant `inset` / `inset-x` / `inset-y` props across every layout primitive (`z-box`, `z-row`, `z-column`, `z-grid`, `z-center`, `z-surface`, etc.) in favor of `padding` / `padding-x` / `padding-y`.
  - Refactor `z-box` into a single-purpose box-model base primitive (`boxProps`: spacing & sizing only; no `display="grid"`, `columns`, or `is-vertical`), and compose `z-row`, `z-column`, and `z-grid` by extending shared `boxProps` + dedicated `flexProps` / `gridProps` (retaining `stack-below` on `z-row` and moving responsive column props onto `z-grid`).
- [x] **Cross-browser support (Chrome 125+ / Safari 17.5+ / Firefox 129+):** *(PR #57.)*
  - Add Playwright `webkit` (macOS runner) and `firefox` projects to GitHub Actions CI.
  - Audit & fix Safari/Firefox edge cases (`delegatesFocus`, Popover API, `<dialog>` exit choreography, scrollbars, `text-box` fallback) and update `SUPPORT.md` + `README.md`.

---

## Phase 2 — Adaptability, Theming System & First-Class Framework DX

### A. Breaking the Shadow DOM Styling Wall & Full Brand Identity
- [x] **Universal `::part()` contract on 100% of public elements:** Expose consistent semantic parts (`base`, `control`, `trigger`, `panel`, `header`, `title`, `description`, `body`, `footer`, `label`, `icon`, `option`, `row`, `cell`, `close`) + publish anatomy docs and CEM metadata for every element.
- [x] **Add & document consumer-facing component tokens (`--z-*`):** Currently only ~12 public elements expose real consumer CSS custom properties (the rest are z-index vars or internal JS plumbing). Add intentional, documented `--z-<component>-*` customization hooks across all core elements, and rename colliding z-index tokens (`--z-toolbar`, `--z-menu`, `--z-overlay`, `--z-toast`) to `--layer-*` or `--z-index-*`.
- [x] **Structural Visual-Identity & Surface/Material Style dials:** Add structural design tokens (`--control-surface`, `--control-border-width`, `--card-surface`, `--card-shadow`, `--focus-ring-offset`, `--icon-stroke-width`) plus opt-in surface variants (`filled`/`subtle`/elevated alongside flat outline/ghost) so brands can customize full visual identity without needing an unstyled headless mode.
- [x] **Brand presets.** Keep Ink in light and dark. Ship ArtCraft, PostHog, Gumroad and Teenage Engineering as brand studies, with standalone and scoped CSS, a live comparison and Theme Studio export.
- [x] **Expanded Interactive Theme Studio:** Upgrade the MVP color palette bar in the docs topbar into a full live Theme & Density Studio (neutral hue/chroma, brand accents, surface/material mode, radius, density, font stack, live multi-app preview, and one-click export to `theme.css` + Tailwind `@theme`).
- [x] **Tailwind CSS v4 Bridge (`@tasteee/zest/tailwind.css`):** Publish a ready-to-import `@theme` stylesheet mapping Zest's semantic surface, text, border, accent, status, radius, and spacing tokens into Tailwind utility classes.

### B. React, TypeScript, Vue, Svelte & SSR DX
- [x] **Fix [`scripts/build-jsx-types.mjs`](../scripts/build-jsx-types.mjs):** Export real TypeScript types for all array/object props and event payloads — bring the 49 `unknown` types in `dist/react.d.ts` down to **0**.
- [x] **Auto-generated React Wrappers (`@tasteee/zest/react`):** Generate thin, strongly typed React component wrappers (`<ZButton>`, `<ZSelect>`, `<ZTable>`, etc.) straight from `custom-elements.json` so React 18 & 19 users get idiomatic `onChange`/`onSelect`, full generic/prop autocomplete, and **safe SSR hydration** (syncing properties and listeners on mount/hydrate without hand-rolled hooks like `site/src/zest/controls.tsx`).
- [x] **Strip Atomico types from public `.d.ts` & drop `atomico` from `dependencies`:** Emit self-contained public declaration files so Atomico stays a pure internal build detail with zero footprint in consumer projects.
- [x] **Vue (Volar) & Svelte IDE template typings:** Auto-generate `@tasteee/zest/vue` and `@tasteee/zest/svelte` type declarations from CEM.
- [x] **Document tree-shaken subpath imports prominently:** Highlight `@tasteee/zest/z-button` per-element imports and bundle budgets alongside the all-in-one import in `Installation.tsx` and `README.md`.
- [x] **Declarative Shadow DOM (DSD) SSR story:** Investigate and build an SSR/DSD path (since `atomico@2.2.0` removed `./ssr` from core) plus zero-FOUC `:not(:defined)` CSS rules so Next.js, Remix, and Astro SSR pages render cleanly without layout shift.

### C. Responsive, Mobile & Touch Ergonomics
- [x] **App-shell responsiveness (`@container` / media):** Give `z-chassis`, `z-sidebar`, and `z-nav-menu` built-in narrow-viewport collapse/drawer modes so mobile navigation works out of the box.
- [x] **Responsive overlays & toolbars:** Add a mobile bottom-drawer adaptation mode for `z-dialog` and automatic overflow menu collapse for `z-toolbar`.
- [x] **Coarse-pointer touch targets via `::after` inset expansion (WCAG 2.2):** Add `@media (pointer: coarse)` invisible `::after { inset: -6px }` hit-area expansion on `xs`/`sm` buttons, close buttons, checkboxes, switches, and steppers so dense desktop layouts stay razor-tight while touchscreens hit accessible tap sizes.

---

## Phase 3 — Composable Workhorses, Missing Core Elements & "Last 10%" Polish

### A. Fixing the JS-Only Data Trap & SPA Routing Blind Spot
- [x] **Composable `z-table` v2 / `z-data-grid`:** Support declarative `<z-table-head>`, `<z-table-row>`, `<z-table-cell>` and custom slotted/rendered cells (badges, avatars, action menus, links), plus column sorting (`aria-sort`), row selection, sticky headers, loading skeleton rows, expandable rows, and column visibility.
- [x] **Declarative `<z-option>` & `<z-option-group>`:** Add declarative child elements + custom option rendering (icons, avatars, descriptions, shortcuts) to `z-select` and `z-combobox` while keeping `.options` array support.
- [x] **Declarative items & SPA router `<Link>` composition:** Add declarative child items / link-slot support to `z-sidebar`, `z-breadcrumbs`, `z-nav-menu` (replacing `[data-nav-item]`), and `z-tree`, so plain HTML, SSR, and SPA routers (`react-router`, `next/link`, `vue-router`, `wouter`) work seamlessly without full page reloads.

### B. New Core Elements
- [x] **`z-icon` + `registerIconLibrary()` registry:** Zero bundled icons by default; plug in Lucide, Phosphor, Tabler, Heroicons, or custom 16px SVGs with unified size & `--icon-stroke-width` tokens; eliminate every raw `innerHTML` icon string across `z-sidebar`, `z-menu`, etc.
- [x] **`z-time-input` & `z-datetime-input`:** Form-associated time & date-time pickers (12h/24h, step/min/max, timezone-ready) matching `z-date-input`.
- [x] **`z-menubar`:** Desktop/app-grade horizontal menu bar (`File / Edit / View`) with roving focus and nested menus.
- [x] **`z-aspect-ratio`:** Clean aspect-ratio media frame primitive.
- [x] **`z-banner`:** Full-width sticky announcement / status / cookie bar.
- [x] **`z-visually-hidden`:** Standard accessible screen-reader-only utility element.

### C. "Last 10%" Production Upgrades to Existing Elements
- [x] **`z-input`:** Password visibility toggle (`can-reveal` on `type="password"`), clear button (`can-clear`), and optional `maxlength` character counter.
- [x] **`z-select` & `z-combobox`:** Multi-select (`is-multiple`) with removable chips, `can-clear`, async/remote search (`search` event, `is-loading`, `filter="none"`), and creatable options.
- [x] **`z-toaster`:** Action buttons (`action: { label, onClick }`), `toaster.promise(promise, { loading, success, error })`, `maxVisible` cap, and touch swipe-to-dismiss.
- [x] **`z-tooltip`:** Rich content slot (supporting `<z-kbd>` shortcuts), WCAG 1.4.13 hoverable persistence, and shared warm-up/skip-delay group across adjacent triggers. _Superseded on 2026-12-31 by Rule 34: hoverable is now the `is-hoverable` opt-in._
- [x] **`z-dialog`, `z-sheet`, `z-alert-dialog`:** `size="sm | md | lg | xl | full"` presets, sticky header/footer scroll dividers, and `is-loading` async confirm state on `z-alert-dialog`.
- [x] **`z-menu`:** Nested cascading submenus + controlled `is-open` prop.
- [x] **`z-tabs`:** Visual kinds (`underline | pill | enclosed`), vertical orientation (`is-vertical`), and scrollable overflow arrows.
- [x] **`z-command`:** Fuzzy scoring + match highlighting, nested sub-pages (drill-down), async search (`is-loading` + `search`), and opt-in `⌘K`/`Ctrl+K` shortcut helper.
- [x] **`z-date-input`:** Range presets ("Today", "Last 7 days", "Last 30 days", "This month") in calendar popover.
- [x] **`z-number-input`:** Optional drag-to-scrub interaction (with `Shift` fine precision) for studio/editor UIs.
- [x] **`z-dropzone`:** Multi-file item list with thumbnails, per-file remove, and upload progress (integrating `z-file-attachment` / `z-attachment-chip`).

---

## Phase 4 — Differentiators, Showcase Launch & Ecosystem Moat (V2 / V3)

- [x] **Promote high-value held-back elements to Core** (audited against `architecture.md`, production-grade DX & feature depth):
  - `z-resizable-panels`, `z-panel`, `z-panel-handle`
  - `z-virtual-list`
  - `z-chart`
  - `z-file-attachment`, `z-attachment-chip`
- [x] **Showcase Homepage at `/`:** Replace the `/docs` redirect in [`site/src/App.tsx`](../site/src/App.tsx#L9-L19) with a high-craft interactive showcase proving taste and versatility in 3 seconds — live switchable mini-apps (SaaS Dashboard, Dense Creative/Audio Editor, AI Workspace, Marketing/Auth) wired directly to the live Theme & Density bar.
- [x] **`llms.txt` & AI-Agent Composition Guide:** Auto-generate `llms.txt` and `llms-full.txt` from `custom-elements.json` + `architecture.md` + block recipes so AI coding assistants (Cursor, Antigravity, Claude Code, Copilot) generate accurate, idiomatic Zest code on the first try.

---

## Phase 5 — Massive Blocks Catalog & Visual Blocks Gallery (`/blocks`)

Full competitive breakdown, `/blocks` gallery architecture, 10-domain catalog (~445 target blocks from 60 today), and quality bar live in [`docs/blocks-roadmap.md`](./blocks-roadmap.md).

- [x] **5A. Gallery Infrastructure & Re-architecture:** Replace eager demo globbing in `site/src/docs/demos/registry.ts` with lazy per-category chunks + `IntersectionObserver`, ship standalone full-width `/blocks` shell (3-tier Domain → Category → Variants + `/blocks/preview/:id` iframe route), add live Theme/Density/Framework toolbar + responsive viewport switcher + element-tag filtering, migrate existing 60 blocks to cleaned-up taxonomy, and scale `scripts/check-docs.mjs` + `scripts/build-llms.mjs`.
- [ ] **5B. High-Demand Core Expansion (~100–130 blocks):** Marketing essentials (Heroes, Features/Bento, Pricing, CTAs, Testimonials, Footers), Navbars & App Shells, Auth & Onboarding, Dashboards/Charts, and core Data Tables.
- [ ] **5C. SaaS Depth & Ecommerce (~120–150 blocks):** Full Ecommerce & Storefront suite, Settings/Billing/Security, CRUD/File Managers, Productivity/Calendars/Scheduling, and Dense Studio Inspector panels.
- [ ] **5D. AI/Chat, Content/Docs & Full Page Templates (~100+ blocks):** AI & Chat suite, Blog/Case Studies/Docs/System Status pages, and cohesive multi-section full-page templates.

---

## Post-Roadmap / Unscheduled Exploration (Needs Design & Brainstorming)

> [!NOTE]
> These optional domain packs are intentionally unscheduled until their scope, architecture, and interaction models are thoroughly brainstormed and designed.

- **Optional Domain Packs (TBD):**
  - **`@tasteee/zest/ai`:** AI workspace & chat primitives (`z-chat-shell`, `z-message-list`, `z-message-bubble`, `z-composer`, `z-streaming-text`, `z-thinking`, `z-tool-call`, `z-citation`, `z-sources`, `z-suggestion-chips`, `z-model-picker`, etc.).
  - **`@tasteee/zest/editor`:** Rich-text & canvas editor primitives (`z-slash-menu`, `z-mention-popover`, `z-bubble-menu`, `z-format-toolbar`, `z-selection-toolbar`, `z-comment-thread-panel`, `z-drag-handle`, `z-status-bar`, etc.).
