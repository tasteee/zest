# Design System Specification: Zest (`@tasteee/zest`)

## 1. Visual Theme & Atmosphere

Zest is an architectural, tactile, framework-agnostic Web Component design system (119+ elements, zero runtime dependencies) built on **restraint, precision, and one source of truth per responsibility**.

- **Default Identity ("Ink"):** Flat by default, zero resting drop shadows, quiet sage-tinted dark neutrals (`oklch` hue `146.4`, chroma `0.0137`), crisp `1px` hairline borders, and neutral monochrome chrome so the user's content—charts, media, code, status, and domain accents—supplies the color.
- **Tactile Materiality:** Hierarchy comes from measured tonal surface steps (`neutral-0` → `neutral-1` → `neutral-2`) and `1px` hairlines (`neutral-3` / `neutral-4`), never heavy drop shadows, neon glow blobs, or noisy glassmorphism.
- **Adaptable Structural Identity:** While **Ink** is flat and quiet by default, Zest exposes structural identity dials (`--control-surface`, `--control-border-width`, `--card-surface`, `--card-shadow`, `--focus-ring-offset`, `--icon-stroke-width`, `--base-radius`, `--base-font-size`) so any surface or application can transform cleanly across 7 curated identities—from broadsheet print (**Editorial**) to dense hardware consoles (**Studio Pro**) to elevated consumer SaaS (**Soft Elevated**) and neo-brutalist pop (**Brutalist**).

---

## 2. Color Palette & Semantic Roles

Zest uses a three-tier color architecture: **Palette** (`--color-neutral-0..9`), **Semantic Roles** (`--surface-*`, `--text-*`, `--border-*`, `--accent-*`, `--status-*`), and **Local Context** (`--tone`, `--z-<component>-*`). Components read semantic roles only.

### Default Dark Palette — Ink (`[data-theme="dark"]`, default)

| Semantic Role | Token | Exact Value (`oklch` / `lab`) | Approx. Hex | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Page Floor** | `--surface-page` (`--neutral-0`) | `oklch(0.1609 0.0137 146.4)` | `#0F1410` | Document background canvas |
| **Default Surface** | `--surface-default` (`--neutral-1`) | `oklch(0.21 0.0137 146.4)` | `#181D19` | Cards, panels, code blocks, overlays |
| **Subtle Surface** | `--surface-subtle` (`--neutral-2`) | `oklch(0.25 0.0137 146.4)` | `#202622` | Recessed wells, hover fills, soft pills |
| **Strong Surface** | `--surface-strong` (`--neutral-3`) | `oklch(0.31 0.0137 146.4)` | `#2D342F` | Active/pressed surfaces, dividers |
| **Default Border** | `--border-default` (`--neutral-3`) | `oklch(0.31 0.0137 146.4)` | `#2D342F` | `1px` resting hairlines on cards & controls |
| **Strong Border** | `--border-strong` (`--neutral-4`) | `oklch(0.40 0.0137 146.4)` | `#444C46` | Hover borders, emphasized dividers |
| **Tertiary Text** | `--text-tertiary` (`--neutral-5`) | `oklch(0.55 0.0137 146.4)` | `#6D7770` | Placeholders, captions, disabled hints |
| **Secondary Text** | `--text-secondary` (`--neutral-6`) | `oklch(0.68 0.0137 146.4)` | `#939D96` | Descriptions, metadata, secondary labels |
| **Primary Text** | `--text-primary` (`--neutral-8`) | `oklch(0.90 0.0137 146.4)` | `#DCE3DE` | Body copy, active labels, default icons |
| **Strong Display Ink** | `--text-strong` (`--neutral-9`) | `#FFFFFF` | `#FFFFFF` | Reserved for display headings & hero ink |
| **Primary Accent** | `--accent-primary` | `var(--color-neutral-8)` | `#DCE3DE` | High-contrast neutral chrome & primary CTAs |
| **On-Accent Ink** | `--on-accent` | `var(--color-neutral-0)` | `#0F1410` | Text/icons on solid primary/accent fills |
| **Secondary Accent** | `--accent-secondary` | `lab(60 40.17 -57.68)` | `#9E7BF5` | Opt-in violet tone, chart series 1, keywords |
| **Tertiary Accent** | `--accent-tertiary` | `lch(62.44 70.29 0.86)` | `#EC6995` | Opt-in coral-rose tone, chart series 2, tags |
| **Success** | `--status-success` | `lch(62 58 145)` | `#3DB870` | Positive trends, healthy status, confirmations |
| **Warning** | `--status-warning` | `lch(72 78 76)` | `#E5A93B` | Caution alerts, degraded states |
| **Danger** | `--status-danger` | `lch(58 72 37)` | `#E5534B` | Destructive actions, validation errors |

