// @ts-self-types="./z-dock-item.d.ts"
import { c as o, a, e as i, o as s, j as r, d as n } from "../chunks/define-element-Cn3i3xWi.js";
const l = o`
	:host {
		display: inline-flex;
		position: relative;
		--dock-scale: 1;
		--dock-size: var(--z-dock-item-size, var(--dock-item-size, 3rem));
		transform: scale(var(--dock-scale));
		transform-origin: bottom center;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	:host([is-hidden]) {
		display: none;
	}

	.item {
		box-sizing: border-box;
		width: var(--dock-size);
		height: var(--dock-size);
		border-radius: var(--z-dock-item-radius, var(--radius-lg));
		background: var(--z-dock-item-bg, var(--surface-default));
		border: var(--control-border-width) solid var(--z-dock-item-border-color, var(--border-default));
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: var(--text-primary);
		cursor: pointer;
		text-decoration: none;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.item:hover,
	.item:focus-visible {
		border-color: color-mix(in oklch, var(--text-primary) 45%, transparent);
	}

	.item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	::slotted(*) {
		width: calc(var(--dock-size) * 0.5);
		height: calc(var(--dock-size) * 0.5);
	}

	.tooltip {
		position: absolute;
		bottom: calc(100% + 0.6rem);
		left: 50%;
		transform: translateX(-50%) translateY(4px);
		box-sizing: border-box;
		background: var(--surface-overlay);
		border: var(--control-border-width) solid var(--border-default);
		color: var(--text-primary);
		font-size: var(--font-size-xs);
		font-family: var(--font-sans);
		padding: var(--space-1) var(--space-2);
		border-radius: var(--radius-sm);
		white-space: nowrap;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			transform var(--motion-fast) var(--ease-enter);
	}

	:host(:hover) .tooltip,
	:host(:focus-within) .tooltip {
		opacity: 1;
		transform: translateX(-50%) translateY(0);
	}

	.active-dot {
		position: absolute;
		bottom: -0.4rem;
		left: 50%;
		transform: translateX(-50%);
		width: 0.25rem;
		height: 0.25rem;
		border-radius: var(--radius-full);
		background: var(--text-primary);
	}

	@media (prefers-reduced-motion: reduce) {
		:host,
		.tooltip {
			transition: none;
		}
	}
`, c = a(
  (e) => {
    const t = () => e.select();
    return /* @__PURE__ */ s("host", { shadowDom: !0, children: [
      e.href ? /* @__PURE__ */ r("a", { class: "item", part: "base control", href: e.href, "aria-label": e.label, onclick: t, children: /* @__PURE__ */ r("slot", {}) }) : /* @__PURE__ */ r("button", { type: "button", class: "item", part: "base control", "aria-label": e.label, onclick: t, children: /* @__PURE__ */ r("slot", {}) }),
      e.label && /* @__PURE__ */ r("span", { class: "tooltip", part: "label", role: "tooltip", children: e.label }),
      e.isActive && /* @__PURE__ */ r("span", { class: "active-dot", part: "dot", "aria-hidden": "true" })
    ] });
  },
  {
    props: {
      label: String,
      href: String,
      isActive: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      select: i({ bubbles: !0, composed: !0 })
    },
    styles: l
  }
);
n("z-dock-item", c);
export {
  c as ZDockItem
};
