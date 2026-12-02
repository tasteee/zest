// @ts-self-types="./z-sidebar.d.ts"
import { c as N, a as $, e as k, u as F, f as z, k as v, o as d, j as a, d as G, F as L } from "../chunks/define-element-Cn3i3xWi.js";
import { u as T } from "../chunks/use-prop-BQfR5v1d.js";
import { u as g } from "../chunks/hooks-Bi6WwU8Q.js";
import { t as q } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { o as f, l as I } from "../chunks/prop-types-CXduLMJE.js";
import { u as P } from "../chunks/responsive-BYfA2Wky.js";
import { u as K } from "../chunks/locale-DQ_PhFLX.js";
import { t as Z } from "../chunks/modal-BuLz-eDI.js";
import { S as J } from "../chunks/nav-context-kj81nnrp.js";
import { i as Q } from "../chunks/z-icon-Bm9trsNi.js";
const U = N`
	:host {
		display: flex;
		flex-direction: column;
		width: var(--z-sidebar-width, 16rem);
		box-sizing: border-box;
		height: 100%;
		min-height: 0;
		max-height: 100%;
		background: var(--z-sidebar-bg, var(--surface-page));
		border: var(--control-border-width) solid var(--z-sidebar-border-color, var(--border-default));
		border-radius: var(--z-sidebar-radius, var(--radius-lg));
		padding: var(--space-2) var(--space-3) var(--space-3);
		color: var(--text-primary);
		--tone: var(--accent-primary);
		transition: width var(--motion-fast) var(--ease-enter);
		user-select: none;
		-webkit-user-select: none;
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-collapsed]),
	:host([data-compact-mode='rail']) {
		width: var(--z-sidebar-collapsed-width, 4rem);
	}

	:host([data-compact-mode='drawer']) {
		width: auto;
		height: auto;
		max-height: none;
		padding: 0;
		border: none;
		background: transparent;
		border-radius: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-docked]) {
		background: var(--z-sidebar-bg, transparent);
		border: none;
		border-inline-end: var(--control-border-width) solid var(--z-sidebar-border-color, var(--border-default));
		border-radius: 0;
		padding: var(--space-2) 0 var(--space-3);
	}

	:host([is-docked][data-compact-mode='drawer']) {
		border-inline-end: none;
		padding: 0;
	}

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

	.backdrop {
		position: fixed;
		inset: 0;
		z-index: calc(var(--layer-overlay, 300) - 1);
		background: color-mix(in oklch, var(--surface-page) 65%, transparent);
	}

	.drawer-close-row {
		display: flex;
		justify-content: flex-end;
		padding-bottom: var(--space-2);
	}

	.base {
		display: flex;
		flex-direction: column;
		flex: 1 1 auto;
		min-height: 0;
		width: 100%;
	}

	.base.is-drawer-panel {
		position: fixed;
		inset-block: 0;
		inset-inline-start: 0;
		z-index: var(--layer-overlay, 300);
		width: min(var(--z-sidebar-width, 16rem), 85vw);
		max-width: 20rem;
		box-sizing: border-box;
		padding: var(--space-3);
		background: var(--z-sidebar-bg, var(--surface-overlay));
		border-inline-end: var(--control-border-width) solid var(--z-sidebar-border-color, var(--border-default));
		box-shadow: var(--shadow-overlay);
		transition: translate var(--motion-slow) var(--ease-enter);
	}

	.base.is-drawer-panel.is-closed {
		visibility: hidden;
		pointer-events: none;
		translate: -105% 0;
	}

	.base.is-drawer-panel.is-open {
		visibility: visible;
		pointer-events: auto;
		translate: 0 0;
	}

	.head.has-content {
		padding: var(--space-1) var(--space-2) var(--space-3);
	}

	.foot.has-content {
		margin-top: auto;
		padding-top: var(--space-3);
		border-top: var(--control-border-width) solid var(--border-default);
	}

	nav {
		display: flex;
		flex-direction: column;
		flex: 1 1 auto;
		min-height: 0;
		gap: var(--z-sidebar-gap, var(--space-1));
		overflow-y: auto;
		padding-inline-end: var(--space-2);
	}

	@supports not selector(::-webkit-scrollbar) {
		nav {
			scrollbar-width: thin;
			scrollbar-color: var(--border-default) transparent;
		}
	}

	nav::-webkit-scrollbar {
		width: 6px;
	}
	nav::-webkit-scrollbar-track {
		background: transparent;
	}
	nav::-webkit-scrollbar-thumb {
		background: var(--border-default);
		border-radius: var(--radius-full);
	}
	nav::-webkit-scrollbar-thumb:hover {
		background: var(--border-strong);
	}
	nav::-webkit-scrollbar-button {
		display: none;
		width: 0;
		height: 0;
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: var(--z-sidebar-gap, var(--space-1));
	}

	.group-label {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-1-5) var(--space-2-5) var(--space-2-5);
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

	.group:first-child > .group-label {
		padding-top: var(--space-2);
	}

	.group .group .group-label {
		padding: var(--space-2) var(--space-2-5) var(--space-0-5) var(--space-5);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0;
		text-transform: none;
	}

	.group .group .group-chevron {
		display: none;
	}

	.group-label:hover {
		color: var(--text-primary);
	}

	.group-label:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.group-label > span {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.group-chevron {
		width: 0.75rem;
		height: 0.75rem;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		transform: rotate(180deg);
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.group.is-closed .group-chevron {
		transform: rotate(0deg);
	}

	.base.is-rail .group-label {
		visibility: hidden;
		height: 0.5rem;
		padding: 0;
	}

	.link {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-md);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		text-decoration: none;
		background: transparent;
		border: 0;
		text-align: start;
		width: 100%;
		box-sizing: border-box;
		cursor: pointer;
		white-space: nowrap;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.link:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
	}

	.link.is-active {
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
	}

	.base:not(.is-rail) .group .link {
		margin-inline-start: var(--space-2);
		width: calc(100% - 0.5rem);
	}

	.group > .link:last-child,
	.group > .group:last-child {
		margin-bottom: var(--space-4);
	}

	.group .group > .link:last-child {
		margin-bottom: var(--space-2);
	}

	.base:not(.is-rail) .group .group .link {
		margin-inline-start: var(--space-4);
		width: calc(100% - 1rem);
	}

	.link:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.icon,
	.initial {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.125rem;
		height: 1.125rem;
		flex-shrink: 0;
	}

	.initial {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
	}

	.base:not(.is-rail) .initial {
		display: none;
	}

	.link-label {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			max-width var(--motion-fast) var(--ease-enter);
	}

	.base.is-rail .link-label {
		opacity: 0;
		max-width: 0;
		pointer-events: none;
	}
	.base.is-rail .badge {
		display: none;
	}

	.base.is-rail .link {
		justify-content: center;
		gap: 0;
		padding-inline: 0;
	}

	.badge {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		padding: 0.0625rem var(--space-1-5);
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--tone) 18%, transparent);
		color: var(--tone);
	}

	@media (prefers-reduced-motion: reduce) {
		:host,
		.base.is-drawer-panel {
			transition: none;
		}
	}
`, V = (i) => Array.isArray(i.items), W = $(
  (i) => {
    const B = Array.isArray(i.items) ? i.items : [], [C, j] = g(!1), [S, D] = g(!1), [O, E] = g([]), [t, h] = T("isDrawerOpen"), b = F(), u = K(), m = z(), w = z(), p = P(
      b,
      i.collapseBelow,
      "viewport"
    ) ? i.collapseMode === "rail" ? "rail" : "drawer" : void 0, o = p === "drawer", x = !!i.isCollapsed || p === "rail", c = (e) => {
      var r;
      !!t !== e && (h(e), i.toggle({ isOpen: e }), !e && o && ((r = w.current) == null || r.focus()));
    };
    v(() => {
      const e = b.current;
      e && (p ? e.dataset.compactMode = p : delete e.dataset.compactMode);
    }, [p]), v(() => {
      !o && t && (h(!1), i.toggle({ isOpen: !1 }));
    }, [o]), v(() => {
      if (!o || !t) return;
      const e = (r) => {
        r.key === "Escape" && (r.preventDefault(), c(!1));
      };
      return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
    }, [o, t]), v(() => {
      const e = b.current.shadowRoot, r = e == null ? void 0 : e.querySelector("nav"), n = e == null ? void 0 : e.querySelector(".is-active");
      if (!r || !n) return;
      const s = r.getBoundingClientRect(), l = n.getBoundingClientRect();
      l.top < s.top ? r.scrollTop -= s.top - l.top + 12 : l.bottom > s.bottom && (r.scrollTop += l.bottom - s.bottom + 12);
    }, [i.value]);
    const M = (e) => {
      E((r) => r.includes(e) ? r.filter((n) => n !== e) : [...r, e]);
    }, R = (e) => {
      o && t && c(!1), e.href || i.select({ value: e.value || e.label });
    }, A = (e, r) => {
      const n = i.value != null && e.value === i.value, s = n ? "link is-active" : "link", l = /* @__PURE__ */ d(L, { children: [
        e.icon ? /* @__PURE__ */ a("span", { class: "icon", part: "icon", children: Q(e.icon) ? /* @__PURE__ */ a("z-icon", { src: e.icon }) : /* @__PURE__ */ a("z-icon", { name: e.icon }) }) : /* @__PURE__ */ a("span", { class: "initial", "aria-hidden": "true", children: (e.label || "").charAt(0) }),
        /* @__PURE__ */ a("span", { class: "link-label", part: "label", children: e.label }),
        e.badge && /* @__PURE__ */ a("span", { class: "badge", children: e.badge })
      ] });
      return e.href ? /* @__PURE__ */ a(
        "a",
        {
          part: "option",
          class: s,
          href: e.href,
          "aria-current": n ? "page" : void 0,
          title: e.label,
          onclick: () => {
            o && t && c(!1);
          },
          children: l
        },
        r
      ) : /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          part: "option",
          class: s,
          "aria-current": n ? "page" : void 0,
          title: e.label,
          onclick: () => R(e),
          children: l
        },
        r
      );
    }, y = (e, r) => {
      if (!V(e)) return A(e, `l-${r}`);
      const n = O.includes(r);
      return /* @__PURE__ */ d("div", { class: n ? "group is-closed" : "group", children: [
        e.label && /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            part: "trigger",
            class: "group-label",
            "aria-expanded": n ? "false" : "true",
            onclick: () => M(r),
            children: [
              /* @__PURE__ */ a("span", { children: e.label }),
              /* @__PURE__ */ a("svg", { class: "group-chevron", part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ a("polyline", { points: "6 9 12 15 18 9" }) })
            ]
          }
        ),
        !n && e.items.map((s, l) => y(s, `${r}-${l}`))
      ] }, `g-${r}`);
    }, H = [
      "base",
      x && !o ? "is-rail" : "",
      o ? "is-drawer-panel" : "",
      o ? t ? "is-open" : "is-closed" : ""
    ].filter(Boolean).join(" ");
    return J.useProvider({
      inSidebar: !0,
      value: i.value,
      isCollapsed: !!(x && !o),
      select: (e) => {
        i.select({ value: e }), o && t && c(!1);
      }
    }), /* @__PURE__ */ d("host", { shadowDom: !0, children: [
      o && /* @__PURE__ */ a(
        "button",
        {
          ref: w,
          type: "button",
          class: "mobile-trigger",
          part: "trigger",
          "aria-expanded": t ? "true" : "false",
          "aria-label": u(t ? "closeNavigation" : "openNavigation"),
          onclick: () => c(!t),
          children: /* @__PURE__ */ d("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
            /* @__PURE__ */ a("line", { x1: "4", y1: "6", x2: "20", y2: "6" }),
            /* @__PURE__ */ a("line", { x1: "4", y1: "12", x2: "20", y2: "12" }),
            /* @__PURE__ */ a("line", { x1: "4", y1: "18", x2: "20", y2: "18" })
          ] })
        }
      ),
      o && t && /* @__PURE__ */ a("div", { class: "backdrop", "aria-hidden": "true", onclick: () => c(!1) }),
      /* @__PURE__ */ d(
        "div",
        {
          ref: m,
          class: H,
          part: o ? "base panel" : "base",
          role: o && t ? "dialog" : void 0,
          "aria-modal": o && t ? "true" : void 0,
          "aria-label": o && t ? u("navigation") : void 0,
          onkeydown: (e) => {
            o && t && Z(e, m.current);
          },
          children: [
            o && /* @__PURE__ */ a("div", { class: "drawer-close-row", children: /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                class: "drawer-close",
                part: "close",
                "aria-label": u("closeNavigation"),
                onclick: () => c(!1),
                children: /* @__PURE__ */ d("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ a("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                  /* @__PURE__ */ a("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                ] })
              }
            ) }),
            /* @__PURE__ */ a("div", { class: C ? "head has-content" : "head", part: "header", children: /* @__PURE__ */ a(
              "slot",
              {
                name: "header",
                onslotchange: (e) => j(e.target.assignedNodes().length > 0)
              }
            ) }),
            /* @__PURE__ */ d("nav", { part: "body", children: [
              /* @__PURE__ */ a("slot", {}),
              B.map((e, r) => y(e, `${r}`))
            ] }),
            /* @__PURE__ */ a("div", { class: S ? "foot has-content" : "foot", part: "footer", children: /* @__PURE__ */ a(
              "slot",
              {
                name: "footer",
                onslotchange: (e) => D(e.target.assignedNodes().length > 0)
              }
            ) })
          ]
        }
      )
    ] });
  },
  {
    props: {
      items: { type: I() },
      value: { type: String, reflect: !0 },
      tone: { type: f("primary", "secondary", "tertiary"), reflect: !0 },
      isCollapsed: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      isDocked: { type: Boolean, reflect: !0 },
      collapseBelow: { type: f("small", "medium", "large", "extra-large"), reflect: !0 },
      collapseMode: { type: f("drawer", "rail"), reflect: !0 },
      isDrawerOpen: { type: Boolean, reflect: !0 },
      select: k({ bubbles: !0, composed: !0 }),
      toggle: k({ bubbles: !0, composed: !0 })
    },
    styles: [q, U]
  }
);
G("z-sidebar", W);
export {
  W as ZSidebar
};
