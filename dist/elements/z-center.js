// @ts-self-types="./z-center.d.ts"
import { c as o, a as l, j as n, d as c } from "../chunks/define-element-Cn3i3xWi.js";
import { b as h, p as g, r as m, a as f, d as z, e as s, f as y } from "../chunks/layout-schema-BbqZvdsh.js";
import { o as d } from "../chunks/prop-types-CXduLMJE.js";
const u = o`
	:host {
		display: flex;
		justify-content: var(--z-center-justify, center);
		align-items: var(--z-center-align, center);
		min-height: var(--z-center-min-height, auto);
		padding-top: var(--z-center-pad-top, 0);
		padding-bottom: var(--z-center-pad-bottom, 0);
		padding-inline-start: var(--z-center-pad-left, 0);
		padding-inline-end: var(--z-center-pad-right, 0);
	}

	:host([does-center-text]) {
		text-align: center;
	}

	:host([is-full-width]) {
		width: 100%;
	}

	:host([is-full-height]) {
		height: 100%;
	}

	.inner {
		max-width: var(--z-center-max-width, none);
	}

	:host([is-full-width]) .inner {
		width: 100%;
	}
`, p = (e) => {
  const t = { ...z(e, "--z-center") }, i = e.doesCenterBoth ? "center" : s(e.alignsX), r = e.doesCenterBoth ? "center" : s(e.alignsY);
  i && (t["--z-center-justify"] = i), r && (t["--z-center-align"] = r);
  const a = y(e.maxWidth);
  return a && (t["--z-center-max-width"] = a), e.minHeight && (t["--z-center-min-height"] = e.minHeight), t;
}, x = l(
  (e) => /* @__PURE__ */ n("host", { shadowDom: !0, style: p(e), children: /* @__PURE__ */ n("div", { class: "inner", part: "base", children: /* @__PURE__ */ n("slot", {}) }) }),
  {
    props: {
      alignsX: { type: d("start", "center", "end") },
      alignsY: { type: d("start", "center", "end") },
      doesCenterBoth: { type: Boolean, reflect: !0 },
      maxWidth: String,
      doesCenterText: { type: Boolean, reflect: !0 },
      minHeight: String,
      isFullWidth: { type: Boolean, reflect: !0 },
      isFullHeight: { type: Boolean, reflect: !0 },
      ...g
    },
    styles: [
      h,
      m([
        ...f("--z-center"),
        "--z-center-justify",
        "--z-center-align",
        "--z-center-min-height",
        "--z-center-max-width"
      ]),
      u
    ]
  }
);
c("z-center", x);
export {
  x as ZCenter
};
