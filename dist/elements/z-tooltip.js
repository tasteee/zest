import { c as R, a as T, u as C, f as s, k as l, o as A, j as p, d as H } from "../chunks/define-element-Cn3i3xWi.js";
import { i as L } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as E } from "../chunks/hooks-Bi6WwU8Q.js";
import { f as O } from "../chunks/overlay-styles-YQoWHvNT.js";
import { o as P, h as k, s as _, a as I, c as B, b as W, d as j } from "../chunks/overlay-BLgwMxw8.js";
import { h as F } from "../chunks/slot-BEZITgh8.js";
const G = 8, K = 300, M = R`
	.surface {
		--tooltip-bg: var(--z-tooltip-bg, var(--surface-inverse));
		--tooltip-border: var(--z-tooltip-bg, var(--surface-inverse));
		padding: var(--z-tooltip-padding, var(--space-2) var(--space-2-5));
		max-width: var(--z-tooltip-max-width, 16rem);
		border-radius: var(--z-tooltip-radius, var(--radius-md));
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-snug);
		/* A label, not a surface: the pointer reaches whatever is under the tip. */
		pointer-events: none;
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

	/* The opt-in for WCAG 1.4.13: the pointer can rest on the tip. */
	:host([is-hoverable]) .surface {
		pointer-events: auto;
	}
`, Y = 400;
let D = 0;
const Z = T(
  (e) => {
    const d = C(), f = s(), h = s(), v = s(), r = s(), [a, u] = E(!1), [b, S] = E(!1), m = () => S(F(v.current));
    l(m, []);
    const c = s(), w = () => {
      var i, x;
      const t = (i = h.current) == null ? void 0 : i.assignedElements({ flatten: !0 })[0], o = c.current;
      o && (o.element !== t || !e.content) && (o.element.getAttribute("aria-description") === o.text && o.element.removeAttribute("aria-description"), c.current = void 0), !(!t || !e.content || !(((x = c.current) == null ? void 0 : x.element) === t) && t.hasAttribute("aria-description")) && (t.setAttribute("aria-description", e.content), c.current = { element: t, text: e.content });
    };
    l(w, [e.content]), l(() => {
      const t = f.current;
      if (!t || !a) {
        t && k(t);
        return;
      }
      _(t);
      const o = () => {
        const i = B(d.current, t, {
          placement: e.placement || "top",
          offset: e.offset ?? 8
        });
        W(t, i), j(t, d.current, i, G);
      }, y = I(d.current, t, o);
      return () => {
        y(), k(t);
      };
    }, [a, e.placement, e.offset]);
    const g = () => {
      if (e.isDisabled || !e.content && !b) return;
      clearTimeout(r.current);
      const o = Date.now() - D <= Y ? 0 : e.openDelay ?? 150;
      o === 0 ? u(!0) : r.current = setTimeout(() => u(!0), o);
    }, n = () => {
      clearTimeout(r.current), a && (D = Date.now()), u(!1);
    }, z = () => {
      clearTimeout(r.current), r.current = setTimeout(n, K);
    };
    return l(() => {
      if (!a) return;
      const t = (o) => {
        o.key === "Escape" && n();
      };
      return document.addEventListener("keydown", t, !0), () => document.removeEventListener("keydown", t, !0);
    }, [a]), /* @__PURE__ */ A(
      "host",
      {
        shadowDom: !0,
        onpointerenter: g,
        onpointerleave: e.isHoverable ? z : n,
        onfocusin: g,
        onfocusout: n,
        onkeydown: (t) => t.key === "Escape" && n(),
        children: [
          /* @__PURE__ */ p("slot", { ref: h, onslotchange: w }),
          /* @__PURE__ */ A(
            "div",
            {
              ref: f,
              class: "surface",
              part: "base panel",
              popover: "manual",
              role: "tooltip",
              children: [
                /* @__PURE__ */ p("slot", { ref: v, name: "content", onslotchange: m }),
                !b && e.content,
                !e.doesHideArrow && /* @__PURE__ */ p("span", { class: "arrow", part: "arrow", "aria-hidden": "true" })
              ]
            }
          )
        ]
      }
    );
  },
  {
    props: {
      ...P,
      content: String,
      openDelay: { type: Number },
      doesHideArrow: { type: Boolean, reflect: !0 },
      isHoverable: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 }
    },
    styles: [O, M, L]
  }
);
H("z-tooltip", Z);
export {
  Z as ZTooltip
};
