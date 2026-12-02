// @ts-self-types="./z-sortable.d.ts"
import { c as m, a as y, e as d, u as v, f as w, j as c, d as z } from "../chunks/define-element-Cn3i3xWi.js";
import { o as I } from "../chunks/prop-types-CXduLMJE.js";
import { w as k } from "../chunks/deprecate-DrGNNffe.js";
const B = m`
	:host {
		display: block;
	}
	:host([is-horizontal]),
	:host([axis='x']) {
		display: flex;
	}
	:host([is-disabled]) {
		opacity: 0.6;
	}
	.base {
		display: block;
		width: 100%;
		height: 100%;
	}
	:host([is-horizontal]) .base,
	:host([axis='x']) .base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		justify-content: inherit;
		gap: inherit;
	}
	::slotted(*) {
		touch-action: none;
		user-select: none;
	}
	.placeholder,
	::slotted(.placeholder) {
		box-sizing: border-box;
		border: var(--control-border-width) dashed var(--z-sortable-placeholder-border-color, var(--border-default));
		border-radius: var(--z-sortable-placeholder-radius, var(--radius-md));
		background: var(--z-sortable-placeholder-bg, color-mix(in oklch, var(--text-secondary) 8%, transparent));
	}
`, $ = y(
  (i) => {
    k({ tag: "z-sortable", attribute: "axis", value: i.axis, flag: "is-horizontal", flagValue: "x" });
    const p = v(), e = w({
      dragged: null,
      placeholder: null,
      oldIndex: -1,
      grabX: 0,
      grabY: 0
    }).current, a = () => p.current, u = () => !!i.isHorizontal || i.axis === "x" ? "x" : "y", f = (t) => {
      for (const n of t.composedPath()) {
        const r = n;
        if (r.parentElement === a()) return r;
      }
      return null;
    }, g = (t) => {
      if (i.isDisabled || !(t.button === 0 && t.isPrimary !== !1)) return;
      const r = f(t);
      if (!r || r.classList.contains("placeholder") || i.handle && !t.target.closest(i.handle)) return;
      const s = [...a().children];
      e.dragged = r, e.oldIndex = s.indexOf(r);
      const o = r.getBoundingClientRect();
      e.grabX = t.clientX - o.left, e.grabY = t.clientY - o.top;
      const l = document.createElement("div");
      l.className = "placeholder", l.style.width = `${o.width}px`, l.style.height = `${o.height}px`, e.placeholder = l, a().insertBefore(l, r), Object.assign(r.style, {
        position: "fixed",
        left: `${o.left}px`,
        top: `${o.top}px`,
        width: `${o.width}px`,
        height: `${o.height}px`,
        margin: "0",
        zIndex: "var(--layer-toast)",
        pointerEvents: "none",
        outline: "var(--control-border-width) solid var(--border-default)",
        background: "var(--surface-page)"
      }), t.currentTarget.setPointerCapture(t.pointerId), i.start({ index: e.oldIndex });
    }, b = (t) => {
      if (!e.dragged || !e.placeholder) return;
      const n = u();
      n !== "x" && (e.dragged.style.top = `${t.clientY - e.grabY}px`), n !== "y" && (e.dragged.style.left = `${t.clientX - e.grabX}px`);
      const r = [...a().children].filter(
        (o) => o !== e.dragged && o !== e.placeholder
      );
      let s = !1;
      for (const o of r) {
        const l = o.getBoundingClientRect(), x = n === "x" ? l.left + l.width / 2 : l.top + l.height / 2;
        if ((n === "x" ? t.clientX : t.clientY) < x) {
          o.previousElementSibling !== e.placeholder && a().insertBefore(e.placeholder, o), s = !0;
          break;
        }
      }
      !s && a().lastElementChild !== e.placeholder && a().appendChild(e.placeholder);
    }, h = () => {
      if (!e.dragged || !e.placeholder) return;
      const t = e.dragged;
      a().insertBefore(t, e.placeholder), e.placeholder.remove();
      for (const r of ["position", "left", "top", "width", "height", "margin", "zIndex", "pointerEvents", "outline", "background"])
        t.style.removeProperty(r.replace(/[A-Z]/g, (s) => "-" + s.toLowerCase()));
      const n = [...a().children].indexOf(t);
      e.dragged = null, e.placeholder = null, n !== e.oldIndex && i.sort({ oldIndex: e.oldIndex, newIndex: n }), i.end();
    };
    return /* @__PURE__ */ c(
      "host",
      {
        shadowDom: !0,
        onpointerdown: g,
        onpointermove: b,
        onpointerup: h,
        onpointercancel: h,
        children: /* @__PURE__ */ c("div", { class: "base", part: "base", children: /* @__PURE__ */ c("slot", {}) })
      }
    );
  },
  {
    props: {
      isHorizontal: { type: Boolean, reflect: !0 },
      /** @deprecated use is-horizontal */
      axis: { type: I("x", "y"), reflect: !0 },
      handle: { type: String },
      isDisabled: { type: Boolean, reflect: !0 },
      start: d({ bubbles: !0, composed: !0 }),
      sort: d({ bubbles: !0, composed: !0 }),
      end: d({ bubbles: !0, composed: !0 })
    },
    styles: B
  }
);
z("z-sortable", $);
export {
  $ as ZSortable
};
