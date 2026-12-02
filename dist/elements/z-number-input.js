// @ts-self-types="./z-number-input.d.ts"
import { c as Me, a as Re, e as ie, u as Oe, f as z, k as N, o as oe, j as b } from "../chunks/define-element-Cn3i3xWi.js";
import { i as Be } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as De, u as Fe, d as Ve } from "../chunks/form-control-DBapV-w-.js";
import { s as Ee, d as Le, a as Pe } from "../chunks/accessible-Db6mPmsR.js";
import { u as qe, e as Ce } from "../chunks/field-link-O-QCzj4e.js";
import { u as Ie, a as Ae, r as se } from "../chunks/group-context-W2CmkHqc.js";
import { u as Ue } from "../chunks/use-prop-BQfR5v1d.js";
import { u as M } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as P } from "../chunks/prop-types-CXduLMJE.js";
import { u as $e } from "../chunks/locale-DQ_PhFLX.js";
import { r as ae } from "../chunks/misuse-BkfjLjP6.js";
import { h as le } from "../chunks/slot-BEZITgh8.js";
const Te = Me`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host { display: inline-flex; width: fit-content; max-width: 100%; --tone: var(--accent-primary); }
	:host([is-full-width]) { width: 100%; }
	:host([is-inline]) { width: auto; }
	:host([is-hidden]) { display: none; }
	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }
	.field { display: inline-flex; align-items: stretch; width: 100%; box-sizing: border-box; min-width: 0; background: var(--z-number-input-bg, var(--control-surface)); border: var(--control-border-width) solid var(--z-number-input-border-color, var(--border-default)); border-radius: var(--z-number-input-radius, var(--radius-md)); color: var(--text-primary); font-family: inherit; overflow: hidden; transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter); }
	.field.is-xs { height: var(--control-height-xs); border-radius: var(--z-number-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.field.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.field.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.field.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.field.is-filled { background: var(--z-number-input-bg, var(--surface-subtle)); border-color: var(--z-number-input-border-color, transparent); }
	.field.is-subtle { background: var(--z-number-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-number-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.field.is-ghost { border-color: transparent; background: transparent; }
	.field:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.field.is-filled:hover { background: var(--surface-strong); border-color: transparent; }
	.field.is-subtle:hover { background: color-mix(in oklch, var(--text-primary) 8%, transparent); border-color: var(--border-default); }
	.field.is-focused { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); }
	.field.is-filled.is-focused { border-color: var(--tone); background: var(--surface-default); }
	.field.is-ghost:hover { border-color: transparent; background: color-mix(in oklch, var(--tone) 10%, transparent); }
	.field.is-ghost.is-focused, .field.is-ghost:active { border-color: transparent; background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.field.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.field.is-ghost.is-invalid { --tone: var(--status-danger); background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.field.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }
	input { flex: 1 1 auto; min-width: 0; width: calc(5ch + var(--affix-length, 0) * 1ch); appearance: textfield; background: transparent; border: 0; outline: none; color: inherit; font: inherit; text-align: center; }
	input::placeholder { color: var(--text-secondary); user-select: none; -webkit-user-select: none; }
	input::-webkit-outer-spin-button, input::-webkit-inner-spin-button { appearance: none; margin: 0; }
	:host([is-borderless]) .field:not(.is-xs) { height: auto; }
	:host([is-borderless]) .field { border: 0; border-radius: 0; background: transparent; outline: none; }
	:host([is-borderless]) .field:hover, :host([is-borderless]) .field.is-focused { background: transparent; }
	/* start / end slots: visual adornments inside the field box, outside
	   the value (a unit such as BPM, a currency sign, an icon). They stay
	   visible while editing, unlike value-prefix / value-suffix. */
	.adornment { display: inline-flex; align-items: center; gap: var(--space-1); max-height: 100%; overflow: hidden; flex-shrink: 0; color: var(--text-secondary); font-size: 0.875em; user-select: none; -webkit-user-select: none; }
	.adornment[hidden] { display: none; }
	.adornment.is-start { padding-inline-start: var(--space-2); }
	.adornment.is-end { padding-inline-end: var(--space-2); }
	:host([is-borderless]) .adornment.is-start { padding-inline-start: 0; padding-inline-end: var(--space-1); }
	:host([is-borderless]) .adornment.is-end { padding-inline-end: 0; padding-inline-start: var(--space-1); }
	.field.has-end:not(.has-start) input { text-align: end; }
	.field.has-start:not(.has-end) input { text-align: start; }
	::slotted(svg) { width: 1.125em; height: 1.125em; }
	.stepper { position: relative; display: grid; place-items: center; flex: 0 0 auto; width: 2rem; border: 0; background: transparent; color: var(--text-secondary); font: inherit; font-size: 1.125em; line-height: var(--line-height-none); cursor: pointer; user-select: none; -webkit-user-select: none; transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter); }
	.stepper:first-child { border-start-start-radius: inherit; border-end-start-radius: inherit; }
	.stepper:last-child { border-start-end-radius: inherit; border-end-end-radius: inherit; }
	.field.is-xs .stepper { width: var(--control-height-xs); padding: 0; }
	.stepper:hover:not(:disabled) { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 6%, transparent); }
	.stepper:active:not(:disabled) { background: color-mix(in oklch, var(--tone) 12%, transparent); color: var(--tone); }
	.stepper:focus-visible { position: relative; z-index: 1; outline: 2px solid var(--border-focus); outline-offset: -2px; }
	.stepper:disabled { cursor: not-allowed; opacity: 0.35; }
	@media (pointer: coarse) {
		.field { overflow: visible; }
		.stepper::after { content: ''; position: absolute; inset: -6px; }
	}
`, je = (e) => e === "xs" ? "is-xs" : e === "sm" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", q = (e) => /^-?(?:\d+|\d*\.\d+)$/.test(e), h = (e) => {
  var u;
  const d = String(e).toLowerCase(), [w, m] = d.split("e"), s = ((u = w.split(".")[1]) == null ? void 0 : u.length) || 0;
  return Math.max(0, s - Number(m || 0));
}, de = Re(
  (e) => {
    const d = $e(), w = Oe(), m = z(), [s, u] = Ue("value"), R = z(s), [v, c] = M(s == null ? "" : String(s)), [p, C] = M(!1), O = Ie(), I = Ae(e.size, O), B = Number(e.step), A = Number(e.min), U = Number(e.max), f = Number.isFinite(B) && B > 0 ? B : 1, n = Number.isFinite(A) ? A : void 0, a = Number.isFinite(U) ? U : void 0, i = q(v) ? Number(v) : null, ue = () => {
      if (v === "") return { flags: {} };
      if (i == null) return { flags: { badInput: !0 }, message: d("enterANumber") };
      if (n != null && i < n) return { flags: { rangeUnderflow: !0 }, message: d("valueAtLeast", { min: n }) };
      if (a != null && i > a) return { flags: { rangeOverflow: !0 }, message: d("valueAtMost", { max: a }) };
      const t = (i - (n ?? 0)) / f, o = Math.max(h(f), h(i), h(n ?? 0));
      return Math.abs(t - Math.round(t)) < 10 ** -Math.min(12, o + 2) ? { flags: {} } : { flags: { stepMismatch: !0 }, message: d("valueOnStep", { low: Number((Math.floor(t) * f + (n ?? 0)).toFixed(o)), high: Number((Math.ceil(t) * f + (n ?? 0)).toFixed(o)) }) };
    }, { isFormDisabled: ce, isInvalid: fe, isUserInvalid: D, validationMessage: be } = Fe({
      value: i != null ? String(i) : "",
      isDisabled: se(e.isDisabled, O),
      isReadOnly: e.isReadOnly,
      control: m,
      validity: ue(),
      submitsOnEnter: !0,
      onReset: () => {
        u(R.current), c(R.current == null ? "" : String(R.current));
      },
      onRestore: (t) => {
        typeof t == "string" && (c(t), q(t) && u(Number(t)));
      }
    }), l = se(e.isDisabled, O, ce), { accessibleName: he, descriptionText: $, errorText: T } = qe({
      isRequired: e.isRequired,
      isDisabled: l,
      isReadOnly: e.isReadOnly,
      size: I,
      isInvalid: fe,
      isUserInvalid: D,
      validationMessage: be
    });
    N(() => {
      var t;
      p && ((t = m.current) == null || t.select());
    }, [p]), N(() => {
      p || c(s == null ? "" : String(s));
    }, [s, p]);
    const j = (t) => Math.min(a ?? 1 / 0, Math.max(n ?? -1 / 0, t)), k = (t) => {
      const o = Math.max(h(f), h(t)), r = j(Number(t.toFixed(Math.min(12, o))));
      u(r), c(String(r)), e.change({ value: r });
    }, me = (t) => {
      if (!e.canScrub || l || e.isReadOnly || t.button !== 0) return;
      const o = t.clientX, r = i ?? s ?? n ?? 0;
      let y = !1, L = r;
      const ee = (g) => {
        const re = g.clientX - o;
        if (!y && Math.abs(re) < 4) return;
        y = !0;
        const Se = Math.trunc(re / 4), ze = g.shiftKey ? 0.1 : 1, ne = r + Se * f * ze, Ne = Math.max(h(f) + (g.shiftKey ? 1 : 0), h(ne)), x = j(Number(ne.toFixed(Math.min(12, Ne))));
        x !== L && (L = x, u(x), c(String(x)), e.input({ value: x, rawValue: String(x), isValid: !0 }));
      }, te = () => {
        var g;
        window.removeEventListener("pointermove", ee), window.removeEventListener("pointerup", te), y && (k(L), (g = m.current) == null || g.blur());
      };
      window.addEventListener("pointermove", ee), window.addEventListener("pointerup", te);
    }, S = (t) => {
      if (l || e.isReadOnly) return;
      k((i ?? s ?? n ?? 0) + t * f);
    }, ve = () => {
      if (C(!1), i == null) {
        s != null ? c(String(s)) : n != null ? k(n) : c("");
        return;
      }
      k(i);
    }, H = e.valuePrefix ?? "", X = e.valueSuffix ?? "", K = H.length + X.length, G = K > 0, W = v !== "" && i != null, Z = `${H}${v}${X}`, pe = G && W && !p ? Z : v, ge = G && W ? Z : void 0, xe = `--affix-length: ${K}`, J = z(), Q = z(), [F, ye] = M(!1), [V, we] = M(!1), E = () => {
      const t = le(J.current), o = le(Q.current);
      ye((r) => r === t ? r : t), we((r) => r === o ? r : o);
    };
    N(E, []);
    const Y = F && !!e.valuePrefix, _ = V && !!e.valueSuffix;
    N(() => {
      Y && ae(w.current, "double-start", "z-number-input: both value-prefix and a start slot are set. Use one."), _ && ae(w.current, "double-end", "z-number-input: both value-suffix and an end slot are set. Use one.");
    }, [Y, _]);
    const ke = ["field", je(I)].concat(e.kind && e.kind !== "outline" ? [`is-${e.kind}`] : []).concat(F ? ["has-start"] : []).concat(V ? ["has-end"] : []).concat(p ? ["is-focused"] : []).concat(D ? ["is-invalid"] : []).concat(l ? ["is-disabled"] : []).join(" ");
    return /* @__PURE__ */ oe("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ oe("div", { part: "base", class: ke, style: e.canScrub && !l && !e.isReadOnly ? "cursor: ew-resize" : void 0, onpointerdown: me, children: [
        e.hasStepperButtons && /* @__PURE__ */ b("button", { part: "decrement", class: "stepper", type: "button", tabindex: "-1", disabled: l || e.isReadOnly || n != null && (i ?? s ?? n) <= n, "aria-label": d("decreaseValue"), onclick: () => S(-1), children: "−" }),
        /* @__PURE__ */ b("span", { class: "adornment is-start", hidden: !F, inert: l || void 0, children: /* @__PURE__ */ b("slot", { ref: J, name: "start", onslotchange: E }) }),
        /* @__PURE__ */ b(
          "input",
          {
            ref: m,
            part: "control",
            type: "text",
            role: "spinbutton",
            "aria-valuemin": n,
            "aria-valuemax": a,
            "aria-valuenow": i != null && Number.isFinite(i) ? i : void 0,
            inputmode: "decimal",
            value: pe,
            style: xe,
            "aria-valuetext": ge,
            placeholder: e.placeholder,
            disabled: l,
            readonly: e.isReadOnly ? !0 : void 0,
            required: e.isRequired,
            "aria-label": he,
            "aria-describedby": Le($, T),
            "aria-invalid": D ? "true" : void 0,
            onfocus: (t) => {
              C(!0), t.target.select();
            },
            onblur: ve,
            onkeydown: (t) => {
              t.key === "ArrowUp" && (t.preventDefault(), S(1)), t.key === "ArrowDown" && (t.preventDefault(), S(-1));
            },
            oninput: (t) => {
              t.stopPropagation();
              const o = t.target.value;
              c(o);
              const r = q(o) ? Number(o) : null;
              r != null && u(r);
              const y = r != null && (n == null || r >= n) && (a == null || r <= a);
              e.input({ value: r, rawValue: o, isValid: y });
            }
          }
        ),
        /* @__PURE__ */ b("span", { class: "adornment is-end", hidden: !V, inert: l || void 0, children: /* @__PURE__ */ b("slot", { ref: Q, name: "end", onslotchange: E }) }),
        e.hasStepperButtons && /* @__PURE__ */ b("button", { part: "increment", class: "stepper", type: "button", tabindex: "-1", disabled: l || e.isReadOnly || a != null && (i ?? s ?? a) >= a, "aria-label": d("increaseValue"), onclick: () => S(1), children: "+" })
      ] }),
      Pe($, T)
    ] });
  },
  {
    props: {
      ...De,
      value: { type: Number, reflect: !0 },
      min: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      step: { type: Number, reflect: !0 },
      name: { type: String, reflect: !0 },
      placeholder: String,
      valuePrefix: String,
      valueSuffix: String,
      kind: { type: P("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: P("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: P("primary", "secondary", "tertiary"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      hasStepperButtons: { type: Boolean, reflect: !0 },
      canScrub: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      isInline: { type: Boolean, reflect: !0 },
      isBorderless: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: ie({ bubbles: !0, composed: !0 }),
      change: ie({ bubbles: !0, composed: !0 })
    },
    styles: [Te, Be, Ee],
    form: !0
  }
);
Ce(de);
Ve("z-number-input", de);
export {
  de as ZNumberInput
};
