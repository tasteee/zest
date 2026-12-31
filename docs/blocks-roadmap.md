# Zest — Blocks Catalog & Gallery Roadmap

> [!NOTE]
> Roadmap for scaling Zest from **60 recipe blocks** to a **~440-block** production UI catalog and redesigning the `/blocks` website experience to browse, filter, preview, and copy at that scale.
>
> For element primitives, see [`ROADMAP.md`](../ROADMAP.md). For the overall execution roadmap, see [`docs/master-roadmap.md`](./master-roadmap.md). Every block must conform to [`docs/architecture.md`](./architecture.md).

---

## 1. Vision & Competitive Positioning

Major React/Tailwind block ecosystems prove that developers adopt libraries for **finished, adaptable sections and app flows**, not just atomic inputs:

| Library | Scale / Model | Core Categories |
| --- | --- | --- |
| **Shadcnblocks** | ~4,100+ blocks (paid registry + CLI) | Marketing (700+ heroes, 400+ features, 105+ pricing), Application/Dashboards, Auth, Settings, Ecommerce, granular sub-categories (e.g. navbars, filter panels) |
| **Tailwind Plus** (formerly Tailwind UI) | Paid UI blocks + templates | Marketing (sections, headers, footers, 404, page templates), Application UI (shells, data display, forms, overlays), Ecommerce |
| **Untitled UI React** | Paid Figma + React Aria kit | Base components, Application UI & Dashboards, Settings pages, Marketing sections |
| **HeroUI Pro** | Paid NextUI/HeroUI kit | Charts, Application, **AI** (prompt inputs, chat, playgrounds), Marketing, Ecommerce |
| **Shadcn/ui, Shadcn Studio, Tailark, Chakra UI Pro** | Free + paid registries | Sidebars/shells, login/auth, dashboards, calendars, marketing pieces, ecommerce listings, responsive viewport previews |

### Zest's Differentiator

Instead of cloning a single-framework paid Tailwind kit, Zest turns its architecture into a moat:

1. **Framework-agnostic, single source of truth:** One canonical recipe produces copy-paste code for **HTML, React, Vue, Svelte, and Solid** (zero runtime dependencies).
2. **Brand presets and density.** Every block follows all brand presets in light and dark mode, including `data-density="compact"`. Use Zest tokens for colors and spacing.
3. **Dense studio & AI breadth:** Most Tailwind kits cover marketing well and stop at basic dashboards. Zest already ships `z-resizable-panels`, `z-color-panel`, `z-number-input` (`can-scrub`), `z-virtual-list`, `z-chart`, `z-terminal`, `z-markdown`, and `z-sortable` — unlocking authentic creative/audio editors, IDE shells, and AI workspaces.

### Current Baseline Audit (60 Blocks)

Zest currently ships **60 blocks across 10 flat groups** in [`site/src/docs/blocks/blocks.tsx`](../site/src/docs/blocks/blocks.tsx):

- **Taxonomy overlap to fix during migration:**
  - `sign-in`, `sign-up`, and `otp-verification` currently sit under `Forms` instead of `Auth`.
  - `settings-panel`, `team-members`, and `notification-prefs` sit under `Application`, split from `Settings` (`settings-members`, `settings-integrations`, `api-keys`, `billing`, `payment-methods`, `invite-user`, `user-profile`).
  - `newsletter-signup` and `contact-form` sit under `Forms` instead of `Marketing`.
  - `command-palette` sits under `Overlays` instead of `Navigation & App Shells`, while `row-actions` and `filter-sheet` sit under `Overlays` instead of `Data Tables, Lists & CRUD`.
  - `payment-form` sits under `Forms` instead of `Settings / Billing` (or `Ecommerce`).

---

## 2. Part A — Website `/blocks` Gallery Architecture

> [!IMPORTANT]
> Build Part A **before** scaling past ~80 blocks. The current docs layout cannot comfortably hold 350–450+ blocks.

### Current Bottlenecks

