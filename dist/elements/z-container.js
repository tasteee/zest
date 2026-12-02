// @ts-self-types="./z-container.d.ts"
import { c as r, a, j as s, d as o } from "../chunks/define-element-Cn3i3xWi.js";
import { b as l, s as c, f as d, c as h } from "../chunks/layout-schema-BbqZvdsh.js";
const g = r`
	:host {
		display: block;
		width: 100%;
		max-width: var(--z-container-size, 80rem);
		margin-inline-start: auto;
		margin-inline-end: auto;
		padding-inline-start: var(--z-container-gutter, 0);
		padding-inline-end: var(--z-container-gutter, 0);
	}

	:host([is-full-height]) {
		min-height: 100%;
	}

	.base {
		display: block;
		width: 100%;
		height: 100%;
	}
`, u = (e) => {
  const t = {}, i = d(e.size), n = h(e.gutter);
  return i && (t["--z-container-size"] = i), n && (t["--z-container-gutter"] = n), t;
}, z = a(
  (e) => /* @__PURE__ */ s("host", { shadowDom: !0, style: u(e), children: /* @__PURE__ */ s("div", { class: "base", part: "base", children: /* @__PURE__ */ s("slot", {}) }) }),
  {
    props: {
      size: String,
      gutter: c,
      // Centered by default; declared for API completeness.
      isCentered: { type: Boolean, reflect: !0 },
      isFullHeight: { type: Boolean, reflect: !0 }
    },
    styles: [l, g]
  }
);
o("z-container", z);
export {
  z as ZContainer
};