### Default Light Palette — Quiet Paper (`[data-theme="light"]`)

| Semantic Role | Token | Exact Value (`oklch`) | Approx. Hex | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Page Floor** | `--surface-page` | `oklch(0.966 0.006 146)` | `#F2F4F2` | Quiet off-white sage paper canvas |
| **Default Surface** | `--surface-default` | `oklch(0.988 0.004 146)` | `#FAFBF9` | Raised crisp cards & panels |
| **Subtle Surface** | `--surface-subtle` | `oklch(0.951 0.008 146)` | `#ECEFEC` | Recessed wells & secondary fills |
| **Default Border** | `--border-default` | `oklch(0.876 0.011 146)` | `#D4DAD5` | `1px` resting hairlines |
| **Primary Text** | `--text-primary` | `oklch(0.286 0.02 146)` | `#27302A` | Primary body & UI ink |
| **Secondary Text** | `--text-secondary` | `oklch(0.50 0.02 146)` | `#5D6960` | Metadata & secondary copy (clears 4.5:1) |
| **Strong Display Ink** | `--text-strong` | `oklch(0.176 0.022 146)` | `#0F1611` | Display headlines |
| **Secondary Accent** | `--accent-secondary` | `oklch(0.525 0.195 288)` | `#6D52D8` | Violet tone tuned for light-paper contrast |
| **Tertiary Accent** | `--accent-tertiary` | `oklch(0.565 0.20 12)` | `#CF4165` | Rose-crimson tone |

### Color Mixing Rule (Rule 24)
- **Tints never rotate hue:** Mix translucent fills against `transparent` in `oklch` (`color-mix(in oklch, var(--tone) 12%, transparent)`), or blend toward opaque neutrals in `oklab`. Never mix in `srgb`.

---

## 3. Typography & Hierarchy

### Font Families
- **UI & Headings (`--font-sans`):** `Google Sans`, system-ui fallback. Clean geometric sans-serif with crisp numerals and tight display tracking.
- **Technical & Code (`--font-mono`):** `DM Mono`, `Geist Mono`, `Fira Code` fallback. Used for code blocks, bundle sizes, keyboard shortcuts (`<z-kbd>`), token tags, and tabular data.
- **Editorial / Serif (`--font-serif`):** `DM Serif Display`, `Iowan Old Style`, Georgia fallback. Opt-in heading face for **Haze** and **Editorial** presets.

### Type Scale (`--base-font-size: 16px` default; `14px` in `data-density="compact"`)

| Step | Token | Default Size | Typical Role |
| :--- | :--- | :--- | :--- |
| `7xl` | `--font-size-7xl` | `4rem` (64px) | Hero display headline (`z-display`, weight 700, tight tracking `-0.055em`) |
| `5xl` | `--font-size-5xl` | `3rem` (48px) | Secondary hero / showcase display |
| `3xl` | `--font-size-3xl` | `2rem` (32px) | Page title / section display (`line-height: 1.2`) |
| `2xl` | `--font-size-2xl` | `1.5rem` (24px) | Major section heading (`z-heading`) |
| `xl` | `--font-size-xl` | `1.25rem` (20px) | Card & panel titles |
| `md` | `--font-size-md` | `1rem` (16px) | Body copy (`line-height: 1.6`) |
| `sm` | `--font-size-sm` | `0.875rem` (14px) | Default UI controls, labels, table cells (`line-height: 1.4`) |
| `xs` | `--font-size-xs` | `0.75rem` (12px) | Badges, eyebrows, captions, helper text |
| `2xs` | `--font-size-2xs` | `0.6875rem` (11px) | Micro metadata, keyboard keycaps, compact status |