1. **Narrow reading column:** [`BlocksIndex.tsx`](../site/src/docs/blocks/BlocksIndex.tsx) renders inside the `DocsArticle` column with text-only `DocsBlockCard` links — zero visual previews, thumbnails, counts, or filters.
2. **Flat sidebar bloat:** [`nav.ts`](../site/src/docs/nav.ts) lists every individual block as a leaf inside `DocsLayout`'s sidebar; 400+ leaves would make navigation unusable.
3. **Eager bundling:** [`site/src/docs/demos/registry.ts`](../site/src/docs/demos/registry.ts) uses `import.meta.glob('./**/*.{html,js,css}', { eager: true })`, which already pushes the main site bundle to **~3.17 MB** at 60 blocks.
4. **Inline-only preview:** [`DocExample.tsx`](../site/src/docs/DocExample.tsx) renders demos inline on a fixed card width, so `@media` queries, responsive navbars, `position: fixed` banners/drawers, and sidebars cannot be accurately tested across breakpoints.
5. **Sequential route crawl:** [`scripts/check-docs.mjs`](../scripts/check-docs.mjs) opens every individual block page separately; 400+ single-block pages would slow CI dramatically.

### Target Gallery Experience

#### 1. Dedicated Full-Width Gallery Shell at `/blocks`
- Mount `/blocks` as a standalone top-level route in [`site/src/App.tsx`](../site/src/App.tsx) (same pattern as `/studio`), escaping the narrow docs column and giving full-width previews room to breathe.
- Redirect legacy `/docs/blocks` → `/blocks` and `/docs/blocks/:slug` → `/blocks/:domain/:category#:slug` for backwards compatibility.

#### 2. Three-Tier Information Architecture (`Domain → Category → Variants`)
- **`/blocks` (Domain & Category Hub):**
  - Instant search input (title, summary, keywords, element tag) and Domain filter tabs.
  - Visual category cards displaying a clean schematic SVG/wireframe thumbnail, category title, short description, and variant count (replacing text-only cards).
- **`/blocks/:domain/:category` (Category Gallery Page):**
  - Collapsible left **Domain → Category** sidebar showing counts per category (removing individual block leaves from the main docs sidebar in `nav.ts`).
  - Sticky gallery toolbar with live **Theme Preset**, **Light/Dark**, **Density** (`default` / `compact`), and **Framework** (`HTML` / `React` / `Vue` / `Svelte` / `Solid`) controls.
  - Stacked, live interactive variants with deep-linkable `#variant-id` anchors.
- **`/blocks/preview/:id` (Isolated Preview Route):**
  - Chromeless fullscreen route rendering a single block variant with the active theme/density query params.
  - Also serves as the `<iframe>` `src` for responsive breakpoint testing inside category pages.

#### 3. Per-Variant Preview & Code Experience
- **`Preview | Code` tabs** with a clean border header showing variant title, ID/anchor link, and one-line summary.
- **Viewport switcher:** `Desktop (100%)` / `Tablet (768px)` / `Mobile (390px)` plus a draggable horizontal resize handle.
- **Iframe isolation vs inline stage:** Full-width sections, navbars, app shells, overlays, and responsive layouts render inside the `/blocks/preview/:id` iframe (so `@media` queries and `position: fixed` behave accurately). Compact widgets may opt into lightweight inline staging.
- **Quick actions:** Open fullscreen, Replay script, Copy code, and **Copy for AI** (linking to the generated per-block `llms` recipe).
- **Auto-extracted "Elements used" pills:** Parse `<z-*>` tags directly from each block's HTML, link each pill to `/docs/elements/<tag>`, and support filtering the gallery by element (e.g., "all blocks using `z-table` or `z-chart`").

### Scale Engineering Prerequisites

- **Lazy demo loading:** Replace eager globbing in [`site/src/docs/demos/registry.ts`](../site/src/docs/demos/registry.ts) with lazy per-category dynamic chunks (`eager: false`) and mount category-page variant previews on demand via `IntersectionObserver`.
- **Structured per-domain catalog metadata:** Split the monolithic `blocks.tsx` into typed per-domain modules (`id`, `domain`, `category`, `title`, `summary`, `elements[]`, `previewMode: 'iframe' | 'inline'`, `height`, `density`, `keywords`, `status`) feeding gallery search, `⌘K`, and `scripts/build-llms.mjs`.
- **Scalable CI verification:** Update [`scripts/check-docs.mjs`](../scripts/check-docs.mjs) to crawl category gallery pages and shard/parallelize preview checks so CI stays fast at 350–450+ blocks while keeping zero-warning, axe, and 390px overflow gates.

