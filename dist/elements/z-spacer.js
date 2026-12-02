// @ts-self-types="./z-spacer.d.ts"
import { c as o, a as r, j as a, d as i } from "../chunks/define-element-Cn3i3xWi.js";
import { b as c, c as l } from "../chunks/layout-schema-BbqZvdsh.js";
const n = o`
	:host {
		display: block;
		flex: none;
		width: var(--z-spacer-size, 0);
		height: var(--z-spacer-size, 0);
	}

	:host([can-grow]) {
		flex: 1 1 0;
		align-self: stretch;
		width: auto;
		height: auto;
	}

	.base {
		display: block;
		width: 100%;
		height: 100%;
	}
`, h = (e) => {
  const s = {}, t = l(e.size);
  return t && (s["--z-spacer-size"] = t), s;
}, p = r(
  (e) => /* @__PURE__ */ a("host", { shadowDom: !0, style: h(e), children: /* @__PURE__ */ a("div", { class: "base", part: "base", "aria-hidden": "true" }) }),
  {
    props: {
      size: String,
      canGrow: { type: Boolean, reflect: !0 }
    },
    styles: [c, n]
  }
);
i("z-spacer", p);
export {
  p as ZSpacer
};
