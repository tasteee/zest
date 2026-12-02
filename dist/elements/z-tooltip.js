// @ts-self-types="./z-tooltip.d.ts"
import { c as E, a as T, u as P, f as n, k as c, o as z, j as d, d as I } from "../chunks/define-element-Cn3i3xWi.js";
import { i as O } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as D } from "../chunks/hooks-Bi6WwU8Q.js";
import { f as _ } from "../chunks/overlay-styles-YQoWHvNT.js";
import { o as H, h as k, s as j, a as L, c as W, b as B, d as F } from "../chunks/overlay-BLgwMxw8.js";
import { h as M } from "../chunks/slot-BEZITgh8.js";
const N = 8, Y = 100, Z = E`
	.surface {
		--tooltip-bg: var(--z-tooltip-bg, var(--surface-inverse));
		--tooltip-border: var(--z-tooltip-bg, var(--surface-inverse));
		padding: var(--z-tooltip-padding, var(--space-2) var(--space-2-5));
		max-width: var(--z-tooltip-max-width, 16rem);
		border-radius: var(--z-tooltip-radius, var(--radius-md));
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-snug);
		pointer-events: auto;
		width: max-content;
		user-select: none;
		-webkit-user-select: none;
		/* inverse surface: reads at a glance as "not part of the page" */
		background: var(--tooltip-bg);
		color: var(--z-tooltip-color, var(--text-inverse));
		border: var(--control-border-width) solid var(--tooltip-border);
		box-shadow: var(--shadow-overlay);
	}

	/* A square rotated onto its corner, centred exactly on the surface edge:
	   the outer half is the point, and the inner half's own background covers
	   the 1px border it straddles, so the two read as one shape. Only two of
	   its borders are drawn, the pair that meets at the leading corner. */
	.arrow {
		position: absolute;
		width: 8px;
		height: 8px;
		background: var(--tooltip-bg);
		rotate: 45deg;
	}

	/* physical: the arrow follows the side the overlay engine measured */
	.surface[data-side='top'] .arrow {
		bottom: -4px;
		left: var(--arrow-x, 50%); /* physical */
		margin-inline-start: -4px;
		border-inline-end: var(--control-border-width) solid var(--tooltip-border);
		border-bottom: var(--control-border-width) solid var(--tooltip-border);
	}

	.surface[data-side='bottom'] .arrow {
		top: -4px;
		left: var(--arrow-x, 50%); /* physical */
		margin-inline-start: -4px;
		border-inline-start: var(--control-border-width) solid var(--tooltip-border);
		border-top: var(--control-border-width) solid var(--tooltip-border);
	}

	.surface[data-side='left'] .arrow {
		right: -4px; /* physical */
		top: var(--arrow-y, 50%);
		margin-top: -4px;
		border-top: var(--control-border-width) solid var(--tooltip-border);
		border-inline-end: var(--control-border-width) solid var(--tooltip-border);
	}

	.surface[data-side='right'] .arrow {
		left: -4px; /* physical */
		top: var(--arrow-y, 50%);
		margin-top: -4px;
		border-bottom: var(--control-border-width) solid var(--tooltip-border);
		border-inline-start: var(--control-border-width) solid var(--tooltip-border);
	}

	/* a tone tints the inverse surface and arrow together via --tooltip-bg */
	:host([tone='secondary']) .surface {
		--tooltip-bg: var(--z-tooltip-bg, color-mix(in oklab, var(--surface-inverse) 82%, var(--accent-secondary)));
		--tooltip-border: transparent;
	}

	:host([tone='tertiary']) .surface {
		--tooltip-bg: var(--z-tooltip-bg, color-mix(in oklab, var(--surface-inverse) 82%, var(--accent-tertiary)));
		--tooltip-border: transparent;
	}
`, q = 400;
let p = 0;
const K = T(
  (e) => {
    const l = P(), u = n(), f = n(), h = n(), r = n(), [v, s] = D(!1), [b, R] = D(!1), m = () => R(M(h.current));
    c(m, []);
    const i = n(), w = () => {
      var a, S;
      const t = (a = f.current) == null ? void 0 : a.assignedElements({ flatten: !0 })[0], o = i.current;
      o && (o.element !== t || !e.content) && (o.element.getAttribute("aria-description") === o.text && o.element.removeAttribute("aria-description"), i.current = void 0), !(!t || !e.content || !(((S = i.current) == null ? void 0 : S.element) === t) && t.hasAttribute("aria-description")) && (t.setAttribute("aria-description", e.content), i.current = { element: t, text: e.content });
    };
    c(w, [e.content]), c(() => {
      const t = u.current;
      if (!t || !v) {
        t && k(t);
        return;
      }
      j(t);
      const o = () => {
        const a = W(l.current, t, {
          placement: e.placement || "top",
          offset: e.offset ?? 8
        });
        B(t, a), F(t, l.current, a, N);
      }, A = L(l.current, t, o);
      return () => {
        A(), k(t);
      };
    }, [v, e.placement, e.offset]);
    const g = () => {
      if (e.isDisabled || !e.content && !b) return;
      clearTimeout(r.current);
      const o = Date.now() - p <= q ? 0 : e.openDelay ?? 150;
      o === 0 ? s(!0) : r.current = setTimeout(() => s(!0), o);
    }, C = () => {
      clearTimeout(r.current);
    }, y = () => {
      clearTimeout(r.current), r.current = setTimeout(() => {
        s(!1), p = Date.now();
      }, Y);
    }, x = () => {
      clearTimeout(r.current), s(!1), p = Date.now();
    };
    return /* @__PURE__ */ z(
      "host",
      {
        shadowDom: !0,
        onpointerenter: g,
        onpointerleave: y,
        onfocusin: g,
        onfocusout: x,
        onkeydown: (t) => t.key === "Escape" && x(),
        children: [
          /* @__PURE__ */ d("slot", { ref: f, onslotchange: w }),
          /* @__PURE__ */ z(
            "div",
            {
              ref: u,
              class: "surface",
              part: "base panel",
              popover: "manual",
              role: "tooltip",
              onpointerenter: C,
              onpointerleave: y,
              children: [
                /* @__PURE__ */ d("slot", { ref: h, name: "content", onslotchange: m }),
                !b && e.content,
                !e.doesHideArrow && /* @__PURE__ */ d("span", { class: "arrow", part: "arrow", "aria-hidden": "true" })
              ]
            }
          )
        ]
      }
    );
  },
  {
    props: {
      ...H,
      content: String,
      openDelay: { type: Number },
      doesHideArrow: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 }
    },
    styles: [_, Z, O]
  }
);
I("z-tooltip", K);
export {
  K as ZTooltip
};
