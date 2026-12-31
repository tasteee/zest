# Design System Specification: Zest (`@tasteee/zest`)

## 1. Visual Theme & Atmosphere

Zest is an architectural, tactile, framework-agnostic Web Component design system (119+ elements, zero runtime dependencies) built on **restraint, precision, and one source of truth per responsibility**.

- **Default Identity ("Ink"):** Flat by default, zero resting drop shadows, quiet sage-tinted dark neutrals (`oklch` hue `146.4`, chroma `0.0137`), crisp `1px` hairline borders, and neutral monochrome chrome so the user's content—charts, media, code, status, and domain accents—supplies the color.
- **Tactile Materiality:** Hierarchy comes from measured tonal surface steps (`neutral-0` → `neutral-1` → `neutral-2`) and `1px` hairlines (`neutral-3` / `neutral-4`), never heavy drop shadows, neon glow blobs, or noisy glassmorphism.
- **Brand identity.** Ink is Zest's default in light and dark. The ArtCraft study uses the same components in a numbered catalog with shared rules between cells. A brand sets typography, geometry and surface tokens. The page supplies the section order, content and links.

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
- **Editorial / Serif (`--font-serif`):** `DM Serif Display`, `Iowan Old Style`, Georgia fallback. Available for applications that opt into serif headings.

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
  - `--shadow-card`: Opt-in elevation for cards. ArtCraft sets it to `none`.
  - `--shadow-overlay`: Menus, popovers, tooltips, toasts (paired with `--surface-overlay` and `--layer-menu: 50` / `--layer-overlay: 60`).
  - `--shadow-modal`: Dialogs, sheets, drawers (rendered in the browser Top Layer).
- **Focus Treatment:** Crisp focus ring via `--border-focus` (flush `0px` offset by default; `2px` offset in ArtCraft). Never use a blurred drop shadow as a focus indicator.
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

## 7. Brand presets

**Ink** uses Google Sans and DM Mono on sage neutrals, transparent controls, and a 10px base radius. Keep the default `ink.css` for this identity.

The brand studies pair a standalone token sheet with a homepage composition. All ship light and dark palettes.

