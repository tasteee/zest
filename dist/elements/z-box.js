// @ts-self-types="./z-box.d.ts"
import { c as e, a, j as s, d as i } from "../chunks/define-element-Cn3i3xWi.js";
import { b as t, a as l, c as b, d as r } from "../chunks/box-styles-B6RxKgGE.js";
import { b as d, r as n } from "../chunks/layout-schema-BbqZvdsh.js";
const h = e`
	:host {
		display: block;
	}

	:host([is-inline]) {
		display: inline-block;
	}

	.base {
		display: block;
		width: 100%;
		height: 100%;
	}

	:host([is-inline]) .base {
		display: inline-block;
		width: auto;
		height: auto;
	}
`, c = a(
  (o) => /* @__PURE__ */ s("host", { shadowDom: !0, style: b(o, "--z-box"), children: /* @__PURE__ */ s("div", { class: "base", part: "base", children: /* @__PURE__ */ s("slot", {}) }) }),
  {
    props: t,
    styles: [d, n(r("--z-box")), l("--z-box"), h]
  }
);
i("z-box", c);
export {
  c as ZBox
};
