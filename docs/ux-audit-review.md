# Zest Design System — Deep UX, Architecture & Competitive Review

> [!NOTE]
> **Audit basis:** Full review of `docs/architecture.md`, `docs/v2-architecture-audit.md`, `SUPPORT.md`, `src/tokens.css`, `src/shared/*`, `custom-elements.json` (119 public elements), 156 component files (33.3k LOC), 53 held-back elements, `dist/react.d.ts`, `scripts/*`, `experiments/studio-vst`, and the docs site (`site/src/`).

---

## Executive Verdict

**Zest is already in the top 5% of independent design systems in architectural thinking and craft.** Very few open-source libraries have anything approaching the discipline of [architecture.md](../docs/architecture.md) (single source of truth, `ElementInternals` native form participation, cross-shadow accessibility, OKLCH/OKLAB tint rules, `reportMisuse` failing CI, `data-density="compact"` + `data-zest-scope` token re-derivation, `forced-colors` support, and 60 composed UI blocks).

**Yet today, most developers evaluating Zest against Shadcn/ui, MUI, Radix/Base UI, or Shoelace/Web Awesome will bounce within 5 minutes.** Not because the craft isn't there — it is — but because of **five structural adoption blockers**:

1. **Chrome/Edge-only browser policy** (hard-blocking Safari and Firefox in [SUPPORT.md](../SUPPORT.md#L7-L14)).
2. **The Shadow DOM customization wall** (only **12 of 119** public elements expose `::part()` CSS parts or documented `--z-*` tokens, and there is no Tailwind bridge or theme preset ecosystem).
3. **The "JS-only data trap"** in workhorse components (`z-table`, `z-select`, `z-combobox`, `z-sidebar`, `z-breadcrumbs`, `z-tree`) that prevents declarative HTML/SSR usage and rich slot composition (you cannot even put a `<z-badge>` or action button in a `z-table` cell).
4. **React / TypeScript / SSR friction** (49 `unknown` prop/event types in [react.d.ts](../dist/react.d.ts), no framework wrappers even though Zest's own docs site had to write [controls.tsx](../site/src/zest/controls.tsx#L3-L5), broken SSR hydration for props/events).
5. **Desktop/editor bias over responsive & mobile ergonomics** (0 components use `@container` queries; all 9 component `@media` queries are `prefers-reduced-motion` only).

**The biggest strategic opportunity:** Don't try to out-Shadcn Shadcn on generic React + Tailwind marketing forms. Look at what is already in your repo — `data-density="compact"`, `z-chassis`, `z-color-panel`, `z-image-cropper`, `z-terminal`, `z-code-block`, `z-markdown`, [experiments/studio-vst](../experiments/studio-vst/README.md), and the 53 held-back AI/chat/editor/canvas/split-pane elements in [held-back.mjs](../scripts/held-back.mjs#L5-L59). **Zest's unfair moat is being the definitive, framework-agnostic design system for *serious web applications* — dense workspaces, creative/studio tools, developer tools, and AI interfaces — that scales effortlessly from a clean SaaS form to a pro DAW/IDE.**

---

## 1. What Is Already World-Class (Protect These!)

Before fixing anything, keep the soul of what makes Zest special:

- **Invariant-driven architecture ([architecture.md](../docs/architecture.md)):** "A field composes. A control operates. A group organizes. A form orchestrates." This clarity prevents the prop-soup rot that plagues MUI and Ant Design.
- **Native platform leverage:** Real `ElementInternals` across 22 form controls ([form-control.ts](../src/shared/form-control.ts)), native Popover API + `<dialog>.showModal()` top-layer stacking ([overlay.ts](../src/shared/overlay.ts), [modal.ts](../src/shared/modal.ts)), and a zero-specificity `:where()` token architecture ([tokens.css](../src/tokens.css#L103)).
- **Color science & optical craft:** Measured WCAG contrast in OKLCH, Rule 24 (`oklab` vs `oklch` tint mixing to prevent hue drift), cap-height optical centering (`text-box: trim-both cap alphabetic`), `forced-colors` Windows High Contrast support ([interaction-styles.ts](../src/shared/interaction-styles.ts#L27-L77)), and cohesive asymmetric enter/exit motion tokens.
- **Micro-interaction polish:** `z-toaster`'s SVG countdown ring + smooth `grid-template-rows` exit collapse + visibility-change pause ([z-toaster.tsx](../src/components/z-toaster.tsx#L215-L235)), `z-date-input`'s live typing mask and non-crossing range bounds ([z-date-input.tsx](../src/components/z-date-input.tsx#L108-L121)), and `z-select`'s cascading nested submenus.
- **Docs DX foundations:** The multi-framework code switcher (HTML / React / Vue / Svelte / Solid), 60 composed UI blocks, `setLocale()` i18n, and `check:docs` CI gate that fails on any runtime warning.

---

## 2. The Five Existential Adoption Blockers

### Blocker 1: Browser Support Excludes Safari & Firefox

> [!CAUTION]
> In [SUPPORT.md](../SUPPORT.md#L7-L14): *"Not supported: Firefox and Safari... Bug reports that only reproduce there are closed."* For almost any team shipping a public web app, SaaS product, or mobile-accessible site, this is an instant disqualifier — Safari represents every iOS device and a large share of macOS users.

**The irony:** Nearly every platform primitive Zest depends on is **already Baseline across Chrome, Safari, and Firefox**:

| Platform feature | Chrome / Edge | Safari | Firefox |
| --- | :---: | :---: | :---: |
| `ElementInternals` (FACE) | 77 | 16.4 | 98 |
| `adoptedStyleSheets` | 73 | 16.4 | 101 |
| `color-mix(in oklch)` & Relative Color Syntax | 119 | 16.4 | 128 |
| Popover API (`showPopover()`) | 114 | 17.0 | 125 |
| `:state()` custom states | 125 | 17.4 | 126 |
| `@starting-style` | 117 | 17.5 | 129 |

You are already writing Firefox scrollbar fallbacks ([document.css](../src/document.css#L30-L37)) and `-moz-range-*` rules ([z-slider.tsx](../src/components/z-slider.tsx#L129-L138)). Adding Playwright WebKit + Firefox to CI and fixing the remaining edge cases (mainly Safari `delegatesFocus`, `text-box` fallback, and `<dialog>` / Popover quirks) removes the #1 reason teams say no before even trying a component.

---

### Blocker 2: The Shadow DOM Styling Wall (Why Shadcn Wins Customization)

Shadcn's breakout insight wasn't Tailwind — it was **zero-ceiling adaptability**. When a product designer asks for a tighter card padding, a glassy modal surface, pill tabs, or a custom table row height, developers need an escape hatch that doesn't feel like fighting the library.

**Where Zest falls short right now:**
- **Only 12 of 119 public elements** expose `::part()` in `custom-elements.json` (15 of 156 source files). None of `z-button`, `z-input`, `z-select`, `z-dialog`, `z-card`, `z-table`, `z-tabs`, `z-popover`, `z-menu`, `z-field`, `z-sidebar`, or `z-toaster` expose a single `part`.
- **Only 12 of 119 public elements** document `--z-*` CSS custom properties in CEM (59 files use internal `--z-*` variables, most of them undocumented).
- **One fixed visual personality:** Zest's default look (flat, transparent-fill controls, 1px hairline borders, green-tinted dark neutral hue `146.4`, monochrome primary accent, Google Sans) is cohesive and tasteful — *for one brand*. Yet [experiments/studio-vst](../experiments/studio-vst/README.md) proves that even your own apps immediately need different material/surface styles (raised touch controls, inset wells, panel seams).
- **No Tailwind CSS bridge:** Most modern frontend teams style their page layouts with Tailwind v4. There is no `@tasteee/zest/tailwind.css` mapping Zest's semantic roles (`--surface-default`, `--text-secondary`, `--border-default`, `--accent-primary`) to Tailwind `@theme` utilities.

**How to fix it and make Zest deeply adaptable:**
1. **Universal `::part()` contract on 100% of public elements** with a consistent vocabulary (`base`, `control`, `trigger`, `panel`, `header`, `title`, `description`, `body`, `footer`, `label`, `icon`, `option`, `row`, `cell`, `close`), plus an Anatomy diagram on every docs page.
2. **Surface/Material & Control Style dials:** Add a clean surface treatment axis (e.g. `filled` / `subtle` input and card variants alongside `outline` and `ghost`, plus optional elevation presets) so brands that aren't ultra-flat can still adopt Zest.
3. **Interactive Theme Studio & Presets:** Ship 5–6 curated, production-ready theme presets (e.g., *Ink* default, *Studio/Hardware* from your Contour experiment, *Paper/Editorial*, *Corporate Neutral*, *High-Contrast*, *Soft/Elevated*) plus a live Theme Configurator on the docs site that lets developers tweak neutral hue/chroma, accent palette, radius, density, and font stack — and copy a 20-line `theme.css` + optional Tailwind `@theme` block.

---

### Blocker 3: The "JS-Only Data Trap" & Non-Composable Workhorse Components

Your intro promises: *"content goes in slots (or declarative child elements)"* ([Introduction.tsx](../site/src/docs/setup/Introduction.tsx#L74-L75)). `z-menu`, `z-tabs`, and `z-command` already nail this hybrid pattern (supporting both declarative children *and* a JS array). **Several of your most critical workhorse components do not:**

| Element | Current limitation | Why it blocks real apps |
| --- | --- | --- |
| [`z-table`](../src/components/z-table.tsx#L146-L150) | Renders `String(row[col.key] ?? '')` only. No slots, no custom renderers, no sort, no selection, no sticky header. | **Dealbreaker for SaaS/dashboards.** You cannot put a `<z-badge>`, `<z-avatar>`, `<z-link>`, checkbox, or row-actions `<z-menu>` inside a table cell. |
| [`z-select`](../src/components/z-select.tsx#L302) | JS `options` array only; renders plain `<span>{opt.label}</span>`. Single-select only; not clearable. | Impossible to use in plain HTML/SSR/HTMX without JS; cannot show icons, avatars, color swatches, or descriptions in options. |
| [`z-combobox`](../src/components/z-combobox.tsx#L241) | JS `options` array only; hardcoded local substring filter; no `search` event, no `is-loading`, no multi-select, no creatable option. | Cannot power server-backed / async search (users, tags, cities, products) — the #1 use case for a combobox. |
| [`z-sidebar`](../src/components/z-sidebar.tsx#L370) | JS `items` array only; injects icons via raw `innerHTML={link.icon}`. | XSS vector on untrusted strings; breaks custom row markup (e.g., workspace switcher, hover actions, status dots, framework `<Link>` routers!). |
| [`z-breadcrumbs`](../src/components/z-breadcrumbs.tsx#L106) | JS `items` array only; no `<nav>` landmark; no framework router link slot. | Forces JS boilerplate for static navigation trails and breaks client-side router `<Link>` composition. |
| [`z-tree`](../src/components/z-tree.tsx#L291) | JS `items` array only; plain string `icon`; no lazy-loading state or trailing node actions. | Can't build real file explorers / layer panels with rename, visibility eye toggle, or lock icons per row. |
| [`z-nav-menu`](../src/components/z-nav-menu.tsx#L147-L169) | Uses an ad-hoc `[data-nav-item]` HTML attribute pattern instead of `<z-nav-menu-item>`. | Inconsistent with `z-menu-item`, `z-tab`, `z-command-item`; lacks Popover API and keyboard navigation. |

> [!IMPORTANT]
> **The routing blind spot:** In SPAs (React Router, Next.js `<Link>`, TanStack Router, Vue Router, SvelteKit), developers *cannot* pass plain `href` strings into `z-sidebar`, `z-breadcrumbs`, or `z-nav-menu` without triggering full page reloads unless they either slot their framework's `<Link>` or intercept navigation cleanly. Composable child elements (`<z-option>`, `<z-table-row>`, `<z-table-cell>`, `<z-sidebar-item>`, `<z-breadcrumb-item>`) solve plain HTML, SSR, *and* SPA router composition in one stroke.

---

### Blocker 4: React, TypeScript & SSR Developer Experience

Even though Zest is framework-agnostic, **React + TypeScript + SSR (Next.js / Remix / Astro) is where 65–75% of the market lives** — and where Shadcn and MUI set the bar.

**Concrete gaps found in the codebase:**
1. **49 `unknown` props and events in [dist/react.d.ts](../dist/react.d.ts):** Because [build-jsx-types.mjs](../scripts/build-jsx-types.mjs#L24-L46) only whitelists capitalized `'Array'` and primitive names while `custom-elements.json` emits lowercase `'array'` and local type aliases (`RowT`, `TreeNode`), every rich prop silently collapses to `unknown`:
   - `z-select`: `options?: unknown` ([react.d.ts](../dist/react.d.ts#L962))
   - `z-sidebar`: `items?: unknown` ([react.d.ts](../dist/react.d.ts#L990))
   - `z-table`: `columns?: unknown`, `rows?: unknown`, `onrowclick?: (event: CustomEvent<unknown>) => void` ([react.d.ts](../dist/react.d.ts#L1135-L1141))
   - `z-tabs`: `tabs?: unknown` ([react.d.ts](../dist/react.d.ts#L1146))
2. **Zest's own docs site proves raw custom elements are painful in React:** Both [DocsLayout.tsx](../site/src/docs/DocsLayout.tsx#L92-L100) (`useElementEvent`) and [site/src/zest/controls.tsx](../site/src/zest/controls.tsx#L3-L5) had to hand-roll React wrapper components and ref-based event listeners to work comfortably! If Zest's own author needed React wrappers, external React developers definitely will.
3. **SSR Hydration drops props and events:** [SUPPORT.md](../SUPPORT.md#L42) warns that during React hydration, neither properties nor `on*` event listeners attach to custom elements, AND there is no Declarative Shadow DOM (DSD) SSR story — causing Flash of Unstyled Content (FOUC) and Cumulative Layout Shift (CLS) on SSR pages.
4. **Docs `tsconfig.json` footgun:** [TypeScriptSetup.tsx](../site/src/docs/setup/TypeScriptSetup.tsx#L38-L46) recommends adding `"types": ["@tasteee/zest/react"]` to `tsconfig.json`. In TypeScript, explicitly setting `compilerOptions.types` **turns off** automatic loading of all other `@types/*` packages (`@types/node`, `@types/react-dom`, etc.) and breaks real projects.
5. **Monolithic default import messaging:** [Installation.tsx](../site/src/docs/setup/Installation.tsx#L19-L21) leads with `import '@tasteee/zest'` (pulling in all 119 elements including `marked`, `lowlight`, `highlight.js`, `z-color-panel`, `z-image-cropper`, `z-terminal`) without highlighting the per-element subpath imports (`@tasteee/zest/z-button`) you already built! And no Vue/Svelte IDE template typings (`@tasteee/zest/vue`, `@tasteee/zest/svelte`) ship yet.

**How to fix it:**
- Auto-generate a thin, first-party **`@tasteee/zest/react` component wrapper export** (like `@lit/react` / Shoelace React wrappers) directly from your CEM build script: `<ZButton>`, `<ZSelect>`, `<ZTable>`, etc., giving React 18 **and** 19 users idiomatic `onChange`/`onSelect`, hydration safety, real exported TypeScript interfaces (`TableColumnT`, `SelectOptionT`, `SidebarItemT`), and full autocomplete — while keeping `<z-button>` native custom elements as the zero-framework core.
- Fix [build-jsx-types.mjs](../scripts/build-jsx-types.mjs) so zero props or events collapse to `unknown`, and ship generated Vue (Volar) and Svelte type declarations too.
- Document tree-shaken subpath imports (`@tasteee/zest/z-button`) prominently alongside bundle-size budgets.

---

### Blocker 5: Responsive, Mobile & Touch Ergonomics

Across all **156 component files**, `@media` appears in only 9 files — and **all 9 are `prefers-reduced-motion`**. Zero components use `@container` queries or `@media (pointer: coarse)`.

- **App-shell responsiveness:** `z-chassis`, `z-sidebar`, and `z-nav-menu` have no built-in mobile collapse / drawer adaptation. On a 375px phone, developers have to wire up their own media queries and duplicate navigation into a `z-sheet`.
- **Touch targets (WCAG 2.2):** `xs` (28px) and `sm` (32px) buttons, dialog/toast/alert close buttons (24–28px), and checkboxes/switches have tight hit boxes with no `@media (pointer: coarse)` hit-area expansion (`::after` inset expansion).
- **Responsive overlays & toolbars:** A responsive `z-dialog` option (modal on desktop → bottom `z-drawer` on mobile) and an overflow-collapsing `z-toolbar` are the kind of details that make developers fall in love with a design system.

---

## 3. Missing Elements & Missing Capabilities

### A. High-Impact Missing Elements

| Missing element | Priority | Why developers expect it |
| --- | :---: | --- |
| **`z-icon` + Icon Library Registry** | **P0** | Eliminates `innerHTML` icon strings in `z-sidebar`/`z-menu`, solves the 16px vs 24px / stroke-width mismatch you hit in [tightening-to-the-maddie-design.md](../docs/proposals/tightening-to-the-maddie-design.md#L16), and lets users plug in Lucide, Phosphor, Tabler, or custom SVGs via `registerIconLibrary()` with zero bundled weight. |
| **Composable `z-table` v2 / `z-data-grid`** | **P0** | Declarative `<z-table-head>`, `<z-table-row>`, `<z-table-cell>`, custom cell content, sorting (`aria-sort`), row selection, sticky headers, loading skeleton rows, expandable rows, and column visibility. |
| **Declarative `<z-option>` / `<z-option-group>`** | **P0** | Brings `z-select` and `z-combobox` in line with `z-menu-item` and `z-tab`, enabling plain-HTML/SSR usage and custom option rendering (icons, avatars, descriptions). |
| **`z-time-input` & `z-datetime-input`** | **P1** | Essential companion to `z-date-input` and `z-calendar` for scheduling, booking, logs, and analytics forms. |
| **`z-menubar`** | **P1** | Top-level application menu bar (`File / Edit / View / Help`) with roving focus and submenus — crucial for desktop-class web apps, Electron/Tauri apps, and studios. |
| **`z-aspect-ratio`** | **P2** | Clean media container for cards, embeds, videos, and thumbnails without hand-writing aspect wrappers. |
| **`z-banner`** | **P2** | Full-bleed sticky announcement / offline / maintenance / cookie bar (distinct from inline `z-alert` and prose `z-callout`). |
| **`z-visually-hidden`** | **P2** | Standard accessibility utility primitive so consumers don't reinvent `.sr-only`. |

### B. The Goldmine Already Sitting in `scripts/held-back.mjs`

You already built **53 components** that are currently hidden behind [held-back.mjs](../scripts/held-back.mjs#L5-L59). Several of these are *major* competitive differentiators:

1. **Promote to Core soon (after architecture audit):**
   - `z-resizable-panels` / `z-panel` / `z-panel-handle` (split-pane workspaces — huge Shadcn draw)
   - `z-virtual-list` (scales `z-table`, `z-tree`, `z-select`, and feeds to 10k+ rows)
   - `z-chart` (your `--chart-1..5` tokens are already in [tokens.css](../src/tokens.css#L378-L383)!)
   - `z-file-attachment` / `z-attachment-chip` (completes `z-dropzone`'s missing multi-file list & progress UX)
2. **Ship as Official Opt-In Domain Packs (your unfair moat!):**
   - **`@tasteee/zest/ai`:** `z-chat-shell`, `z-message-list`, `z-message-bubble`, `z-composer`, `z-streaming-text`, `z-thinking`, `z-tool-call`, `z-citation`, `z-sources`, `z-suggestion-chips`, `z-model-picker`. *There is no clean, framework-agnostic web-component AI UI kit on the market today.*
   - **`@tasteee/zest/editor`:** `z-slash-menu`, `z-mention-popover`, `z-bubble-menu`, `z-format-toolbar`, `z-selection-toolbar`, `z-comment-thread-panel`, `z-drag-handle`, `z-status-bar`.

### C. Missing Capabilities in Existing Elements (The "Last 10%" of Production UX)

- **`z-input`:** Password reveal toggle (`can-reveal` on `type="password"`), clear button (`can-clear`), and optional `maxlength` character counter.
- **`z-select` & `z-combobox`:** Multi-select (`is-multiple`), `can-clear`, async/remote search (`search` event + `is-loading` + `filter="none"`), and creatable options.
- **`z-toaster`:** Action buttons (`action: { label, onClick }` for "Undo" / "Retry"), `toaster.promise(p, { loading, success, error })`, `maxVisible` stack cap, and touch swipe-to-dismiss ([z-toaster.tsx](../src/components/z-toaster.tsx#L34-L41)).
- **`z-tooltip`:** Rich content slot (so tooltips can hold `<z-kbd>⌘S</z-kbd>` shortcuts!), WCAG 1.4.13 hoverable persistence, and a shared warm-up/skip-delay group so sweeping across a toolbar feels crisp ([z-tooltip.tsx](../src/components/z-tooltip.tsx#L178-L181)).
- **`z-dialog` & `z-sheet`:** Built-in `size="sm | md | lg | xl | full"` prop (instead of undocumented CSS vars), plus `is-loading` confirm state on `z-alert-dialog` for async destructive actions.
- **`z-menu`:** Nested cascading submenus (you already built the engine in `z-select`!) and `is-open` controlled prop.
- **`z-tabs`:** Visual kinds (`underline` | `pill` | `enclosed`), vertical orientation (`is-vertical`), and overflow scroll arrows.
- **`z-command`:** Fuzzy scoring + match highlighting, nested sub-pages (Raycast/cmdk style), async search (`is-loading` + `search` event), and optional global `⌘K`/`Ctrl+K` binding.
- **`z-date-input`:** Range presets ("Today", "Last 7 days", "Last 30 days", "This month") in the calendar popover.
- **`z-number-input`:** Optional drag-to-scrub (with `Shift` fine-step) for studio/creative/canvas UIs.
- **`z-dropzone`:** Form association (`defineFormElement` + `FormData`), per-file preview/progress list, and localized validation errors.

---

## 4. Architectural Tensions, Overlaps & V2 Gaps

You already have an honest work list in [v2-architecture-audit.md](../docs/v2-architecture-audit.md) — **landing V2 cleanly (including `:state(invalid)` / `:state(user-invalid)`, `field-link`, `group-context`, and the unified `start`/`end`/`center`/`below`/`value` slot vocabulary) should happen before any public push.** Beyond what is already in your audit, four deeper design tensions need your attention:

### 1. Component Identity Overlaps (Trim Cognitive Load)
- **The "Chip" 3-way split:**
  - [`z-badge.tsx`](../src/components/z-badge.tsx#L13-L18) still carries `is-selectable`, `is-selected`, `is-removable`, `select`, and `remove`, directly contradicting [`z-chip.tsx`](../src/components/z-chip.tsx#L17) (*"For a read-only label, use `z-badge`. A chip is always an input."*).
  - Meanwhile, [`z-button.tsx`](../src/components/z-button.tsx#L94-L125) added `kind="chip"` with a hardcoded dropdown chevron and a `leading-icon` slot that only renders for `kind="chip"`!
  - **Recommendation:** Make `z-badge` strictly presentational (remove all interactivity). Keep `z-chip` as the selectable/removable filter/tag control. Replace `z-button kind="chip"`'s special-cased chevron/slot with universal `start`/`end` slots on `z-button` and a clean `kind="subtle"` or `compact` trigger styling.
- **`z-alert` vs `z-callout`:** Very similar visual anatomy; additionally, `README.md` categorizes `z-alert` under **Overlays** even though [z-alert.tsx](../src/components/z-alert.tsx#L8) explicitly says it is *"an inline, in-flow status banner (not a floating overlay)"*. Move `z-alert` to Feedback/Data Display and sharpen the guidance on when to pick `z-alert` vs `z-callout` vs `z-toaster`.
- **12+ layout custom elements & the `z-box` spacing footgun:** In [box-schema.ts](../src/shared/box-schema.ts#L11-L21), numeric `gap="5"` maps to `--space-6` (24px), `gap="7"` maps to `--space-12` (48px), and `gap="8"` maps to `--space-16` (64px) — silently diverging from `--space-5`, `--space-7`, `--space-8` in [tokens.css](../src/tokens.css#L326-L329)! Either align numeric values 1:1 with `--space-N` or standardize on semantic tokens (`xs | sm | md | lg | xl`) everywhere.

### 2. Two Edge Cases to Watch in Rule 18 (Single Validity Model)
Rule 18 (`custom-validity` as the single error source, no `is-invalid` flag) is architecturally pure — **make sure you solve two real-world UX scenarios before locking it in:**
1. **SPA/AJAX form submission:** Most React/Vue apps submit via `fetch()`, not native `form.requestSubmit()`. When the server returns `{ email: "Already taken" }` and the developer sets `custom-validity="Already taken"` on an untouched field, **a non-empty `custom-validity` should immediately enter `:state(user-invalid)`** (or provide an explicit form-level trigger), otherwise server errors won't visibly appear!
2. **Actionable/rich validation messages:** Plain-text `validationMessage` cannot contain links (*"Email already registered — Sign in"*). Decide explicitly how Zest handles rich error presentation without reintroducing a second source of truth.

### 3. Cross-Element Dependency Leakage on Subpath Imports
- [`z-alert-dialog.tsx`](../src/components/z-alert-dialog.tsx#L73-L79) renders `<z-button>` inside its shadow DOM without importing `./z-button` (and several held-back chat elements render `<z-avatar>`, `<z-relative-time>`, `<z-markdown>`, `<z-code-block>` without importing them). Anyone using tree-shaken subpath imports (`@tasteee/zest/z-alert-dialog`) will get un-upgraded `<z-button>` tags unless internal dependencies are imported explicitly and verified in CI.

### 4. First-Impression & Positioning Gap on the Docs Site
- [site/src/App.tsx](../site/src/App.tsx#L9-L19) redirects `/` straight to `/docs/guide/introduction`. There is no showcase homepage!
- Compare that to Shadcn, Radix, or Base UI: their landing pages immediately prove *taste and versatility* in 3 seconds with interactive, full-screen real-app showcases (Dashboard, Settings, AI Workspace, Studio/Audio Editor) and a live Theme / Density / Radius / Accent bar right at the top. Your **60 blocks** and **Contour VST studio experiment** are hidden behind text links instead of selling Zest on frame one!

---

## 5. Specific Bugs, Accessibility & Polish Issues Found in the Audit

Every item below was verified directly in source files:

| Severity | File | Issue |
| :---: | --- | --- |
| **High (A11y)** | [`z-command.tsx`](../src/components/z-command.tsx#L314-L324) | Search `<input>` lacks `role="combobox"`, `aria-controls`, `aria-expanded`, and `aria-activedescendant` — screen readers don't announce active command results as users arrow through them. |
| **High (A11y)** | [`z-sheet.tsx`](../src/components/z-sheet.tsx#L125-L132), [`z-drawer.tsx`](../src/components/z-drawer.tsx#L154-L161), [`z-alert-dialog.tsx`](../src/components/z-alert-dialog.tsx#L56-L66) | Missing `trapTab` keyboard focus-wrap (only `z-dialog` implements it), allowing Tab to escape modal dialogs into browser chrome. |
| **High (A11y)** | [`z-nav-menu.tsx`](../src/components/z-nav-menu.tsx#L98-L112) | Uses `position: absolute` (clips inside `overflow: hidden` headers) instead of top-layer Popover API, and has **no keyboard arrow navigation** (←/→/↓/↑/Home/End). |
| **High (A11y)** | [`z-tooltip.tsx`](../src/components/z-tooltip.tsx#L40) | `pointer-events: none` + closing immediately on trigger `pointerleave` fails **WCAG 1.4.13 (Hoverable)**. Also, toned tooltips tint `.surface` ([lines 98–106](../src/components/z-tooltip.tsx#L98-L106)) while `.arrow` stays `--surface-inverse`. |
| **High (Bug)** | [`z-dialog.tsx`](../src/components/z-dialog.tsx#L82), [`z-sheet.tsx`](../src/components/z-sheet.tsx#L131), [`z-drawer.tsx`](../src/components/z-drawer.tsx#L160) | `is-static` blocks backdrop clicks, but `oncancel` still calls `interceptCancel(e, close)` unconditionally — pressing `Escape` still dismisses a `is-static` modal. |
| **High (Bug)** | [`z-pagination.tsx`](../src/components/z-pagination.tsx#L153-L180) | `<button>` elements omit `type="button"` — clicking a page number inside a `<form>` submits the form. Also hardcodes `height: 2.25rem` instead of `--control-height-*` (Rule 22). |
| **High (Bug)** | [`z-tree.tsx`](../src/components/z-tree.tsx#L272-L276) | Three bugs: `onclick` passes `false` instead of `e.metaKey \|\| e.ctrlKey` (breaks mouse multi-select); `doesShowGuides` prop ([line 305](../src/components/z-tree.tsx#L305)) is declared but never rendered/styled; `paddingLeft` breaks RTL; `role="tree"` lacks `aria-label`. |
| **Medium (Security/DX)** | [`z-sidebar.tsx`](../src/components/z-sidebar.tsx#L370), [`z-menu.tsx`](../src/components/z-menu.tsx#L370) | Icons in `items` arrays are injected with raw `innerHTML`. Replace with `<z-icon>` or safe SVG/slot rendering. |
| **Medium (Bug)** | [`z-toaster.tsx`](../src/components/z-toaster.tsx#L271) | `.toast:not(.is-primary)` doesn't match `ToastToneT` (which uses `'neutral'`, not `'primary'`), so neutral toasts run the gradient rule with an unset `--toast-accent`. |
| **Medium (Bug)** | [`z-avatar.tsx`](../src/components/z-avatar.tsx#L123-L131) | `failed` image state never resets when `props.src` changes to a new valid URL; `.status` uses physical `right: 0` (breaks RTL). |
| **Medium (A11y)** | [`z-date-input.tsx`](../src/components/z-date-input.tsx#L488) | Calendar trigger button has `tabindex="-1"`, making it unreachable via Tab (keyboard users must guess `Alt+ArrowDown`). |
| **Medium (A11y)** | [`z-breadcrumbs.tsx`](../src/components/z-breadcrumbs.tsx#L138-L147) | Missing `<nav aria-label="...">` landmark around `<ol>` (WAI-ARIA Breadcrumb pattern). |
| **Medium (Bug)** | [`z-popover.tsx`](../src/components/z-popover.tsx#L52) | Hardcoded partial `FOCUSABLE` tag list misses `z-date-input`, `z-slider`, `z-range`, `z-radio`, `z-chip`, `z-tag-input`, `z-input-otp`, `z-toggle-button`, `z-rating`, `z-link`. Use shared `getTabbables()`. |
| **Medium (Form/i18n)** | [`z-dropzone.tsx`](../src/components/z-dropzone.tsx#L133-L141) | Not form-associated (`defineElement` instead of `defineFormElement`), and rejection reason strings are hardcoded English instead of using `useLocale()`. |
| **Medium (RTL/Polish)** | [`z-link.tsx`](../src/components/z-link.tsx#L64-L76), [`z-slider.tsx`](../src/components/z-slider.tsx#L119-L125) | `z-link` underline transition is commented out and uses physical `left: 0` / `transform-origin: left`; `z-slider` track gradient uses physical `to right` (breaks RTL). |
| **Medium (Rule 24)** | 10 component files (`z-button`, `z-badge`, `z-alert`, `z-callout`, `z-avatar`, `z-tooltip`, etc.) | Still use `color-mix(in srgb, ...)` instead of `oklch` (against transparent) or `oklab` (against opaque neutrals). |
| **Medium (Docs drift)** | [`Patterns.tsx`](../site/src/docs/design-system/Patterns.tsx#L47-L63) | Still states *"It doesn't ship a form-field wrapper component; compose one from `z-box`"*, contradicting `z-field` and Rule 2. Also references stale `z-box isGrid` and `z-spacer grow`. |

---

## 6. How to Take Zest to the Next Level: 4-Phase Roadmap

```mermaid
flowchart LR
    P1["Phase 1: Foundation & Trust<br/>(V2 + Safari/Firefox + A11y Fixes)"]
    P2["Phase 2: Adaptability & DX<br/>(100% ::part + React Wrappers + Themes)"]
    P3["Phase 3: Workhorse Depth<br/>(Composable Table, Select, Icon, Combobox)"]
    P4["Phase 4: Unfair Moat<br/>(Showcase Home + Resizable/Charts + AI/Studio Packs)"]

    P1 --> P2 --> P3 --> P4
```

### Phase 1 — Foundation & Credibility ("Remove Every Dealbreaker")
- Finish the **V2 architecture pass** ([v2-architecture-audit.md](../docs/v2-architecture-audit.md)) + land the unified slot vocabulary (`start`/`end`/`center`/`below`/`value`) + resolve the `z-badge`/`z-chip`/`z-button kind="chip"` overlap.
- Turn on **Playwright Safari (WebKit) and Firefox** in CI, fix browser quirks, and update `SUPPORT.md` to full modern Baseline support (Chrome 125+ / Safari 17.5+ / Firefox 129+).
- Fix all High-severity bugs and accessibility defects in §5 (`z-command`, `z-sheet`/`z-drawer`/`z-alert-dialog` focus traps, `is-static` Escape handling, `z-nav-menu`, `z-tooltip`, `z-pagination`, `z-tree`, `z-alert-dialog` subpath import, and stale docs in `Patterns.tsx` & `TypeScriptSetup.tsx`).

### Phase 2 — Adaptability & First-Class DX ("Break the Shadow DOM & React Walls")
- Add a **systematic `::part()` contract + documented `--z-*` component tokens** to 100% of public elements.
- Auto-generate **typed React wrappers (`@tasteee/zest/react`)** + fix all 49 `unknown` types in `build-jsx-types.mjs` + generate Vue/Svelte IDE typings + publish a Tailwind v4 `@theme` token bridge (`@tasteee/zest/tailwind.css`).
- Build an **Interactive Theme & Density Studio** with 5–6 diverse visual presets (*Ink*, *Studio/Contour*, *Paper*, *Elevated*, *Compact Pro*) that exports ready-to-paste CSS tokens.
- Add `@container` / responsive mobile ergonomics to `z-chassis`, `z-sidebar`, `z-nav-menu`, and `@media (pointer: coarse)` touch targets.

### Phase 3 — Upgrade the Workhorses ("Win Real Production Apps")
- Build **`z-icon` + `registerIconLibrary()`** (zero bundled icons, 16px/24px grid + stroke-width token harmony, replacing every `innerHTML` icon hack).
- Rebuild **`z-table`** into a composable, sortable, selectable, slot-capable table (and promote **`z-virtual-list`** for large datasets).
- Add declarative **`<z-option>` / `<z-option-group>`**, custom option templates, `is-multiple`, `can-clear`, and async search to `z-select` & `z-combobox`.
- Ship **`z-time-input`**, `can-reveal` / `can-clear` on `z-input`, `action` + `toaster.promise()` on `z-toaster`, rich tooltip slots + warm-up delay on `z-tooltip`, and nested submenus on `z-menu`.

### Phase 4 — Lean Into Your Unfair Moat ("Why Zest Instead of Shadcn/MUI?")
- Build a **killer showcase landing page** at `/` featuring live, interactive, theme-switchable mini-apps (a SaaS dashboard, a compact creative/audio studio powered by Contour, and an AI workspace) instead of redirecting straight to a text intro.
- Promote **`z-resizable-panels`** and **`z-chart`** to core.
- Graduate your held-back **AI/Chat suite** (`@tasteee/zest/ai`) and **Rich-Editor/Canvas suite** (`@tasteee/zest/editor`) through the architecture rules and launch them as optional packs — positioning Zest as **"The web-standard UI system for dense workspaces, creative tools, and AI apps — anywhere the DOM runs."**
- Add **AI-agent / LLM discoverability**: publish `llms.txt` + a curated component-composition guide generated straight from your CEM + `architecture.md` rules so developers using AI coding assistants get zero-hallucination Zest code (this is a massive, underrated driver of Shadcn's dominance right now!).
