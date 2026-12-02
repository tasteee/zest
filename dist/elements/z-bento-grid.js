// @ts-self-types="./z-bento-grid.d.ts"
import { c as r, a as s, j as i, d as a } from "../chunks/define-element-Cn3i3xWi.js";
import { s as n, c as d } from "../chunks/layout-schema-BbqZvdsh.js";
const g = r`
	:host {
		display: block;
		gap: var(--z-bento-grid-gap, var(--space-4));
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: grid;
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
    const o = d(e.gap);
    return o && (t["--z-bento-grid-gap"] = o), /* @__PURE__ */ i("host", { shadowDom: !0, style: t, children: /* @__PURE__ */ i("div", { class: "base", part: "base", children: /* @__PURE__ */ i("slot", {}) }) });
  },
  {
    props: {
      columns: Number,
      rowHeight: String,
      gap: n,
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: g
  }
);
a("z-bento-grid", c);
export {
  c as ZBentoGrid
};
