// @ts-self-types="./z-tree.d.ts"
import { c as $, a as G, e as g, u as T, f as A, k as O, j as b, o as N, d as M } from "../chunks/define-element-Cn3i3xWi.js";
import { u as F } from "../chunks/accessible-Db6mPmsR.js";
import { u as J } from "../chunks/locale-DQ_PhFLX.js";
import { u as C } from "../chunks/hooks-Bi6WwU8Q.js";
import { l as z, o as P } from "../chunks/prop-types-CXduLMJE.js";
import { T as q } from "../chunks/nav-context-kj81nnrp.js";
const x = (a, o) => a.forEach((r) => {
  o(r), r.children && x(r.children, o);
}), B = (a, o, r = 0, v = []) => {
  for (const l of a) {
    const c = !!(l.children && l.children.length), u = c && o.has(l.id);
    v.push({ node: l, level: r, hasChildren: c, isOpen: u }), u && B(l.children, o, r + 1, v);
  }
  return v;
}, U = $`
	:host {
		display: block;
		font-size: var(--font-size-sm);
		--indent: var(--z-tree-indent, 1.1rem);
		--tone: var(--accent-secondary);
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		display: block;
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
	.guide {
		position: absolute;
		inset-block: 0;
		width: var(--control-border-width);
		background: var(--z-tree-guide-color, var(--border-subtle, var(--border-default)));
		pointer-events: none;
	}
	.row:hover {
		background: var(--z-tree-row-hover-bg, color-mix(in oklch, var(--text-secondary) 8%, transparent));
	}
	.row.is-selected {
		background: var(--z-tree-row-selected-bg, color-mix(in oklch, var(--tone) 15%, transparent));
		color: var(--text-primary);
	}
	.row:focus-visible {
		box-shadow: inset 0 0 0 2px var(--border-focus);
	}
	.row.is-disabled {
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
		transition: transform var(--motion-fast) var(--ease-enter);
	}
	.twisty.is-open {
		transform: rotate(90deg);
	}
	.twisty.is-leaf {
		visibility: hidden;
	}
	.icon {
		flex: 0 0 auto;
		display: inline-flex;
	}
	.label {
		overflow: hidden;
		text-overflow: ellipsis;
	}
`, Z = G(
  (a) => {
    const o = T(), r = J(), v = F(), [l, c] = C([]), [u, E] = C([]), [f, k] = C(null), y = Array.isArray(a.items) ? a.items : [], S = A([]);
    S.current = y;
    const D = A([]);
    D.current = u;
    const I = A(!1);
    O(() => {
      if (I.current || !y.length) return;
      I.current = !0;
      const e = new Set(a.expanded || []), s = new Set(a.selected || []);
      x(y, (t) => {
        t.isExpanded && e.add(t.id), t.isSelected && s.add(t.id);
      }), c([...e]), E([...s]);
    }, [a.items]);
    const K = new Set(l), i = B(y, K), j = new Set(u), p = a.selection || "single", h = (e, s) => {
      c((t) => {
        const n = new Set(t);
        return s ? n.add(e) : n.delete(e), [...n];
      }), s ? a.expand({ id: e }) : a.collapse({ id: e });
    }, w = (e, s) => {
      if (p === "none" || e.isDisabled) return;
      let t;
      p === "multiple" && s ? (t = new Set(D.current), t.has(e.id) ? t.delete(e.id) : t.add(e.id)) : t = /* @__PURE__ */ new Set([e.id]), E([...t]), a.select({ ids: [...t], node: e });
    }, m = (e, s) => {
      let t = e;
      for (let n = 0; n < i.length && (t = Math.min(i.length - 1, Math.max(0, t + s)), !!i[t].node.isDisabled); n++)
        ;
      i[t] && k(i[t].node.id);
    }, H = (e) => {
      if (!i.length) return;
      let s = i.findIndex((n) => n.node.id === f);
      s < 0 && (s = 0);
      const t = i[s];
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault(), m(s, 1);
          break;
        case "ArrowUp":
          e.preventDefault(), m(s, -1);
          break;
        case "ArrowRight":
          e.preventDefault(), t.hasChildren && !t.isOpen ? h(t.node.id, !0) : t.hasChildren && m(s, 1);
          break;
        case "ArrowLeft":
          if (e.preventDefault(), t.hasChildren && t.isOpen) h(t.node.id, !1);
          else
            for (let n = s - 1; n >= 0; n--)
              if (i[n].level < t.level) {
                k(i[n].node.id);
                break;
              }
          break;
        case "Home":
          e.preventDefault(), m(-1, 1);
          break;
        case "End":
          e.preventDefault(), m(i.length, -1);
          break;
        case "Enter":
        case " ":
          e.preventDefault(), w(t.node, e.metaKey || e.ctrlKey), a.activate({ id: t.node.id, node: t.node });
          break;
      }
    };
    O(() => {
      if (!f) return;
      const e = o.current.shadowRoot, s = e == null ? void 0 : e.querySelector(`[data-id="${CSS.escape(f)}"]`);
      s == null || s.focus();
    }, [f]), O(() => {
      const e = o.current;
      e.expand = (s) => h(s, !0), e.collapse = (s) => h(s, !1), e.expandAll = () => {
        const s = [];
        x(S.current || [], (t) => {
          var n;
          return ((n = t.children) == null ? void 0 : n.length) && s.push(t.id);
        }), c(s);
      }, e.collapseAll = () => c([]), e.select = (s) => {
        let t;
        x(S.current || [], (n) => {
          n.id === s && (t = n);
        }), t && w(t, !1);
      }, e.getSelection = () => [...D.current || []];
    }, []);
    const L = o.current.hasAttribute("aria-labelledby") ? void 0 : v || r("tree");
    return q.useProvider({
      inTree: !0,
      selectionMode: p === "multiple" || p === "none" ? p : "single",
      selectedIdsKey: JSON.stringify(u),
      expandedIdsKey: JSON.stringify(l),
      doesShowGuides: !!a.doesShowGuides,
      toggleExpand: (e) => h(e, !K.has(e)),
      selectNode: (e, s, t) => w({ id: e, label: t }, s),
      activateNode: (e, s) => a.activate({ id: e, node: { id: e, label: s } })
    }), /* @__PURE__ */ b(
      "host",
      {
        shadowDom: !0,
        role: "tree",
        "aria-label": L,
        "aria-multiselectable": p === "multiple" ? "true" : void 0,
        onkeydown: H,
        children: /* @__PURE__ */ N("div", { class: "base", part: "base", role: "none", children: [
          /* @__PURE__ */ b("slot", {}),
          i.map((e) => {
            const s = e.node.id === f || f === null && e === i[0], t = ["row"];
            j.has(e.node.id) && t.push("is-selected"), e.node.isDisabled && t.push("is-disabled");
            const n = a.doesShowGuides && e.level > 0 ? Array.from({ length: e.level }, (d, R) => R) : [];
            return /* @__PURE__ */ N(
              "div",
              {
                class: t.join(" "),
                part: "row",
                "data-id": e.node.id,
                role: "treeitem",
                "aria-level": e.level + 1,
                "aria-selected": j.has(e.node.id) ? "true" : "false",
                "aria-expanded": e.hasChildren ? e.isOpen ? "true" : "false" : void 0,
                tabindex: s ? "0" : "-1",
                style: { paddingInlineStart: `calc(var(--space-2) + ${e.level} * var(--indent))` },
                onclick: (d) => {
                  k(e.node.id), w(e.node, d.metaKey || d.ctrlKey);
                },
                ondblclick: () => a.activate({ id: e.node.id, node: e.node }),
                children: [
                  n.map((d) => /* @__PURE__ */ b(
                    "span",
                    {
                      class: "guide",
                      "aria-hidden": "true",
                      style: { insetInlineStart: `calc(var(--space-2) + ${d} * var(--indent) + 0.55rem)` }
                    },
                    d
                  )),
                  /* @__PURE__ */ b(
                    "button",
                    {
                      type: "button",
                      class: `twisty${e.isOpen ? " is-open" : ""}${e.hasChildren ? "" : " is-leaf"}`,
                      part: "trigger",
                      "aria-hidden": "true",
                      tabindex: "-1",
                      onclick: (d) => {
                        d.stopPropagation(), e.hasChildren && h(e.node.id, !e.isOpen);
                      },
                      children: "›"
                    }
                  ),
                  e.node.icon && /* @__PURE__ */ b("span", { class: "icon", part: "icon", children: e.node.icon }),
                  /* @__PURE__ */ b("span", { class: "label", part: "label", children: e.node.label ?? e.node.id })
                ]
              },
              e.node.id
            );
          })
        ] })
      }
    );
  },
  {
    props: {
      items: { type: z() },
      selection: { type: P("none", "single", "multiple"), reflect: !0 },
      selected: { type: z() },
      expanded: { type: z() },
      doesShowGuides: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      select: g({ bubbles: !0, composed: !0 }),
      expand: g({ bubbles: !0, composed: !0 }),
      collapse: g({ bubbles: !0, composed: !0 }),
      activate: g({ bubbles: !0, composed: !0 })
    },
    styles: U
  }
);
M("z-tree", Z);
export {
  Z as ZTree
};