---

## 3. Part B — Master Block Catalog & Gap Analysis

**Goal:** Grow from **60** existing blocks to **~440** curated, composable, theme-adaptive blocks across **10 domains**.

| # | Domain | Existing | Target | Primary Categories |
| --- | --- | ---: | ---: | --- |
| 1 | Marketing & Landing | 12 | ~110 | Heroes, Features/Bento, Pricing, CTAs, Testimonials, Blog, Footers, Page Templates |
| 2 | Navigation & App Shells | 8 | ~35 | Navbars, App Shells, Sidebars, Page Headers, Command Palettes |
| 3 | Auth & Onboarding | 8 | ~30 | Sign In/Up, Password Flows, MFA/OTP, Onboarding Wizards, Invites |
| 4 | Dashboards & Analytics | 3 | ~45 | KPI/Stats, Chart Cards, Full Dashboards, Activity Feeds, Leaderboards |
| 5 | Data Tables, Lists & CRUD | 3 | ~35 | Data Tables, Master-Detail, CRUD Modals/Drawers, File Managers, Virtual Lists |
| 6 | Settings, Billing & Account | 14 | ~35 | Profile, Security/Sessions, Team/RBAC, Integrations, API Keys, Billing, Danger Zone |
| 7 | Ecommerce & Storefront | 2 | ~55 | Store Heroes, Product Grids/Details, Filters, Cart, Checkout, Orders, Templates |
| 8 | AI & Chat Interfaces | 0 | ~35 | Composers, Threads, Streaming/Reasoning/Tools, Playgrounds, Artifacts, Usage |
| 9 | Productivity, Collab & Studio Tools | 5 | ~35 | Kanban, Issue Tracker, Inbox, Calendars/Scheduling, Roadmaps, Studio Inspectors |
| 10 | Feedback, Content, Docs & Utility | 5 | ~30 | Empty/Error/Status Pages, Wizards, Modals, Toasts, Docs Shells, System Status |
| | **Total** | **60** | **~445** | |

*(Existing column remaps all 60 current blocks cleanly with zero double counting.)*

### 1. Marketing & Landing (`12 → ~110`)
- Existing: `hero`, `pricing`, `feature-grid`, `faq`, `footer-basic`, `footer-mega`, `logo-strip`, `testimonial-grid`, `cta`, `compare-plans`, `newsletter-signup`, `contact-form`.
- Planned additions:
  - [ ] **Heroes (12–15):** Split media, centered product shot, browser/app frame, video background, minimal editorial, announcement badge, dark accent, bento hero, email-capture hero, interactive demo hero.
  - [ ] **Feature Sections & Bento Grids (12–15):** 3-column icons, alternating image/text, tabbed showcase with preview pane, accordion-to-tabs responsive, bento grids (2×2, asymmetric, metrics-led), timeline/how-it-works.
  - [ ] **Pricing & Plan Comparisons (8–10):** Toggle monthly/annual, 2/3/4-tier cards, usage-based slider pricing, enterprise split card, full sticky comparison matrix, pricing FAQ combo.
  - [ ] **CTAs & Waitlists (8):** Full-bleed banner, card split, inline email capture, waitlist with queue position, download-app badges, side-by-side dual CTA.
  - [ ] **Testimonials & Social Proof (8):** Masonry wall, featured quote + avatar, marquee strip, video quote cards, star-rating summary + reviews, metric-backed customer quotes.
  - [ ] **Logo Clouds (4):** Static grid, hairline-bordered grid, marquee with pause, monochrome with hover lift.
  - [ ] **Stats & Metrics (6):** Row with hairline dividers, split headline + stats, card grid, dark showcase strip, progress/milestone stats.
  - [ ] **FAQs (5):** Single-open accordion, two-column grid, categorized tabs + accordion, sidebar-anchored FAQ.
  - [ ] **Team & Careers (6):** Grid with social links, leadership split cards, open roles list with department filter, role detail header, hiring perks grid.
  - [ ] **About & Story (5):** Editorial mission statement, company timeline, values grid, office gallery, press/investors strip.
  - [ ] **Contact & Book-a-Demo (6):** Split sales form + logos, office cards + map placeholder, calendar booking embed layout, support channel cards, enterprise inquiry.
  - [ ] **Blog & Article Layouts (8):** Featured post + grid, compact list, category-filtered archive, article header + cover, reading prose + sticky TOC, author card, related posts.
  - [ ] **Case Studies & Portfolio (5):** Index grid, metric-led story card, full case study template, project showcase strip.
  - [ ] **Changelog & Public Roadmaps (4):** Release-notes timeline (expanded from existing `changelog`), filterable category pills, upcoming/in-progress/shipped roadmap board.
  - [ ] **Banners & Cookie Consents (4):** Dismissable promo strip, sticky announcement bar, minimal bottom consent bar, granular cookie-preferences dialog.
  - [ ] **Footers (6):** Centered minimal, 3/4/5-column, mega footer with newsletter + language/theme switcher, compact app footer.
  - [ ] **Full Page Templates (5):** SaaS landing page, developer tool landing, editorial/content site, pricing page, about/careers page.

