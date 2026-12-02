// @ts-self-types="./z-field.d.ts"
import { c as J, a as K, u as Q, f as s, k as j, j as e, o as p, d as X } from "../chunks/define-element-Cn3i3xWi.js";
import { u as a } from "../chunks/hooks-Bi6WwU8Q.js";
import { r as Y, F as A, a as q, b as ee } from "../chunks/field-link-O-QCzj4e.js";
import { i as te } from "../chunks/interaction-styles-DuizKgDH.js";
import { r as ne, h as f } from "../chunks/slot-BEZITgh8.js";
const ie = J`
	:host {
		display: block;
		width: 100%;
		--field-control-height: var(--control-height-md);
	}

	.field.size-xs { --field-control-height: var(--control-height-xs); }
	.field.size-sm { --field-control-height: var(--control-height-sm); }
	.field.size-md { --field-control-height: var(--control-height-md); }
	.field.size-lg { --field-control-height: var(--control-height-lg); }

	/* minmax(0, 1fr) rather than the implicit auto track: an auto track is
	   floored at its content's min-content width, so a field in a narrow
	   container (a grid cell, a split pane) grew past it and overlapped its
	   neighbour instead of letting the control shrink. */
	.field { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--z-field-gap, var(--field-gap)); }

	/* Labels stay in normal flow and align with the control's outer edge. This
	   works on every surface and for every control shape without painting a
	   theme-dependent patch or shadow over a border. The fixed height keeps
	   mixed rows aligned even when a theme uses different font metrics. */
	.header { display: flex; align-items: center; gap: var(--space-2); height: var(--field-label-height); min-width: 0; }
	.header[hidden] { display: none; }

	.slot-start, .slot-center, .slot-end { display: inline-flex; align-items: center; gap: var(--space-2); min-width: 0; max-height: 100%; }
	.slot-start, .slot-end { flex-shrink: 0; }
	.slot-center { flex: 1 1 auto; }
	.slot-end { margin-inline-start: auto; }
	.slot-start[hidden], .slot-center[hidden], .slot-end[hidden] { display: none; }

	.label { min-width: 0; color: var(--z-field-label-color, var(--text-primary)); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium); line-height: var(--line-height-tight); letter-spacing: normal; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; user-select: none; -webkit-user-select: none; }
	.required { color: var(--status-danger); }

	/* The band. Whatever is slotted sits vertically centred in a row of the
	   control height, which is what lets a switch and a select agree. */
	.control { display: flex; align-items: center; min-width: 0; min-height: var(--field-control-height); }

	/* The slotted control is a flex item, so its automatic minimum size is its
	   own min-content — the last place the field could still be forced wider
	   than the space it was given. Controls set min-width: 0 on their inner
	   input already; this carries that the rest of the way out. */
	.control ::slotted(*) { min-width: 0; max-width: 100%; }

	.description, .error { font-size: var(--font-size-sm); line-height: var(--line-height-snug); }
	.description { color: var(--text-secondary); }
	.description ::slotted(*) { color: var(--text-secondary); }
	.description[hidden] { display: none; }

	.error { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-1-5); color: var(--status-danger); }
	.error[hidden] { display: none; }
	.error-action { display: inline-flex; align-items: baseline; gap: var(--space-1-5); }
	.error-action[hidden] { display: none; }

	/* Horizontal puts the label in its own column left of the control. The
	   label band takes the control's height so the text centres on it, and
	   the error and description line up under the control. */
	:host([is-horizontal]) .field { grid-template-columns: max-content minmax(0, 1fr); column-gap: var(--space-4); align-items: start; }
	:host([is-horizontal]) .header { grid-column: 1; grid-row: 1; height: var(--field-control-height); }
	:host([is-horizontal]) .control { grid-column: 2; grid-row: 1; justify-content: flex-end; }
	:host([is-horizontal][is-start]) .control { justify-content: flex-start; }
	:host([is-space-between]) .control { justify-content: flex-end; }
	:host([is-horizontal]) .error, :host([is-horizontal]) .description { grid-column: 2; }

	.is-visually-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
`, re = K(
  (n) => {
    const _ = Q(), b = s(), y = s(), z = s(), E = s(), w = s(), R = s(), o = s(null), d = s(null), [S, D] = a(!1), [k, I] = a(!1), [C, M] = a(!1), [H, N] = a(!1), [G, O] = a(!1), [r, v] = a(null), L = () => {
      d.current && (d.current.control.removeEventListener(A, d.current.listener), d.current = null), o.current && (o.current.unlinkField(), o.current = null);
    }, x = () => {
      const c = b.current;
      if (!c) return;
      const g = c.assignedElements({ flatten: !0 }), i = Y(_.current, g);
      if (o.current && o.current !== i && L(), !i) {
        v(null);
        return;
      }
      if (o.current !== i) {
        o.current = i;
        const h = () => v(q(i));
        i.addEventListener(A, h), d.current = { control: i, listener: h };
      }
      const m = ne(w.current) || n.description;
      i.linkField({ labelText: n.label, descriptionText: m }), v(q(i));
    }, l = () => {
      const c = f(y.current), g = f(z.current), i = f(E.current), m = f(w.current), h = f(R.current);
      D((t) => t === c ? t : c), I((t) => t === g ? t : g), M((t) => t === i ? t : i), N((t) => t === m ? t : m), O((t) => t === h ? t : h);
    };
    j(() => {
      l(), x();
    }, [n.label, n.description, H]), j(() => () => L(), []);
    const P = () => {
      o.current && ee(o.current);
    }, U = (r == null ? void 0 : r.size) ?? "md", V = !!(r != null && r.isRequired), B = r != null && r.isUserInvalid ? r.validationMessage : "", T = !!B, u = S || k || C, F = !n.label && !u && n.isLabelReserved, W = !!n.label || u || F, Z = !!n.isLabelHidden && !u, $ = !!n.isLabelHidden && u;
    return /* @__PURE__ */ e("host", { shadowDom: !0, children: /* @__PURE__ */ p("div", { class: `field size-${U}`, part: "base", children: [
      /* @__PURE__ */ p(
        "div",
        {
          class: Z ? "header is-visually-hidden" : "header",
          part: "header",
          hidden: !W,
          "aria-hidden": F ? "true" : void 0,
          children: [
            /* @__PURE__ */ e("span", { class: "slot-start", hidden: !S, children: /* @__PURE__ */ e("slot", { ref: y, name: "start", onslotchange: l }) }),
            n.label && /* @__PURE__ */ p("span", { class: $ ? "label is-visually-hidden" : "label", part: "label", onclick: P, children: [
              n.label,
              V && /* @__PURE__ */ e("span", { class: "required", "aria-hidden": "true", children: " *" })
            ] }),
            /* @__PURE__ */ e("span", { class: "slot-center", hidden: !k, children: /* @__PURE__ */ e("slot", { ref: z, name: "center", onslotchange: l }) }),
            /* @__PURE__ */ e("span", { class: "slot-end", hidden: !C, children: /* @__PURE__ */ e("slot", { ref: E, name: "end", onslotchange: l }) })
          ]
        }
      ),
      /* @__PURE__ */ e("div", { class: "control", part: "control", children: /* @__PURE__ */ e("slot", { ref: b, onslotchange: x }) }),
      /* @__PURE__ */ p("div", { class: "error", part: "error", "aria-live": "polite", hidden: !T, children: [
        /* @__PURE__ */ e("span", { class: "error-message", children: B }),
        /* @__PURE__ */ e("span", { class: "error-action", hidden: !G, children: /* @__PURE__ */ e("slot", { ref: R, name: "error-action", onslotchange: l }) })
      ] }),
      /* @__PURE__ */ e("div", { class: "description", part: "description", hidden: T || !n.description && !H, children: /* @__PURE__ */ e(
        "slot",
        {
          ref: w,
          name: "below",
          onslotchange: () => {
            l(), x();
          },
          children: n.description
        }
      ) })
    ] }) });
  },
  {
    props: {
      label: String,
      description: String,
      isLabelHidden: { type: Boolean, reflect: !0 },
      isLabelReserved: { type: Boolean, reflect: !0 },
      isHorizontal: { type: Boolean, reflect: !0 },
      isSpaceBetween: { type: Boolean, reflect: !0 }
    },
    styles: [ie, te]
  }
);
X("z-field", re);
export {
  re as ZField
};
