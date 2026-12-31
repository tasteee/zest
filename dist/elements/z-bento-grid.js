import { c as o, a as s, j as r, d as a } from "../chunks/define-element-Cn3i3xWi.js";
import { s as n, c as g } from "../chunks/layout-schema-BbqZvdsh.js";
const d = o`
	:host {
		display: block;
		gap: var(--z-bento-grid-gap, var(--space-4));
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: grid;
		background: var(--z-bento-grid-bg, transparent);
		grid-template-columns: repeat(var(--z-bento-grid-columns, 3), minmax(0, 1fr));
		grid-auto-rows: var(--z-bento-grid-row-height, 14rem);
		gap: inherit;
		width: 100%;
		height: 100%;
	}
`, c = s(
  (e) => {
    const t = {};
    e.columns && (t["--z-bento-grid-columns"] = String(e.columns)), e.rowHeight && (t["--z-bento-grid-row-height"] = e.rowHeight);
    const i = g(e.gap);
    return i && (t["--z-bento-grid-gap"] = i), /* @__PURE__ */ r("host", { shadowDom: !0, style: t, children: /* @__PURE__ */ r("div", { class: "base", part: "base", children: /* @__PURE__ */ r("slot", {}) }) });
  },
  {
    props: {
      columns: Number,
      rowHeight: String,
      gap: n,
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: d
  }
);
a("z-bento-grid", c);
export {
  c as ZBentoGrid
};
