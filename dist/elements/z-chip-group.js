// @ts-self-types="./z-chip-group.d.ts"
import { c as P, a as I, e as q, u as L, f as E, o as U, j as z } from "../chunks/define-element-Cn3i3xWi.js";
import { i as j } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as k, u as K, d as N } from "../chunks/form-control-DBapV-w-.js";
import { s as T, d as H, a as Z } from "../chunks/accessible-Db6mPmsR.js";
import { u as J, e as Q } from "../chunks/field-link-O-QCzj4e.js";
import { u as W, a as X, r as C, G as Y, b as _ } from "../chunks/group-context-W2CmkHqc.js";
import { a as $, s as ee } from "../chunks/group-channels-Dlk-rcxR.js";
import { u as te } from "../chunks/use-prop-BQfR5v1d.js";
import { u as se } from "../chunks/use-listener-BSg3pyHw.js";
import { o as h, l as re } from "../chunks/prop-types-CXduLMJE.js";
import { u as ie } from "../chunks/locale-DQ_PhFLX.js";
import "./z-chip.js";
const oe = P`
	:host {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--z-chip-group-gap, var(--space-2));
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.group {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: inherit;
		min-width: 0;
		width: 100%;
	}

	:host([size='sm']) {
		gap: var(--z-chip-group-gap, var(--space-1-5));
	}
	:host([size='lg']) {
		gap: var(--z-chip-group-gap, var(--space-2-5));
	}
`, v = (e) => [...e.querySelectorAll("z-chip")], V = (e) => {
  var i;
  return e.value != null ? e.value : e.getAttribute("value") ?? ((i = e.textContent) == null ? void 0 : i.trim()) ?? "";
}, g = (e) => !!(e.isDisabled || e.hasAttribute("is-disabled")), ne = (e, i) => {
  if (i.length === 0) return null;
  const t = new FormData();
  for (const o of i) t.append(e, o);
  return t;
}, ae = (e) => e === "ArrowRight" || e === "ArrowDown" ? 1 : e === "ArrowLeft" || e === "ArrowUp" ? -1 : 0, le = (e, i) => {
  const t = [];
  for (const o of v(e)) {
    const a = V(o);
    i.has(a) && !t.includes(a) && t.push(a);
  }
  for (const o of i)
    t.includes(o) || t.push(o);
  return t;
}, A = I(
  (e) => {
    const i = ie(), t = L(), [o, a] = te("value"), f = W(), S = X(e.size, f), y = Array.isArray(o) ? o : [], d = e.isMultiple ? y : y.slice(0, 1), F = E(d), G = d.length === 0, R = !!e.isRequired && G, b = t.current.getAttribute("name") ?? "", w = { current: v(t.current).find((s) => !g(s)) }, B = { flags: { valueMissing: !0 }, message: i("selectOneOfTheseOptions") }, M = { flags: {} }, p = K({
      value: ne(b, d),
      isDisabled: C(e.isDisabled, f),
      control: w,
      validity: R ? B : M,
      onReset: () => a(F.current),
      onRestore: (s) => {
        s instanceof FormData && a(s.getAll(b).map(String));
      }
    }), m = C(e.isDisabled, f, p.isFormDisabled);
    Y.useProvider(_(f, {
      isDisabled: m,
      size: e.size,
      tone: e.tone,
      kind: e.kind
    })), $.useProvider({
      inGroup: !0,
      valuesKey: ee(d)
    });
    const { accessibleName: O, descriptionText: x, errorText: D } = J({
      isRequired: e.isRequired,
      isDisabled: m,
      size: S,
      isInvalid: p.isInvalid,
      isUserInvalid: p.isUserInvalid,
      validationMessage: p.validationMessage
    });
    return se(t, "select", (s) => {
      const r = s, n = r.target;
      if (n.localName !== "z-chip" || (r.stopPropagation(), m || g(n))) return;
      const u = r.detail.value ?? V(n);
      let c;
      if (e.isMultiple) {
        const l = new Set(d);
        r.detail.selected ? l.add(u) : l.delete(u), c = le(t.current, l);
      } else
        c = r.detail.selected ? [u] : [];
      a(c), e.change({ value: c });
    }), /* @__PURE__ */ U(
      "host",
      {
        shadowDom: !0,
        tabindex: "-1",
        onfocus: (s) => {
          var r;
          s.target === t.current && ((r = w.current) == null || r.focus());
        },
        onkeydown: (s) => {
          const r = ae(s.key);
          if (!r || m) return;
          const n = v(t.current).filter((l) => !g(l));
          if (n.length === 0) return;
          const u = n.findIndex((l) => l.matches(":focus-within"));
          if (u < 0) return;
          s.preventDefault();
          const c = (u + r + n.length) % n.length;
          n[c].focus();
        },
        children: [
          /* @__PURE__ */ z(
            "div",
            {
              class: "group",
              part: "base",
              role: "group",
              "aria-label": O,
              "aria-describedby": H(x, D),
              "aria-invalid": p.isUserInvalid ? "true" : void 0,
              children: /* @__PURE__ */ z("slot", {})
            }
          ),
          Z(x, D)
        ]
      }
    );
  },
  {
    props: {
      ...k,
      value: { type: re() },
      name: { type: String, reflect: !0 },
      tone: { type: h("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      size: { type: h("sm", "md", "lg"), reflect: !0 },
      kind: { type: h("outline", "soft"), reflect: !0 },
      isMultiple: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: q({ bubbles: !0, composed: !0 })
    },
    styles: [oe, j, T],
    form: !0
  }
);
Q(A);
N("z-chip-group", A);
export {
  A as ZChipGroup
};
