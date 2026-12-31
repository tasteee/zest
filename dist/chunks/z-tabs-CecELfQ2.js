import { c as j, a as T, e as W, u as I, f as R, k as V, j as o, o as P } from "./define-element-Cn3i3xWi.js";
import { i as K } from "./interaction-styles-DuizKgDH.js";
import { u as U } from "./accessible-Db6mPmsR.js";
import { u as G } from "./use-prop-BQfR5v1d.js";
import { u as g } from "./hooks-Bi6WwU8Q.js";
import { o as y, l as J } from "./prop-types-CXduLMJE.js";
import { u as M, h as Q } from "./child-items-CTb_YxE9.js";
const X = j`
	:host {
		display: block;
		--tone: var(--accent-primary-text, var(--accent-primary));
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

	/* Sizes. md is the default and has no rule of its own below. */
	.list-wrap {
		--list-height: var(--control-height-md);
		--list-font-size: var(--font-size-sm);
		--tab-padding-inline: var(--space-4);
	}

	:host([kind='pill']) .list-wrap {
		--tab-padding-inline: var(--space-3);
	}

	:host([size='xs']) .list-wrap {
		--list-height: var(--control-height-xs);
		--list-font-size: var(--font-size-xs);
		--tab-padding-inline: var(--space-2-5);
	}

	:host([size='sm']) .list-wrap {
		--list-height: var(--control-height-sm);
		--tab-padding-inline: var(--space-3);
	}

	:host([size='lg']) .list-wrap {
		--list-height: var(--control-height-lg);
		--list-font-size: var(--font-size-md);
		--tab-padding-inline: var(--space-5);
	}

	.list {
		display: flex;
		box-sizing: border-box;
		height: var(--list-height);
		overflow-x: auto;
		overflow-y: hidden;
		gap: var(--z-tabs-gap, var(--space-1));
		border-bottom: var(--control-border-width) solid var(--z-tabs-border-color, var(--border-default));
		user-select: none;
		-webkit-user-select: none;
	}

	:host([is-fitted]) .list {
		gap: 0;
	}

	.tab {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		background: transparent;
		border: 0;
		box-sizing: border-box;
		padding: var(--z-tabs-tab-padding, 0 var(--tab-padding-inline));
		margin-bottom: calc(var(--control-border-width) * -1);
		font-family: inherit;
		font-size: var(--list-font-size);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-none);
		color: var(--text-secondary);
		cursor: pointer;
		white-space: nowrap;
		border-bottom: 2px solid transparent;
		transition:
			color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter);
	}

	:host([is-fitted]) .tab {
		flex: 1;
	}

	.tab:hover {
		color: var(--text-primary);
	}

	.tab.is-active {
		color: var(--z-tabs-indicator-color, var(--tone));
		border-bottom-color: var(--z-tabs-indicator-color, var(--tone));
	}

	.tab:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
		border-radius: var(--radius-sm);
	}

	.tab:disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.panel {
		padding-top: var(--z-tabs-panel-padding-top, var(--space-5));
		color: var(--text-primary);
	}

	.list-wrap {
		position: relative;
		display: flex;
		align-items: center;
	}

	.list-wrap > .list {
		flex: 1 1 auto;
		min-width: 0;
		scrollbar-width: none;
	}

	.list-wrap > .list::-webkit-scrollbar {
		display: none;
	}

	.scroll-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: min(1.75rem, var(--list-height));
		height: min(1.75rem, var(--list-height));
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
	}
	.scroll-btn:hover { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 8%, transparent); }
	.scroll-btn:focus-visible { outline: 2px solid var(--border-focus); outline-offset: -2px; }

	/* Visual kinds: pill & enclosed */
	:host([kind='pill']) .list {
		border-bottom: none;
		gap: var(--space-1);
		padding: var(--space-1);
		background: var(--surface-subtle);
		border-radius: var(--radius-md);
	}
	:host([kind='pill']) .tab {
		border: var(--control-border-width) solid transparent;
		margin-bottom: 0;
		border-radius: var(--radius-sm);
	}
	/* xs has no room for the full track inset. */
	:host([kind='pill'][size='xs']) .list {
		padding: var(--space-0-5);
		border-radius: var(--radius-sm);
	}
	:host([kind='pill'][size='xs']) .tab {
		border-radius: var(--radius-xs);
	}
	/* The active pill is flat: a fill lighter than its track and an inset
	   hairline, not a shadow (Rule 33). A light palette's --surface-default is
	   lighter than the track; a dark palette's is darker, and equals
	   --surface-overlay, so there the pill would look like a hole cut through to
	   the popover. Dark lifts the track towards the ink instead. */
	:host([kind='pill']) .tab.is-active {
		background: light-dark(var(--surface-default), color-mix(in oklab, var(--text-primary) 14%, var(--surface-subtle)));
		color: var(--text-primary);
		border-color: var(--border-strong);
	}

	:host([kind='enclosed']) .tab {
		border: var(--control-border-width) solid transparent;
		border-bottom: none;
		border-radius: var(--radius-md) var(--radius-md) 0 0;
		margin-bottom: calc(var(--control-border-width) * -1);
	}
	:host([kind='enclosed']) .tab.is-active {
		background: var(--surface-default);
		border-color: var(--z-tabs-border-color, var(--border-default));
		color: var(--text-primary);
	}

	/* Vertical orientation */
	:host([is-vertical]) .base {
		display: flex;
		align-items: flex-start;
		gap: var(--space-5);
	}
	:host([is-vertical]) .list-wrap {
		flex-direction: column;
		align-items: stretch;
		flex-shrink: 0;
	}
	:host([is-vertical]) .list {
		flex-direction: column;
		height: auto;
		border-bottom: none;
		border-inline-end: var(--control-border-width) solid var(--z-tabs-border-color, var(--border-default));
	}
	:host([is-vertical]) .tab {
		height: var(--list-height);
		flex: none;
		justify-content: flex-start;
		margin-bottom: 0;
		margin-inline-end: calc(var(--control-border-width) * -1);
		border-bottom: none;
		border-inline-end: 2px solid transparent;
	}
	:host([is-vertical]) .tab.is-active {
		border-inline-end-color: var(--z-tabs-indicator-color, var(--tone));
	}
	/* The bar beside the active tab belongs to the underline kind. Pill and
	   enclosed already mark it with their own shape. */
	:host([is-vertical][kind='pill']) .list {
		border-inline-end: none;
	}
	:host([is-vertical][kind='pill']) .tab {
		margin-inline-end: 0;
		border: var(--control-border-width) solid transparent;
	}
	:host([is-vertical][kind='pill']) .tab.is-active {
		border-color: var(--border-strong);
	}
	:host([is-vertical][kind='enclosed']) .tab {
		border: var(--control-border-width) solid transparent;
		border-inline-end: none;
		border-radius: 0;
		border-start-start-radius: var(--radius-md);
		border-end-start-radius: var(--radius-md);
	}
	:host([is-vertical][kind='enclosed']) .tab.is-active {
		border-color: var(--z-tabs-border-color, var(--border-default));
	}
	:host([is-vertical]) .panel {
		padding-top: 0;
		flex: 1 1 auto;
		min-width: 0;
	}
`, ie = T(
  (i) => {
    const u = I(), d = R(), [$, B] = G("value");
    V(() => {
      var e, t;
      d.current !== void 0 && ((t = (e = u.current.shadowRoot) == null ? void 0 : e.querySelector(`#tab-${d.current}`)) == null || t.focus(), d.current = void 0);
    });
    const [C, L] = g([]), O = M("z-tab", ["is-disabled"]).map((e) => ({
      value: e.value,
      label: e.label,
      isDisabled: Q(e, "is-disabled"),
      slot: e.slot
    })), F = Array.isArray(i.tabs) ? i.tabs : [], r = [...O, ...F], p = r.find((e) => e.value === $ && !e.isDisabled), f = r.find((e) => !e.isDisabled), c = (p == null ? void 0 : p.value) ?? (f == null ? void 0 : f.value), w = (e) => {
      e.isDisabled || e.value === c || (B(e.value), i.change({ value: e.value }));
    }, k = () => getComputedStyle(u.current).direction === "rtl", v = R(), [N, x] = g(!1), [E, z] = g(!1), m = () => {
      const e = v.current;
      if (!e || i.isVertical) {
        x(!1), z(!1);
        return;
      }
      x(e.scrollLeft > 2), z(e.scrollLeft + e.clientWidth < e.scrollWidth - 2);
    };
    V(() => {
      m();
      const e = v.current;
      if (!e || typeof ResizeObserver > "u") return;
      const t = new ResizeObserver(m);
      return t.observe(e), () => t.disconnect();
    }, [r.length, i.isVertical]);
    const S = (e) => {
      var t;
      (t = v.current) == null || t.scrollBy({ left: e * 160, behavior: "smooth" });
    }, H = (e, t) => {
      var h, D;
      const s = i.isVertical ? "ArrowDown" : k() ? "ArrowLeft" : "ArrowRight", l = i.isVertical ? "ArrowUp" : k() ? "ArrowRight" : "ArrowLeft";
      let a = t, n = 1;
      if (e.key === s) a = t + 1;
      else if (e.key === l)
        a = t - 1, n = -1;
      else if (e.key === "Home") a = 0;
      else if (e.key === "End")
        a = r.length - 1, n = -1;
      else return;
      e.preventDefault();
      for (let A = 0; A < r.length; A++) {
        const b = (a % r.length + r.length) % r.length;
        if (!r[b].isDisabled) {
          d.current = b, w(r[b]), r[b].value === c && ((D = (h = u.current.shadowRoot) == null ? void 0 : h.querySelector(`#tab-${b}`)) == null || D.focus(), d.current = void 0);
          break;
        }
        a += n;
      }
    }, Z = (e, t) => {
      const l = t.target.assignedNodes().length > 0;
      L((a) => {
        const n = a.filter((h) => h !== e);
        return l ? [...n, e] : n;
      });
    }, q = U();
    return /* @__PURE__ */ o("host", { shadowDom: !0, children: /* @__PURE__ */ P("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ P("div", { class: "list-wrap", children: [
        N && /* @__PURE__ */ o("button", { type: "button", class: "scroll-btn", tabindex: -1, "aria-hidden": "true", onclick: () => S(-1), children: "‹" }),
        /* @__PURE__ */ o(
          "div",
          {
            ref: v,
            class: "list",
            part: "header",
            role: "tablist",
            "aria-orientation": i.isVertical ? "vertical" : "horizontal",
            "aria-label": q,
            onscroll: m,
            children: r.map((e, t) => {
              const s = e.value === c;
              return /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  class: s ? "tab is-active" : "tab",
                  part: "trigger",
                  role: "tab",
                  id: `tab-${t}`,
                  "aria-controls": `panel-${t}`,
                  "aria-selected": s ? "true" : "false",
                  tabindex: s ? "0" : "-1",
                  disabled: e.isDisabled,
                  onclick: () => {
                    e.value !== c && (d.current = t), w(e);
                  },
                  onkeydown: (l) => H(l, t),
                  children: e.slot ? /* @__PURE__ */ o("slot", { name: e.slot }) : e.label
                },
                e.value
              );
            })
          }
        ),
        E && /* @__PURE__ */ o("button", { type: "button", class: "scroll-btn", tabindex: -1, "aria-hidden": "true", onclick: () => S(1), children: "›" })
      ] }, "tablist-wrap"),
      r.map((e, t) => {
        const s = e.value === c, l = C.includes(e.value), a = s && l;
        return /* @__PURE__ */ o(
          "div",
          {
            id: `panel-${t}`,
            class: "panel",
            part: "panel",
            role: l ? "tabpanel" : void 0,
            "aria-labelledby": `tab-${t}`,
            tabindex: a ? "0" : void 0,
            hidden: !a,
            children: /* @__PURE__ */ o("slot", { name: e.value, onslotchange: (n) => Z(e.value, n) })
          },
          e.value
        );
      })
    ] }) });
  },
  {
    props: {
      value: { type: String, reflect: !0 },
      tabs: { type: J() },
      kind: { type: y("underline", "pill", "enclosed"), reflect: !0 },
      size: { type: y("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: y("primary", "secondary", "tertiary"), reflect: !0 },
      isVertical: { type: Boolean, reflect: !0 },
      isFitted: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: W({ bubbles: !0, composed: !0 })
    },
    styles: [X, K]
  }
), se = T(
  () => /* @__PURE__ */ o("host", { shadowDom: !0, children: /* @__PURE__ */ o("span", { class: "base", part: "base", children: /* @__PURE__ */ o("slot", {}) }) }),
  {
    props: {
      value: { type: String, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 }
    },
    styles: j`
			:host {
				display: inline-flex;
				align-items: center;
				gap: var(--space-2);
			}

			.base {
				display: inline-flex;
				align-items: center;
				gap: var(--z-tab-gap, var(--space-2));
			}
		`
  }
);
export {
  se as Z,
  ie as a
};
