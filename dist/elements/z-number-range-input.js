// @ts-self-types="./z-number-range-input.d.ts"
import { c as H, a as T, e as S, u as $, f as B, o as F, j as y } from "../chunks/define-element-Cn3i3xWi.js";
import { i as E } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as G, u as W, d as Z } from "../chunks/form-control-DBapV-w-.js";
import { s as J, d as K, a as Q } from "../chunks/accessible-Db6mPmsR.js";
import { u as X, e as Y } from "../chunks/field-link-O-QCzj4e.js";
import { u as _, a as ee, r as C } from "../chunks/group-context-W2CmkHqc.js";
import { u as re } from "../chunks/use-prop-BQfR5v1d.js";
import { o as x, t as te } from "../chunks/prop-types-CXduLMJE.js";
import { u as ae } from "../chunks/locale-DQ_PhFLX.js";
import "./z-number-input.js";
const oe = H`
	:host { display: inline-block; width: fit-content; max-width: 100%; --tone: var(--accent-primary); }
	:host([is-full-width]) { display: block; width: 100%; }
	:host([is-hidden]) { display: none; }
	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }
	.row { display: flex; align-items: stretch; box-sizing: border-box; width: 100%; background: var(--z-number-range-input-bg, var(--control-surface)); border: var(--control-border-width) solid var(--z-number-range-input-border-color, var(--border-default)); border-radius: var(--z-number-range-input-radius, var(--radius-md)); color: var(--text-primary); overflow: hidden; transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter); }
	.row.is-xs { height: var(--control-height-xs); border-radius: var(--z-number-range-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.row.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.row.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.row.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.row.is-filled { background: var(--z-number-range-input-bg, var(--surface-subtle)); border-color: var(--z-number-range-input-border-color, transparent); }
	.row.is-subtle { background: var(--z-number-range-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-number-range-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.row.is-ghost { border-color: transparent; background: transparent; }
	.row:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.row.is-filled:hover { background: var(--surface-strong); border-color: transparent; }
	.row.is-subtle:hover { background: color-mix(in oklch, var(--text-primary) 8%, transparent); border-color: var(--border-default); }
	.row:focus-within { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }
	.row.is-filled:focus-within { border-color: var(--tone); background: var(--surface-default); }
	.row.is-ghost:hover { border-color: transparent; background: color-mix(in oklch, var(--tone) 10%, transparent); }
	.row.is-ghost:focus-within { border-color: transparent; background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.row.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.row.is-ghost.is-invalid { --tone: var(--status-danger); background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.row.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }
	z-number-input { flex: 1 1 0; min-width: 0; }
	.separator { display: flex; align-items: center; padding-inline: var(--space-1); color: var(--text-secondary); user-select: none; -webkit-user-select: none; }
`, d = (e) => {
  if (e == null || e === "") return null;
  const a = Number(e);
  return Number.isFinite(a) ? a : null;
}, ne = (e) => {
  const a = Array.isArray(e) ? e : [];
  return [d(a[0]), d(a[1])];
}, ie = (e, a) => Array.isArray(a) ? e[0] === a[0] && e[1] === a[1] : !1, D = T(
  (e) => {
    const a = $(), u = ae(), [P, h] = re("value"), c = ne(P), o = c[0], n = c[1], p = B(null), w = B(), g = _(), m = ee(e.size, g);
    p.current === null && (p.current = c);
    const V = () => {
      const r = new FormData(), t = a.current.getAttribute("name") ?? "", i = o !== null, s = n !== null;
      return i && r.append(t, String(o)), s && r.append(t, String(n)), r;
    }, O = (r) => {
      if (!(r instanceof FormData)) return;
      const i = a.current.getAttribute("name") ?? "", s = r.getAll(i).map(Number);
      h([d(s[0]), d(s[1])]);
    }, N = !!e.isRequired && o !== null && n === null, l = W({
      value: V(),
      isDisabled: C(e.isDisabled, g),
      isReadOnly: e.isReadOnly,
      control: w,
      validity: N ? { flags: { valueMissing: !0 }, message: u("invalidValue") } : void 0,
      onReset: () => h(p.current),
      onRestore: O
    }), f = C(e.isDisabled, g, l.isFormDisabled), { accessibleName: U, descriptionText: z, errorText: k } = X({
      isRequired: e.isRequired,
      isDisabled: f,
      isReadOnly: e.isReadOnly,
      size: m,
      isInvalid: l.isInvalid,
      isUserInvalid: l.isUserInvalid,
      validationMessage: l.validationMessage
    }), q = (r, t) => {
      const i = r === "lower";
      return i && t !== null && n !== null && t > n ? [n, n] : !i && t !== null && o !== null && t < o ? [o, o] : i ? [t, n] : [o, t];
    }, v = (r, t, i) => {
      var R;
      i.stopPropagation();
      const s = d((R = i.detail) == null ? void 0 : R.value), b = q(r, s);
      ie(b, c) && t === "input" || (h(b), e[t]({ value: b }));
    }, I = `is-${m}`, A = e.kind && e.kind !== "outline" ? `is-${e.kind}` : "", L = l.isUserInvalid ? "is-invalid" : "", j = ["row", I, A, L, f ? "is-disabled" : ""].filter(Boolean).join(" "), M = K(z, k);
    return /* @__PURE__ */ F("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ F("div", { part: "base", class: j, role: "group", "aria-label": U, "aria-describedby": M, "aria-invalid": l.isUserInvalid ? "true" : void 0, children: [
        /* @__PURE__ */ y(
          "z-number-input",
          {
            ref: w,
            part: "control",
            "aria-label": u("lowerValue"),
            value: o,
            min: e.min,
            max: n ?? e.max,
            step: e.step,
            size: m,
            tone: e.tone,
            placeholder: e.lowerPlaceholder,
            valuePrefix: e.valuePrefix,
            valueSuffix: e.valueSuffix,
            isBorderless: !0,
            isDisabled: f,
            isReadOnly: e.isReadOnly,
            isRequired: e.isRequired,
            hasStepperButtons: e.hasStepperButtons,
            oninput: (r) => v("lower", "input", r),
            onchange: (r) => v("lower", "change", r)
          }
        ),
        /* @__PURE__ */ y("span", { part: "separator", class: "separator", "aria-hidden": "true", children: u("rangeSeparator") }),
        /* @__PURE__ */ y(
          "z-number-input",
          {
            part: "control",
            "aria-label": u("upperValue"),
            value: n,
            min: o ?? e.min,
            max: e.max,
            step: e.step,
            size: m,
            tone: e.tone,
            placeholder: e.upperPlaceholder,
            valuePrefix: e.valuePrefix,
            valueSuffix: e.valueSuffix,
            isBorderless: !0,
            isDisabled: f,
            isReadOnly: e.isReadOnly,
            isRequired: e.isRequired,
            hasStepperButtons: e.hasStepperButtons,
            oninput: (r) => v("upper", "input", r),
            onchange: (r) => v("upper", "change", r)
          }
        )
      ] }),
      Q(z, k)
    ] });
  },
  {
    props: {
      ...G,
      value: { type: te() },
      min: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      step: { type: Number, reflect: !0 },
      name: { type: String, reflect: !0 },
      lowerPlaceholder: String,
      upperPlaceholder: String,
      valuePrefix: String,
      valueSuffix: String,
      kind: { type: x("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: x("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: x("primary", "secondary", "tertiary"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      hasStepperButtons: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: S({ bubbles: !0, composed: !0 }),
      change: S({ bubbles: !0, composed: !0 })
    },
    styles: [oe, E, J],
    form: !0
  }
);
Y(D);
Z("z-number-range-input", D);
export {
  D as ZNumberRangeInput
};
