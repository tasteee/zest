// @ts-self-types="./z-radio-group.d.ts"
import { c as S, a as C, e as I, u as P, f as j, o as H, j as R } from "../chunks/define-element-Cn3i3xWi.js";
import { i as T } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as K, u as M, d as N } from "../chunks/form-control-DBapV-w-.js";
import { s as U, d as k, a as Z } from "../chunks/accessible-Db6mPmsR.js";
import { u as J, e as Q } from "../chunks/field-link-O-QCzj4e.js";
import { u as W, r as w, G as X, b as Y } from "../chunks/group-context-W2CmkHqc.js";
import { R as _ } from "../chunks/group-channels-Dlk-rcxR.js";
import { u as $ } from "../chunks/use-prop-BQfR5v1d.js";
import { u as E } from "../chunks/use-listener-BSg3pyHw.js";
import { o as D } from "../chunks/prop-types-CXduLMJE.js";
import { u as ee } from "../chunks/locale-DQ_PhFLX.js";
import { w as re } from "../chunks/deprecate-DrGNNffe.js";
const te = S`
	:host {
		display: flex;
		flex-direction: column;
		gap: var(--z-radio-group-gap, var(--space-3));
	}

	:host([is-horizontal]),
	:host([direction='horizontal']) {
		flex-direction: row;
		gap: var(--z-radio-group-gap, var(--space-6));
	}

	:host([is-hidden]) {
		display: none;
	}

	.group {
		display: flex;
		flex-direction: inherit;
		gap: inherit;
		width: 100%;
	}
`, p = (e) => e.value != null ? e.value : e.getAttribute("value") ?? void 0, z = (e) => !!(e.isDisabled || e.hasAttribute("is-disabled")), G = (e) => [...e.querySelectorAll("z-radio")], q = C(
  (e) => {
    re({ tag: "z-radio-group", attribute: "direction", value: e.direction, flag: "is-horizontal", flagValue: "horizontal" });
    const A = ee(), n = P(), [t, l] = $("value"), F = j(t), f = W(), u = t != null && t !== "", g = G(n.current), m = { current: (u ? g.find((r) => p(r) === t) : void 0) ?? g.find((r) => !z(r)) }, { isFormDisabled: O, isInvalid: V, isUserInvalid: v, validationMessage: B } = M({
      value: u ? t : null,
      isDisabled: w(e.isDisabled, f),
      control: m,
      validity: e.isRequired && !u ? { flags: { valueMissing: !0 }, message: A("selectOneOfTheseOptions") } : { flags: {} },
      onReset: () => l(F.current),
      onRestore: (r) => {
        typeof r == "string" && l(r);
      }
    }), c = w(e.isDisabled, f, O);
    X.useProvider(Y(f, { isDisabled: c, tone: e.tone })), _.useProvider({ inGroup: !0, value: u ? t : void 0 });
    const { accessibleName: L, descriptionText: h, errorText: b } = J({
      isRequired: e.isRequired,
      isDisabled: c,
      isInvalid: V,
      isUserInvalid: v,
      validationMessage: B
    });
    return E(
      n,
      "select",
      (r) => {
        const o = r;
        if (o.target.localName !== "z-radio" || c) return;
        const s = o.detail.value;
        s !== t && (l(s), e.change({ value: s }));
      },
      { passive: !0 }
    ), /* @__PURE__ */ H(
      "host",
      {
        shadowDom: !0,
        tabindex: "-1",
        onfocus: (r) => {
          var o;
          r.target === n.current && ((o = m.current) == null || o.focus());
        },
        onkeydown: (r) => {
          const o = r.key === "ArrowDown" || r.key === "ArrowRight" ? 1 : r.key === "ArrowUp" || r.key === "ArrowLeft" ? -1 : 0;
          if (!o || c) return;
          const i = G(n.current).filter((a) => !z(a));
          if (i.length === 0) return;
          r.preventDefault();
          const s = i.findIndex((a) => a === r.target || a.contains(r.target)), y = s >= 0 ? s : i.findIndex((a) => p(a) === t), x = i[((y < 0 ? o > 0 ? -1 : 0 : y) + o + i.length) % i.length];
          x.focus();
          const d = p(x);
          d === void 0 || d === t || (l(d), e.change({ value: d }));
        },
        children: [
          /* @__PURE__ */ R(
            "div",
            {
              class: "group",
              part: "base",
              role: "radiogroup",
              "aria-label": L,
              "aria-describedby": k(h, b),
              "aria-invalid": v ? "true" : void 0,
              "aria-required": e.isRequired ? "true" : void 0,
              children: /* @__PURE__ */ R("slot", {})
            }
          ),
          Z(h, b)
        ]
      }
    );
  },
  {
    props: {
      ...K,
      value: { type: String, reflect: !0 },
      name: { type: String, reflect: !0 },
      isHorizontal: { type: Boolean, reflect: !0 },
      /** @deprecated use is-horizontal */
      direction: { type: D("vertical", "horizontal"), reflect: !0 },
      tone: { type: D("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: I({ bubbles: !0, composed: !0 })
    },
    styles: [te, T, U],
    form: !0
  }
);
Q(q);
N("z-radio-group", q);
export {
  q as ZRadioGroup
};
