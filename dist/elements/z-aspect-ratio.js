// @ts-self-types="./z-aspect-ratio.d.ts"
import { c as i, a as o, j as t, d } from "../chunks/define-element-Cn3i3xWi.js";
import { o as a } from "../chunks/prop-types-CXduLMJE.js";
const l = i`
	:host {
		display: block;
		width: 100%;
	}

	:host([is-hidden]) {
		display: none;
	}

	.frame {
		position: relative;
		width: 100%;
		overflow: hidden;
		background: var(--z-aspect-ratio-bg, transparent);
		border-radius: var(--z-aspect-ratio-radius, 0);
	}

	:host([radius='sm']) .frame {
		border-radius: var(--z-aspect-ratio-radius, var(--radius-sm));
	}

	:host([radius='md']) .frame {
		border-radius: var(--z-aspect-ratio-radius, var(--radius-md));
	}

	:host([radius='lg']) .frame {
		border-radius: var(--z-aspect-ratio-radius, var(--radius-lg));
	}

	:host([radius='full']) .frame {
		border-radius: var(--z-aspect-ratio-radius, var(--radius-full));
	}

	.frame ::slotted(*) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	:host([fit='contain']) .frame ::slotted(*) {
		object-fit: contain;
	}

	:host([fit='fill']) .frame ::slotted(*) {
		object-fit: fill;
	}

	:host([fit='none']) .frame ::slotted(*) {
		object-fit: none;
	}
`, n = o(
  (e) => {
    var r;
    const s = ((r = e.ratio) == null ? void 0 : r.trim()) || "16 / 9";
    return /* @__PURE__ */ t("host", { shadowDom: !0, children: /* @__PURE__ */ t("div", { part: "base", class: "frame", style: { aspectRatio: s }, children: /* @__PURE__ */ t("slot", {}) }) });
  },
  {
    props: {
      ratio: { type: String, reflect: !0 },
      fit: { type: a("cover", "contain", "fill", "none"), reflect: !0 },
      radius: { type: a("none", "sm", "md", "lg", "full"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: l
  }
);
d("z-aspect-ratio", n);
export {
  n as ZAspectRatio
};
