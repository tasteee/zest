// @ts-self-types="./z-nav-item.d.ts"
import { c as D, a as N, u as j, f as v, k, o as d, j as a, d as H } from "../chunks/define-element-Cn3i3xWi.js";
import { N as P, h as R } from "../chunks/nav-context-kj81nnrp.js";
import { f as L } from "../chunks/overlay-styles-YQoWHvNT.js";
import { h as x, s as M, a as E, b as F, c as K } from "../chunks/overlay-BLgwMxw8.js";
import { h as O } from "../chunks/slot-BEZITgh8.js";
import { u as w } from "../chunks/hooks-Bi6WwU8Q.js";
const A = D`
	:host {
		display: inline-block;
		position: relative;
	}

	:host([is-hidden]) {
		display: none;
	}

	.trigger {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		background: transparent;
		border: 0;
		padding: var(--space-2) var(--space-3);
		border-radius: var(--radius-md);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-secondary);
		text-decoration: none;
		cursor: pointer;
		white-space: nowrap;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.trigger:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
	}

	.trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	:host([data-active]) .trigger {
		color: var(--text-strong);
	}

	:host([data-open]) .trigger {
		color: var(--tone, var(--accent-primary));
		background: color-mix(in oklch, var(--tone, var(--accent-primary)) 8%, transparent);
	}

	:host([is-disabled]) .trigger {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	.trigger ::slotted(a),
	.trigger ::slotted(z-link) {
		color: inherit;
		text-decoration: none;
	}

	.caret {
		width: 0.75rem;
		height: 0.75rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	:host([data-open]) .caret {
		transform: rotate(180deg);
	}

	.panel {
		min-width: var(--z-nav-menu-panel-min-width, 16rem);
		background: var(--z-nav-menu-bg, var(--z-overlay-bg, var(--surface-overlay)));
		border-color: var(--z-nav-menu-border-color, var(--z-overlay-border-color, var(--border-default)));
		border-radius: var(--z-nav-menu-radius, var(--z-overlay-radius, var(--radius-md)));
		padding: var(--z-nav-menu-panel-padding, var(--space-1-5));
		pointer-events: auto;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}
`, I = N(
  (e) => {
    var h, b, y;
    const l = j(), t = P.useConsumer(), p = v(), f = v(), m = v(), [u, z] = w(!1), [S, C] = w(!1), o = () => {
      z(O(m.current)), C(R(l.current));
    };
    k(o, []);
    const n = e.value || e.label || "", g = !!(t.inNavMenu && t.value && n && t.value === n), s = !!(u && t.inNavMenu && n && t.openKey === n);
    k(() => {
      const r = f.current, i = p.current;
      if (!r || !i) return;
      if (!s) {
        x(r);
        return;
      }
      M(r);
      const B = E(i, r, () => {
        F(r, K(i, r, { placement: "bottom-start", offset: 6, padding: 8 }));
      });
      return () => {
        B(), x(r);
      };
    }, [s]);
    const c = () => {
      var r, i;
      e.isDisabled || (u ? (r = t.setOpenKey) == null || r.call(t, s ? null : n) : n && ((i = t.select) == null || i.call(t, n)));
    };
    return /* @__PURE__ */ d(
      "host",
      {
        shadowDom: !0,
        "data-active": g ? "" : null,
        "data-open": s ? "" : null,
        children: [
          u ? /* @__PURE__ */ d(
            "button",
            {
              ref: p,
              type: "button",
              part: "base trigger",
              class: "trigger",
              disabled: e.isDisabled,
              "aria-haspopup": "menu",
              "aria-expanded": s ? "true" : "false",
              onclick: c,
              children: [
                /* @__PURE__ */ a("slot", { onslotchange: o }),
                e.label && !((h = l.current.textContent) != null && h.trim()) ? e.label : null,
                /* @__PURE__ */ a("svg", { part: "icon", class: "caret", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ a("polyline", { points: "6 9 12 15 18 9" }) })
              ]
            }
          ) : S ? /* @__PURE__ */ a("span", { part: "base trigger", class: "trigger", onclick: c, children: /* @__PURE__ */ a("slot", { onslotchange: o }) }) : e.href ? /* @__PURE__ */ d(
            "a",
            {
              part: "base trigger",
              class: "trigger",
              href: e.href,
              "aria-current": g ? "page" : void 0,
              onclick: c,
              children: [
                /* @__PURE__ */ a("slot", { onslotchange: o }),
                e.label && !((b = l.current.textContent) != null && b.trim()) ? e.label : null
              ]
            }
          ) : /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              part: "base trigger",
              class: "trigger",
              disabled: e.isDisabled,
              "aria-current": g ? "page" : void 0,
              onclick: c,
              children: [
                /* @__PURE__ */ a("slot", { onslotchange: o }),
                e.label && !((y = l.current.textContent) != null && y.trim()) ? e.label : null
              ]
            }
          ),
          /* @__PURE__ */ a("div", { ref: f, part: "panel", class: "surface panel", popover: "manual", role: "menu", children: /* @__PURE__ */ a("slot", { ref: m, name: "panel", onslotchange: o }) })
        ]
      }
    );
  },
  {
    props: {
      value: { type: String, reflect: !0 },
      href: String,
      label: String,
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [L, A]
  }
);
H("z-nav-item", I);
export {
  I as ZNavItem
};
