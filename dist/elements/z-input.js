import { c as X, a as Y, e as j, f as c, k as q, o as f, j as n } from "../chunks/define-element-Cn3i3xWi.js";
import { i as _ } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as ee, u as te, d as re } from "../chunks/form-control-B5PNRvZk.js";
import { s as ne, d as oe, a as ae } from "../chunks/accessible-Db6mPmsR.js";
import { u as ie, e as se } from "../chunks/field-link-O-QCzj4e.js";
import { u as le, a as ce, r as M } from "../chunks/group-context-W2CmkHqc.js";
import { h as V } from "../chunks/slot-BEZITgh8.js";
import { u as de } from "../chunks/use-prop-BQfR5v1d.js";
import { u as m } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as p } from "../chunks/prop-types-CXduLMJE.js";
import { u as ue } from "../chunks/locale-DQ_PhFLX.js";
const fe = X`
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
`, he = (e) => e === "xs" ? "is-xs" : e === "sm" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", $ = Y(
  (e) => {
    const b = ue(), z = c(), o = c(), R = c(), B = c(), [a, d] = de("value"), H = c(a ?? ""), s = c(a ?? ""), h = c(!1), [g, S] = m(!1), [u, L] = m(!1), [A, N] = m(!1), [T, G] = m(!1), y = le(), C = ce(e.size, y), { internals: v, isFormDisabled: U, isInvalid: Z, isUserInvalid: x, validationMessage: J } = te({
      value: a ?? "",
      isDisabled: M(e.isDisabled, y),
      isReadOnly: e.isReadOnly,
      control: o,
      submitsOnEnter: !0,
      onReset: () => d(H.current),
      onRestore: (t) => {
        typeof t == "string" && d(t);
      }
    }), i = M(e.isDisabled, y, U), { accessibleName: K, descriptionText: O, errorText: D } = ie({
      isRequired: e.isRequired,
      isDisabled: i,
      isReadOnly: e.isReadOnly,
      size: C,
      isInvalid: Z,
      isUserInvalid: x,
      validationMessage: J
    }), k = () => {
      const t = V(R.current), r = V(B.current);
      N((l) => l === t ? l : t), G((l) => l === r ? l : r);
    };
    q(k, []), q(() => {
      const t = v == null ? void 0 : v.states;
      t && (g ? t.add("focused") : t.delete("focused"));
    }, [v, g]);
    const Q = (t) => {
      var r;
      t.target === z.current && (t.preventDefault(), (r = o.current) == null || r.focus());
    }, W = ["field", he(C)].concat(e.kind && e.kind !== "outline" ? [`is-${e.kind}`] : []).concat(g ? ["is-focused"] : []).concat(x ? ["is-invalid"] : []).concat(i ? ["is-disabled"] : []).join(" ");
    return /* @__PURE__ */ f("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ f("div", { ref: z, part: "base", class: W, onpointerdown: Q, children: [
        /* @__PURE__ */ n("span", { class: "adornment", hidden: !A, inert: i || void 0, children: /* @__PURE__ */ n("slot", { ref: R, name: "start", onslotchange: k }) }),
        /* @__PURE__ */ n(
          "input",
          {
            ref: o,
            part: "control",
            type: e.type === "password" && e.canReveal && u ? "text" : e.type || "text",
            value: a ?? "",
            placeholder: e.placeholder,
            maxlength: e.maxlength,
            disabled: i,
            readonly: e.isReadOnly ? !0 : void 0,
            required: e.isRequired,
            autocomplete: e.autocomplete,
            inputmode: e.inputmode,
            "aria-label": K,
            "aria-describedby": oe(O, D),
            "aria-invalid": x ? "true" : void 0,
            onfocus: () => {
              s.current = a ?? "", S(!0);
            },
            onkeydown: (t) => {
              var E, F, P, I;
              if (t.key === "Enter" && !t.isComposing && !i && !e.isReadOnly) {
                const w = ((E = o.current) == null ? void 0 : E.value) ?? a ?? "";
                w !== s.current && (s.current = w, e.change({ value: w })), e.shouldBlurOnEnter && (h.current = !0, (F = o.current) == null || F.blur());
                return;
              }
              if (!e.shouldBlurOnEscape || t.key !== "Escape" || t.isComposing) return;
              t.preventDefault(), t.stopPropagation(), h.current = !0;
              const r = s.current, l = ((P = o.current) == null ? void 0 : P.value) ?? a ?? "";
              d(r), o.current && (o.current.value = r), l !== r && e.input({ value: r }), (I = o.current) == null || I.blur();
            },
            onblur: (t) => {
              if (S(!1), h.current) {
                h.current = !1;
                return;
              }
              const r = t.target.value;
              r !== s.current && (s.current = r, e.change({ value: r }));
            },
            onchange: (t) => t.stopPropagation(),
            oninput: (t) => {
              t.stopPropagation();
              const r = t.target.value;
              d(r), e.input({ value: r });
            }
          }
        ),
        e.doesShowCount && /* @__PURE__ */ n("span", { class: "count", "aria-live": "polite", children: e.maxlength ? `${(a ?? "").length}/${e.maxlength}` : `${(a ?? "").length}` }),
        e.canClear && !!a && !i && !e.isReadOnly && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            part: "close",
            class: "action-btn",
            "aria-label": b("clearInput"),
            onmousedown: (t) => t.preventDefault(),
            onclick: () => {
              var t;
              d(""), s.current = "", e.input({ value: "" }), e.change({ value: "" }), (t = o.current) == null || t.focus();
            },
            children: /* @__PURE__ */ f("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ n("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
              /* @__PURE__ */ n("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
            ] })
          }
        ),
        e.type === "password" && e.canReveal && !i && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            class: "action-btn",
            "aria-label": b(u ? "hidePassword" : "showPassword"),
            "aria-pressed": u ? "true" : "false",
            onmousedown: (t) => t.preventDefault(),
            onclick: () => L(!u),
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
        /* @__PURE__ */ n("span", { class: "adornment", hidden: !T, inert: i || void 0, children: /* @__PURE__ */ n("slot", { ref: B, name: "end", onslotchange: k }) })
      ] }),
      ae(O, D)
    ] });
  },
  {
    props: {
      ...ee,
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
      shouldBlurOnEnter: { type: Boolean, reflect: !0 },
      shouldBlurOnEscape: { type: Boolean, reflect: !0 },
      input: j({ bubbles: !0, composed: !0 }),
      change: j({ bubbles: !0, composed: !0 })
    },
    styles: [fe, _, ne],
    form: !0
  }
);
se($);
re("z-input", $);
export {
  $ as ZInput
};
