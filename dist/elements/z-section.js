// @ts-self-types="./z-section.d.ts"
import { c as l, a as p, j as n, d as g } from "../chunks/define-element-Cn3i3xWi.js";
import { b as m, s as o, c as s, f as z } from "../chunks/layout-schema-BbqZvdsh.js";
const b = l`
	:host {
		display: block;
		padding-top: var(--z-section-space-top, 0);
		padding-bottom: var(--z-section-space-bottom, 0);
	}

	.inner {
		box-sizing: border-box;
		width: 100%;
		max-width: var(--z-section-container, none);
		margin-inline-start: auto;
		margin-inline-end: auto;
		padding-inline-start: var(--z-section-gutter, 0);
		padding-inline-end: var(--z-section-gutter, 0);
	}
`, u = (t) => {
  const e = {}, i = s(t.space), a = s(t.spaceTop) ?? i, c = s(t.spaceBottom) ?? i;
  a && (e["--z-section-space-top"] = a), c && (e["--z-section-space-bottom"] = c);
  const r = z(t.container), d = s(t.gutter);
  return r && (e["--z-section-container"] = r), d && (e["--z-section-gutter"] = d), e;
}, f = p(
  (t) => /* @__PURE__ */ n("host", { shadowDom: !0, style: u(t), children: /* @__PURE__ */ n("div", { class: "inner", part: "base", children: /* @__PURE__ */ n("slot", {}) }) }),
  {
    props: {
      space: o,
      spaceTop: o,
      spaceBottom: o,
      container: String,
      gutter: o
    },
    styles: [m, b]
  }
);
g("z-section", f);
export {
  f as ZSection
};
