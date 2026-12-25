import { c as Le, a as Ce, e as me, u as Pe, f as z, k as V, o as pe, j as b } from "../chunks/define-element-Cn3i3xWi.js";
import { i as Ie } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as qe, u as Ae, d as Ue } from "../chunks/form-control-DBapV-w-.js";
import { s as $e, d as je, a as He } from "../chunks/accessible-Db6mPmsR.js";
import { u as Te, e as Xe } from "../chunks/field-link-O-QCzj4e.js";
import { u as Ke, a as Ge, r as be } from "../chunks/group-context-W2CmkHqc.js";
import { u as We } from "../chunks/use-prop-BQfR5v1d.js";
import { u as L } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as T } from "../chunks/prop-types-CXduLMJE.js";
import { u as Ze } from "../chunks/locale-DQ_PhFLX.js";
import { r as ve } from "../chunks/misuse-BkfjLjP6.js";
import { h as ge } from "../chunks/slot-BEZITgh8.js";
const Je = Le`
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
	input { flex: 1 1 auto; min-width: 0; width: calc(5ch + var(--affix-length, 0) * 1ch); appearance: textfield; background: transparent; border: 0; outline: none; color: inherit; font: inherit; font-family: var(--font-mono); text-align: center; }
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
`, Qe = (t) => t === "xs" ? "is-xs" : t === "sm" ? "is-sm" : t === "lg" ? "is-lg" : "is-md", X = (t) => /^-?(?:\d+|\d*\.\d+)$/.test(t), v = (t) => {
  var p;
  const m = String(t).toLowerCase(), [N, a] = m.split("e"), s = ((p = N.split(".")[1]) == null ? void 0 : p.length) || 0;
  return Math.max(0, s - Number(a || 0));
}, xe = Ce(
  (t) => {
    const m = Ze(), N = Pe(), a = z(), [s, p] = We("value"), C = z(s), P = z(!1), [g, f] = L(s == null ? "" : String(s)), [x, K] = L(!1), I = Ke(), G = Ge(t.size, I), q = Number(t.step), W = Number(t.min), Z = Number(t.max), l = Number.isFinite(q) && q > 0 ? q : 1, i = Number.isFinite(W) ? W : void 0, d = Number.isFinite(Z) ? Z : void 0, o = X(g) ? Number(g) : null, ye = () => {
      if (g === "") return { flags: {} };
      if (o == null) return { flags: { badInput: !0 }, message: m("enterANumber") };
      if (i != null && o < i) return { flags: { rangeUnderflow: !0 }, message: m("valueAtLeast", { min: i }) };
      if (d != null && o > d) return { flags: { rangeOverflow: !0 }, message: m("valueAtMost", { max: d }) };
      const e = (o - (i ?? 0)) / l, r = Math.max(v(l), v(o), v(i ?? 0));
      return Math.abs(e - Math.round(e)) < 10 ** -Math.min(12, r + 2) ? { flags: {} } : { flags: { stepMismatch: !0 }, message: m("valueOnStep", { low: Number((Math.floor(e) * l + (i ?? 0)).toFixed(r)), high: Number((Math.ceil(e) * l + (i ?? 0)).toFixed(r)) }) };
    }, { isFormDisabled: we, isInvalid: ke, isUserInvalid: A, validationMessage: Se } = Ae({
      value: o != null ? String(o) : "",
      isDisabled: be(t.isDisabled, I),
      isReadOnly: t.isReadOnly,
      control: a,
      validity: ye(),
      submitsOnEnter: !0,
      onReset: () => {
        p(C.current), f(C.current == null ? "" : String(C.current));
      },
      onRestore: (e) => {
        typeof e == "string" && (f(e), X(e) && p(Number(e)));
      }
    }), u = be(t.isDisabled, I, we), { accessibleName: ze, descriptionText: J, errorText: Q } = Te({
      isRequired: t.isRequired,
      isDisabled: u,
      isReadOnly: t.isReadOnly,
      size: G,
      isInvalid: ke,
      isUserInvalid: A,
      validationMessage: Se
    });
    V(() => {
      var e;
      x && ((e = a.current) == null || e.select());
    }, [x]), V(() => {
      x || f(s == null ? "" : String(s));
    }, [s, x]);
    const Y = (e) => Math.min(d ?? 1 / 0, Math.max(i ?? -1 / 0, e)), k = (e) => {
      const r = i ?? 0, n = r + Math.round((e - r) / l) * l, h = Math.max(v(l), v(r)), S = Y(Number(n.toFixed(Math.min(12, h))));
      p(S), f(String(S)), t.change({ value: S });
    }, Ne = (e) => {
      if (!t.canScrub || u || t.isReadOnly || e.button !== 0) return;
      const r = e.target;
      if (r != null && r.closest(".stepper")) return;
      const n = e.currentTarget, h = e.pointerId, S = e.clientX, de = o ?? s ?? i ?? 0;
      let B = !1, R = de, O = !0;
      r === a.current && e.preventDefault();
      const H = () => {
        var c;
        if (O && (O = !1, window.removeEventListener("pointermove", ue), window.removeEventListener("pointerup", ce), window.removeEventListener("pointercancel", y), window.removeEventListener("blur", y), n.removeEventListener("lostpointercapture", y), (c = n.hasPointerCapture) != null && c.call(n, h)))
          try {
            n.releasePointerCapture(h);
          } catch {
          }
      }, ue = (c) => {
        var he;
        if (!O || c.pointerId !== h) return;
        if ((c.buttons & 1) === 0) {
          H(), B && k(R);
          return;
        }
        const D = c.clientX - S;
        if (!B) {
          if (Math.abs(D) < 4) return;
          B = !0;
          try {
            (he = n.setPointerCapture) == null || he.call(n, h);
          } catch {
          }
        }
        const E = Math.trunc(D / 4), F = c.shiftKey ? 0.1 : 1, fe = de + E * l * F, Ve = Math.max(v(l) + (c.shiftKey ? 1 : 0), v(fe)), w = Y(Number(fe.toFixed(Math.min(12, Ve))));
        w !== R && (R = w, p(w), f(String(w)), t.input({ value: w, rawValue: String(w), isValid: !0 }));
      }, ce = (c) => {
        var E, F;
        if (!O || c.pointerId !== h) return;
        const D = B;
        H(), D ? k(R) : r === a.current && ((E = a.current) == null || E.focus(), (F = a.current) == null || F.select());
      }, y = () => {
        H();
      };
      window.addEventListener("pointermove", ue), window.addEventListener("pointerup", ce), window.addEventListener("pointercancel", y), window.addEventListener("blur", y), n.addEventListener("lostpointercapture", y);
    }, M = (e) => {
      if (u || t.isReadOnly) return;
      k((o ?? s ?? i ?? 0) + e * l);
    }, Me = () => {
      if (K(!1), P.current) {
        P.current = !1;
        return;
      }
      if (o == null) {
        s != null ? f(String(s)) : i != null ? k(i) : f("");
        return;
      }
      k(o);
    }, _ = t.valuePrefix ?? "", ee = t.valueSuffix ?? "", te = _.length + ee.length, re = te > 0, ne = g !== "" && o != null, ie = `${_}${g}${ee}`, Be = re && ne && !x ? ie : g, Re = re && ne ? ie : void 0, Oe = `--affix-length: ${te}`, oe = z(), se = z(), [U, De] = L(!1), [$, Ee] = L(!1), j = () => {
      const e = ge(oe.current), r = ge(se.current);
      De((n) => n === e ? n : e), Ee((n) => n === r ? n : r);
    };
    V(j, []);
    const ae = U && !!t.valuePrefix, le = $ && !!t.valueSuffix;
    V(() => {
      ae && ve(N.current, "double-start", "z-number-input: both value-prefix and a start slot are set. Use one."), le && ve(N.current, "double-end", "z-number-input: both value-suffix and an end slot are set. Use one.");
    }, [ae, le]);
    const Fe = ["field", Qe(G)].concat(t.kind && t.kind !== "outline" ? [`is-${t.kind}`] : []).concat(U ? ["has-start"] : []).concat($ ? ["has-end"] : []).concat(x ? ["is-focused"] : []).concat(A ? ["is-invalid"] : []).concat(u ? ["is-disabled"] : []).join(" ");
    return /* @__PURE__ */ pe("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ pe("div", { part: "base", class: Fe, style: t.canScrub && !u && !t.isReadOnly ? "cursor: ew-resize" : void 0, onpointerdown: Ne, children: [
        t.hasStepperButtons && /* @__PURE__ */ b("button", { part: "decrement", class: "stepper", type: "button", tabindex: "-1", disabled: u || t.isReadOnly || i != null && (o ?? s ?? i) <= i, "aria-label": m("decreaseValue"), onclick: () => M(-1), children: "−" }),
        /* @__PURE__ */ b("span", { class: "adornment is-start", hidden: !U, inert: u || void 0, children: /* @__PURE__ */ b("slot", { ref: oe, name: "start", onslotchange: j }) }),
        /* @__PURE__ */ b(
          "input",
          {
            ref: a,
            part: "control",
            type: "text",
            role: "spinbutton",
            "aria-valuemin": i,
            "aria-valuemax": d,
            "aria-valuenow": o != null && Number.isFinite(o) ? o : void 0,
            inputmode: "decimal",
            value: Be,
            style: Oe,
            "aria-valuetext": Re,
            placeholder: t.placeholder,
            disabled: u,
            readonly: t.isReadOnly ? !0 : void 0,
            required: t.isRequired,
            "aria-label": ze,
            "aria-describedby": je(J, Q),
            "aria-invalid": A ? "true" : void 0,
            onfocus: (e) => {
              K(!0), e.target.select();
            },
            onblur: Me,
            onkeydown: (e) => {
              var r;
              e.key === "ArrowUp" && (e.preventDefault(), M(1)), e.key === "ArrowDown" && (e.preventDefault(), M(-1)), t.shouldBlurOnEscape && e.key === "Escape" && !e.isComposing && (e.preventDefault(), e.stopPropagation(), P.current = !0, f(s == null ? "" : String(s)), (r = a.current) == null || r.blur());
            },
            oninput: (e) => {
              e.stopPropagation();
              const r = e.target.value;
              f(r);
              const n = X(r) ? Number(r) : null;
              n != null && p(n);
              const h = n != null && (i == null || n >= i) && (d == null || n <= d);
              t.input({ value: n, rawValue: r, isValid: h });
            }
          }
        ),
        /* @__PURE__ */ b("span", { class: "adornment is-end", hidden: !$, inert: u || void 0, children: /* @__PURE__ */ b("slot", { ref: se, name: "end", onslotchange: j }) }),
        t.hasStepperButtons && /* @__PURE__ */ b("button", { part: "increment", class: "stepper", type: "button", tabindex: "-1", disabled: u || t.isReadOnly || d != null && (o ?? s ?? d) >= d, "aria-label": m("increaseValue"), onclick: () => M(1), children: "+" })
      ] }),
      He(J, Q)
    ] });
  },
  {
    props: {
      ...qe,
      value: { type: Number, reflect: !0 },
      min: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      step: { type: Number, reflect: !0 },
      name: { type: String, reflect: !0 },
      placeholder: String,
      valuePrefix: String,
      valueSuffix: String,
      kind: { type: T("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: T("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: T("primary", "secondary", "tertiary"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      hasStepperButtons: { type: Boolean, reflect: !0 },
      canScrub: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      isInline: { type: Boolean, reflect: !0 },
      isBorderless: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      shouldBlurOnEscape: { type: Boolean, reflect: !0 },
      input: me({ bubbles: !0, composed: !0 }),
      change: me({ bubbles: !0, composed: !0 })
    },
    styles: [Je, Ie, $e],
    form: !0
  }
);
Xe(xe);
Ue("z-number-input", xe);
export {
  xe as ZNumberInput
};