### 2. Navigation & App Shells (`8 → ~35`)
- Existing: `app-shell`, `page-header`, `command-palette`, `sidebar-groups`, `sidebar-inset`, `navbar-simple`, `navbar-dropdowns`, `navbar-floating`.
- Planned additions:
  - [ ] **Marketing Navbars (8–10):** Mega-menu flyout, centered logo, two-tier (promo + nav), search-embedded, storefront nav with cart trigger, minimal mobile-drawer header.
  - [ ] **App Shells (10–12):** Collapsible icon-rail sidebar, inset sidebar + rounded canvas, double/nested sidebar, top-nav SaaS shell, combined top-nav + sidebar, resizable 3-pane IDE/studio shell (`z-resizable-panels`), mobile-dock shell (`z-dock`), split workspace switcher shell.
  - [ ] **Sidebars (6):** Workspace/team switcher header, usage quota card footer, collapsible project tree (`z-tree`), pinned favorites + recents, settings sub-nav sidebar.
  - [ ] **Page Headers & Breadcrumb Bars (5):** Breadcrumbs + status badge + actions, tab-bar page header, search/filter header, banner cover header, inline editable title header.
  - [ ] **Command Palettes & Spotlight Search (4):** Multi-page drill-down palette, async search results, keyboard-hint footer, scoped entity jump menu.

### 3. Auth & Onboarding (`8 → ~30`)
- Existing: `sign-in`, `sign-up`, `otp-verification`, `forgot-password`, `reset-password`, `magic-link`, `two-factor`, `verify-email`.
- Planned additions:
  - [ ] **Sign In (5):** Centered card, split brand/testimonial panel, cover image, SSO/passkey-first, compact modal sign-in.
  - [ ] **Sign Up (4):** Minimal card, split visual, multi-step registration with progress, waitlist/invite-only sign-up.
  - [ ] **Recovery & Verification (4):** Password reset confirmation, expired link screen, SMS/authenticator setup with QR slot, recovery codes download card.
  - [ ] **Onboarding Wizards (12):** Welcome step, workspace name/slug + avatar, role/use-case selector cards, team invite step, data import/connect-tool step, plan selection step, getting-started checklist widget, modal walkthrough tour.
  - [ ] **Invite & Accept-Invite Flows (5):** Accept workspace invite, expired/invalid invite, request access screen, domain-matched join workspace list.

