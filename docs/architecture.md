# Zest — Field & Control Architecture

**Status:** Foundational. Accepted system rules.
**Scope:** Form controls, fields, labeling, accessibility, validation,
composition, and extension points. The single-source-of-truth principle
(Rule 1) applies to **every** Zest element, not only form elements.

> **Precedence.** This is the foundational architecture document for Zest.
> Every other design document, proposal, and API note (including any slot
> proposal) must conform to it. Where another document disagrees, this one
> wins, and the other document is wrong until it is fixed.
>
> **Before any change** to an element, prop, slot, event, or behavior, read
> this document and answer the acceptance criteria in
> [§8](#8-architectural-acceptance-criteria).
>
> **New rules land here.** When a decision sets a new rule, it is added to
> this document as a numbered rule in the same change, and logged in
> [§11](#11-rule-log). A rule that lives only in a chat, a PR, or the audit
> is not a rule yet.
>
> **Where we are today.** Zest 1.0 predates these rules and breaks several of
> them. The known gaps and the V2 plan to close them are in
> [`v2-architecture-audit.md`](./v2-architecture-audit.md). New work must
> follow these rules even where old code does not.

---

## 1. Foundational philosophy

Every Zest component must have a clearly defined responsibility, and no two
components should independently own the same responsibility.

A component may collaborate with another component, but collaboration must
not create competing sources of truth.

Zest favors composition over duplication, semantic correctness over
incidental markup, and explicit architectural contracts over
implementation-dependent behavior.

**Correctness over effort.** The size of a change never decides a design.
Zest picks the correct, intuitive design, then does the work it takes.

**Core principle:** A field composes. A control operates. A group organizes.
A form orchestrates.

These responsibilities must remain distinct.

## 2. Component responsibilities

### Controls — own behavior

Examples: `z-input`, `z-select`, `z-slider`, `z-textarea`, `z-switch`.

A control owns:

- Its value and value lifecycle.
- Its interactive behavior and focus management.
- Its disabled and read-only behavior.
- Its validation constraints, validity state, and validation APIs.
- Its keyboard and pointer interactions.
- Its events and form participation.
- Its accessible role, state, name, and value.

A control must function independently of `z-field`.

A control does not require a field wrapper to operate correctly, participate
in a form, or be accessible.

### Fields — own semantic composition

`z-field` represents one logical form field.

A field owns:

- Visible field labeling.
- The relationship between the label and control.
- Supporting descriptions and validation-message presentation.
- Required and optional indicators.
- Field-level layout and spacing.
- The accessible association of supporting information with the control.
- Field-level presentation and extension points.

A field is a semantic coordinator, not a form controller.

It does not own values, perform validation, handle user input, or manage form
submission.

### Groups — own collective semantics

A group represents multiple related controls.

A group owns:

- The group's accessible name or legend.
- Collective descriptions and instructions.
- Group-level layout.
- Relationships among grouped controls.

A group does not take ownership of each child's interaction or validation
behavior.

### Forms — own orchestration

A form or application-level form controller may coordinate:

- Submission.
- Cross-field validation.
- Form-wide state.
- External validation results.
- Reset behavior.
- Submission errors.

Individual controls remain responsible for their own validity and form
participation.

### Layout primitives — own arrangement only

Generic layout components such as rows, columns, and stacks must not acquire
field semantics simply because they arrange form controls.

Layout does not imply a semantic relationship.

## 3. System invariants

### Rule 1 — One source of truth per responsibility

Every piece of state or semantic information must have an authoritative
owner.

Other components may observe, reference, or present that information without
independently owning it.

Examples:

- The control owns whether it is required.
- The field presents the required indicator.
- The control owns whether it is invalid.
- The field presents the associated error.
- The field owns the visible field label.
- The control exposes that label as its accessible name.

There must not be two independently editable versions of the same
information that can silently disagree.

> **Library-wide.** This rule governs all of Zest: open state, selection,
> checked state, disabled state, size, tone, orientation, and any other prop.
> If a parent and a child can both set the same fact, one of them is the
> owner and the other observes. A parent must not write into a child's
> public props to impose its own state.

### Rule 2 — Visible field labels belong to fields

`z-field` is the standard mechanism for rendering the visible label
associated with a form control.

Text inputs, sliders, selects, and similar controls must not independently
render a competing external field label.

A control's accessible naming capability is distinct from visible label
rendering.

**Exception:** Components with intrinsic option labels, such as checkboxes
and radio options, may render those labels as part of their own interaction
contract. Their group label remains a group-level responsibility.

### Rule 3 — Every control must be independently accessible

A control must support accessible naming without requiring a field wrapper.

Standalone controls may receive an accessible name through standard
mechanisms such as `aria-label`, `aria-labelledby`, or an associated native
HTML label.

A field-provided visible label becomes the control's accessible name when the
control is composed within a field.

A placeholder must never be treated as a substitute for an accessible name.

### Rule 4 — Visible and accessible labels must agree

When a field supplies the visible label, that label must be represented in
the control's accessible name.

A developer must not accidentally create a visible label that conflicts with
an independently supplied accessible name.

If an explicit accessible name conflicts with the field label, Zest should
expose the configuration problem during development rather than silently
choosing an inconsistent result.

Interactive actions and decorative content adjacent to a label must not
automatically become part of the control's accessible name.

### Rule 5 — A field represents one logical control

`z-field` must associate with exactly one logical control.

It may contain additional decorative, explanatory, or interactive content in
its documented extension points, but that content must not be confused with
the primary control.

Multiple independent controls require separate fields or an appropriate
grouping abstraction.

Zest must never silently choose an arbitrary descendant as the primary
control when association is ambiguous.

### Rule 6 — Field-to-control communication is a public contract

Fields and controls must communicate through an intentional, documented
interface.

A field may:

- Establish the control's accessible label relationship.
- Supply associated description and error information.
- Request that the control receive focus.
- Observe relevant public control state.

A field must not:

- Reach into the control's private DOM implementation.
- Manipulate its value.
- Override its validation constraints.
- Intercept or redefine its events.
- Assume the existence of a particular native element inside its Shadow DOM.

The association must remain reliable if the control's internal
implementation changes.

> **Library-wide.** The same holds for any two Zest elements. A popover,
> menu, tooltip, or group talks to another element through that element's
> public contract, never through its shadow root.

### Rule 7 — Controls own validity; fields own error presentation

The control is the authoritative source of validity state.

Validation may originate from native constraints, custom validators, or
external application logic, but the resulting validity state must be
represented through the control's public contract.

The field presents the appropriate error message and maintains its
accessible association with the control.

The mere existence of error text must not independently determine validity.

An error message and a control's invalid state must remain synchronized
through an explicit contract.

A field must not implement its own parallel validation engine.

### Rule 8 — Required, disabled, and read-only states have one authority

The control owns these behavioral states.

The field may reflect them visually or semantically, but it does not
independently redefine them.

Examples:

- A required control causes the field to display its required indicator.
- A disabled control retains its disabled interaction semantics.
- A read-only control remains readable and focusable according to its
  contract.

Field-level informational content must not automatically become disabled
merely because the associated control is disabled.

### Rule 9 — Label activation must be predictable

Activating the field's visible label must focus or activate its associated
control according to that control's expected semantics.

This interaction must use a public control interface or a verified native
association.

An interactive element placed alongside the label must retain its own
interaction behavior.

For example, activating a help button must not also activate the associated
input.

### Rule 10 — Layout must never alter semantics

A field's vertical, horizontal, compact, or responsive presentation must not
change:

- Which control it labels.
- The control's accessible name.
- The association of descriptions and errors.
- Its validation behavior.
- Its interaction contract.

Orientation is presentation, not meaning.

Layout changes must preserve logical reading order, keyboard usability, and
accessibility relationships.

### Rule 11 — Shadow DOM boundaries are architectural boundaries

Zest must explicitly support correct accessibility relationships across
custom-element and Shadow DOM boundaries.

Associations must not depend on assumptions that ordinary DOM ID references
will work across independent shadow roots.

The field-to-control contract must establish accessible naming and
description relationships through mechanisms supported by the relevant
browser and accessibility APIs.

These relationships must be tested in actual browser and assistive-technology
combinations, not assumed correct from DOM inspection alone.

### Rule 12 — A field must never become a form manager

`z-field` must remain a lightweight semantic composition component.

It must not grow responsibilities for:

- Form submission.
- Cross-field dependencies.
- Asynchronous validation orchestration.
- Dirty or touched state management.
- Global form state.
- Value serialization.
- Data persistence.

These belong to controls, application state, or dedicated form orchestration
systems.

Semantic coordination is not state management.

## 4. Extension-point architecture

### Rule 13 — Extension points belong to the component that owns the region

A component may expose customization points only for regions that fall
within its responsibility.

Examples:

- Field-header content belongs to `z-field`.
- Content inside an input's border belongs to `z-input`.
- Dialog-footer content belongs to `z-dialog`.
- Custom slider-value presentation belongs to the component responsible for
  that presentation, unless the consumer deliberately places it in a
  field-level region.

A slot must not give one component authority over another component's
responsibilities.

### Rule 14 — Slot consistency is contractual, not universal

Zest must establish consistent rules for naming, placement, supported
content, styling, accessibility, and interaction.

However, components are not required to expose identical slots.

Every slot must correspond to a meaningful region of the component's public
anatomy.

Slots must not be added merely to make components appear symmetrical.

Consistency means predictable contracts, not identical APIs.

### Rule 15 — Extension points must not silently redefine behavior

Slotted content must not automatically become part of a control's accessible
name, value, validation, or interaction model.

Decorative content, informational content, and interactive content must have
distinct documented expectations.

Interactive content may invoke public component APIs but must not manipulate
private component state.

The owning component must define the boundaries of its extension points
without attempting to control arbitrary descendant implementations.

### Rule 16 — Presentation customization and state customization are different capabilities

Changing how a value appears must not implicitly change the underlying value
or its lifecycle.

For example:

- A slider owns its numeric value.
- A formatter may present that number as a percentage or decibel value.
- A field may provide a position for that presentation.
- The application may provide custom markup for displaying it.

The placement, presentation, and state responsibilities remain distinct.

### Rule 26 — One slot vocabulary

Row-edge and field-region slots come from five names only:

| Slot | Where it renders | Used on |
|------|------------------|---------|
| `start` | Before the content of a row, on the inline-start side | Controls (inside the border), badges, chips, `z-field` label row |
| `end` | After the content of a row, on the inline-end side | Controls (inside the border), badges, chips, `z-field` label row |
| `center` | The flexible middle of a label row | `z-field` label row |
| `below` | Under the control, in the field's own block | `z-field` only (replaces the `description` slot; `description` prop stays as plain-text shorthand; never holds errors) |
| `value` | Where a control prints its current value | `z-slider`, `z-meter` (at the inline end of the control's own row; the control still owns the value per Rule 16) |

- **Not row-edge slot names:** `prefix`, `suffix`, `leading`, `trailing`, `left`, `right`, `header-left`.
- **Structural slots are separate.** Structural regions such as `trigger`, `footer`, `legend`, `actions`, `error-action`, and icon wells (`icon` on `z-alert`, `z-bento-item`, `z-empty-state`, `z-step`, `z-timeline-item`) are not row-edge slots and keep their structural names.
- Adding a new row-edge slot name requires a design review and an update to this rule.

### Rule 27 — Slot hard rules

Every slot obeys these invariants:

1. **Add around, never replace inside.** Slots sit at row edges; they never open internal anatomy (track, thumb, caret, checkbox box).
2. **Logical direction only.** `start` and `end` follow writing direction (`inline-start` / `inline-end`), never physical `left` / `right`.
3. **The component owns the wrapper.** The slot renders inside a component-owned container that controls gap, alignment, padding, and sizing.
4. **Empty means invisible.** An empty slot renders no box, no gap, and no padding, updating dynamically on `slotchange`.
5. **Bounded by the row.** Slotted content is cross-axis centered and capped to the row's inner height; input text areas shrink and field labels truncate before edge slots wrap.
6. **Public APIs only.** Slotted content changes component state only through the component's public API, never private state (Rule 15).
7. **Disabled interior slots are inert.** When a control is disabled, slots inside its border are marked `inert` (blocking pointer, keyboard, and assistive tech). Read-only keeps slotted content live. Field-level slots (`z-field`) never become disabled because the control is disabled (Rule 8).
8. **Events and focus do not leak.** Clicking slotted content does not focus or activate the control by default (Rule 9). Label-row slots on `z-field` are siblings of the label element — outside its click target and outside the control's accessible name (Rules 4, 15). With `is-label-hidden`, only the label text hides; label-row slots remain visible.
9. **No private slot hooks.** No `::part` for slot internals and no slot-only CSS custom properties beyond documented sizing tokens.
10. **Shared accessibility ownership.** The component owns container semantics; consumers own accessibility for slotted content (e.g. `aria-hidden` on decorative icons, `aria-label` on slotted buttons).
11. **Documented and demonstrated.** Every slot is documented in `api-notes.json` and demonstrated in the component docs.

## 5. State, validity, and naming

### Rule 17 — Names promise only what they do

A prop's name is a promise about behavior. It must not promise anything the
element does not do.

- A prop named `label` renders visible text. If a value only names the
  element for assistive technology, it is not a label: use `aria-label` or
  `aria-labelledby`.
- `name` is never reused for naming. On a form control, `name` is the
  form-submission key.
- Elements whose `label` is visible keep it: `z-checkbox`, `z-radio`,
  `z-switch`, `z-chip`, `z-button`, `z-badge`, `z-meter`, and similar. On
  intrinsic-label controls, `label` is the visible option text and the
  default slot overrides it.
- Controls whose visible label belongs to `z-field` (Rule 2) have no
  `label` prop at all.

### Rule 18 — One validity model

Validity has exactly one source: the control.

- **Validity is read-only.** It is the result of the control's constraints
  (`is-required`, `min`, `max`, `pattern`, ...) plus one custom error slot.
- **The custom error slot is one value.** The reflected `custom-validity`
  attribute, the `customValidity` property, and `setCustomValidity()` all
  read and write the same slot. They can never disagree. Empty or absent
  means no custom error.

  ```html
  <z-input custom-validity="That email is taken"></z-input>
  ```

- **There is no `is-invalid` flag.** A flag that can say "invalid" while
  validity says "valid" is a second source of truth.
- **Invalid is shown only when it is the user's concern:**
  - Native constraints (`is-required`, `min`, `max`, `pattern`, ...) become
    `user-invalid` once the control is invalid **and** the user has
    interacted with it or tried to submit. A required empty field is invalid
    on load but not shown as invalid.
  - A non-empty `custom-validity` is an explicit error asserted by the
    application (such as an async/SPA server validation error or cross-field
    rule) and activates `user-invalid` immediately (unless the control is
    disabled or read-only), without requiring a prior blur or native submit.
    Clearing `custom-validity` returns the control to interaction-gated
    constraint validity.
- **The shown state is public.** Controls expose `:state(invalid)` and
  `:state(user-invalid)` through `ElementInternals`, and the inner control's
  `aria-invalid` follows `user-invalid`.
- **Fields hold no error text.** `z-field` shows the control's
  `validationMessage` while the control is `user-invalid`. Custom wording is
  the application's call, made through `custom-validity`. For actionable
  follow-ups (such as a "Sign in" link alongside `"Email already registered."`),
  `z-field` provides a validity-gated `error-action` slot rendered inline
  beside the control's `validationMessage` **only** while the control is
  `user-invalid`; it never creates or alters validity state and holds no
  competing error copy.
- Groups (`z-radio-group`, `z-checkbox-group`, `z-chip-group`) follow the
  same model.

### Rule 19 — A control owns its own presentation facts

Facts about how a control looks (for example `size`) live on the control,
exactly like required and disabled.

- The control must have a size when it stands alone, so the control is the
  owner.
- `z-field` reads the control's size and sizes its own label band, gap, and
  control band to match. `z-field` has no `size` prop.
- To size many controls at once, a group sets a default through the
  inherited channel (Rule 20).

### Rule 20 — Inherited state flows through a channel, never through child props

When a group imposes state on its children (disabled, a default size or
tone), it publishes that state through a shared inherited channel. Children
combine it with their own props. The group never writes a child's public
props.

Precedence is fixed:

- **Restrictive state combines.** Effective disabled is the child's own
  `is-disabled` OR inherited disabled OR form-disabled. Re-enabling a group
  can never undo a control the consumer disabled.
- **Presentation defaults yield.** The child's own `size`, `tone`, or `kind`
  wins. The nearest group default applies otherwise.
- **Group-owned state is read-only on the child.** Where a group owns a fact
  (a radio group's `value`, an accordion's open items, a stepper's step
  index), the child exposes it as derived, read-only state inside that
  group.

### Rule 21 — Misuse is reported, never guessed

When Zest cannot pick a correct answer, it reports the problem instead of
silently choosing.

- Reported with `console.warn`, once per element, in every build. There is
  no development-only build and no dev-only gate.
- The docs check fails on any console warning, so misuse in our own demos
  fails CI.
- Where behavior must still be deterministic, the documented winner applies
  (for example the field label wins over a conflicting `aria-label`, per
  Rule 4) and the report still fires.
- Reports go through `src/shared/misuse.ts` (`reportMisuse`), which warns
  once per element and per kind of problem.
- Today the reported cases are: a `z-field` holding zero or more than one
  linkable control (Rule 5); a control inside a field with an accessible
  name that differs from the field label (Rule 4); an `is-icon` button with
  no accessible name (Rule 22); a `z-toggle-button-group` with both
  `columns` and `is-vertical`; a menu item with an unknown `type`, or with
  `is-checked` on an action row; a `z-select` group with no children; and a
  `z-number-input` with both a `value-prefix`/`value-suffix` and the
  matching `start`/`end` slot.

### Rule 22 — Size and shape are one vocabulary

Button-like controls, tab lists, and single-line form controls share the same
height scale so buttons, tabs, inputs, and select triggers align in the same
row. A tab list's height includes its pill track.

- `size` is `xs | sm | md | lg`, and each step reads one
  `--control-height-*` token. No control hardcodes a height.
- `is-icon` is the square, icon-only shape modifier. It composes with every
  size, kind and tone, and means the same thing on every element that has it.
- An icon-only control is named with `aria-label` or `aria-labelledby`,
  never with `label` (Rule 17). An unnamed one is reported (Rule 21).
- A dense region (an editor, a toolbar) applies the compact preset with
  `data-density="compact"`. It can override the shared scale on that
  container. Custom scales without the preset can use `data-zest-scope`.
  Per-element height overrides are not supported.

### Rule 23 — A group that acts as one control is one tab stop

When a group is a single control (a toggle-button group, a menu), it is one
stop in the tab order.

- Roving tabindex: Tab enters on the selected item (or the first enabled
  one) and Tab again leaves the group.
- Arrow keys move focus and never change the value. Space / Enter act.
  Home / End go to the first / last enabled item. Disabled items are skipped.
- Layout decides the arrow directions, not the semantics (Rule 10): a line
  uses ←/→ (or ↑/↓ when vertical), a grid (`columns`) uses both, and
  right-to-left swaps ←/→.
- One owner for roving focus: inside a `z-toolbar`, the toolbar owns it for
  every control, including group items, and the group stands aside.

### Rule 24 — Tints never rotate hue

A tint of a tone is mixed against `transparent` in oklch, or against an
opaque neutral (a surface, border or text role) in oklab. oklch interpolates
hue, and Zest's neutrals carry a hue of their own, so mixing a tone into one
in oklch turns violet or red grey-green. The token contract test enforces
this.

### Rule 25 — Ghost controls use fill for interaction

A control with `kind="ghost"` has a transparent surface and border at rest.
Hover, press, and open or focused editing states use a background fill and
keep the border transparent. Preserve a visible focus indicator for
keyboard navigation and make validation feedback visible. An icon that tells
people what the control is, such as a dropdown arrow, shows at rest: never
only on hover, which touch does not have.

### Rule 28 — Badge, chip, and button have distinct roles

Action controls, interactive option pills, and read-only status indicators
never duplicate each other's API:

- **`z-badge`** is strictly read-only status or metadata (no selection, no
  removal, no interactive button role).
- **`z-chip`** is the interactive toggle, filter, or removable pill
  (standalone or inside `z-chip-group`).
- **`z-button`** is an action or overlay trigger with universal `start` and
  `end` slots (Rule 26); no one-off `kind="chip"` or `leading-icon` slot.

### Rule 29 — Four-element feedback taxonomy

Feedback elements are separated by persistence, placement, and live-region
semantics so each job has one element:

- **`z-alert`** — live, in-flow UI status (`role="status"`, or `role="alert"`
  for `warning` and `danger`). Compact single-row layout by default
  (expanding to two rows only when both `heading` and body copy are present),
  with inline trailing `actions` and optional `is-dismissable`.
- **`z-callout`** — static prose admonition (`role="note"`), with a leading
  3px accent bar, optional `heading`, and `is-expandable` line clamping.
  Never dismissable and never carries an action footer or live alert role.
- **`z-banner`** — full-bleed page-level announcement or status strip.
- **`z-toaster`** — transient floating confirmation overlays.

### Rule 30 — Layout primitives compose one box model and one numeric spacing scale

- **`z-box`** is a single-purpose box-model base primitive owning only
  spacing (`padding*`, `margin*`) and sizing (`width`, `height`, `min-*`,
  `max-*`, `is-inline`, `is-full-width`, `is-full-height`, `does-wrap-text`).
  It does not own flex direction or grid tracks.
- **`z-row`**, **`z-column`**, and **`z-grid`** compose the shared box-model
  props with their dedicated flex (`gap`, `gap-x`, `gap-y`, `aligns-x`,
  `aligns-y`, `does-wrap`, plus `stack-below` on `z-row`) or grid (`columns`,
  `rows`, `small-columns`..`extra-large-columns`, `min-column-width`, `gap*`,
  `aligns-x`, `aligns-y`) props.
- **No `inset*` aliases.** Padding uses `padding`, `padding-x`, and
  `padding-y` everywhere.
- **One numeric spacing scale.** Spacing attributes (`gap`, `gap-x`, `gap-y`,
  `padding*`, `margin*`, `gutter`, `space*`, `z-spacer` `size`) take numeric
  steps mapping 1:1 to `--space-N` (`0`, `1`, `2`, `3`, `4`, `6`, `8`, `12`,
  `16`, `24`, or half-steps like `1-5`) or an explicit CSS length — never
  `xs..xl` spacing keywords.

### Rule 31 — Universal `::part()` contract

Every public element exposes a documented `::part()` surface so consumers can
style internal shadow-DOM regions without hacks or private selectors (Rules
13–15):

- Every public element exposes `part="base"` on its primary shadow-root
  container.
- Shared anatomical regions use one canonical vocabulary: `base`, `control`,
  `trigger`, `panel`, `header`, `title`, `description`, `body`, `footer`,
  `label`, `icon`, `option`, `row`, `cell`, `close`.
- Domain-specific parts (`track`, `bar`, `thumb`, `marker`, `line`, `legend`,
  `image`, `caption`, `rail`, `screen`, `stage`, `controls`, `dot`, `swatch`,
  `viewport`, etc.) are added only when a region has distinct anatomy not
  covered by the canonical names.
- Slot wrappers never expose private `::part()` hooks (Rule 27 #9).
- Every exported `part` is documented in `api-notes.json` (which feeds
  `custom-elements.json` and the docs site) and enforced by the release gate.

### Rule 32 — Component tokens (`--z-*`) and `--layer-*` stacking

- The `--z-*` CSS custom-property namespace belongs exclusively to
  component-scoped customization hooks (`--z-<component>-*`).
- Floating z-index stacking uses `--layer-*` (`--layer-toolbar`, `--layer-menu`,
  `--layer-overlay`, `--layer-toast`).
- Component tokens always fall back to semantic role or structural tokens
  (never raw palette values) and never add per-element height overrides on
  single-line form or button controls (Rule 22).
- Every public consumer-facing `--z-<component>-*` hook is documented in
  `api-notes.json` with its description and default.
- A component reads its own documented hooks and never assigns them on an
  internal element. A value declared inside the shadow root beats the one
  inherited from the host, so the consumer's value would be ignored. Kind,
  tone and size rules set a private property, and the hook falls back to it:
  `var(--z-toggle-button-on-bg, var(--toggle-on-bg, ...))`.

### Rule 33 — Structural visual-identity dials & opt-in surface variants

Resting Zest UI remains flat and hairline-bordered by default, while exposing
global structural dials in `tokens.css` so themes can shift the entire system's
material character without an unstyled mode. Only what floats above the page
(menus, popovers, dialogs, toasts) casts a shadow. A selected or active item is
shown with a fill, an inset hairline, or both, never with a shadow:

- **Structural dials:** `--control-surface` (`transparent`),
  `--control-border-width` (`1px`), `--card-surface` (`transparent`),
  `--card-shadow` (`none`), `--focus-ring-offset` (`0px`), and
  `--icon-stroke-width` (`2`), alongside palette-tuned `--shadow-card`.
- **Opt-in surface variants:** Controls (`z-input`, `z-textarea`, `z-select`,
  `z-combobox`, `z-number-input`, `z-number-range-input`, `z-date-input`,
  `z-tag-input`) support `kind="filled"` and `kind="subtle"` alongside
  `outline` and `ghost`; `z-card` supports `kind="outline | filled | subtle | elevated"`
  and `z-surface` applies `--shadow-card` on `is-elevated`.

### Rule 34 — A tooltip is a label, not a surface

`z-tooltip` describes its trigger and nothing more.

- The pointer passes through it. It never covers or blocks what is under it,
  and it closes when the pointer leaves the trigger.
- Escape dismisses it, however it was opened, without taking the key from the
  page.
- Its content is display only. A preview that people move onto is a
  `z-hover-card`; links, buttons and text worth copying go in a `z-popover`.
- WCAG 1.4.13 (AA) asks that hover content can itself be hovered. The default
  does not meet that part, by decision. `is-hoverable` opts in, and then the
  tooltip can block what is under it.

---

## 6. Accessibility is a system invariant

Accessibility is not an optional feature belonging exclusively to consumers.

Zest components must make correct semantics the natural result of using
their public APIs.

Every supported field-control composition must guarantee, within the
documented contract:

- An accessible control name.
- Correct label activation.
- Proper description and error associations.
- Accurate required, disabled, and invalid semantics.
- Predictable focus behavior.
- Correct keyboard navigation.
- Stable behavior across supported layout orientations.

Developers remain responsible for the semantics of their own arbitrary
slotted content.

Zest remains responsible for the correctness of the regions and
relationships it exposes.

Accessibility responsibility follows architectural ownership.

## 7. Preferred consumer experience

The preferred API should be declarative, minimal, and free of duplicated
information.

### Standard labeled field

```html
<z-field label="Email">
	<z-input name="email"></z-input>
</z-field>
```

The field supplies the visible and accessible label relationship. The input
owns its value and form participation.

### Required field

```html
<z-field label="Email">
	<z-input name="email" is-required></z-input>
</z-field>
```

The requirement is declared on the control. The field reflects it visually.

### Standalone input

```html
<z-input aria-label="Search" placeholder="Search..."></z-input>
```

No field wrapper is required because no visible field composition is needed.

### Custom field-header content

`z-field` exposes `start`, `center`, and `end` label-row slots (Rule 26). The
consumer may place badges, help actions, or a custom value readout there
without altering the control's accessible name or transferring value ownership
to the field.

### Sized field

```html
<z-field label="Email">
	<z-input name="email" size="sm"></z-input>
</z-field>
```

Size is declared on the control. The field reads it and matches its label
and spacing (Rule 19).

### Invalid field

```html
<z-field label="Email">
	<z-input name="email" custom-validity="That email is taken."></z-input>
	<z-link slot="error-action" href="/sign-in">Sign in</z-link>
</z-field>
```

The control receives or computes its invalid state through its public
validation contract. A non-empty `custom-validity` immediately enters
`:state(user-invalid)`, and the field presents the control's
`validationMessage` alongside any optional `error-action` (Rule 18).

The consumer must not be required to duplicate validity state across
multiple independently controlled components.

## 8. Architectural acceptance criteria

Before a new component, property, slot, or behavior is introduced, its design
must answer:

1. Which component owns this responsibility?
2. Does an existing component already own it?
3. Is this behavior, semantic composition, presentation, or orchestration?
4. Is there a single authoritative source of truth?
5. Does the API work independently of private implementation details?
6. Does it preserve accessibility and interaction correctness?
7. Does it compose naturally with other Zest components?
8. Does it introduce unnecessary coupling or duplicated functionality?
9. Is the abstraction meaningful beyond the immediate implementation?
10. Can its public contract be maintained as the system evolves?
11. Does every prop name promise only what it does (Rule 17)?
12. If a parent influences a child, does it go through the inherited
    channel with the documented precedence (Rule 20)?

An extension must not be accepted solely because it is easy to implement.

## 9. Final architectural doctrine

Zest is a system of independently correct components that become more
capable through intentional composition.

Each component must own its behavior and semantics without unnecessarily
duplicating the responsibilities of others.

Composition adds capabilities by establishing relationships between
components, not by merging their responsibilities.

- A field composes.
- A control operates.
- A group organizes.
- A form orchestrates.
- A layout primitive arranges.

The system must make the correct implementation the natural implementation,
while preserving the independence, predictability, and integrity of every
component.

## 10. Process rules

- **Record every new rule here.** A decision that sets a rule is added as a
  numbered rule in this document, in the same change that makes the
  decision, and logged in §11. `AGENTS.md` carries a short form of it.
- **No compatibility shims before outside users.** Zest has no outside users
  yet. APIs change directly to the correct design. No deprecation bridges.
- **The audit is the work list, not the rulebook.**
  [`v2-architecture-audit.md`](./v2-architecture-audit.md) tracks where code
  breaks the rules. The rules themselves live only here.

## 11. Rule log

| Rule | Added | Source |
|------|-------|--------|
| 1–16 | 2026-11-21 | Foundational field and control architecture. |
| Rule 1 library-wide scope, Rule 6 library-wide scope | 2026-11-21 | Single source of truth applies to all of Zest. |
| Correctness over effort (§1) | 2026-11-21 | V2 planning. |
| 17 Names promise only what they do | 2026-11-21 | V2 decision: drop name-only `label`. |
| 18 One validity model | 2026-11-21 | V2 decision: remove `is-invalid` and field `error`. |
| 19 A control owns its own presentation facts | 2026-11-21 | V2 decision: control owns `size`. |
| 20 Inherited state flows through a channel | 2026-11-21 | V2 audit, group findings. |
| 21 Misuse is reported, never guessed | 2026-11-21 | V2 decision: `console.warn` in every build. |
| §10 Process rules | 2026-11-21 | Record rules here; no shims before outside users. |
| 22 Size and shape are one vocabulary | 2026-11-22 | Dense editor UI: `--control-height-xs`, `z-button` `xs` and `is-icon`. |
| Rule 22 shared single-line control sizes | 2026-11-28 | Extend the shared height scale to single-line form controls, including text, select, combobox, number, date, and tag inputs. |
| Rule 22 compact density preset | 2026-11-25 | Editor scale applied at the region. |
| Rule 22 tab lists | 2026-12-30 | `z-tabs` `size`: tab lists sat taller than the controls beside them. |
| 23 A group that acts as one control is one tab stop | 2026-11-22 | `z-toggle-button-group` `columns` and roving focus. |
| 24 Tints never rotate hue | 2026-11-22 | oklch mixes against neutrals turned tones grey-green. |
| 25 Ghost controls use fill for interaction | 2026-11-28 | Match ghost input and select interactions to ghost buttons. |
| Rule 21 shared reporter and case list | 2026-11-22 | `src/shared/misuse.ts`; new reported cases. |
| Rule 18 SPA custom-validity & `error-action` | 2026-11-29 | Non-empty `custom-validity` activates `:state(user-invalid)` immediately; `z-field` `error-action` slot renders actionable links only while `user-invalid`. |
| 26 One slot vocabulary | 2026-11-29 | Approved slot proposal (`docs/proposals/slots.md` + `slots-review.md`): `start`, `end`, `center`, `below`, `value`. |
| 27 Slot hard rules | 2026-11-29 | Slot invariants (logical direction, empty hidden, inert when control disabled, non-leaking focus/events). |
| 28 Badge, chip, and button roles | 2026-11-29 | Phase 1B: read-only `z-badge`, interactive `z-chip`, universal `start`/`end` on `z-button` (drop `kind="chip"`). |
| 29 Four-element feedback taxonomy | 2026-11-29 | Phase 1B: `z-alert` (live compact in-flow), `z-callout` (static prose `role="note"`), `z-banner`, `z-toaster`. |
| 30 Box model & numeric spacing scale | 2026-11-29 | Phase 1B: single-purpose `z-box`, drop `inset*`, numeric-only `--space-N` spacing attributes. |
| 31 Universal `::part()` contract | 2026-11-29 | Phase 2A: `part="base"` and canonical part vocabulary on 100% of public elements, documented in `api-notes.json` and checked at release. |
| 32 Component tokens (`--z-*`) & `--layer-*` stacking | 2026-11-29 | Phase 2A: reserve `--z-*` exclusively for documented `--z-<component>-*` hooks; move z-index vars to `--layer-*`. |
| 33 Structural visual-identity dials & surface variants | 2026-11-29 | Phase 2A: `--control-surface`, `--control-border-width`, `--card-surface`, `--card-shadow`, `--focus-ring-offset`, `--icon-stroke-width`, plus `filled`/`subtle`/`elevated` surface variants. |
| Rule 33 flat selection | 2026-12-30 | The active pill in `z-tabs` cast a shadow inside its track. |
| Rule 25 identifying icons show at rest | 2026-12-31 | The ghost `z-select` hid its arrow until hover, which left a gap and showed nothing on touch. |
| Rule 32 hooks are read, never assigned | 2026-12-31 | Toggle group items overwrote eight documented hooks, so a consumer's value was ignored. |
| 34 A tooltip is a label, not a surface | 2026-12-31 | A tooltip stayed open under the pointer and blocked the control beneath it. The hoverable part of WCAG 1.4.13 becomes the `is-hoverable` opt-in. |
