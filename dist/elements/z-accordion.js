// @ts-self-types="./z-accordion.d.ts"
import { c as v, a as m, e as b, u as f, j as s, d as y } from "../chunks/define-element-Cn3i3xWi.js";
import { i as h } from "../chunks/interaction-styles-DuizKgDH.js";
import { A as g, s as z } from "../chunks/group-channels-Dlk-rcxR.js";
import { u as A } from "../chunks/use-prop-BQfR5v1d.js";
import { u as V } from "../chunks/use-listener-BSg3pyHw.js";
import { o as w, l as x } from "../chunks/prop-types-CXduLMJE.js";
const E = v`
	:host {
		display: block;
		border: var(--control-border-width) solid var(--z-accordion-border-color, var(--border-default));
		border-radius: var(--z-accordion-radius, var(--radius-lg));
		padding: 0 var(--z-accordion-padding-inline, var(--space-6));
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: block;
	}

	::slotted(z-collapsible:not(:first-child)) {
		border-top: var(--control-border-width) solid var(--z-accordion-border-color, var(--border-default));
	}
`, H = m(
  (r) => {
    const o = f(), [l, u] = A("value"), i = Array.isArray(l) ? l : [], t = r.type === "multiple" ? i : i.slice(0, 1);
    return g.useProvider({
      inGroup: !0,
      openKey: z(t),
      accordionHost: o.current
    }), V(o, "toggle", (p) => {
      const n = p, c = n.target;
      if (c.parentElement !== o.current || c.localName !== "z-collapsible") return;
      const e = n.detail;
      if (!e || !e.value) return;
      const d = e.open ? r.type === "multiple" ? [...t.filter((a) => a !== e.value), e.value] : [e.value] : t.filter((a) => a !== e.value);
      u(d), r.change({ value: d });
    }), /* @__PURE__ */ s("host", { shadowDom: !0, children: /* @__PURE__ */ s("div", { class: "base", part: "base", children: /* @__PURE__ */ s("slot", {}) }) });
  },
  {
    props: {
      value: { type: x() },
      type: { type: w("single", "multiple"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: b({ bubbles: !0, composed: !0 })
    },
    styles: [E, h]
  }
);
y("z-accordion", H);
export {
  H as ZAccordion
};
