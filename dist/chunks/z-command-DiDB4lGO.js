import { c as q, a as j, e as k, f as L, k as w, o as h, j as o } from "./define-element-Cn3i3xWi.js";
import { u as Q } from "./use-prop-BQfR5v1d.js";
import { u as z } from "./hooks-Bi6WwU8Q.js";
import { u as _, h as G } from "./child-items-CTb_YxE9.js";
import { t as N } from "./scrollbar-styles-BNo6_BrM.js";
import { i as U, t as V, o as J, c as W } from "./modal--Ci0elsi.js";
import { u as X } from "./locale-DQ_PhFLX.js";
import { l as Y, o as ee } from "./prop-types-CXduLMJE.js";
const te = q`
	.trigger {
		display: inline-flex;
	}

	.command {
		box-sizing: border-box;
		width: min(var(--z-command-width, 36rem), calc(100vw - 2rem));
		max-height: var(--z-command-max-height, 60vh);
		inset: 0;
		margin: 12vh auto auto;
		padding: 0;
		background: var(--z-command-bg, var(--surface-overlay));
		color: var(--text-primary);
		border: var(--control-border-width) solid var(--z-command-border-color, var(--border-default));
		border-radius: var(--z-command-radius, var(--radius-lg));
		box-shadow: var(--shadow-modal);
		overflow: hidden;
	}

	.command[open] {
		display: flex;
		flex-direction: column;
	}

	/* motion, same choreography as the dialog family (shared/modal.ts) */
	.command {
		opacity: 0;
		scale: var(--motion-scale-from);
		translate: 0 calc(var(--motion-distance-sm) * -1 * var(--motion-travel));
		transition:
			opacity var(--motion-exit-base) var(--ease-exit),
			scale var(--motion-exit-base) var(--ease-exit),
			translate var(--motion-exit-base) var(--ease-exit);
	}

	.command[data-state='open'] {
		opacity: 1;
		scale: 1;
		translate: 0 0;
		transition:
			opacity var(--motion-base) var(--ease-enter),
			scale var(--motion-base) var(--ease-enter),
			translate var(--motion-base) var(--ease-enter);
	}

	.command::backdrop {
		background: var(--surface-scrim);
		backdrop-filter: blur(3px);
		opacity: 0;
		transition: opacity var(--motion-exit-base) var(--ease-exit);
	}

	.command[data-state='open']::backdrop {
		opacity: 1;
		transition: opacity var(--motion-base) var(--ease-enter);
	}

	.footer {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-2) var(--space-3-5);
		border-top: var(--control-border-width) solid var(--border-default);
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
	}

	.footer.is-empty {
		display: none;
	}

	.search {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-3-5) var(--space-4);
		border-bottom: var(--control-border-width) solid var(--border-default);
	}

	.search svg {
		width: 1.125rem;
		height: 1.125rem;
		flex-shrink: 0;
		color: var(--text-secondary);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.search input {
		flex: 1;
		min-width: 0;
		background: transparent;
		border: 0;
		outline: none;
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-md);
	}

	.search input::placeholder {
		color: var(--text-secondary);
		user-select: none;
		-webkit-user-select: none;
	}

	.list {
		overflow-y: auto;
		padding: var(--space-1-5);
	}

	.group-label {
		padding: var(--space-2) var(--space-2-5) var(--space-1);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text-secondary);
	}

	.item {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-sm);
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		cursor: pointer;
		user-select: none;
		background: transparent;
		border: 0;
		font-family: inherit;
		text-align: start;
		width: 100%;
		box-sizing: border-box;
	}

	.item.is-active {
		background: color-mix(in oklch, var(--tone, var(--accent-primary)) 14%, transparent);
		color: var(--tone, var(--accent-primary-text, var(--accent-primary)));
	}

	.item.is-disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.label {
		flex: 1;
	}

	.shortcut {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
	}

	.empty {
		padding: var(--space-6);
		text-align: center;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}

	.page-pill {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		padding: 2px var(--space-2);
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--accent-primary) 12%, transparent);
		color: var(--accent-primary-text, var(--accent-primary));
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		border: 0;
		cursor: pointer;
		flex-shrink: 0;
	}

	mark {
		background: color-mix(in oklch, var(--accent-primary) 22%, transparent);
		color: inherit;
		border-radius: var(--radius-sm);
		padding: 0 1px;
	}
`, H = (a, u) => {
  const p = a.toLowerCase(), l = u.toLowerCase();
  if (!l) return { score: 0, indices: [] };
  const n = p.indexOf(l);
  if (n >= 0) {
    const v = Array.from({ length: l.length }, (s, f) => n + f);
    return { score: (n === 0 ? 200 : 120) - n, indices: v };
  }
  const i = [];
  let d = 0, y = 0;
  for (let v = 0; v < l.length; v++) {
    const s = p.indexOf(l[v], d);
    if (s < 0) return null;
    y += s === d ? 15 : 5, (s === 0 || p[s - 1] === " ") && (y += 10), i.push(s), d = s + 1;
  }
  return { score: y, indices: i };
}, re = (a, u) => {
  if (!u.length) return a;
  const p = new Set(u), l = [];
  for (let n = 0; n < a.length; n++) {
    const i = p.has(n), d = l[l.length - 1];
    d && d.hit === i ? d.text += a[n] : l.push({ text: a[n], hit: i });
  }
  return l.map((n, i) => n.hit ? /* @__PURE__ */ o("mark", { children: n.text }, i) : n.text);
}, pe = j(
  (a) => {
    var A;
    const u = X(), p = L(), l = L(), n = L(), [i, d] = Q("isOpen"), [y, v] = z(""), [s, f] = z(0), [b, g] = z([]);
    w(() => {
      if (!a.hasHotkey) return;
      const e = (t) => {
        (t.metaKey || t.ctrlKey) && t.key.toLowerCase() === "k" && (t.preventDefault(), d(!i));
      };
      return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
    }, [a.hasHotkey, i]);
    const [R, $] = z(!1), F = [..._("z-command-item", ["group", "shortcut", "keywords", "is-disabled"]).map(
      (e) => ({
        value: e.value,
        label: e.label,
        group: e.attributes.group || void 0,
        shortcut: e.attributes.shortcut || void 0,
        keywords: e.attributes.keywords || void 0,
        isDisabled: G(e, "is-disabled"),
        slot: e.slot
      })
    ), ...Array.isArray(a.items) ? a.items : []], x = b[b.length - 1], I = (A = x == null ? void 0 : x.children) != null && A.length ? x.children : F, D = y.trim(), K = a.filter === "none", C = D && !K ? I.map((e) => {
      const t = H(e.label, D), r = e.keywords ? H(e.keywords, D) : null;
      return !t && !r ? null : {
        item: e,
        score: Math.max((t == null ? void 0 : t.score) ?? 0, ((r == null ? void 0 : r.score) ?? 0) * 0.8),
        indices: (t == null ? void 0 : t.indices) ?? []
      };
    }).filter((e) => !!e).sort((e, t) => t.score - e.score) : I.map((e) => ({ item: e, score: 0, indices: [] })), c = C.map((e) => e.item), T = new Map(C.map((e) => [e.item, e.indices])), S = [];
    c.forEach((e) => {
      const t = e.group || "";
      S.includes(t) || S.push(t);
    }), w(() => {
      var t;
      const e = p.current;
      if (e)
        if (i) {
          if (!J(e)) return;
          v(""), f(0), g([]), (t = l.current) == null || t.focus(), a.open();
        } else
          W(e);
    }, [i]), w(() => {
      const e = p.current;
      if (!e) return;
      const t = () => {
        i && d(!1), a.close();
      };
      return e.addEventListener("close", t), () => e.removeEventListener("close", t);
    }, [i]), w(() => {
      var t;
      const e = (t = n.current) == null ? void 0 : t.querySelector(`[data-index="${s}"]`);
      e == null || e.scrollIntoView({ block: "nearest" });
    }, [s]);
    const E = (e) => c[e] && !c[e].isDisabled, O = (e) => {
      var t, r;
      if (!e.isDisabled) {
        if ((t = e.children) != null && t.length) {
          g((m) => [...m, e]), v(""), f(0), (r = l.current) == null || r.focus();
          return;
        }
        d(!1), a.select({ value: e.value || e.label });
      }
    }, Z = (e) => {
      const t = e.target.value;
      v(t), f(0), a.search({ query: t });
    }, M = (e) => {
      if (e.key === "Backspace" && !y && b.length > 0) {
        e.preventDefault(), g((t) => t.slice(0, -1)), f(0);
        return;
      }
      if (c.length !== 0)
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const t = e.key === "ArrowDown" ? 1 : -1;
          let r = s;
          for (let m = 0; m < c.length && (r = (r + t + c.length) % c.length, !E(r)); m++)
            ;
          f(r);
        } else if (e.key === "Home" || e.key === "End") {
          e.preventDefault();
          const t = e.key === "Home" ? 0 : c.length - 1, r = e.key === "Home" ? 1 : -1;
          for (let m = t; m >= 0 && m < c.length; m += r)
            if (E(m)) {
              f(m);
              break;
            }
        } else e.key === "Enter" && (e.preventDefault(), c[s] && O(c[s]));
    }, P = i && c[s] && !c[s].isDisabled ? `command-opt-${s}` : void 0;
    return /* @__PURE__ */ h("host", { shadowDom: !0, children: [
      /* @__PURE__ */ o("div", { class: "trigger", onclick: () => d(!0), children: /* @__PURE__ */ o("slot", { name: "trigger" }) }),
      /* @__PURE__ */ h(
        "dialog",
        {
          class: "command",
          part: "base panel",
          ref: p,
          onclick: (e) => {
            e.target === p.current && d(!1);
          },
          onkeydown: (e) => V(e, p.current),
          oncancel: (e) => U(e, () => d(!1)),
          children: [
            /* @__PURE__ */ h("div", { class: "search", part: "header", children: [
              /* @__PURE__ */ h("svg", { part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                /* @__PURE__ */ o("circle", { cx: "11", cy: "11", r: "7" }),
                /* @__PURE__ */ o("line", { x1: "21", y1: "21", x2: "16.5", y2: "16.5" })
              ] }),
              b.map((e, t) => /* @__PURE__ */ h(
                "button",
                {
                  type: "button",
                  class: "page-pill",
                  onclick: () => {
                    var r;
                    g((m) => m.slice(0, t)), f(0), (r = l.current) == null || r.focus();
                  },
                  children: [
                    "‹ ",
                    e.label
                  ]
                },
                `${e.label}-${t}`
              )),
              /* @__PURE__ */ o(
                "input",
                {
                  ref: l,
                  part: "control",
                  type: "text",
                  role: "combobox",
                  "aria-autocomplete": "list",
                  "aria-controls": "command-list",
                  "aria-expanded": i ? "true" : "false",
                  "aria-activedescendant": P,
                  placeholder: a.placeholder || u("commandPlaceholder"),
                  value: y,
                  oninput: Z,
                  onkeydown: M,
                  "aria-label": u("commandSearch")
                }
              )
            ] }),
            /* @__PURE__ */ h("div", { id: "command-list", class: "list", part: "body", ref: n, role: "listbox", "aria-label": u("commandResults"), children: [
              a.isLoading && /* @__PURE__ */ h("div", { class: "empty", role: "status", children: [
                u("loading"),
                "…"
              ] }),
              !a.isLoading && c.length === 0 && /* @__PURE__ */ o("div", { class: "empty", children: /* @__PURE__ */ o("slot", { name: "empty", children: a.emptyText || u("commandEmpty") }) }),
              !a.isLoading && S.map((e) => /* @__PURE__ */ h("div", { role: "group", children: [
                e && /* @__PURE__ */ o("div", { class: "group-label", children: e }),
                c.map((t, r) => {
                  var B;
                  if ((t.group || "") !== e) return null;
                  const m = ["item"].concat(r === s ? ["is-active"] : []).concat(t.isDisabled ? ["is-disabled"] : []).join(" ");
                  return /* @__PURE__ */ h(
                    "button",
                    {
                      id: `command-opt-${r}`,
                      type: "button",
                      part: "option",
                      tabindex: "-1",
                      class: m,
                      role: "option",
                      "aria-selected": r === s ? "true" : "false",
                      "data-index": r,
                      disabled: t.isDisabled,
                      onmousemove: () => f(r),
                      onclick: () => O(t),
                      children: [
                        t.slot ? /* @__PURE__ */ o("span", { class: "label", part: "label", children: /* @__PURE__ */ o("slot", { name: t.slot }) }) : /* @__PURE__ */ o("span", { class: "label", part: "label", children: re(t.label, T.get(t) ?? []) }),
                        t.shortcut && /* @__PURE__ */ o("span", { class: "shortcut", children: t.shortcut }),
                        (B = t.children) != null && B.length ? /* @__PURE__ */ o("span", { class: "shortcut", "aria-hidden": "true", children: "›" }) : null
                      ]
                    },
                    t.slot || t.value || t.label
                  );
                })
              ] }, e || "_"))
            ] }),
            /* @__PURE__ */ o("div", { class: R ? "footer" : "footer is-empty", part: "footer", children: /* @__PURE__ */ o(
              "slot",
              {
                name: "footer",
                onslotchange: (e) => $(e.target.assignedNodes().length > 0)
              }
            ) })
          ]
        }
      )
    ] });
  },
  {
    props: {
      isOpen: { type: Boolean, reflect: !0 },
      isLoading: { type: Boolean, reflect: !0 },
      hasHotkey: { type: Boolean, reflect: !0 },
      filter: { type: ee("fuzzy", "none"), reflect: !0 },
      items: { type: Y() },
      placeholder: String,
      emptyText: String,
      select: k({ bubbles: !0, composed: !0 }),
      search: k({ bubbles: !0, composed: !0 }),
      open: k({ bubbles: !0, composed: !0 }),
      close: k({ bubbles: !0, composed: !0 })
    },
    styles: [N, te]
  }
), ue = j(
  () => /* @__PURE__ */ o("host", { shadowDom: !0, children: /* @__PURE__ */ o("span", { class: "base", part: "base", children: /* @__PURE__ */ o("slot", {}) }) }),
  {
    props: {
      value: { type: String, reflect: !0 },
      label: { type: String, reflect: !0 },
      group: { type: String, reflect: !0 },
      shortcut: { type: String, reflect: !0 },
      keywords: { type: String, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 }
    },
    styles: q`
			:host {
				display: inline-flex;
				align-items: center;
				gap: var(--space-2-5);
				min-width: 0;
			}

			.base {
				display: inline-flex;
				align-items: center;
				gap: inherit;
				min-width: 0;
			}
		`
  }
);
export {
  ue as Z,
  pe as a
};
