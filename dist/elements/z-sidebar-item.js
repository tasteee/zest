// @ts-self-types="./z-sidebar-item.d.ts"
import { c as z, a as C, u as D, f as m, k as H, o as p, j as t, F as j, d as B } from "../chunks/define-element-Cn3i3xWi.js";
import { S as E, h as L } from "../chunks/nav-context-kj81nnrp.js";
import { h as b } from "../chunks/slot-BEZITgh8.js";
import { u as l } from "../chunks/hooks-Bi6WwU8Q.js";
const R = z`
	:host {
		display: block;
	}

	:host([is-hidden]) {
		display: none;
	}

	.item {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-2) var(--space-2-5);
		border: 0;
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-secondary);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-decoration: none;
		text-align: start;
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}

	.item:hover {
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
		color: var(--text-primary);
	}

	.item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	:host([data-active]) .item {
		background: color-mix(in oklch, var(--tone, var(--accent-primary)) 12%, transparent);
		color: var(--tone, var(--accent-primary));
		font-weight: var(--font-weight-semibold);
	}

	:host([is-disabled]) .item {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
		cursor: default;
	}

	:host([data-collapsed]) .item {
		justify-content: center;
		padding-inline: var(--space-2);
	}

	:host([data-collapsed]) .label,
	:host([data-collapsed]) .badge,
	:host([data-collapsed]) .end {
		display: none;
	}

	.start,
	.end {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}

	.start.is-empty,
	.end.is-empty {
		display: none;
	}

	.label {
		flex: 1 1 auto;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.label ::slotted(a),
	.label ::slotted(z-link) {
		color: inherit;
		text-decoration: none;
		display: block;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.badge {
		margin-inline-start: auto;
		padding: 0 var(--space-1-5);
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		flex-shrink: 0;
	}
`, F = C(
  (e) => {
    var u;
    const c = D(), a = E.useConsumer(), d = m(), f = m(), [v, g] = l(!1), [y, x] = l(!1), [k, w] = l(!1), s = () => {
      g(b(d.current)), x(b(f.current)), w(L(c.current));
    };
    H(s, []);
    const n = e.value ?? "", r = !!(a.inSidebar && a.value && n && a.value === n), S = !!(a.inSidebar && a.isCollapsed), o = () => {
      var h;
      e.isDisabled || n && ((h = a.select) == null || h.call(a, n));
    }, i = /* @__PURE__ */ p(j, { children: [
      /* @__PURE__ */ t("span", { class: v ? "start" : "start is-empty", children: /* @__PURE__ */ t("slot", { ref: d, name: "start", onslotchange: s }) }),
      /* @__PURE__ */ p("span", { part: "label", class: "label", children: [
        /* @__PURE__ */ t("slot", { onslotchange: s }),
        e.label && !((u = c.current.textContent) != null && u.trim()) ? e.label : null
      ] }),
      e.badge && /* @__PURE__ */ t("span", { class: "badge", children: e.badge }),
      /* @__PURE__ */ t("span", { class: y ? "end" : "end is-empty", children: /* @__PURE__ */ t("slot", { ref: f, name: "end", onslotchange: s }) })
    ] });
    return /* @__PURE__ */ t(
      "host",
      {
        shadowDom: !0,
        "data-active": r ? "" : null,
        "data-collapsed": S ? "" : null,
        children: k ? /* @__PURE__ */ t(
          "div",
          {
            part: "base control",
            class: "item",
            "aria-current": r ? "page" : void 0,
            onclick: o,
            children: i
          }
        ) : e.href ? /* @__PURE__ */ t(
          "a",
          {
            part: "base control",
            class: "item",
            href: e.href,
            "aria-current": r ? "page" : void 0,
            "aria-disabled": e.isDisabled ? "true" : void 0,
            onclick: o,
            children: i
          }
        ) : /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            part: "base control",
            class: "item",
            disabled: e.isDisabled,
            "aria-current": r ? "page" : void 0,
            onclick: o,
            children: i
          }
        )
      }
    );
  },
  {
    props: {
      value: { type: String, reflect: !0 },
      href: String,
      label: String,
      badge: String,
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: R
  }
);
B("z-sidebar-item", F);
export {
  F as ZSidebarItem
};
