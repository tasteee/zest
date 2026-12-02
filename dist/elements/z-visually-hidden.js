// @ts-self-types="./z-visually-hidden.d.ts"
import { c as e, a as o, j as s, d as i } from "../chunks/define-element-Cn3i3xWi.js";
const t = e`
	:host {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		border: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-focusable]:focus),
	:host([is-focusable]:focus-within) {
		position: static;
		width: auto;
		height: auto;
		margin: 0;
		overflow: visible;
		clip-path: none;
		white-space: normal;
	}

	.base {
		display: contents;
	}
`, a = o(
  () => /* @__PURE__ */ s("host", { shadowDom: !0, children: /* @__PURE__ */ s("span", { part: "base", class: "base", children: /* @__PURE__ */ s("slot", {}) }) }),
  {
    props: {
      isFocusable: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: t
  }
);
i("z-visually-hidden", a);
export {
  a as ZVisuallyHidden
};
