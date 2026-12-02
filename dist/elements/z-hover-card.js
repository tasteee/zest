// @ts-self-types="./z-hover-card.d.ts"
import { c as g, a as b, u as w, f, k as z, o as x, j as a, d as D } from "../chunks/define-element-Cn3i3xWi.js";
import { u as E } from "../chunks/hooks-Bi6WwU8Q.js";
import { f as P } from "../chunks/overlay-styles-YQoWHvNT.js";
import { o as k, h as p, s as L, a as T, b as j, c as S } from "../chunks/overlay-BLgwMxw8.js";
const C = g`
	.trigger {
		display: inline-flex;
	}

	.surface {
		max-width: var(--z-hover-card-max-width, var(--z-overlay-max-width, 20rem));
		min-width: var(--z-hover-card-min-width, 14rem);
		padding: var(--z-hover-card-padding, var(--z-overlay-padding, var(--space-4)));
		background: var(--z-hover-card-bg, var(--z-overlay-bg, var(--surface-overlay)));
		border-color: var(--z-hover-card-border-color, var(--z-overlay-border-color, var(--border-default)));
		border-radius: var(--z-hover-card-radius, var(--z-overlay-radius, var(--radius-md)));
		pointer-events: auto;
	}
`, F = b(
  (r) => {
    const n = w(), d = f(), o = f(), [l, t] = E(!1);
    z(() => {
      const e = d.current;
      if (!e || !l) {
        e && p(e);
        return;
      }
      L(e);
      const h = () => j(
        e,
        S(n.current, e, {
          placement: r.placement || "bottom",
          offset: r.offset ?? 8
        })
      ), y = T(n.current, e, h), u = (i) => {
        const m = i.composedPath();
        !m.includes(n.current) && !m.includes(e) && t(!1);
      }, v = (i) => i.key === "Escape" && t(!1);
      return document.addEventListener("pointerdown", u), document.addEventListener("keydown", v), () => {
        y(), document.removeEventListener("pointerdown", u), document.removeEventListener("keydown", v), p(e);
      };
    }, [l, r.placement, r.offset]);
    const s = () => {
      clearTimeout(o.current), o.current = setTimeout(() => t(!0), r.openDelay ?? 200);
    }, c = () => {
      clearTimeout(o.current), o.current = setTimeout(() => t(!1), r.closeDelay ?? 150);
    };
    return /* @__PURE__ */ x("host", { shadowDom: !0, children: [
      /* @__PURE__ */ a(
        "div",
        {
          class: "trigger",
          onpointerenter: s,
          onpointerleave: c,
          onfocusin: s,
          onfocusout: c,
          children: /* @__PURE__ */ a("slot", { name: "trigger" })
        }
      ),
      /* @__PURE__ */ a(
        "div",
        {
          ref: d,
          class: "surface",
          part: "base panel",
          popover: "manual",
          role: "dialog",
          onpointerenter: s,
          onpointerleave: c,
          children: /* @__PURE__ */ a("slot", {})
        }
      )
    ] });
  },
  {
    props: {
      ...k,
      openDelay: { type: Number },
      closeDelay: { type: Number }
    },
    styles: [P, C]
  }
);
D("z-hover-card", F);
export {
  F as ZHoverCard
};