### 4. Dashboards & Analytics (`3 → ~45`)
- Existing: `stats-overview`, `activity-feed`, `leaderboard`.
- Planned additions:
  - [ ] **KPI & Stat Grids (10):** Delta badge cards, sparkline cards, meter/goal progress cards, comparison vs prior period, compact editor/toolbar telemetry strip, horizontal divider stat row.
  - [ ] **Chart Cards (15):** Area, line, bar, stacked bar, horizontal bar, donut/pie, multi-series comparison, funnel/conversion, histogram/distribution, timeframe switcher card (`7D/30D/90D/YTD`), empty/loading chart states.
  - [ ] **Full Dashboard Composites (8):** SaaS executive overview, Revenue/MRR & churn, Web traffic & acquisition, CRM/sales pipeline, DevOps/uptime monitoring, Finance/expense ledger, Support queue health, E-commerce store overview.
  - [ ] **Activity & Audit Feeds (6):** Grouped-by-date timeline, filterable audit log, live deployment/build feed, team mention feed, compact sidebar activity rail.
  - [ ] **Usage & Quota Trackers (6):** API rate/bandwidth gauges, seat utilization, credit balance breakdown, regional/top-pages ranked list (expanding `leaderboard`).

### 5. Data Tables, Lists & CRUD (`3 → ~35`)
- Existing: `data-table`, `row-actions`, `filter-sheet`.
- Planned additions:
  - [ ] **Data Tables (12):** Search + faceted filter chips, column visibility picker, density toggle, multi-row selection + sticky bulk-actions bar, expandable detail rows, inline cell editing, sticky header/pinned columns, server-style pagination + page-size select, grouped/collapsible rows, loading skeleton & empty-filter states.
  - [ ] **Master-Detail Split Views (5):** Resizable list + inspector pane, stacked mobile transition, contact/CRM directory, transaction ledger + receipt pane.
  - [ ] **CRUD Flows (6):** Create/edit entity modal, slide-over edit drawer, bulk import CSV wizard, delete confirmation with typed-name guard, duplicate/clone modal.
  - [ ] **Description Lists & Entity Detail Pages (6):** Two-column key/value grid, carded summary + tabs, editable inline fields, status header + linked records.
  - [ ] **File Managers & Virtualized Lists (6):** Grid/list toggle asset browser, breadcrumb folder bar, upload tray progress, large dataset virtualized list (`z-virtual-list`), storage quota sidebar.

### 6. Settings, Billing & Account (`14 → ~35`)
- Existing: `settings-panel`, `team-members`, `notification-prefs`, `profile-form`, `settings-members`, `settings-integrations`, `api-keys`, `billing`, `payment-methods`, `payment-form`, `invite-user`, `invite-dialog`, `user-profile`, `danger-zone`.
- Planned additions:
  - [ ] **Account & Profile (4):** Public profile preview, connected OAuth accounts, email/locale/timezone preferences, accessibility & appearance theme picker.
  - [ ] **Security & Sessions (6):** Password change + rules meter, active devices/sessions revoke list, passkeys manager, 2FA/TOTP enrollment, IP allowlist, personal audit log.
  - [ ] **Workspace & Branding (4):** Logo/favicon upload, custom domain DNS verification, SSO/SAML config card, workspace transfer/deletion.
  - [ ] **Team, RBAC & Roles (4):** Permission matrix grid, role editor drawer, pending invitations with resend/revoke, SCIM/directory sync.
  - [ ] **Integrations & Developer (5):** Marketplace grid with category filters, webhook endpoints + delivery log, scoped API key creator modal, OAuth app registration.
  - [ ] **Billing, Plans & Invoices (6):** Plan switcher with proration preview, add-on/seat adjuster, usage-based billing meter, invoice history + download, tax/VAT & billing address form.
  - [ ] **Notifications & Export (4):** Channel matrix (in-app/email/Slack × event), quiet-hours schedule, digest frequency, data export request card.

