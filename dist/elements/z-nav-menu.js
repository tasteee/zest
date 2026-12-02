// @ts-self-types="./z-nav-menu.d.ts"
import { c as ee, a as re, e as G, u as te, f as z, k as B, o as v, j as n, F as C, d as ne } from "../chunks/define-element-Cn3i3xWi.js";
import { u as oe } from "../chunks/accessible-Db6mPmsR.js";
import { f as ae } from "../chunks/overlay-styles-YQoWHvNT.js";
import { h as j, s as ie, a as le, b as se, c as ce } from "../chunks/overlay-BLgwMxw8.js";
import { u as de } from "../chunks/use-prop-BQfR5v1d.js";
import { u as K } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as Z, l as ue } from "../chunks/prop-types-CXduLMJE.js";
import { u as pe } from "../chunks/responsive-BYfA2Wky.js";
import { u as ve } from "../chunks/locale-DQ_PhFLX.js";
import { t as fe } from "../chunks/modal-BuLz-eDI.js";
import { N as ge } from "../chunks/nav-context-kj81nnrp.js";
const me = ee`
	:host {
		display: block;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	nav {
		display: flex;
		align-items: center;
		gap: var(--z-nav-menu-gap, var(--space-1));
	}

	.top {
		position: relative;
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

	.trigger.is-active {
		color: var(--text-strong);
	}

	.trigger.is-open {
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 8%, transparent);
	}

	.trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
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

	.trigger.is-open .caret {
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

	.child {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		text-decoration: none;
		background: transparent;
		border: 0;
		font-family: inherit;
		text-align: start;
		cursor: pointer;
	}

	.child:hover,
	.child:focus-visible {
		background: color-mix(in oklch, var(--tone) 12%, transparent);
		outline: none;
	}

	.child:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
	}

	.child .child-label {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
	}

	.child .child-desc {
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
	}

	/* Compact mobile menu trigger + drawer */
	.mobile-trigger,
	.drawer-close {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--control-height-sm, 2rem);
		height: var(--control-height-sm, 2rem);
		padding: 0;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		background: var(--control-surface, transparent);
		color: var(--text-primary);
		cursor: pointer;
		transition: background-color var(--motion-fast) var(--ease-enter);
	}

	.mobile-trigger:hover,
	.drawer-close:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.mobile-trigger:focus-visible,
	.drawer-close:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.mobile-trigger svg,
	.drawer-close svg {
		width: 1rem;
		height: 1rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.mobile-backdrop {
		position: fixed;
		inset: 0;
		z-index: calc(var(--layer-overlay, 300) - 1);
		background: color-mix(in oklch, var(--surface-page) 65%, transparent);
	}

	.mobile-drawer {
		position: fixed;
		inset-block: 0;
		inset-inline-end: 0;
		z-index: var(--layer-overlay, 300);
		width: min(20rem, 85vw);
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		padding: var(--space-3);
		background: var(--z-nav-menu-bg, var(--z-overlay-bg, var(--surface-overlay)));
		border-inline-start: var(--control-border-width) solid var(--z-nav-menu-border-color, var(--border-default));
		box-shadow: var(--shadow-overlay);
		overflow-y: auto;
	}

	.mobile-drawer-head {
		display: flex;
		justify-content: flex-end;
		padding-bottom: var(--space-2);
	}

	.mobile-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-2) var(--space-2-5);
		border: 0;
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-decoration: none;
		text-align: start;
		cursor: pointer;
	}

	.mobile-item:hover {
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
	}

	.mobile-item.is-active {
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
	}

	.mobile-item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.mobile-group {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
		padding-inline-start: var(--space-3);
		margin-bottom: var(--space-1);
	}
`, be = (c) => Array.from(c.children).filter((g) => g.matches("[data-nav-item]")).map((g) => {
  const S = Array.from(g.querySelectorAll(":scope > [data-nav-item]")).map((h) => ({
    label: h.getAttribute("label") || "",
    value: h.getAttribute("value") || void 0,
    href: h.getAttribute("href") || void 0,
    description: h.getAttribute("description") || void 0
  }));
  return {
    label: g.getAttribute("label") || "",
    value: g.getAttribute("value") || void 0,
    href: g.getAttribute("href") || void 0,
    children: S
  };
}), he = re(
  (c) => {
    var q;
    const b = te(), k = ve(), g = z(), E = z(), S = z(), h = z(), O = z(null), [f, u] = K(null), [J, Q] = K([]), [m, N] = de("isDrawerOpen"), F = oe(), d = pe(
      b,
      c.collapseBelow,
      "viewport"
    ), [W, X] = K([]), L = Array.isArray(c.items) ? c.items : W, y = (e) => {
      var r;
      !!m !== e && (N(e), c.toggle({ isOpen: e }), !e && d && ((r = h.current) == null || r.focus()));
    };
    B(() => {
      !d && m && (N(!1), c.toggle({ isOpen: !1 })), d && f && u(null);
    }, [d]), B(() => {
      if (!d || !m) return;
      const e = (r) => {
        r.key === "Escape" && (r.preventDefault(), y(!1));
      };
      return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
    }, [d, m]), B(() => {
      const e = b.current, r = () => {
        X(be(e));
      };
      r();
      const t = new MutationObserver(r);
      return t.observe(e, { childList: !0, subtree: !0, attributes: !0 }), () => {
        t.disconnect();
      };
    }, []);
    const w = () => {
      var e;
      return Array.from(((e = g.current) == null ? void 0 : e.querySelectorAll(".trigger")) ?? []);
    }, T = () => {
      var e;
      return Array.from(((e = E.current) == null ? void 0 : e.querySelectorAll('[role="menuitem"]')) ?? []);
    }, P = (e) => w().find((r) => r.dataset.navKey === e), R = L.find((e, r) => (e.value || e.label || String(r)) === f && e.children && e.children.length > 0);
    B(() => {
      const e = E.current;
      if (!e || !f || !R || d) {
        e && j(e);
        return;
      }
      const r = P(f);
      if (!r) {
        j(e);
        return;
      }
      ie(e);
      const a = le(r, e, () => se(
        e,
        ce(r, e, {
          placement: "bottom-start",
          offset: 6
        })
      ));
      if (O.current) {
        const s = O.current;
        O.current = null, requestAnimationFrame(() => {
          const l = T();
          l.length !== 0 && (s === "last" ? l[l.length - 1] : l[0]).focus();
        });
      }
      const i = (s) => {
        s.composedPath().includes(b.current) || u(null);
      }, o = (s) => {
        var p;
        if (s.key !== "Escape") return;
        s.preventDefault();
        const l = f;
        u(null), (p = P(l)) == null || p.focus();
      };
      return document.addEventListener("pointerdown", i), document.addEventListener("keydown", o), () => {
        a(), document.removeEventListener("pointerdown", i), document.removeEventListener("keydown", o), j(e);
      };
    }, [f, L.length, d]);
    const x = (e) => {
      u(null), d && m && y(!1), c.select({ value: e });
    }, Y = (e) => {
      Q((r) => r.includes(e) ? r.filter((t) => t !== e) : [...r, e]);
    }, I = (e, r) => {
      var i;
      const t = w();
      if (t.length === 0) return;
      const a = (e + r + t.length) % t.length;
      u(null), (i = t[a]) == null || i.focus();
    }, M = (e, r, t, a) => {
      var l, p;
      const i = getComputedStyle(b.current).direction === "rtl", o = i ? "ArrowLeft" : "ArrowRight", s = i ? "ArrowRight" : "ArrowLeft";
      if (e.key === o)
        e.preventDefault(), I(r, 1);
      else if (e.key === s)
        e.preventDefault(), I(r, -1);
      else if (e.key === "Home")
        e.preventDefault(), u(null), (l = w()[0]) == null || l.focus();
      else if (e.key === "End") {
        e.preventDefault();
        const A = w();
        u(null), (p = A[A.length - 1]) == null || p.focus();
      } else a && (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), O.current = e.key === "ArrowUp" ? "last" : "first", u(t));
    }, _ = (e) => {
      var l, p, A, H, U;
      const r = T();
      if (r.length === 0) return;
      const t = ((l = b.current.shadowRoot) == null ? void 0 : l.activeElement) ?? null, a = t ? r.indexOf(t) : -1, i = getComputedStyle(b.current).direction === "rtl", o = i ? "ArrowLeft" : "ArrowRight", s = i ? "ArrowRight" : "ArrowLeft";
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const D = a < 0 ? 0 : (a + 1) % r.length;
        (p = r[D]) == null || p.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const D = a <= 0 ? r.length - 1 : a - 1;
        (A = r[D]) == null || A.focus();
      } else if (e.key === "Home")
        e.preventDefault(), (H = r[0]) == null || H.focus();
      else if (e.key === "End")
        e.preventDefault(), (U = r[r.length - 1]) == null || U.focus();
      else if (e.key === o || e.key === s) {
        e.preventDefault();
        const D = w(), V = f ? D.findIndex(($) => $.dataset.navKey === f) : -1;
        V >= 0 && I(V, e.key === o ? 1 : -1);
      }
    };
    return ge.useProvider({
      inNavMenu: !0,
      value: c.value,
      openKey: f,
      isCompact: d,
      select: (e) => x(e),
      setOpenKey: (e) => u(e)
    }), /* @__PURE__ */ v("host", { shadowDom: !0, children: [
      /* @__PURE__ */ n("nav", { ref: g, part: "base", "aria-label": F || void 0, children: d ? /* @__PURE__ */ n(
        "button",
        {
          ref: h,
          type: "button",
          class: "mobile-trigger",
          part: "trigger",
          "aria-expanded": m ? "true" : "false",
          "aria-label": k(m ? "closeNavigation" : "openNavigation"),
          onclick: () => y(!m),
          children: /* @__PURE__ */ v("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
            /* @__PURE__ */ n("line", { x1: "4", y1: "6", x2: "20", y2: "6" }),
            /* @__PURE__ */ n("line", { x1: "4", y1: "12", x2: "20", y2: "12" }),
            /* @__PURE__ */ n("line", { x1: "4", y1: "18", x2: "20", y2: "18" })
          ] })
        }
      ) : /* @__PURE__ */ v(C, { children: [
        /* @__PURE__ */ n("slot", {}),
        L.map((e, r) => {
          const t = e.value || e.label || String(r), a = c.value != null && e.value === c.value;
          if (e.children && e.children.length) {
            const o = f === t, s = ["trigger"].concat(a ? ["is-active"] : []).concat(o ? ["is-open"] : []).join(" ");
            return /* @__PURE__ */ n("div", { class: "top", children: /* @__PURE__ */ v(
              "button",
              {
                type: "button",
                part: "trigger",
                class: s,
                "data-nav-key": t,
                "aria-haspopup": "menu",
                "aria-expanded": o ? "true" : "false",
                onclick: () => u(o ? null : t),
                onkeydown: (l) => M(l, r, t, !0),
                children: [
                  e.label,
                  /* @__PURE__ */ n("svg", { class: "caret", part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ n("polyline", { points: "6 9 12 15 18 9" }) })
                ]
              }
            ) }, t);
          }
          const i = a ? "trigger is-active" : "trigger";
          return e.href ? /* @__PURE__ */ n(
            "a",
            {
              part: "trigger",
              class: i,
              "data-nav-key": t,
              href: e.href,
              onkeydown: (o) => M(o, r, t, !1),
              children: e.label
            },
            t
          ) : /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              part: "trigger",
              class: i,
              "data-nav-key": t,
              onclick: () => x(e.value || e.label),
              onkeydown: (o) => M(o, r, t, !1),
              children: e.label
            },
            t
          );
        })
      ] }) }),
      d && m && /* @__PURE__ */ v(C, { children: [
        /* @__PURE__ */ n("div", { class: "mobile-backdrop", "aria-hidden": "true", onclick: () => y(!1) }),
        /* @__PURE__ */ v(
          "div",
          {
            ref: S,
            class: "mobile-drawer",
            part: "panel",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": F || k("navigation"),
            onkeydown: (e) => fe(e, S.current),
            children: [
              /* @__PURE__ */ n("div", { class: "mobile-drawer-head", children: /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  class: "drawer-close",
                  part: "close",
                  "aria-label": k("closeNavigation"),
                  onclick: () => y(!1),
                  children: /* @__PURE__ */ v("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                    /* @__PURE__ */ n("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                    /* @__PURE__ */ n("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                  ] })
                }
              ) }),
              L.map((e, r) => {
                const t = e.value || e.label || String(r), a = c.value != null && e.value === c.value;
                if (e.children && e.children.length) {
                  const i = J.includes(t);
                  return /* @__PURE__ */ v("div", { children: [
                    /* @__PURE__ */ v(
                      "button",
                      {
                        type: "button",
                        part: "trigger",
                        class: a ? "mobile-item is-active" : "mobile-item",
                        "aria-expanded": i ? "true" : "false",
                        onclick: () => Y(t),
                        children: [
                          /* @__PURE__ */ n("span", { children: e.label }),
                          /* @__PURE__ */ n(
                            "svg",
                            {
                              class: "caret",
                              part: "icon",
                              viewBox: "0 0 24 24",
                              "aria-hidden": "true",
                              style: i ? "transform: rotate(180deg)" : "",
                              children: /* @__PURE__ */ n("polyline", { points: "6 9 12 15 18 9" })
                            }
                          )
                        ]
                      }
                    ),
                    i && /* @__PURE__ */ n("div", { class: "mobile-group", children: e.children.map((o, s) => {
                      const l = o.value || o.label || String(s), p = /* @__PURE__ */ v(C, { children: [
                        /* @__PURE__ */ n("span", { class: "child-label", part: "label", children: o.label }),
                        o.description && /* @__PURE__ */ n("span", { class: "child-desc", part: "description", children: o.description })
                      ] });
                      return o.href ? /* @__PURE__ */ n(
                        "a",
                        {
                          class: "child",
                          part: "option",
                          href: o.href,
                          onclick: () => y(!1),
                          children: p
                        },
                        l
                      ) : /* @__PURE__ */ n(
                        "button",
                        {
                          type: "button",
                          class: "child",
                          part: "option",
                          onclick: () => x(o.value || o.label),
                          children: p
                        },
                        l
                      );
                    }) })
                  ] }, t);
                }
                return e.href ? /* @__PURE__ */ n(
                  "a",
                  {
                    part: "option",
                    class: a ? "mobile-item is-active" : "mobile-item",
                    href: e.href,
                    onclick: () => y(!1),
                    children: e.label
                  },
                  t
                ) : /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    part: "option",
                    class: a ? "mobile-item is-active" : "mobile-item",
                    onclick: () => x(e.value || e.label),
                    children: e.label
                  },
                  t
                );
              })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { ref: E, class: "surface panel", part: "panel", popover: "manual", role: "menu", onkeydown: _, children: (q = R == null ? void 0 : R.children) == null ? void 0 : q.map((e, r) => {
        const t = e.value || e.label || String(r), a = /* @__PURE__ */ v(C, { children: [
          /* @__PURE__ */ n("span", { class: "child-label", part: "label", children: e.label }),
          e.description && /* @__PURE__ */ n("span", { class: "child-desc", part: "description", children: e.description })
        ] });
        return e.href ? /* @__PURE__ */ n("a", { class: "child", part: "option", href: e.href, role: "menuitem", onclick: () => u(null), children: a }, t) : /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            class: "child",
            part: "option",
            role: "menuitem",
            onclick: () => x(e.value || e.label),
            children: a
          },
          t
        );
      }) })
    ] });
  },
  {
    props: {
      items: { type: ue() },
      value: { type: String, reflect: !0 },
      tone: { type: Z("primary", "secondary", "tertiary"), reflect: !0 },
      collapseBelow: { type: Z("small", "medium", "large", "extra-large"), reflect: !0 },
      isDrawerOpen: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      select: G({ bubbles: !0, composed: !0 }),
      toggle: G({ bubbles: !0, composed: !0 })
    },
    styles: [ae, me]
  }
);
ne("z-nav-menu", he);
export {
  he as ZNavMenu
};
