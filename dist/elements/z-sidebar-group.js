// @ts-self-types="./z-sidebar-group.d.ts"
import { c as n, a as l, j as e, o as s, d } from "../chunks/define-element-Cn3i3xWi.js";
import { S as p } from "../chunks/nav-context-kj81nnrp.js";
import { u as c } from "../chunks/use-prop-BQfR5v1d.js";
const u = n`
	:host {
		display: block;
	}

	:host([is-hidden]) {
		display: none;
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: var(--z-sidebar-gap, var(--space-1));
	}

	.heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-1-5) var(--space-2-5) var(--space-1);
		font-family: inherit;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-secondary);
		background: transparent;
		border: 0;
		text-align: start;
		cursor: pointer;
		white-space: nowrap;
		overflow: hidden;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.heading:hover {
		color: var(--text-primary);
	}

	.heading:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.chevron {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.group.is-collapsed .chevron {
		transform: rotate(-90deg);
	}

	.items {
		display: flex;
		flex-direction: column;
		gap: var(--z-sidebar-gap, var(--space-1));
	}

	.group.is-collapsed .items {
		display: none;
	}

	:host([data-rail]) .heading {
		display: none;
	}
`, f = l(
  (a) => {
    const o = p.useConsumer(), [r, t] = c("isCollapsed"), i = !!(o.inSidebar && o.isCollapsed);
    return /* @__PURE__ */ e("host", { shadowDom: !0, "data-rail": i ? "" : null, children: /* @__PURE__ */ s("div", { part: "base", class: r ? "group is-collapsed" : "group", children: [
      a.label && /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          part: "trigger",
          class: "heading",
          "aria-expanded": r ? "false" : "true",
          onclick: () => t(!r),
          children: [
            /* @__PURE__ */ e("span", { part: "label", children: a.label }),
            /* @__PURE__ */ e("svg", { part: "icon", class: "chevron", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e("polyline", { points: "6 9 12 15 18 9" }) })
          ]
        }
      ),
      /* @__PURE__ */ e("div", { part: "body", class: "items", children: /* @__PURE__ */ e("slot", {}) })
    ] }) });
  },
  {
    props: {
      label: { type: String, reflect: !0 },
      isCollapsed: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: u
  }
);
d("z-sidebar-group", f);
export {
  f as ZSidebarGroup
};
