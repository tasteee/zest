// @ts-self-types="./z-table-head.d.ts"
import { c as s, a as t, j as e, d as r } from "../chunks/define-element-Cn3i3xWi.js";
import { i as o } from "../chunks/interaction-styles-DuizKgDH.js";
import { T as d, a as i } from "../chunks/table-context-CwGNDzPt.js";
const l = s`
	:host {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		background: var(--z-table-header-bg, transparent);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([data-sticky]) {
		position: sticky;
		inset-block-start: 0;
		z-index: 2;
		background: var(--z-table-header-bg, var(--surface-default));
	}

	.base {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
	}
`, n = t(
  () => {
    const a = d.useConsumer();
    return i.useProvider({ inHead: !0 }), /* @__PURE__ */ e("host", { shadowDom: !0, role: "rowgroup", "data-sticky": a.isStickyHeader ? "" : null, children: /* @__PURE__ */ e("div", { class: "base", part: "base header", children: /* @__PURE__ */ e("slot", {}) }) });
  },
  {
    props: {
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [l, o]
  }
);
r("z-table-head", n);
export {
  n as ZTableHead
};
