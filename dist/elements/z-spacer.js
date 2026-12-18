import { c as o, a, j as t, d as i } from "../chunks/define-element-Cn3i3xWi.js";
import { b as n, c } from "../chunks/layout-schema-BbqZvdsh.js";
const l = o`
	:host {
		display: block;
		position: relative;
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
		position: absolute;
		inset: 0;
		pointer-events: none;
		opacity: var(--z-spacer-debug, 0);
		color: var(--accent-secondary, #8461e7);
		outline: 1px dashed currentColor;
		outline-offset: -1px;
		border-radius: var(--radius-xs);
		background: repeating-linear-gradient(
			-45deg,
			color-mix(in oklch, currentColor 22%, transparent) 0 1px,
			color-mix(in oklch, currentColor 6%, transparent) 1px 5px
		);
	}
`, p = (e) => {
  const s = {}, r = c(e.size);
  return r && (s["--z-spacer-size"] = r), s;
}, d = a(
  (e) => /* @__PURE__ */ t("host", { shadowDom: !0, style: p(e), children: /* @__PURE__ */ t("div", { class: "base", part: "base", "aria-hidden": "true" }) }),
  {
    props: {
      size: String,
      canGrow: { type: Boolean, reflect: !0 }
    },
    styles: [n, l]
  }
);
i("z-spacer", d);
export {
  d as ZSpacer
};
