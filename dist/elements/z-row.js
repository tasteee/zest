// @ts-self-types="./z-row.d.ts"
import { a as o, j as e, d as r } from "../chunks/define-element-Cn3i3xWi.js";
import { b as a } from "../chunks/box-styles-B6RxKgGE.js";
import { b as t } from "../chunks/layout-schema-BbqZvdsh.js";
import { f as l, a as m, b as f, s as i, c as p } from "../chunks/flex-line-D1jmNPcV.js";
import { o as w } from "../chunks/prop-types-CXduLMJE.js";
const c = o(
  (s) => /* @__PURE__ */ e("host", { shadowDom: !0, style: p(s, "--z-row", "row"), children: /* @__PURE__ */ e("div", { class: "base", part: "base", children: /* @__PURE__ */ e("slot", {}) }) }),
  {
    props: {
      ...a,
      ...l,
      stackBelow: { type: w("small", "medium", "large", "extra-large"), reflect: !0 }
    },
    styles: [t, m("--z-row"), ...f("--z-row", "row"), i("--z-row")]
  }
);
r("z-row", c);
export {
  c as ZRow
};
