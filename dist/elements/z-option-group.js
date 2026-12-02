// @ts-self-types="./z-option-group.d.ts"
import { c as l, a as d, u as c, j as r, o as p, d as u } from "../chunks/define-element-Cn3i3xWi.js";
import { i as y } from "../chunks/interaction-styles-DuizKgDH.js";
import { O as h, a as b, r as m, m as f } from "../chunks/option-context-CwG0xsA4.js";
const g = l`
	:host {
		display: block;
	}

	:host([is-hidden]),
	:host([data-empty]) {
		display: none;
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.heading {
		padding: var(--space-2) var(--space-2-5) var(--space-1);
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		user-select: none;
		-webkit-user-select: none;
	}

	:host([is-disabled]) .heading {
		opacity: var(--control-disabled-opacity);
	}
`, v = d(
  (e) => {
    const a = c(), t = h.useConsumer();
    b.useProvider({
      inGroup: !0,
      isDisabled: !!e.isDisabled
    });
    let i = !1;
    if (t.inList && t.isFiltering && t.query.trim() !== "") {
      const o = Array.from(a.current.querySelectorAll("z-option"));
      o.length > 0 && (i = o.every((s) => {
        if (s.hasAttribute("is-hidden")) return !0;
        const n = m(s);
        return !f(n, t.query, s.getAttribute("description") ?? "", s.getAttribute("keywords") ?? "");
      }));
    }
    return /* @__PURE__ */ r(
      "host",
      {
        shadowDom: !0,
        role: "group",
        "aria-label": e.label || null,
        "data-empty": i ? "" : null,
        children: /* @__PURE__ */ p("div", { part: "base", class: "group", children: [
          e.label && /* @__PURE__ */ r("div", { part: "label", class: "heading", role: "presentation", children: e.label }),
          /* @__PURE__ */ r("slot", {})
        ] })
      }
    );
  },
  {
    props: {
      label: { type: String, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [g, y]
  }
);
u("z-option-group", v);
export {
  v as ZOptionGroup
};
