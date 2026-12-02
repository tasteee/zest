// @ts-self-types="./z-tree-item.d.ts"
import { c as H, a as N, u as R, f as w, k as I, o as h, j as n, d as L } from "../chunks/define-element-Cn3i3xWi.js";
import { T as A, a as k, h as M } from "../chunks/nav-context-kj81nnrp.js";
import { h as S } from "../chunks/slot-BEZITgh8.js";
import { u as P } from "../chunks/use-prop-BQfR5v1d.js";
import { u as p } from "../chunks/hooks-Bi6WwU8Q.js";
const G = H`
	:host {
		display: block;
	}

	:host([is-hidden]) {
		display: none;
	}

	.row {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--space-1-5);
		padding: var(--space-1) var(--space-2);
		border-radius: var(--z-tree-row-radius, var(--radius-sm));
		color: var(--text-primary);
		cursor: default;
		user-select: none;
		white-space: nowrap;
		outline: none;
	}

	.row:hover {
		background: var(--z-tree-row-hover-bg, color-mix(in oklch, var(--text-secondary) 8%, transparent));
	}

	:host([data-selected]) > .row {
		background: var(--z-tree-row-selected-bg, color-mix(in oklch, var(--tone, var(--accent-secondary)) 15%, transparent));
	}

	.row:focus-visible {
		box-shadow: inset 0 0 0 2px var(--border-focus);
	}

	:host([is-disabled]) > .row {
		opacity: 0.45;
		pointer-events: none;
	}

	.twisty {
		flex: 0 0 auto;
		width: 1.1rem;
		height: 1.1rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border: 0;
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		border-radius: var(--radius-sm);
		padding: 0;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.twisty.is-open {
		transform: rotate(90deg);
	}

	.twisty.is-leaf {
		visibility: hidden;
	}

	.start {
		flex: 0 0 auto;
		display: inline-flex;
		align-items: center;
	}

	.start.is-empty {
		display: none;
	}

	.label {
		overflow: hidden;
		text-overflow: ellipsis;
		color: inherit;
		text-decoration: none;
	}

	.label ::slotted(a),
	.label ::slotted(z-link) {
		color: inherit;
		text-decoration: none;
	}

	.children {
		padding-inline-start: var(--z-tree-indent, 1.1rem);
	}

	:host([data-guides]) .children {
		border-inline-start: var(--control-border-width) solid var(--z-tree-guide-color, var(--border-subtle, var(--border-default)));
		margin-inline-start: calc(var(--space-2) + 0.55rem);
		padding-inline-start: calc(var(--z-tree-indent, 1.1rem) - 0.55rem);
	}

	.children.is-collapsed {
		display: none;
	}
`, Z = N(
  (a) => {
    var y, g, x;
    const c = R(), e = A.useConsumer(), [C, E] = P("isExpanded"), b = w(), v = w(), [z, D] = p(!1), [o, B] = p(!1), [K, T] = p(!1), i = () => {
      D(S(b.current)), B(S(v.current)), T(M(c.current));
    };
    I(i, []);
    const r = a.value || "", m = !!(a.isSelected || e.inTree && r && k(e.selectedIdsKey, r)), l = !!(C || e.inTree && r && k(e.expandedIdsKey, r)), f = (t) => {
      var s;
      t.stopPropagation(), o && (E(!l), r && ((s = e.toggleExpand) == null || s.call(e, r)));
    }, u = a.label || ((y = c.current.textContent) == null ? void 0 : y.trim()) || r, j = (t) => {
      var s, d;
      a.isDisabled || r && ((s = e.selectNode) == null || s.call(e, r, t.metaKey || t.ctrlKey, u), (d = e.activateNode) == null || d.call(e, r, u));
    };
    return /* @__PURE__ */ h(
      "host",
      {
        shadowDom: !0,
        role: "treeitem",
        "aria-expanded": o ? l ? "true" : "false" : null,
        "aria-selected": e.selectionMode !== "none" ? m ? "true" : "false" : null,
        "aria-disabled": a.isDisabled ? "true" : null,
        "data-selected": m ? "" : null,
        "data-guides": e.doesShowGuides ? "" : null,
        children: [
          /* @__PURE__ */ h(
            "div",
            {
              part: "base row",
              class: "row",
              tabindex: a.isDisabled ? -1 : 0,
              onclick: j,
              onkeydown: (t) => {
                var s, d;
                t.key === "ArrowRight" && o && !l || t.key === "ArrowLeft" && o && l ? (t.preventDefault(), f(t)) : (t.key === "Enter" || t.key === " ") && (t.preventDefault(), r && ((s = e.selectNode) == null || s.call(e, r, t.metaKey || t.ctrlKey, u), (d = e.activateNode) == null || d.call(e, r, u)));
              },
              children: [
                /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    class: `twisty ${o ? l ? "is-open" : "" : "is-leaf"}`,
                    tabindex: -1,
                    "aria-hidden": "true",
                    onclick: f,
                    children: /* @__PURE__ */ n("svg", { part: "icon", width: "12", height: "12", viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round", children: /* @__PURE__ */ n("path", { d: "M4.5 3l3 3-3 3" }) })
                  }
                ),
                /* @__PURE__ */ n("span", { class: z ? "start" : "start is-empty", children: /* @__PURE__ */ n("slot", { ref: b, name: "start", onslotchange: i }) }),
                a.href && !K ? /* @__PURE__ */ h("a", { part: "label", class: "label", href: a.href, children: [
                  /* @__PURE__ */ n("slot", { onslotchange: i }),
                  a.label && !((g = c.current.textContent) != null && g.trim()) ? a.label : null
                ] }) : /* @__PURE__ */ h("span", { part: "label", class: "label", children: [
                  /* @__PURE__ */ n("slot", { onslotchange: i }),
                  a.label && !((x = c.current.textContent) != null && x.trim()) ? a.label : null
                ] })
              ]
            }
          ),
          /* @__PURE__ */ n(
            "div",
            {
              part: "body",
              role: "group",
              class: o && l ? "children" : "children is-collapsed",
              children: /* @__PURE__ */ n("slot", { ref: v, name: "children", onslotchange: i })
            }
          )
        ]
      }
    );
  },
  {
    props: {
      value: { type: String, reflect: !0 },
      label: String,
      href: String,
      isExpanded: { type: Boolean, reflect: !0 },
      isSelected: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: G
  }
);
L("z-tree-item", Z);
export {
  Z as ZTreeItem
};
