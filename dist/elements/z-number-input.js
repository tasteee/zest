import { c as $e, a as Te, e as we, u as je, f as B, k as q, o as Se, j as D } from "../chunks/define-element-Cn3i3xWi.js";
import { i as He } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as Ke, u as We, d as Ge } from "../chunks/form-control-B5PNRvZk.js";
import { s as Ze, d as Je, a as Qe } from "../chunks/accessible-Db6mPmsR.js";
import { u as Ye, e as _e } from "../chunks/field-link-O-QCzj4e.js";
import { u as et, a as tt, r as ke } from "../chunks/group-context-W2CmkHqc.js";
import { u as rt } from "../chunks/use-prop-BQfR5v1d.js";
import { u as A } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as Q } from "../chunks/prop-types-CXduLMJE.js";
import { u as nt } from "../chunks/locale-DQ_PhFLX.js";
import { r as ze } from "../chunks/misuse-BkfjLjP6.js";
import { h as Ee } from "../chunks/slot-BEZITgh8.js";
const it = $e`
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
	.field.is-scrubbable { cursor: ew-resize; touch-action: pan-y; }
	.field.is-scrubbable input { cursor: ew-resize; user-select: none; -webkit-user-select: none; }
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
`, st = (t) => t === "xs" ? "is-xs" : t === "sm" ? "is-sm" : t === "lg" ? "is-lg" : "is-md", O = (t) => /^-?(?:\d+|\d*\.\d+)$/.test(t), M = (t) => {
  var f;
  const k = String(t).toLowerCase(), [C, s] = k.split("e"), a = ((f = C.split(".")[1]) == null ? void 0 : f.length) || 0;
  return Math.max(0, a - Number(s || 0));
}, Re = Te(
  (t) => {
    const k = nt(), C = je(), s = B(), [a, f] = rt("value"), U = B(a), g = B(a ?? null), F = B(!1), $ = B(!1), [y, m] = A(a == null ? "" : String(a)), [x, Y] = A(!1), T = et(), _ = tt(t.size, T), j = Number(t.step), ee = Number(t.min), te = Number(t.max), w = Number.isFinite(j) && j > 0 ? j : 1, o = Number.isFinite(ee) ? ee : void 0, h = Number.isFinite(te) ? te : void 0, c = O(y) ? Number(y) : null, Ve = () => {
      if (y === "") return { flags: {} };
      if (c == null) return { flags: { badInput: !0 }, message: k("enterANumber") };
      if (o != null && c < o) return { flags: { rangeUnderflow: !0 }, message: k("valueAtLeast", { min: o }) };
      if (h != null && c > h) return { flags: { rangeOverflow: !0 }, message: k("valueAtMost", { max: h }) };
      const e = (c - (o ?? 0)) / w, r = Math.max(M(w), M(c), M(o ?? 0));
      return Math.abs(e - Math.round(e)) < 10 ** -Math.min(12, r + 2) ? { flags: {} } : { flags: { stepMismatch: !0 }, message: k("valueOnStep", { low: Number((Math.floor(e) * w + (o ?? 0)).toFixed(r)), high: Number((Math.ceil(e) * w + (o ?? 0)).toFixed(r)) }) };
    }, { internals: H, isFormDisabled: Be, isInvalid: De, isUserInvalid: K, validationMessage: Ne } = We({
      value: c != null ? String(c) : "",
      isDisabled: ke(t.isDisabled, T),
      isReadOnly: t.isReadOnly,
      control: s,
      validity: Ve(),
      submitsOnEnter: !0,
      onReset: () => {
        f(U.current), m(U.current == null ? "" : String(U.current));
      },
      onRestore: (e) => {
        typeof e == "string" && (m(e), O(e) && f(Number(e)));
      }
    }), b = ke(t.isDisabled, T, Be), { accessibleName: Oe, descriptionText: re, errorText: ne } = Ye({
      isRequired: t.isRequired,
      isDisabled: b,
      isReadOnly: t.isReadOnly,
      size: _,
      isInvalid: De,
      isUserInvalid: K,
      validationMessage: Ne
    });
    q(() => {
      var e;
      x && ((e = s.current) == null || e.select());
    }, [x]), q(() => {
      !x && !$.current && (g.current = a ?? null, m(a == null ? "" : String(a)));
    }, [a, x]);
    const Me = (e) => Math.min(h ?? 1 / 0, Math.max(o ?? -1 / 0, e)), ie = (e) => {
      const r = o ?? 0, n = r + Math.round((e - r) / w) * w, l = Math.max(M(w), M(r));
      return Me(Number(n.toFixed(Math.min(12, l))));
    }, W = (e) => {
      if (!H || b || t.isReadOnly) return;
      const r = e == null ? "" : String(e);
      H.setFormValue(r, r), H.setValidity({});
    }, V = (e) => {
      const r = ie(e);
      f(r), m(String(r)), s.current && x && (s.current.value = String(r)), W(r), r !== g.current && (g.current = r, t.change({ value: r }));
    }, Ce = (e) => {
      if (!t.canScrub || b || t.isReadOnly || e.button !== 0) return;
      const r = e.target;
      if (r != null && r.closest(".stepper, button, a, select, [tabindex]") || x && r === s.current) return;
      const n = e.currentTarget, l = e.pointerId, z = e.clientX;
      let d = e.clientX;
      const u = c ?? a ?? o ?? 0;
      let p = 0, v = !1, S = u, P = !0, me = "";
      r === s.current && e.preventDefault();
      const I = () => {
        var i;
        if (P && (P = !1, $.current = !1, v && (document.documentElement.style.cursor = me), window.removeEventListener("pointermove", ge), window.removeEventListener("pointerup", ye), window.removeEventListener("pointercancel", X), window.removeEventListener("blur", xe), window.removeEventListener("keydown", he), n.removeEventListener("lostpointercapture", X), (i = n.hasPointerCapture) != null && i.call(n, l)))
          try {
            n.releasePointerCapture(l);
          } catch {
          }
      }, pe = () => {
        const i = v;
        I(), i && S !== u && (f(u), m(String(u)), t.input({ value: u, rawValue: String(u), isValid: !0 }));
      }, he = (i) => {
        i.key === "Escape" && v && (i.preventDefault(), i.stopPropagation(), pe());
      }, ge = (i) => {
        var N;
        if (!P || i.pointerId !== l) return;
        if (i.isTrusted && i.pointerType === "mouse" && (i.buttons & 1) === 0) {
          const R = v;
          I(), R && S !== u && V(S);
          return;
        }
        if (v) {
          const R = i.clientX - d;
          d = i.clientX, p += R / (i.shiftKey ? 40 : 4);
        } else {
          if (Math.abs(i.clientX - z) < 4) return;
          v = !0, $.current = !0, me = document.documentElement.style.cursor, document.documentElement.style.cursor = "ew-resize";
          try {
            (N = n.setPointerCapture) == null || N.call(n, l);
          } catch {
          }
          const R = i.clientX - z;
          d = i.clientX, p += R / (i.shiftKey ? 40 : 4);
        }
        const E = ie(u + Math.trunc(p) * w);
        E !== S && (S = E, f(E), m(String(E)), t.input({ value: E, rawValue: String(E), isValid: !0 }));
      }, ye = (i) => {
        var N, R;
        if (!P || i.pointerId !== l) return;
        const E = v;
        I(), E ? S !== u && V(S) : r === s.current && ((N = s.current) == null || N.focus(), (R = s.current) == null || R.select());
      }, X = () => {
        pe();
      }, xe = () => {
        const i = v;
        I(), i && S !== u && V(S);
      };
      window.addEventListener("pointermove", ge), window.addEventListener("pointerup", ye), window.addEventListener("pointercancel", X), window.addEventListener("blur", xe), window.addEventListener("keydown", he), n.addEventListener("lostpointercapture", X);
    }, L = (e) => {
      if (b || t.isReadOnly) return;
      V((c ?? a ?? o ?? 0) + e * w);
    }, Fe = () => {
      var n;
      if (Y(!1), F.current) {
        F.current = !1;
        return;
      }
      const e = ((n = s.current) == null ? void 0 : n.value) ?? y, r = O(e) ? Number(e) : null;
      if (r == null) {
        if (g.current != null) {
          const l = g.current, z = String(l);
          f(l), m(z), W(l), a !== l && t.input({ value: l, rawValue: z, isValid: !0 });
        } else o != null ? V(o) : m("");
        return;
      }
      V(r);
    }, se = t.valuePrefix ?? "", oe = t.valueSuffix ?? "", ae = se.length + oe.length, le = ae > 0, ue = y !== "" && c != null, ce = `${se}${y}${oe}`, Le = le && ue && !x ? ce : y, Pe = le && ue ? ce : void 0, Ie = `--affix-length: ${ae}`, de = B(), fe = B(), [G, Xe] = A(!1), [Z, qe] = A(!1), J = () => {
      const e = Ee(de.current), r = Ee(fe.current);
      Xe((n) => n === e ? n : e), qe((n) => n === r ? n : r);
    };
    q(J, []);
    const be = G && !!t.valuePrefix, ve = Z && !!t.valueSuffix;
    q(() => {
      be && ze(C.current, "double-start", "z-number-input: both value-prefix and a start slot are set. Use one."), ve && ze(C.current, "double-end", "z-number-input: both value-suffix and an end slot are set. Use one.");
    }, [be, ve]);
    const Ae = !!(t.canScrub && !b && !t.isReadOnly && !x), Ue = ["field", st(_)].concat(t.kind && t.kind !== "outline" ? [`is-${t.kind}`] : []).concat(G ? ["has-start"] : []).concat(Z ? ["has-end"] : []).concat(x ? ["is-focused"] : []).concat(Ae ? ["is-scrubbable"] : []).concat(K ? ["is-invalid"] : []).concat(b ? ["is-disabled"] : []).join(" ");
    return /* @__PURE__ */ Se("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ Se("div", { part: "base", class: Ue, onpointerdown: Ce, children: [
        t.hasStepperButtons && /* @__PURE__ */ D("button", { part: "decrement", class: "stepper", type: "button", tabindex: "-1", disabled: b || t.isReadOnly || o != null && (c ?? a ?? o) <= o, "aria-label": k("decreaseValue"), onclick: () => L(-1), children: "−" }),
        /* @__PURE__ */ D("span", { class: "adornment is-start", hidden: !G, inert: b || void 0, children: /* @__PURE__ */ D("slot", { ref: de, name: "start", onslotchange: J }) }),
        /* @__PURE__ */ D(
          "input",
          {
            ref: s,
            part: "control",
            type: "text",
            role: "spinbutton",
            "aria-valuemin": o,
            "aria-valuemax": h,
            "aria-valuenow": c != null && Number.isFinite(c) ? c : void 0,
            inputmode: "decimal",
            value: Le,
            style: Ie,
            "aria-valuetext": Pe,
            placeholder: t.placeholder,
            disabled: b,
            readonly: t.isReadOnly ? !0 : void 0,
            required: t.isRequired,
            "aria-label": Oe,
            "aria-describedby": Je(re, ne),
            "aria-invalid": K ? "true" : void 0,
            onfocus: (e) => {
              g.current = a ?? null, Y(!0), e.target.select();
            },
            onblur: Fe,
            onkeydown: (e) => {
              var r, n, l, z;
              if (e.key === "ArrowUp") {
                e.preventDefault(), L(1);
                return;
              }
              if (e.key === "ArrowDown") {
                e.preventDefault(), L(-1);
                return;
              }
              if (e.key === "Enter" && !e.isComposing && !b && !t.isReadOnly) {
                const d = ((r = s.current) == null ? void 0 : r.value) ?? y, u = O(d) ? Number(d) : null;
                if (u != null)
                  V(u);
                else if (g.current != null) {
                  const p = g.current, v = String(p);
                  f(p), m(v), s.current && (s.current.value = v), W(p), a !== p && t.input({ value: p, rawValue: v, isValid: !0 });
                }
                t.shouldBlurOnEnter && (F.current = !0, (n = s.current) == null || n.blur());
                return;
              }
              if (t.shouldBlurOnEscape && e.key === "Escape" && !e.isComposing) {
                e.preventDefault(), e.stopPropagation(), F.current = !0;
                const d = g.current, u = d == null ? "" : String(d), p = (a ?? null) !== d || (((l = s.current) == null ? void 0 : l.value) ?? y) !== u;
                f(d ?? void 0), m(u), s.current && (s.current.value = u), p && t.input({ value: d, rawValue: u, isValid: d != null }), (z = s.current) == null || z.blur();
              }
            },
            oninput: (e) => {
              e.stopPropagation();
              const r = e.target.value;
              m(r);
              const n = O(r) ? Number(r) : null;
              n != null && f(n);
              const l = n != null && (o == null || n >= o) && (h == null || n <= h);
              t.input({ value: n, rawValue: r, isValid: l });
            }
          }
        ),
        /* @__PURE__ */ D("span", { class: "adornment is-end", hidden: !Z, inert: b || void 0, children: /* @__PURE__ */ D("slot", { ref: fe, name: "end", onslotchange: J }) }),
        t.hasStepperButtons && /* @__PURE__ */ D("button", { part: "increment", class: "stepper", type: "button", tabindex: "-1", disabled: b || t.isReadOnly || h != null && (c ?? a ?? h) >= h, "aria-label": k("increaseValue"), onclick: () => L(1), children: "+" })
      ] }),
      Qe(re, ne)
    ] });
  },
  {
    props: {
      ...Ke,
      value: { type: Number, reflect: !0 },
      min: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      step: { type: Number, reflect: !0 },
      name: { type: String, reflect: !0 },
      placeholder: String,
      valuePrefix: String,
      valueSuffix: String,
      kind: { type: Q("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: Q("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: Q("primary", "secondary", "tertiary"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      hasStepperButtons: { type: Boolean, reflect: !0 },
      canScrub: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      isInline: { type: Boolean, reflect: !0 },
      isBorderless: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      shouldBlurOnEnter: { type: Boolean, reflect: !0 },
      shouldBlurOnEscape: { type: Boolean, reflect: !0 },
      input: we({ bubbles: !0, composed: !0 }),
      change: we({ bubbles: !0, composed: !0 })
    },
    styles: [it, He, Ze],
    form: !0
  }
);
_e(Re);
Ge("z-number-input", Re);
export {
  Re as ZNumberInput
};
