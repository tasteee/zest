// @ts-self-types="./z-marquee.d.ts"
import { c as p, a as m, f as l, k as f, j as e, o as h, d as v } from "../chunks/define-element-Cn3i3xWi.js";
import { s as g, c as k } from "../chunks/layout-schema-BbqZvdsh.js";
import { o as y } from "../chunks/prop-types-CXduLMJE.js";
import { w as b } from "../chunks/deprecate-DrGNNffe.js";
const w = p`
	:host {
		display: block;
		overflow: hidden;
	}

	:host([is-hidden]) {
		display: none;
	}

	.viewport {
		overflow: hidden;
	}

	:host([has-fade]) .viewport {
		mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
		-webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
	}

	:host([has-fade][is-vertical]) .viewport,
	:host([has-fade][direction='vertical']) .viewport {
		mask-image: linear-gradient(to bottom, transparent, black 8%, black 92%, transparent);
		-webkit-mask-image: linear-gradient(to bottom, transparent, black 8%, black 92%, transparent);
	}

	.track {
		display: flex;
		width: max-content;
		gap: var(--z-marquee-gap, var(--space-6));
	}

	:host([is-vertical]) .track,
	:host([direction='vertical']) .track {
		flex-direction: column;
		width: auto;
		height: max-content;
	}

	.group {
		display: flex;
		flex-shrink: 0;
		gap: var(--z-marquee-gap, var(--space-6));
		animation: marquee-x var(--z-marquee-duration, 40s) linear infinite;
	}

	:host([is-vertical]) .group,
	:host([direction='vertical']) .group {
		flex-direction: column;
		animation-name: marquee-y;
	}

	:host([is-reversed]) .group {
		animation-direction: reverse;
	}

	:host([does-pause-on-hover]:hover) .group,
	:host([does-pause-on-hover]:focus-within) .group {
		animation-play-state: paused;
	}

	@keyframes marquee-x {
		to {
			transform: translateX(calc(-100% - var(--z-marquee-gap, var(--space-6))));
		}
	}

	@keyframes marquee-y {
		to {
			transform: translateY(calc(-100% - var(--z-marquee-gap, var(--space-6))));
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.group {
			animation: none;
		}
	}
`, q = m(
  (a) => {
    b({ tag: "z-marquee", attribute: "direction", value: a.direction, flag: "is-vertical", flagValue: "vertical" });
    const r = l(), o = l(), i = () => {
      const n = r.current, c = o.current;
      if (!n || !c) return;
      const d = n.assignedElements();
      c.replaceChildren(...d.map((u) => u.cloneNode(!0)));
    };
    f(() => i());
    const t = {};
    a.duration && (t["--z-marquee-duration"] = `${a.duration}s`);
    const s = k(a.gap);
    return s && (t["--z-marquee-gap"] = s), /* @__PURE__ */ e("host", { shadowDom: !0, style: t, children: /* @__PURE__ */ e("div", { class: "viewport", part: "base viewport", children: /* @__PURE__ */ h("div", { class: "track", part: "track", children: [
      /* @__PURE__ */ e("div", { class: "group", children: /* @__PURE__ */ e("slot", { ref: r, onslotchange: i }) }),
      /* @__PURE__ */ e("div", { ref: o, class: "group", "aria-hidden": "true", inert: !0, staticNode: !0 })
    ] }) }) });
  },
  {
    props: {
      duration: Number,
      gap: g,
      isReversed: { type: Boolean, reflect: !0 },
      isVertical: { type: Boolean, reflect: !0 },
      /** @deprecated use is-vertical */
      direction: { type: y("horizontal", "vertical"), reflect: !0 },
      doesPauseOnHover: { type: Boolean, reflect: !0 },
      hasFade: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: w
  }
);
v("z-marquee", q);
export {
  q as ZMarquee
};