### 7. Ecommerce & Storefront (`2 → ~55`)
- Existing: `shopping-cart`, `checkout`.
- Planned additions:
  - [ ] **Storefront Heroes & Promos (6):** Full-bleed campaign hero, split collection hero, seasonal promo banner, dual category promo cards, sale countdown strip.
  - [ ] **Product Grids & Cards (10):** Standard card, color-swatch selector card, quick-add hover card, compact horizontal card, editorial lookbook grid, out-of-stock/badge states, carousel rail (`z-carousel`).
  - [ ] **Category Previews & Collection Headers (5):** Image tile grid, horizontal pill bar, editorial collection header + sort bar, sub-category links.
  - [ ] **Faceted Filter Sidebars & Sheets (6):** Category tree, price range slider (`z-range`), color swatches, size toggles, rating stars, active filter chips + clear all.
  - [ ] **Product Detail Pages (8):** Thumbnail gallery + zoom, variant picker (size/color/qty), stock indicator, specs accordion, bundle/upsell hotspot, sticky add-to-cart bar, shipping/returns summary.
  - [ ] **Quick View Modal (3):** Split image + variant selector dialog, compact add-to-bag modal.
  - [ ] **Customer Reviews & Ratings (4):** Rating breakdown histogram (`z-meter`), verified review cards, photo review strip, write-a-review form.
  - [ ] **Shopping Cart (4):** Full-page cart, slide-over cart drawer (`z-sheet`), free-shipping progress bar, promo code input + recommendations.
  - [ ] **Checkout & Orders (5):** Single-page checkout, multi-step checkout (shipping → delivery → payment), order confirmation summary, order history list, shipment tracking stepper (`z-stepper`).
  - [ ] **Storefront Nav, Footer & Templates (4):** Full storefront landing template, category collection template, PDP template, checkout flow template.

### 8. AI & Chat Interfaces (`0 → ~35`)
> [!NOTE]
> Initial blocks can ship immediately using public primitives (`z-resizable-panels`, `z-markdown`, `z-code-block`, `z-collapsible`, `z-select`, `z-dropzone`, `z-file-attachment`, `z-attachment-chip`, `z-chip`, `z-textarea`). Richer streaming/reasoning/tool-call blocks can coordinate with promoting the held-back AI/chat primitives listed in [`scripts/held-back.mjs`](../scripts/held-back.mjs).

- [ ] **Prompt Composers (7):** Minimal auto-grow composer, attachments + drag-drop tray, model/mode picker toolbar, slash-command trigger menu, voice/stop-generating state, suggestion chips above input, floating hero prompt box.
- [ ] **Chat Threads & Shells (6):** 2-pane sidebar + thread, 3-pane workspace + thread + context/artifact panel, grouped sender bubbles, date/unread dividers, support widget popover.
- [ ] **Streaming, Reasoning & Tool Calls (7):** Collapsible thinking/reasoning block, expandable tool-call args & result card, inline citations + sources drawer, code-diff review card, retry/feedback/copy action bar.
- [ ] **AI Playgrounds (5):** System prompt + temperature/max-tokens inspector, side-by-side model comparison, structured JSON output viewer, eval/test-case table.
- [ ] **Artifact Split Views (4):** Live code/markdown/document preview pane with version history switcher and copy/download toolbar.
- [ ] **Prompt Libraries & Usage (6):** Filterable prompt template cards, variable-fill launch modal, token/cost breakdown dashboard, API playground snippet switcher.

### 9. Productivity, Collab & Studio Tools (`5 → ~35`)
- Existing: `kanban`, `inbox`, `todo-list`, `issue-list`, `changelog`.
- Planned additions:
  - [ ] **Kanban & Sprints (5):** Swimlane board, WIP-limit columns, card detail drawer, sprint backlog + board switcher.
  - [ ] **Issue Trackers (5):** Grouped list by status/priority, Linear-style split issue detail + metadata rail + comments, new-issue modal, triage queue.
  - [ ] **Inbox & Messaging (4):** 3-pane folder rail + list + reading pane, threaded reply composer, bulk archive/snooze bar, notification center popover.
  - [ ] **Calendars & Scheduling (6):** Month/week/agenda switcher, Cal.com-style date + time-slot booking picker, event creation/edit modal, team availability timeline.
  - [ ] **Project Roadmaps & Checklists (5):** Milestone timeline, deliverable checklist with progress, project overview card grid, status update composer.
  - [ ] **Upload & Media Tools (3):** Multi-file upload queue with progress/retry, avatar/image cropper dialog (`z-image-cropper`), media inspector sidebar.
  - [ ] **Dense Studio / Creative / Audio Inspector Panels (7):** Flagship showcase blocks using `data-density="compact"`, `z-number-input can-scrub`, `z-color-panel`, `z-slider`, `z-toggle-button-group`, `z-toolbar`, and `z-resizable-panels` (transform/layout inspector, color/fill picker panel, layer tree + blend controls, audio mixer strip, timeline transport bar, terminal/logs split pane).

