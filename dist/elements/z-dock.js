// @ts-self-types="./z-dock.d.ts"
import { c as S, a as M, f as u, j as h, d as w } from "../chunks/define-element-Cn3i3xWi.js";
import { s as E, c as L } from "../chunks/layout-schema-BbqZvdsh.js";
const P = S`
	:host {
		display: inline-flex;
		--dock-item-size: var(--z-dock-item-size, 3rem);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-floating]) {
		position: fixed;
		bottom: 1.25rem;
		left: 50%;
		transform: translateX(-50%);
		z-index: var(--layer-overlay);
	}

	.dock {
		display: flex;
		align-items: flex-end;
		gap: var(--z-dock-gap, var(--dock-gap, var(--space-3)));
		box-sizing: border-box;
		padding: var(--z-dock-padding, var(--space-2-5));
		border-radius: var(--z-dock-radius, var(--radius-xl));
		/* Mixes the flat ramp colour rather than --surface-overlay: in the light theme
		   --surface-overlay carries a haze layer in front of its colour, which is a
		   background shorthand value, not something color-mix can take. */
		background: var(--z-dock-bg, color-mix(in oklch, var(--surface-default) 85%, transparent));
		border: var(--control-border-width) solid var(--z-dock-border-color, var(--border-default));
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}
`, R = M(
  (o) => {
    const n = u(), c = u(), p = (a) => {
      const s = n.current;
      if (!s) return;
      const l = typeof o.magnification == "number" ? o.magnification : 1.08, b = Math.min(Math.max(l, 1), 1.12), k = typeof o.distance == "number" ? o.distance : 96, r = s.assignedElements(), y = r.map((t) => {
        const e = t.getBoundingClientRect(), f = e.left + e.width / 2, d = Math.max(0, 1 - Math.abs(a - f) / k);
        return 1 + (b - 1) * d;
      });
      r.forEach((t, e) => {
        const f = [
          e > 0 ? t.offsetLeft - (r[e - 1].offsetLeft + r[e - 1].offsetWidth) : 1 / 0,
          e < r.length - 1 ? r[e + 1].offsetLeft - (t.offsetLeft + t.offsetWidth) : 1 / 0
        ], d = Math.max(0, Math.min(...f)), z = t.offsetWidth > 0 ? 1 + d / t.offsetWidth : 1, x = Math.min(y[e], z);
        t.style.setProperty("--dock-scale", x.toFixed(3));
      });
    }, g = () => {
      const a = n.current;
      if (!a) return;
      a.assignedElements().forEach((l) => l.style.setProperty("--dock-scale", "1"));
    }, v = (a) => {
      const s = a.clientX;
      c.current || (c.current = requestAnimationFrame(() => {
        p(s), c.current = void 0;
      }));
    }, i = {};
    o.itemSize && (i["--z-dock-item-size"] = o.itemSize);
    const m = L(o.gap);
    return m && (i["--z-dock-gap"] = m), /* @__PURE__ */ h("host", { shadowDom: !0, style: i, onpointermove: v, onpointerleave: g, children: /* @__PURE__ */ h("div", { class: "dock", part: "base", children: /* @__PURE__ */ h("slot", { ref: n }) }) });
  },
  {
    props: {
      magnification: Number,
      distance: Number,
      itemSize: String,
      gap: E,
      isFloating: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: P
  }
);
w("z-dock", R);
export {
  R as ZDock
};
