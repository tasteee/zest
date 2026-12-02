// @ts-self-types="./z-toolbar-group.d.ts"
import { c as s, a, j as e, d as o } from "../chunks/define-element-Cn3i3xWi.js";
const r = s`
	:host {
		display: inline-flex;
		align-items: center;
		gap: var(--z-toolbar-group-gap, var(--space-0-5));
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		display: inline-flex;
		align-items: center;
		gap: inherit;
	}
`, t = a(
  () => /* @__PURE__ */ e("host", { shadowDom: !0, role: "group", children: /* @__PURE__ */ e("div", { class: "base", part: "base", children: /* @__PURE__ */ e("slot", {}) }) }),
  {
    props: {
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: r
  }
);
o("z-toolbar-group", t);
export {
  t as ZToolbarGroup
};
