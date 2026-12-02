// @ts-self-types="./z-line.d.ts"
import { c as i, a, j as e, d as s } from "../chunks/define-element-Cn3i3xWi.js";
const o = i`
	:host {
		display: flex;
		flex-shrink: 0;
		height: var(--z-line-thickness, var(--control-border-width));
		width: 100%;
	}

	:host([is-vertical]) {
		align-self: stretch;
		height: auto;
		min-height: var(--font-size-sm);
		width: var(--z-line-thickness, var(--control-border-width));
	}

	.base {
		flex: 1 1 auto;
		align-self: stretch;
		background: var(--z-line-color, var(--border-default));
	}
`, l = a(
  (t) => {
    const r = t.isVertical ? "vertical" : "horizontal";
    return /* @__PURE__ */ e("host", { shadowDom: !0, role: "separator", "aria-orientation": r, children: /* @__PURE__ */ e("div", { class: "base", part: "base", "aria-hidden": "true" }) });
  },
  {
    props: {
      isVertical: { type: Boolean, reflect: !0 }
    },
    styles: o
  }
);
s("z-line", l);
export {
  l as ZLine
};