---

## 4. Spacing, Density & Geometry

- **Spacing Grid:** Strict `4px` base unit (`--base-spacing: 0.25rem`). Numeric-only spacing steps `--space-0` through `--space-40` (`N × 4px`, plus `.5` half-steps like `--space-1-5`). Layout primitives (`z-box`, `z-row`, `z-column`, `z-grid`) use numeric `gap="2"`, `padding="6"` attributes—never `xs..xl` spacing keywords.
- **Border Radius Scale (`--base-radius: 0.625rem` / `10px`):**
  - `--radius-xs`: `2px` · `--radius-sm`: `6px` · `--radius-md`: `8px` · `--radius-lg`: `10px` (default card/panel) · `--radius-xl`: `14px` · `--radius-full`: `9999px` (pills, avatars, dots).
- **Unified Control Heights (Rule 22):** Every button, input, select, and toggle shares one height scale so adjacent controls align cleanly:
  - **Default Density:** `xs: 28px (1.75rem)` · `sm: 32px (2rem)` · `md: 40px (2.5rem)` · `lg: 48px (3rem)`
  - **Compact Density (`data-density="compact"`):** `--base-font-size: 14px`, `xs: 24px` · `sm: 28px` · `md: 30px` · `lg: 40px`
- **Touch Ergonomics:** On coarse pointers (`@media (pointer: coarse)`), `xs`/`sm` interactive targets expand hit areas invisibly via `::after { inset: -6px }` without bloating visual density.

---

## 5. Depth, Borders & Motion

- **Flat Resting State:** `--card-shadow: none`, `--control-surface: transparent`, `--control-border-width: 1px`. Pressed and selected states shift surface tint—never elevation.
- **Floating Shadows (Overlays Only):**
  - `--shadow-card`: Opt-in subtle elevation for elevated presets.
  - `--shadow-overlay`: Menus, popovers, tooltips, toasts (paired with `--surface-overlay` and `--layer-menu: 50` / `--layer-overlay: 60`).
  - `--shadow-modal`: Dialogs, sheets, drawers (rendered in the browser Top Layer).
- **Focus Treatment:** Crisp focus ring via `--border-focus` (flush `0px` offset by default; `2px` offset in High Contrast / Soft Elevated / Brutalist). Never use a blurred drop shadow as a focus indicator.
- **Ghost Controls (Rule 25):** Ghost buttons and inputs use subtle surface fill for hover, active, and focused states while keeping borders transparent.
- **Motion Physics:**
  - Micro feedback: `80ms` (`--motion-instant`) · Controls: `140ms` (`--motion-fast`) · Panels: `200ms` (`--motion-base`) · Sheets/Drawers: `280ms` (`--motion-slow`).
  - Exits run ~30% faster than entrances (`--ease-enter: cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-exit: cubic-bezier(0.3, 0, 0.7, 0.4)`).
  - Respects `prefers-reduced-motion: reduce` by zeroing `--motion-travel` and scaling offsets.

---

## 6. Component Stylings & Composition Rules

- **One Source of Truth:** A field (`z-field`) composes label, description, and validation message; the control (`z-input`, `z-select`, `z-slider`, etc.) owns value, required, disabled, read-only, size, and validity.
- **Universal Slot Vocabulary:** Row-edge and control slots use `start`, `end`, `center`, `below`, and `value` (never `prefix`/`suffix`). Empty slots collapse cleanly.
- **Buttons (`z-button`):**
  - `solid` (high-contrast monochrome fill `#DCE3DE` with `#0F1410` text in dark mode), `outline` (`1px` hairline border, transparent fill), `ghost` (borderless, tonal fill on hover), `soft` (tinted subtle fill).
  - Square icon-only buttons use `is-icon` with `aria-label`.