- [PostHog](https://posthog.com/) uses IBM Plex Sans and Mono, beveled buttons, squared window frames and a pixel-art desktop. Its folder shortcuts open the guide, elements and blocks.
- [Gumroad](https://gumroad.com/) uses DM Sans and Space Mono, two-pixel outlines, offset shadows and contrasting color fields. Its storefront lets visitors browse illustrated packs.
- [Teenage Engineering](https://teenage.engineering/products/ep-133) uses Inter and IBM Plex Mono, molded keys, orange indicators and a recessed display. Its keypad switches between eight live components.

The Teenage Engineering study is based on the hardware of the [EP-133 K.O. II](https://teenage.engineering/products/ep-133), not on the company website. Colours were sampled from the product image on that page on 2026-12-31.

| Hardware | Zest role (light) |
| --- | --- |
| Silver-grey chassis `#d6d3cf`, off-white upper panel `#e7e4e0`, seams `#b4b1af` | `--surface-page`, `--surface-default`, `--border-default` |
| Black keycaps `#181717` | `--accent-primary` and `--text-primary`: everyday controls are keys |
| Signal orange `#fe5b16` (COMMIT, SAMPLE, RECORD, one knob) | `--accent-secondary`: the commit action |
| Grey PLAY key `#545252` | `--accent-tertiary` |

Dark mode reads the black display and keys as the surface ramp; the device has no dark variant, so that ramp is an interpretation. Radii stay shallow, headings are light, legends are uppercase mono. Inter and IBM Plex Mono stand in for the proprietary lettering.

Two deliberate departures from the hardware: legends on orange are black, not white, because white on this orange is about 3:1; and orange text mixes toward black (`--accent-secondary-text`). Blue appears on the device only as small data segments in the display, so no control or action uses it.

Presets with a light accent use `--accent-primary-text` or `--accent-secondary-text` for navigation and small labels. Solid controls retain the saturated fill. Buttons use `--z-button-shadow` and `--z-button-press-offset` to indicate depth. Reduced motion disables travel.

**[ArtCraft](https://getartcraft.com/)** pairs editorial print with precision engineering. Load `themes/artcraft.css` after Ink and optionally load `fonts/artcraft.css`. Both modes use Geist for the interface, Geist Mono for indices and metadata, a 6px base radius, 4px buttons, 2px status tags and 1px rules. Cards and floating panels have no shadows.

| Zest role | Editorial light | Studio dark |
| --- | --- | --- |
| `--surface-page` | `#F6F4EF` | `#0E0F12` |
| `--surface-default` | `#EFECE6` | `#17191E` |
| `--border-default` | `#DCD8CE` | `#282C34` |
| `--text-primary` | `#141413` | `#F4F4F5` |
| `--text-secondary` | `#5C5A54` | `#8E939E` |
| `--accent-primary` | `#141413` | `#3B82F6` |
| `--on-accent` | `#F6F4EF` | `#FFFFFF` |
| `--status-warning` | `#B45309` | `#F59E0B` |
| `--status-danger` | `#B91C1C` | `#EF4444` |

Use `z-eyebrow` for a section index such as `01/Library`, then a sentence-case `z-heading` with a 10px gap. Use `z-bento-grid` with its default gap to join the cells with a hairline. A catalog entry pairs its index and category with a framed 16:10 preview, title, short description, availability and an underlined action. See the Theming guide for the dashboard comparison.

Here is a catalog entry using the dashboard from Zest Studio. In a wider catalog, increase `columns` and add one `z-bento-item` per entry.

```html
<section data-zest-preset="artcraft" data-theme="light"
         style="background: var(--surface-page); color: var(--text-primary); font-family: var(--font-sans)">
  <z-column gap="2-5">
    <z-eyebrow>01/Theme Studio</z-eyebrow>
    <z-heading tag="h2">One dashboard. Two brands.</z-heading>
    <z-bento-grid columns="1" row-height="auto">
      <z-bento-item>
        <z-column gap="2-5">
          <z-eyebrow>01 / Sales dashboard</z-eyebrow>
          <z-image src="/media/studio-artcraft-light.jpg" alt="Fieldline sales pipeline"
                   ratio="16:10" style="border: 1px solid var(--border-default)"></z-image>
          <z-heading tag="h3" size="xs">Fieldline</z-heading>
          <z-text>Track deals from first contact to close.</z-text>
          <z-row gap="2" aligns-y="center">
            <z-badge kind="outline" size="sm">Live demo</z-badge>
            <z-eyebrow>Web · Light · Dark</z-eyebrow>
          </z-row>
          <z-link href="/studio" underline="always">Explore Studio ↗</z-link>
        </z-column>
      </z-bento-item>
    </z-bento-grid>
  </z-column>
</section>
```

The site loads `themes/presets.css` and `fonts/presets.css` for runtime changes. Set `data-zest-preset="artcraft"` on the document or a section. The separate `data-theme` attribute chooses light or dark for either brand.

---

### Four interface studies

These independent Zest presets share the same Fieldline dashboard, blocks and elements. The references informed the choices below. The token values are Zest adaptations. Each file in `src/themes` contains its complete palette and component settings. Use the preset ID for both the theme sheet and optional font sheet.

#### Stripe (`stripe`)

**Observed.** The checkout and billing examples on [Stripe](https://stripe.com/) separate totals, chart marks and form groups with cool hairlines. [Docs](https://docs.stripe.com/) uses compact semibold actions, quiet blue-grey navigation and white search fields. The [Elements appearance guide](https://docs.stripe.com/elements/appearance-api) distinguishes selected, focused and invalid states and shows light and Night treatments.

**Applied.** Inter and IBM Plex Mono, navy text, shallow 6px controls, indigo actions and a tight shadow under white panels. A tinted table header, short meter and small tags keep numbers prominent. The dark study uses ink-blue layers and lighter periwinkle. Both use an accent focus ring and 150ms transitions.

#### Spotify (`spotify`)

**Observed.** The [web player](https://open.spotify.com/) layers #121212 panels and charcoal fields on black. Heavy headings sit above softer grey captions. The search and login controls are pills. Login grew to 1.04 times its resting size on hover. The [developer guidelines](https://developer.spotify.com/documentation/design) distinguish brand marks and type from the surrounding interface.

**Applied.** DM Sans supplies the heavy weights. Green identifies actions and selection, with a black label on bright green in dark mode and white on deep green in the invented light mode. Open rows, borderless panels, slim tracks and generous gaps keep the hierarchy clear. Hover enlarges enabled buttons without shifting their neighbours.

#### Material 3 Expressive (`material-expressive`)

**Observed.** [Material](https://m3.material.io/) clusters rounded tonal containers with small gutters. The [type scale](https://m3.material.io/styles/typography/overview) pairs baseline and emphasized styles. [Shape](https://m3.material.io/styles/shape/overview), [buttons](https://m3.material.io/components/buttons/guidelines) and [motion](https://m3.material.io/styles/motion/overview) connect shape changes to interaction and describe spring motion. [Google’s research](https://design.google/library/expressive-material-design-google-research) shows the importance of a clear focal action.

**Applied.** Roboto Flex emphasizes headings and field labels against lavender or plum panels. Violet actions, berry highlights, teal data, wide tracks and closely grouped bento cells carry the hierarchy. Round buttons tighten to 8px corners on press. A short overshooting easing curve approximates a spring. Filled fields have a flatter bottom edge so they read differently from actions.

#### Vercel (`vercel`)

**Observed.** [Vercel](https://vercel.com/) and [Geist](https://vercel.com/geist/introduction) pair tightly tracked headings with precise small text. [Colors](https://vercel.com/geist/colors) and [materials](https://vercel.com/geist/materials) call for single hairlines and translucent elevation. In dark mode the [medium button](https://vercel.com/geist/button) used a 6px radius and changed from #ededed to #ccc over 150ms. The [focused input](https://vercel.com/geist/input) kept a neutral ring.

**Applied.** Geist and Geist Mono, black or near-white actions, 6px controls, 12px panels and a continuous one-pixel bento grid. Blue is secondary. Flat resting cards leave elevation to floating panels. The light mode pairs white with off-white, the dark mode black with near-black.

All four retain the shared height scale and compact mode. Button feedback uses the optional `--z-button-hover-scale` and `--z-button-press-radius` hooks. Joined edges, disabled controls and reduced motion keep their resting geometry. To compare them, open the Theming guide or choose a preset in Studio and change the color scheme.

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
