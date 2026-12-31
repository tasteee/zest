import { c as x, a as y, e as z, u as k, f as h, k as v, j as e, o as t, d as B } from "../chunks/define-element-Cn3i3xWi.js";
import { u as C } from "../chunks/use-prop-BQfR5v1d.js";
import { t as S } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { o as g } from "../chunks/prop-types-CXduLMJE.js";
import { u as j } from "../chunks/responsive-BYfA2Wky.js";
import { u as D } from "../chunks/locale-DQ_PhFLX.js";
import { t as O } from "../chunks/modal--Ci0elsi.js";
const E = x`
	:host {
		display: flex;
		box-sizing: border-box;
		width: 100%;
		height: 100%;
		container-type: inline-size;
		gap: var(--z-chassis-bezel, var(--chassis-bezel, var(--space-3)));
		padding-top: var(--z-chassis-frame, var(--chassis-frame, var(--space-1-5)));
		padding-inline-end: var(--z-chassis-frame, var(--chassis-frame, var(--space-1-5)));
		padding-bottom: var(--z-chassis-frame, var(--chassis-frame, var(--space-1-5)));
		padding-inline-start: var(--z-chassis-bezel, var(--chassis-bezel, var(--space-3)));
		background: var(--z-chassis-bg, var(--chassis-body, var(--surface-default)));
		border: var(--control-border-width) solid var(--z-chassis-border-color, var(--chassis-border, var(--border-default)));
		border-radius: var(--z-chassis-radius, var(--chassis-radius, var(--radius-xl)));
		color: var(--text-primary);
	}
	:host([rail-side='right']) {
		flex-direction: row-reverse;
		padding-inline-start: var(--z-chassis-frame, var(--chassis-frame, var(--space-1-5)));
		padding-inline-end: var(--z-chassis-bezel, var(--chassis-bezel, var(--space-3)));
	}
	:host([is-hidden]) {
		display: none;
	}

	.base {
		position: relative;
		display: flex;
		flex-direction: inherit;
		gap: inherit;
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
	}

	.base.is-compact {
		flex-direction: column;
		gap: var(--space-1-5);
	}

	.mobile-bar {
		display: none;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-1) var(--space-1-5);
		flex: 0 0 auto;
	}

	.base.is-compact .mobile-bar {
		display: flex;
	}

	:host([rail-side='right']) .base.is-compact .mobile-bar {
		flex-direction: row-reverse;
	}

	.drawer-trigger,
	.drawer-close {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: var(--control-height-sm, 2rem);
		height: var(--control-height-sm, 2rem);
		padding: 0;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-primary);
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter);
	}

	.drawer-trigger:hover,
	.drawer-close:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.drawer-trigger:focus-visible,
	.drawer-close:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.drawer-trigger svg,
	.drawer-close svg {
		width: 1rem;
		height: 1rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.drawer-close-row {
		display: none;
		justify-content: flex-end;
		padding: var(--space-1) var(--space-1) 0;
	}

	.backdrop {
		display: none;
		position: absolute;
		inset: 0;
		z-index: calc(var(--layer-overlay, 300) - 1);
		background: color-mix(in oklch, var(--surface-page) 65%, transparent);
		border-radius: inherit;
	}

	.base.is-compact.is-drawer-open .backdrop {
		display: block;
	}

	/* the rail is part of the lighter body, no surface of its own */
	.rail {
		flex: 0 0 var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		width: var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
		min-height: 0;
		box-sizing: border-box;
		padding: var(--space-0-5);
		overflow: hidden;
		transition:
			flex-basis var(--chassis-duration, 420ms) var(--chassis-ease, var(--ease-enter)),
			width var(--chassis-duration, 420ms) var(--chassis-ease, var(--ease-enter)),
			translate var(--motion-slow) var(--ease-enter);
	}
	:host([does-expand-on-hover]) .base:not(.is-compact) .rail {
		flex-basis: var(--z-chassis-rail-collapsed-width, var(--chassis-rail-collapsed, 3.5rem));
		width: var(--z-chassis-rail-collapsed-width, var(--chassis-rail-collapsed, 3.5rem));
		--chassis-label-opacity: 0;
	}
	:host([does-expand-on-hover]) .base:not(.is-compact) .rail:hover,
	:host([does-expand-on-hover]) .base:not(.is-compact) .rail:focus-within {
		flex-basis: var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		width: var(--z-chassis-rail-width, var(--chassis-rail-width, 4.25rem));
		--chassis-label-opacity: 1;
	}

	/* Compact drawer mode: off-canvas slide-over panel scoped to the chassis. */
	.base.is-compact .rail {
		position: absolute;
		inset-block: 0;
		inset-inline-start: 0;
		z-index: var(--layer-overlay, 300);
		width: min(var(--z-chassis-rail-width, var(--chassis-rail-width, 16rem)), 82%);
		max-width: 20rem;
		padding: var(--space-2);
		background: var(--z-chassis-bg, var(--chassis-body, var(--surface-overlay)));
		border-inline-end: var(--control-border-width) solid var(--z-chassis-border-color, var(--chassis-border, var(--border-default)));
		border-radius: var(--z-chassis-screen-radius, var(--chassis-screen-radius, var(--radius-lg)));
		box-shadow: var(--shadow-overlay);
		--chassis-label-opacity: 1;
		visibility: hidden;
		pointer-events: none;
		translate: -105% 0;
	}

	:host([rail-side='right']) .base.is-compact .rail {
		inset-inline-start: auto;
		inset-inline-end: 0;
		border-inline-end: none;
		border-inline-start: var(--control-border-width) solid var(--z-chassis-border-color, var(--chassis-border, var(--border-default)));
		translate: 105% 0;
	}

	.base.is-compact.is-drawer-open .rail {
		visibility: visible;
		pointer-events: auto;
		translate: 0 0;
	}

	.base.is-compact .drawer-close-row {
		display: flex;
	}

	.rail-head {
		flex: 0 0 auto;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: var(--space-2);
		padding-top: var(--space-2);
		overflow: hidden;
	}

	.rail-main {
		flex: 1 1 auto;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: var(--space-2);
		min-height: 0;
		padding-top: var(--space-2);
		overflow-y: auto;
		overflow-x: hidden;
		overscroll-behavior: contain;
	}
	.rail-foot {
		flex: 0 0 auto;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: var(--space-2);
		padding-bottom: var(--space-2);
		overflow: hidden;
	}

	.body {
		flex: 1 1 auto;
		display: flex;
		flex-direction: column;
		min-width: 0;
		min-height: 0;
	}
	.middle {
		flex: 1 1 auto;
		display: flex;
		flex-direction: row;
		min-width: 0;
		min-height: 0;
	}
	.top-bar,
	.bottom-bar {
		flex: 0 0 auto;
	}
	.right-bar {
		flex: 0 0 auto;
		min-height: 0;
	}

	/* the screen, the darker, inset display */
	.screen {
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
		overflow: auto;
		overscroll-behavior: contain;
		position: relative;
		background: var(--z-chassis-screen-bg, var(--chassis-screen, var(--surface-page)));
		border: var(--control-border-width) solid var(--z-chassis-screen-border-color, var(--chassis-screen-border, var(--border-default)));
		border-radius: var(--z-chassis-screen-radius, var(--chassis-screen-radius, var(--radius-lg)));
	}
	.screen::-webkit-scrollbar {
		width: 10px;
		height: 10px;
	}
	.screen::-webkit-scrollbar-track {
		background: transparent;
	}
	.screen::-webkit-scrollbar-thumb {
		background: var(--border-default);
		border: 2px solid transparent;
		border-radius: var(--radius-full);
		background-clip: padding-box;
	}
	.screen::-webkit-scrollbar-thumb:hover {
		background: var(--border-strong);
		background-clip: padding-box;
	}

	@media (prefers-reduced-motion: reduce) {
		.rail {
			transition: none;
		}
	}
`, W = y(
  (i) => {
    const p = k(), n = D(), c = h(), b = h(), f = h(), [r, u] = C("isDrawerOpen"), a = j(p, i.collapseBelow, "container"), d = (s) => {
      var o;
      !!r !== s && (u(s), i.toggle({ isOpen: s }), !s && a && ((o = f.current) == null || o.focus()));
    };
    v(() => {
      !a && r && (u(!1), i.toggle({ isOpen: !1 }));
    }, [a]), v(() => {
      if (!a || !r) return;
      const s = (o) => {
        o.key === "Escape" && (o.preventDefault(), d(!1));
      };
      return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
    }, [a, r]);
    const l = {};
    i.railWidth && (l["--z-chassis-rail-width"] = i.railWidth), i.railCollapsedWidth && (l["--z-chassis-rail-collapsed-width"] = i.railCollapsedWidth), i.bezel && (l["--z-chassis-bezel"] = i.bezel), i.frame && (l["--z-chassis-frame"] = i.frame), v(() => {
      const s = p.current;
      s.scrollScreenTo = (o) => {
        var m;
        return (m = c.current) == null ? void 0 : m.scrollTo(o);
      }, s.getScreen = () => c.current ?? null;
    }, []);
    const w = ["base", a ? "is-compact" : "", a && r ? "is-drawer-open" : ""].filter(Boolean).join(" ");
    return /* @__PURE__ */ e("host", { shadowDom: !0, style: l, children: /* @__PURE__ */ t("div", { class: w, part: "base", children: [
      /* @__PURE__ */ e("div", { class: "mobile-bar", children: /* @__PURE__ */ e(
        "button",
        {
          ref: f,
          type: "button",
          class: "drawer-trigger",
          part: "trigger",
          "aria-expanded": r ? "true" : "false",
          "aria-label": n(r ? "closeNavigation" : "openNavigation"),
          onclick: () => d(!r),
          children: /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
            /* @__PURE__ */ e("line", { x1: "4", y1: "6", x2: "20", y2: "6" }),
            /* @__PURE__ */ e("line", { x1: "4", y1: "12", x2: "20", y2: "12" }),
            /* @__PURE__ */ e("line", { x1: "4", y1: "18", x2: "20", y2: "18" })
          ] })
        }
      ) }),
      /* @__PURE__ */ e("div", { class: "backdrop", "aria-hidden": "true", onclick: () => d(!1) }),
      /* @__PURE__ */ t(
        "div",
        {
          ref: b,
          class: "rail",
          part: a ? "rail panel" : "rail",
          role: a && r ? "dialog" : void 0,
          "aria-modal": a && r ? "true" : void 0,
          "aria-label": a && r ? n("navigation") : void 0,
          onkeydown: (s) => {
            a && r && O(s, b.current);
          },
          children: [
            /* @__PURE__ */ e("div", { class: "drawer-close-row", children: /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                class: "drawer-close",
                part: "close",
                "aria-label": n("closeNavigation"),
                onclick: () => d(!1),
                children: /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ e("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                  /* @__PURE__ */ e("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                ] })
              }
            ) }),
            /* @__PURE__ */ e("div", { class: "rail-head", children: /* @__PURE__ */ e("slot", { name: "sidebar-header" }) }),
            /* @__PURE__ */ e("div", { class: "rail-main", children: /* @__PURE__ */ e("slot", { name: "sidebar" }) }),
            /* @__PURE__ */ e("div", { class: "rail-foot", children: /* @__PURE__ */ e("slot", { name: "sidebar-footer" }) })
          ]
        }
      ),
      /* @__PURE__ */ t("div", { class: "body", children: [
        /* @__PURE__ */ e("div", { class: "top-bar", part: "top-bar", children: /* @__PURE__ */ e("slot", { name: "top-bar" }) }),
        /* @__PURE__ */ t("div", { class: "middle", children: [
          /* @__PURE__ */ e("div", { class: "screen", part: "screen", ref: c, children: /* @__PURE__ */ e("slot", {}) }),
          /* @__PURE__ */ e("div", { class: "right-bar", part: "right-bar", children: /* @__PURE__ */ e("slot", { name: "right-bar" }) })
        ] }),
        /* @__PURE__ */ e("div", { class: "bottom-bar", part: "bottom-bar", children: /* @__PURE__ */ e("slot", { name: "bottom-bar" }) })
      ] })
    ] }) });
  },
  {
    props: {
      railWidth: { type: String, reflect: !0 },
      railCollapsedWidth: { type: String, reflect: !0 },
      bezel: { type: String, reflect: !0 },
      frame: { type: String, reflect: !0 },
      railSide: { type: g("left", "right"), reflect: !0 },
      doesExpandOnHover: { type: Boolean, reflect: !0 },
      collapseBelow: { type: g("small", "medium", "large", "extra-large"), reflect: !0 },
      isDrawerOpen: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      toggle: z({ bubbles: !0, composed: !0 })
    },
    styles: [S, E]
  }
);
B("z-chassis", W);
export {
  W as ZChassis
};
