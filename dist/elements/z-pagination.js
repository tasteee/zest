import { c as b, a as g, e as m, j as n, o as v, d as f } from "../chunks/define-element-Cn3i3xWi.js";
import { u as y } from "../chunks/accessible-Db6mPmsR.js";
import { u as w } from "../chunks/use-prop-BQfR5v1d.js";
import { o as x } from "../chunks/prop-types-CXduLMJE.js";
import { u as k } from "../chunks/locale-DQ_PhFLX.js";
const z = b`
	:host {
		display: inline-flex;
		--tone: var(--accent-primary-text, var(--accent-primary));
		user-select: none;
		-webkit-user-select: none;
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	nav {
		display: inline-flex;
		align-items: center;
		gap: var(--z-pagination-gap, var(--space-1-5));
	}

	button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: var(--control-height-md);
		height: var(--control-height-md);
		padding: 0 var(--space-2);
		border: var(--control-border-width) solid transparent;
		border-radius: var(--z-pagination-radius, var(--radius-md));
		background: transparent;
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		cursor: pointer;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}

	button:hover:not(:disabled):not(.is-current) {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
		color: var(--text-primary);
	}

	button.is-current {
		border-color: var(--z-pagination-active-border, var(--tone));
		color: var(--z-pagination-active-color, var(--tone));
		background: var(--z-pagination-active-bg, color-mix(in oklch, var(--tone) 12%, transparent));
		font-weight: var(--font-weight-semibold);
		cursor: default;
	}

	button:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	button:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.arrow svg {
		width: 1rem;
		height: 1rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.ellipsis {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: var(--control-height-md);
		height: var(--control-height-md);
		color: var(--text-secondary);
		user-select: none;
	}
`, d = (a, e) => {
  const i = [];
  for (let s = a; s <= e; s++) i.push(s);
  return i;
}, j = (a, e, i) => {
  const c = i * 2 + 3 + 2;
  if (e <= c) return d(1, e);
  const t = Math.max(a - i, 3), l = Math.min(a + i, e - 1 - 1), u = t > 3, p = l < e - 1 - 1, o = [1];
  return u ? o.push(-1) : o.push(...d(2, t - 1)), o.push(...d(t, l)), p ? o.push(-1) : o.push(...d(l + 1, e - 1)), o.push(e), o;
}, N = g(
  (a) => {
    const e = k(), [i, s] = w("page"), c = a.total ?? 1, t = Math.max(1, Math.min(i ?? 1, c)), l = a.siblingCount ?? 1, u = (r) => {
      r < 1 || r > c || r === t || (s(r), a.change({ page: r }));
    }, p = y(), o = j(t, c, l);
    return /* @__PURE__ */ n("host", { shadowDom: !0, children: /* @__PURE__ */ v("nav", { part: "base", "aria-label": p || e("pagination"), children: [
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          class: "arrow",
          part: "control",
          "aria-label": e("previousPage"),
          disabled: t <= 1,
          onclick: () => u(t - 1),
          children: /* @__PURE__ */ n("svg", { part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ n("polyline", { points: "15 18 9 12 15 6" }) })
        }
      ),
      o.map(
        (r, h) => r === -1 ? /* @__PURE__ */ n("span", { class: "ellipsis", children: "…" }, `e${h}`) : /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            class: r === t ? "is-current" : "",
            part: "control",
            "aria-current": r === t ? "page" : void 0,
            onclick: () => u(r),
            children: r
          },
          r
        )
      ),
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          class: "arrow",
          part: "control",
          "aria-label": e("nextPage"),
          disabled: t >= c,
          onclick: () => u(t + 1),
          children: /* @__PURE__ */ n("svg", { part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ n("polyline", { points: "9 18 15 12 9 6" }) })
        }
      )
    ] }) });
  },
  {
    props: {
      page: { type: Number, reflect: !0 },
      total: { type: Number, reflect: !0 },
      siblingCount: { type: Number, reflect: !0 },
      tone: { type: x("primary", "secondary", "tertiary"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: m({ bubbles: !0, composed: !0 })
    },
    styles: z
  }
);
f("z-pagination", N);
export {
  N as ZPagination
};
