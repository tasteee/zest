import { c as Z, a as J, e as O, f as l, k as F, o as f, j as n } from "../chunks/define-element-Cn3i3xWi.js";
import { i as K } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as Q, u as W, d as X } from "../chunks/form-control-DBapV-w-.js";
import { s as Y, d as _, a as ee } from "../chunks/accessible-Db6mPmsR.js";
import { u as te, e as re } from "../chunks/field-link-O-QCzj4e.js";
import { u as ne, a as oe, r as E } from "../chunks/group-context-W2CmkHqc.js";
import { h as P } from "../chunks/slot-BEZITgh8.js";
import { u as ae } from "../chunks/use-prop-BQfR5v1d.js";
import { u as v } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as p } from "../chunks/prop-types-CXduLMJE.js";
import { u as ie } from "../chunks/locale-DQ_PhFLX.js";
const se = Z`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host {
		display: inline-flex;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-inline]) {
		width: auto;
	}

	.field {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2-5);
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
		background: var(--z-input-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-input-border-color, var(--border-default));
		border-radius: var(--z-input-radius, var(--radius-md));
		color: var(--text-primary);
		font-family: inherit;
		cursor: text;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) .field {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) .field {
		--tone: var(--accent-tertiary);
	}

	/* sizes */
	.field.is-xs {
		height: var(--control-height-xs);
		padding-inline: var(--z-input-padding-inline, var(--space-2));
		border-radius: var(--z-input-radius, var(--radius-sm));
		font-size: var(--font-size-xs);
	}
	.field.is-sm {
		height: var(--control-height-sm);
		padding-inline: var(--z-input-padding-inline, var(--space-2-5));
		font-size: var(--font-size-sm);
	}
	.field.is-md {
		height: var(--control-height-md);
		padding-inline: var(--z-input-padding-inline, var(--space-3));
		font-size: var(--font-size-sm);
	}
	.field.is-lg {
		height: var(--control-height-lg);
		padding-inline: var(--z-input-padding-inline, var(--space-3-5));
		font-size: var(--font-size-md);
	}

	.field.is-filled {
		background: var(--z-input-bg, var(--surface-subtle));
		border-color: var(--z-input-border-color, transparent);
	}

	.field.is-subtle {
		background: var(--z-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
	}

	.field.is-ghost {
		border-color: transparent;
		background: transparent;
	}

	.field:hover {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.field.is-filled:hover {
		background: var(--surface-strong);
		border-color: transparent;
	}

	.field.is-subtle:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		border-color: var(--border-default);
	}

	.field.is-focused {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
	}

	.field.is-filled.is-focused {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.field.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.field.is-ghost.is-focused,
	.field.is-ghost:active {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-invalid:not(.is-ghost) {
		border-color: var(--status-danger);
		--tone: var(--status-danger);
	}

	.field.is-ghost.is-invalid {
		--tone: var(--status-danger);
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	input {
		flex: 1 1 auto;
		min-width: 0;
		height: 100%;
		appearance: none;
		background: transparent;
		border: none;
		outline: none;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		line-height: var(--line-height-none);
		padding: 0;
	}

	input::placeholder {
		color: var(--text-secondary);
		user-select: none;
		-webkit-user-select: none;
	}

	/* kill the ugly native number spinners / search clear */
	input::-webkit-outer-spin-button,
	input::-webkit-inner-spin-button {
		appearance: none;
		margin: 0;
	}
	input[type='search']::-webkit-search-cancel-button {
		appearance: none;
	}

	.adornment {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		max-height: 100%;
		overflow: hidden;
		color: var(--text-secondary);
		flex-shrink: 0;
		cursor: default;
	}

	.adornment[hidden] {
		display: none;
	}

	.field.is-focused .adornment {
		color: var(--tone);
	}

	::slotted(svg) {
		width: 1.125em;
		height: 1.125em;
	}

	.action-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
		transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}

	.action-btn:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.action-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
	}

	.action-btn svg {
		width: 0.9375rem;
		height: 0.9375rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.count {
		font-size: var(--font-size-xs);
		font-variant-numeric: tabular-nums;
		color: var(--text-secondary);
		flex-shrink: 0;
		user-select: none;
	}
`, le = (e) => e === "xs" ? "is-xs" : e === "sm" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", I = J(
  (e) => {
    const m = ie(), w = l(), i = l(), z = l(), R = l(), [o, d] = ae("value"), j = l(o ?? ""), c = l(o ?? ""), b = l(!1), [g, S] = v(!1), [u, q] = v(!1), [M, V] = v(!1), [$, H] = v(!1), y = ne(), B = oe(e.size, y), { internals: h, isFormDisabled: L, isInvalid: A, isUserInvalid: x, validationMessage: N } = W({
      value: o ?? "",
      isDisabled: E(e.isDisabled, y),
      isReadOnly: e.isReadOnly,
      control: i,
      submitsOnEnter: !0,
      onReset: () => d(j.current),
      onRestore: (t) => {
        typeof t == "string" && d(t);
      }
    }), s = E(e.isDisabled, y, L), { accessibleName: T, descriptionText: C, errorText: D } = te({
      isRequired: e.isRequired,
      isDisabled: s,
      isReadOnly: e.isReadOnly,
      size: B,
      isInvalid: A,
      isUserInvalid: x,
      validationMessage: N
    }), k = () => {
      const t = P(z.current), r = P(R.current);
      V((a) => a === t ? a : t), H((a) => a === r ? a : r);
    };
    F(k, []), F(() => {
      const t = h == null ? void 0 : h.states;
      t && (g ? t.add("focused") : t.delete("focused"));
    }, [h, g]);
    const G = (t) => {
      var r;
      t.target === w.current && (t.preventDefault(), (r = i.current) == null || r.focus());
    }, U = ["field", le(B)].concat(e.kind && e.kind !== "outline" ? [`is-${e.kind}`] : []).concat(g ? ["is-focused"] : []).concat(x ? ["is-invalid"] : []).concat(s ? ["is-disabled"] : []).join(" ");
    return /* @__PURE__ */ f("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ f("div", { ref: w, part: "base", class: U, onpointerdown: G, children: [
        /* @__PURE__ */ n("span", { class: "adornment", hidden: !M, inert: s || void 0, children: /* @__PURE__ */ n("slot", { ref: z, name: "start", onslotchange: k }) }),
        /* @__PURE__ */ n(
          "input",
          {
            ref: i,
            part: "control",
            type: e.type === "password" && e.canReveal && u ? "text" : e.type || "text",
            value: o ?? "",
            placeholder: e.placeholder,
            maxlength: e.maxlength,
            disabled: s,
            readonly: e.isReadOnly ? !0 : void 0,
            required: e.isRequired,
            autocomplete: e.autocomplete,
            inputmode: e.inputmode,
            "aria-label": T,
            "aria-describedby": _(C, D),
            "aria-invalid": x ? "true" : void 0,
            onfocus: () => {
              c.current = o ?? "", S(!0);
            },
            onkeydown: (t) => {
              var a;
              if (!e.shouldBlurOnEscape || t.key !== "Escape" || t.isComposing) return;
              t.preventDefault(), t.stopPropagation(), b.current = !0;
              const r = c.current;
              d(r), i.current && (i.current.value = r), (a = i.current) == null || a.blur();
            },
            onblur: (t) => {
              if (S(!1), b.current) {
                b.current = !1;
                return;
              }
              const r = t.target.value;
              r !== c.current && (c.current = r, e.change({ value: r }));
            },
            onchange: (t) => t.stopPropagation(),
            oninput: (t) => {
              t.stopPropagation();
              const r = t.target.value;
              d(r), e.input({ value: r });
            }
          }
        ),
        e.doesShowCount && /* @__PURE__ */ n("span", { class: "count", "aria-live": "polite", children: e.maxlength ? `${(o ?? "").length}/${e.maxlength}` : `${(o ?? "").length}` }),
        e.canClear && !!o && !s && !e.isReadOnly && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            part: "close",
            class: "action-btn",
            "aria-label": m("clearInput"),
            onmousedown: (t) => t.preventDefault(),
            onclick: () => {
              var t;
              d(""), c.current = "", e.input({ value: "" }), e.change({ value: "" }), (t = i.current) == null || t.focus();
            },
            children: /* @__PURE__ */ f("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ n("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
              /* @__PURE__ */ n("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
            ] })
          }
        ),
        e.type === "password" && e.canReveal && !s && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            class: "action-btn",
            "aria-label": m(u ? "hidePassword" : "showPassword"),
            "aria-pressed": u ? "true" : "false",
            onmousedown: (t) => t.preventDefault(),
            onclick: () => q(!u),
            children: u ? /* @__PURE__ */ f("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ n("path", { d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" }),
              /* @__PURE__ */ n("path", { d: "M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" }),
              /* @__PURE__ */ n("line", { x1: "1", y1: "1", x2: "23", y2: "23" })
            ] }) : /* @__PURE__ */ f("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ n("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
              /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "3" })
            ] })
          }
        ),
        /* @__PURE__ */ n("span", { class: "adornment", hidden: !$, inert: s || void 0, children: /* @__PURE__ */ n("slot", { ref: R, name: "end", onslotchange: k }) })
      ] }),
      ee(C, D)
    ] });
  },
  {
    props: {
      ...Q,
      value: { type: String, reflect: !0 },
      type: { type: p("text", "email", "password", "number", "search", "tel", "url") },
      placeholder: String,
      name: { type: String, reflect: !0 },
      autocomplete: String,
      inputmode: String,
      maxlength: { type: Number, reflect: !0 },
      canClear: { type: Boolean, reflect: !0 },
      canReveal: { type: Boolean, reflect: !0 },
      doesShowCount: { type: Boolean, reflect: !0 },
      kind: { type: p("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: p("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: p("primary", "secondary", "tertiary"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isInline: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      shouldBlurOnEscape: { type: Boolean, reflect: !0 },
      input: O({ bubbles: !0, composed: !0 }),
      change: O({ bubbles: !0, composed: !0 })
    },
    styles: [se, K, Y],
    form: !0
  }
);
re(I);
X("z-input", I);
export {
  I as ZInput
};
