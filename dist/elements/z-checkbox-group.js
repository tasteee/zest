// @ts-self-types="./z-checkbox-group.d.ts"
import { c as j, a as T, e as K, u as Z, f as J, o as F, j as p } from "../chunks/define-element-Cn3i3xWi.js";
import { i as Q } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as W, u as X, d as Y } from "../chunks/form-control-DBapV-w-.js";
import { s as _, d as $, a as ee } from "../chunks/accessible-Db6mPmsR.js";
import { u as te, e as se } from "../chunks/field-link-O-QCzj4e.js";
import { u as re, a as ae, r as G, G as oe, b as ne } from "../chunks/group-context-W2CmkHqc.js";
import { C as le, s as ie } from "../chunks/group-channels-Dlk-rcxR.js";
import { u as ce } from "../chunks/use-prop-BQfR5v1d.js";
import { u as ue } from "../chunks/use-listener-BSg3pyHw.js";
import { o as L, l as de } from "../chunks/prop-types-CXduLMJE.js";
import { u as fe } from "../chunks/locale-DQ_PhFLX.js";
import "./z-checkbox.js";
const me = j`
	:host {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	:host([is-hidden]) {
		display: none;
	}

	.items {
		display: flex;
		flex-direction: column;
		gap: var(--z-checkbox-group-gap, var(--space-3));
	}

	:host([is-horizontal]) .items {
		flex-direction: row;
		flex-wrap: wrap;
		gap: var(--z-checkbox-group-gap, var(--space-3)) var(--space-6);
	}

	/* Children sit under the parent's label, so the hierarchy reads at a glance. */
	:host([has-select-all]:not([is-horizontal])) .items {
		padding-inline-start: calc(1.125rem + var(--space-2-5));
	}

	.select-all {
		padding-bottom: var(--space-3);
		border-bottom: var(--control-border-width) solid var(--border-default);
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: var(--z-checkbox-group-gap, var(--space-3));
		width: 100%;
	}
`, S = (e) => [...e.querySelectorAll("z-checkbox")], x = (e) => e.value != null ? e.value : e.getAttribute("value") ?? "on", v = (e) => !!(e.isDisabled || e.hasAttribute("is-disabled")), I = (e, r) => {
  const t = e.filter((o) => !v(o)), a = t.filter((o) => r.has(x(o))).length, i = t.length > 0 && a === t.length, m = a > 0 && !i;
  return { isChecked: i, isIndeterminate: m };
}, he = (e, r) => {
  if (r.length === 0) return null;
  const t = new FormData();
  for (const a of r) t.append(e, a);
  return t;
}, be = (e, r) => e.length !== r.length ? !1 : e.every((t, a) => t === r[a]), R = (e, r) => {
  const t = [];
  for (const a of S(e)) {
    const l = x(a);
    r.has(l) && !t.includes(l) && t.push(l);
  }
  for (const a of r)
    t.includes(a) || t.push(a);
  return t;
}, E = T(
  (e) => {
    const r = fe(), t = Z(), [a, l] = ce("value"), i = re(), m = ae(e.size, i), o = Array.isArray(a) ? a : [], O = J(o), y = o.length, A = new Set(o), P = () => {
      const s = y === 0;
      return !!e.isRequired && s ? { flags: { valueMissing: !0 }, message: r("selectAtLeast", { min: e.min ?? 1 }) } : s ? { flags: {} } : typeof e.min == "number" && y < e.min ? { flags: { rangeUnderflow: !0 }, message: r("selectAtLeast", { min: e.min }) } : typeof e.max == "number" && y > e.max ? { flags: { rangeOverflow: !0 }, message: r("selectAtMost", { max: e.max }) } : { flags: {} };
    }, C = S(t.current), k = { current: C.find((s) => !v(s)) }, z = t.current.getAttribute("name") ?? "", h = X({
      value: he(z, o),
      isDisabled: G(e.isDisabled, i),
      control: k,
      validity: P(),
      onReset: () => l(O.current),
      onRestore: (s) => {
        s instanceof FormData && l(s.getAll(z).map(String));
      }
    }), b = G(e.isDisabled, i, h.isFormDisabled);
    oe.useProvider(ne(i, {
      isDisabled: b,
      size: e.size,
      tone: e.tone
    })), le.useProvider({
      inGroup: !0,
      valuesKey: ie(o),
      groupHost: t.current
    });
    const { accessibleName: U, descriptionText: w, errorText: D } = te({
      isRequired: e.isRequired,
      isDisabled: b,
      size: m,
      isInvalid: h.isInvalid,
      isUserInvalid: h.isUserInvalid,
      validationMessage: h.validationMessage
    }), M = (s) => {
      be(s, o) || (l(s), e.change({ value: s }));
    };
    ue(t, "change", (s) => {
      var c, f;
      const n = s;
      if (n.target === t.current) return;
      const u = n.target;
      if (u.localName !== "z-checkbox" || (n.stopPropagation(), b || v(u))) return;
      const g = ((c = n.detail) == null ? void 0 : c.value) ?? x(u), d = new Set(o);
      (f = n.detail) != null && f.checked ? d.add(g) : d.delete(g), M(R(t.current, d));
    });
    const q = (s) => {
      if (s.stopPropagation(), b) return;
      const n = S(t.current), u = n.filter((f) => !v(f)), d = !I(n, A).isChecked, c = new Set(o);
      for (const f of u) {
        const V = x(f);
        d ? c.add(V) : c.delete(V);
      }
      M(R(t.current, c));
    }, N = (s) => {
      var n;
      s.target === t.current && ((n = k.current) == null || n.focus());
    }, B = I(C, A), H = e.selectAllLabel || r("selectAll");
    return /* @__PURE__ */ F(
      "host",
      {
        shadowDom: !0,
        tabindex: "-1",
        onfocus: N,
        children: [
          /* @__PURE__ */ F(
            "div",
            {
              class: "group",
              part: "base",
              role: "group",
              "aria-label": U,
              "aria-describedby": $(w, D),
              "aria-invalid": h.isUserInvalid ? "true" : void 0,
              children: [
                e.hasSelectAll && /* @__PURE__ */ p("div", { class: "select-all", part: "header", children: /* @__PURE__ */ p(
                  "z-checkbox",
                  {
                    size: m === "xs" ? "sm" : m,
                    isChecked: B.isChecked,
                    isIndeterminate: B.isIndeterminate,
                    isDisabled: b,
                    onchange: q,
                    children: H
                  }
                ) }),
                /* @__PURE__ */ p("div", { class: "items", part: "body", children: /* @__PURE__ */ p("slot", {}) })
              ]
            }
          ),
          ee(w, D)
        ]
      }
    );
  },
  {
    props: {
      ...W,
      value: { type: de() },
      name: { type: String, reflect: !0 },
      min: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      size: { type: L("sm", "md", "lg"), reflect: !0 },
      tone: { type: L("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      selectAllLabel: String,
      hasSelectAll: { type: Boolean, reflect: !0 },
      isHorizontal: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: K({ bubbles: !0, composed: !0 })
    },
    styles: [me, Q, _],
    form: !0
  }
);
se(E);
Y("z-checkbox-group", E);
export {
  E as ZCheckboxGroup
};