### 10. Feedback, Content, Docs & Utility (`5 → ~30`)
- Existing: `upload-progress`, `empty-state`, `not-found`, `loading-skeleton`, `cookie-banner`.
- Planned additions:
  - [ ] **Empty States (5):** First-run with template cards, zero search results, empty inbox/cleared queue, permission-gated empty state, illustration/icon variants.
  - [ ] **Error & Status Pages (6):** 403 access denied, 404 variants, 500 server error with trace ID, scheduled maintenance, offline fallback, coming-soon waitlist.
  - [ ] **Loading Skeletons (4):** Dashboard KPI + chart skeleton, data table skeleton, feed/card grid skeleton, profile/article skeleton.
  - [ ] **Wizards & Confirmation Flows (5):** Multi-step form wizard (`z-stepper`), review-and-submit summary, typed-confirmation destructive dialog, unsaved-changes guard, import mapping wizard.
  - [ ] **Docs Shells & Utility Patterns (6):** 3-column docs shell (nav + prose + scroll-spy TOC), package-manager code tabs (`npm`/`pnpm`/`yarn`), API property table, copyable CLI snippet card, feedback ("Was this helpful?") bar.
  - [ ] **System Status & Incidents (4):** Overall health banner, component uptime bar grid, incident timeline, subscribe-to-updates dialog.

---

## 4. Part C — Phased Execution Plan & Quality Bar

### Phases

- [x] **Phase 5A — Gallery Infrastructure & Re-architecture**
  - Replace eager demo globbing with lazy per-category chunks (`site/src/docs/demos/registry.ts`) + `IntersectionObserver` mounting.
  - Split catalog metadata into typed per-domain modules with auto-extracted `elements[]`.
  - Ship standalone full-width `/blocks` shell, 3-tier Domain → Category → Variant IA, legacy `/docs/blocks/*` redirects, collapsible category sidebar with counts, and chromeless `/blocks/preview/:id` route.
  - Build live Theme Preset / Light-Dark / Density / Framework sticky toolbar, iframe responsive viewport switcher (`Desktop` / `Tablet` / `Mobile` + drag resize), fullscreen/replay/copy actions, search, and element-tag filter pills.
  - Migrate the existing **60 blocks** into the cleaned-up 10-domain taxonomy with zero regressions.
  - Update `scripts/check-docs.mjs` for category-level / sharded CI crawling and update `scripts/build-llms.mjs` to index structured block recipes.

- [ ] **Phase 5B — High-Demand Core Expansion (~100–130 blocks)**
  - Marketing essentials (Heroes, Features/Bento, Pricing, CTAs, Testimonials, Footers), Navbars & App Shells, Auth & Onboarding, Dashboards/Charts, and core Data Tables.

- [ ] **Phase 5C — SaaS Depth & Ecommerce (~120–150 blocks)**
  - Full Ecommerce & Storefront suite, Settings/Billing/Security depth, CRUD/File Managers, Productivity/Calendars/Scheduling, and Dense Studio Inspector panels.

- [ ] **Phase 5D — AI/Chat, Content/Docs & Full Page Templates (~100+ blocks)**
  - AI & Chat suite (coordinating with held-back primitives where useful), Blog/Case Studies/Docs/System Status pages, and cohesive multi-section full-page templates.

### Authoring Quality Bar (Every Block)

- **Pure Zest composition:** Compose `z-*` elements and semantic tokens only; no hardcoded hex/rgb colors or raw palette values.
- **Universal adaptability:** Must look intentional across all brand presets, light & dark modes, and both default and `data-density="compact"` density.
- **Responsive & accessible:** Zero overflow at `390px`, `768px`, and `1280px`; axe-clean; proper landmarks, labels, and keyboard navigation (`docs/architecture.md`).
- **CI clean:** Passes `pnpm check:docs` with zero console errors or warnings.
- **Framework parity:** Canonical HTML (+ JS/CSS when interactive) verified alongside React, Vue, Svelte, and Solid code views (`pnpm check:framework-demos`).
