// @ts-self-types="./z-skeleton.d.ts"
import { c as d, a as c, j as s, d as h } from "../chunks/define-element-Cn3i3xWi.js";
import { i as m } from "../chunks/interaction-styles-DuizKgDH.js";
import { o as u } from "../chunks/prop-types-CXduLMJE.js";
const f = d`
	:host {
		display: block;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-inline]) {
		display: inline-block;
	}

	.skeleton {
		position: relative;
		overflow: hidden;
		background: var(--z-skeleton-color, var(--border-default));
		border-radius: var(--z-skeleton-radius, var(--radius-sm));
	}

	.skeleton.is-text {
		height: 0.75rem;
		border-radius: var(--z-skeleton-radius, var(--radius-full));
	}
	.skeleton.is-circle {
		border-radius: var(--z-skeleton-radius, var(--radius-full));
		width: 2.5rem;
		height: 2.5rem;
	}
	.skeleton.is-rect {
		border-radius: var(--z-skeleton-radius, var(--radius-md));
		min-height: 6rem;
	}

	.skeleton::after {
		content: '';
		position: absolute;
		inset: 0;
		transform: translateX(-100%);
		will-change: transform;
		background: linear-gradient(
			90deg,
			transparent 15%,
			var(--z-skeleton-shimmer, oklch(from var(--z-skeleton-color, var(--border-default)) calc(l + 0.09) c h)) 50%,
			transparent 85%
		);
		animation: z-skeleton-shimmer 1.5s linear infinite;
	}

	.stack {
		display: flex;
		flex-direction: column;
		gap: var(--z-skeleton-gap, var(--space-2-5));
	}
	.stack .skeleton:last-child {
		width: 70%;
	}

	@keyframes z-skeleton-shimmer {
		100% {
			transform: translateX(100%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.skeleton::after {
			animation: none;
		}
	}
`, k = c(
  (e) => {
    const i = e.shape || "text", a = e.lines && e.lines > 1 ? e.lines : 1, t = {};
    e.width && (t.width = e.width), e.height && (t.height = e.height), i === "circle" && e.width && !e.height && (t.height = e.width);
    const o = e.width || (i === "circle" ? "2.5rem" : e.isInline ? "6rem" : "100%"), n = (l, r) => /* @__PURE__ */ s("div", { class: `skeleton is-${i}`, part: r ? "base" : "row", style: t }, l);
    return /* @__PURE__ */ s("host", { shadowDom: !0, style: { width: o }, "aria-busy": "true", "aria-live": "polite", children: a > 1 ? /* @__PURE__ */ s("div", { class: "stack", part: "base", children: Array.from({ length: a }).map((l, r) => n(r, !1)) }) : n(void 0, !0) });
  },
  {
    props: {
      shape: { type: u("text", "circle", "rect"), reflect: !0 },
      width: String,
      height: String,
      lines: { type: Number, reflect: !0 },
      isInline: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [f, m]
  }
);
h("z-skeleton", k);
export {
  k as ZSkeleton
};