- **Pills & Feedback Taxonomy:**
  - `z-badge`: Strictly read-only status/metadata (supports compact dot mode `is-dot`).
  - `z-chip`: Interactive toggle, filter, or removable pill.
  - `z-alert`: Live, compact single-row in-flow status with trailing `actions`.
  - `z-callout`: Static prose admonition (`role="note"`, `3px` leading accent bar, never dismissable).
  - `z-banner`: Full-bleed sticky page strip.
  - `z-toaster`: Transient stacked confirmations (`--layer-toast: 1000`).
- **Cards & Surfaces (`z-card`, `z-surface`):** `1px solid var(--border-default)` hairline, `10px` radius, `var(--card-surface)` fill, clean internal spacing (`padding="4"` or `padding="6"`).
- **Data Display:** Tabular figures (`font-variant-numeric: tabular-nums`) on KPI stats (`z-stat`), tables (`z-table`), and scrubbable inputs (`z-number-input`). Charts (`z-chart`) use `--chart-1` (violet), `--chart-2` (coral), and neutral steps `--chart-3..5`.

---

## 7. Curated Theme Presets (7 Identities)

Zest ships 7 drop-in identities that mutate the exact same markup via CSS custom properties:

| Preset | Mood & Domain | Structural Dials | Typography |
| :--- | :--- | :--- | :--- |
| **Ink** *(default)* | Quiet sage-charcoal developer craft | `10px` radius · `1px` border · flat · transparent controls | Google Sans + DM Mono |
| **Haze** | Atmospheric lavender paper & twilight ink | `14px` radius · hue `292` · soft card shadows · `1.6px` icons | DM Serif Display + Manrope |
| **Editorial** | Broadsheet print & literary publishing | `0px` sharp corners · warm stone (`hue 78`) · vermilion accent | DM Serif Display + Manrope + IBM Plex Mono |
| **Soft Elevated** | Airy consumer & productivity SaaS | `14px` radius · cool slate · filled inputs · elevated cards · cobalt accent | Manrope + IBM Plex Mono |
| **Studio Pro** | Dense DAW / CAD / audio hardware console | `4px` radius · `14px` compact scale · recessed matte controls · amber LED | Outfit + IBM Plex Mono |
| **Brutalist** | Neo-brutalist graphic pop | `4px` radius · `2px` ink borders · `4px` hard zero-blur offset shadows | Outfit + DM Mono |
| **High Contrast** | WCAG AAA maximum legibility | `6px` radius · pure `#000`/`#FFF` · `2px` borders · `2px` offset focus ring | Google Sans + IBM Plex Mono |

---

## 8. Design Do’s & Don’ts (Guardrails for Humans & AI Tools)

### Do
- Let neutral surfaces and `1px` hairlines carry structure; reserve `--accent-secondary`, `--accent-tertiary`, and status colors for meaningful data, state, and highlights.
- Align adjacent inputs, selects, and buttons using the shared `xs | sm | md | lg` control height scale.
- Use `data-density="compact"` for dense toolbars, inspectors, audio/creative studios, and data-heavy tables.
- Pair technical metadata, shortcuts (`⌘K`), version tags, and numeric tables with `DM Mono` and tabular numerals.

### Don’t
- Do not add glowing neon background blobs, heavy purple SaaS hero gradients, or resting drop shadows in the default **Ink** theme.
- Do not use `z-badge` for clickable filters (use `z-chip`) or put dismiss buttons on prose callouts (use `z-alert` for dismissable live status).
- Do not hardcode raw hex values inside components—always reference semantic role tokens (`--surface-*`, `--text-*`, `--border-*`, `--tone`).
