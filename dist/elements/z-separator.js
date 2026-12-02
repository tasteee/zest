// @ts-self-types="./z-separator.d.ts"
import { c, a as h, f as d, k as p, j as a, o as f, d as u } from "../chunks/define-element-Cn3i3xWi.js";
import { u as b } from "../chunks/hooks-Bi6WwU8Q.js";
const v = c`
	:host {
		display: block;
		width: 100%;
		color: var(--z-separator-label-color, var(--text-secondary));
	}

	:host([is-hidden]) {
		display: none;
	}

	/* Vertical carries no label, so the host collapses to the rule itself
	   rather than a flex line with something to split around. It needs a parent
	   with a resolvable height — in a flex row with stretched items it fills
	   naturally, in a block container it collapses to nothing. */
	:host([is-vertical]) {
		display: flex;
		flex-shrink: 0;
		align-self: stretch;
		width: var(--z-separator-thickness, var(--control-border-width));
		height: auto;
	}

	.base {
		display: flex;
		align-items: center;
		width: 100%;
		gap: var(--z-separator-gap, var(--space-4));
	}

	:host([is-vertical]) .base {
		flex: 1 1 auto;
		align-self: stretch;
		width: 100%;
		background: var(--z-separator-color, var(--border-default));
	}

	.rule {
		flex: 1 1 auto;
		background: var(--z-separator-color, var(--border-default));
		height: var(--z-separator-thickness, var(--control-border-width));
	}

	:host([is-vertical]) .rule,
	:host([is-vertical]) .label {
		display: none;
	}

	.label {
		flex: 0 0 auto;
		font-family: inherit;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		white-space: nowrap;
		color: var(--z-separator-label-color, var(--text-secondary));
		line-height: var(--line-height-none);
		user-select: none;
	}

	/* When there's no label, collapse to a single full-width rule. */
	:host(:not([data-labeled])) .label,
	:host(:not([data-labeled])) .rule.is-trailing {
		display: none;
	}
`, g = h(
  (e) => {
    const r = d(), [s, o] = b(!1);
    p(() => {
      const t = r.current;
      if (!t) return;
      const l = () => o(t.assignedNodes().length > 0);
      return l(), t.addEventListener("slotchange", l), () => t.removeEventListener("slotchange", l);
    }, []);
    const i = !e.isVertical && (!!e.label || s), n = e.isVertical ? "vertical" : "horizontal";
    return /* @__PURE__ */ a(
      "host",
      {
        shadowDom: !0,
        role: "separator",
        "aria-orientation": n,
        "data-labeled": i ? "" : null,
        children: /* @__PURE__ */ f("div", { class: "base", part: "base", children: [
          /* @__PURE__ */ a("span", { class: "rule", part: "line", "aria-hidden": "true" }),
          /* @__PURE__ */ a("span", { class: "label", part: "label", children: e.label ? e.label : /* @__PURE__ */ a("slot", { ref: r }) }),
          /* @__PURE__ */ a("span", { class: "rule is-trailing", part: "line", "aria-hidden": "true" })
        ] })
      }
    );
  },
  {
    props: {
      isHidden: { type: Boolean, reflect: !0 },
      isVertical: { type: Boolean, reflect: !0 },
      label: String
    },
    styles: v
  }
);
u("z-separator", g);
export {
  g as ZSeparator
};
