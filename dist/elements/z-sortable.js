import { c as w, a as I, e as h, u as B, f as E, j as g, d as $ } from "../chunks/define-element-Cn3i3xWi.js";
import { o as k } from "../chunks/prop-types-CXduLMJE.js";
import { w as A } from "../chunks/deprecate-DrGNNffe.js";
import { s as C, c as O } from "../chunks/layout-schema-BbqZvdsh.js";
const P = w`
	:host {
		display: block;
	}
	:host([is-horizontal]),
	:host([axis='x']) {
		display: flex;
	}
	:host([group]) {
		min-height: var(--space-12);
	}
	:host([is-disabled]) {
		opacity: 0.6;
	}
	.base {
		display: flex;
		flex-direction: column;
		gap: inherit;
		width: 100%;
		height: 100%;
		min-height: inherit;
	}
	:host([is-horizontal]) .base,
	:host([axis='x']) .base {
		flex-direction: row;
		align-items: inherit;
		justify-content: inherit;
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
`, S = I(
  (n) => {
    A({ tag: "z-sortable", attribute: "axis", value: n.axis, flag: "is-horizontal", flagValue: "x" });
    const b = B(), e = E({
      dragged: null,
      placeholder: null,
      target: null,
      oldIndex: -1,
      grabX: 0,
      grabY: 0
    }).current, s = () => b.current, u = (t) => t === s() ? !!n.isHorizontal || n.axis === "x" ? "x" : "y" : t.hasAttribute("is-horizontal") || t.getAttribute("axis") === "x" ? "x" : "y", x = (t, i) => {
      const r = n.group;
      if (!r) return s();
      const l = [...s().getRootNode().querySelectorAll("z-sortable")];
      for (const o of l) {
        if (o.getAttribute("group") !== r || o.hasAttribute("is-disabled")) continue;
        const a = o.getBoundingClientRect();
        if (t >= a.left && t <= a.right && i >= a.top && i <= a.bottom)
          return o;
      }
      return e.target ?? s();
    }, m = (t) => {
      for (const i of t.composedPath()) {
        const r = i;
        if (r.parentElement === s()) return r;
      }
      return null;
    }, y = (t) => {
      if (n.isDisabled || !(t.button === 0 && t.isPrimary !== !1)) return;
      const r = m(t);
      if (!r || r.classList.contains("placeholder") || n.handle && !t.target.closest(n.handle)) return;
      const d = [...s().children];
      e.dragged = r, e.target = s(), e.oldIndex = d.indexOf(r);
      const l = r.getBoundingClientRect();
      e.grabX = t.clientX - l.left, e.grabY = t.clientY - l.top;
      const o = document.createElement("div");
      o.className = "placeholder", o.style.width = `${l.width}px`, o.style.height = `${l.height}px`, e.placeholder = o, s().insertBefore(o, r), Object.assign(r.style, {
        position: "fixed",
        left: `${l.left}px`,
        top: `${l.top}px`,
        width: `${l.width}px`,
        height: `${l.height}px`,
        margin: "0",
        zIndex: "var(--layer-toast)",
        pointerEvents: "none",
        outline: "var(--control-border-width) solid var(--border-default)",
        background: "var(--surface-page)"
      }), t.currentTarget.setPointerCapture(t.pointerId), n.start({ index: e.oldIndex });
    }, v = (t) => {
      if (!e.dragged || !e.placeholder) return;
      const i = u(s());
      (n.group || i !== "x") && (e.dragged.style.top = `${t.clientY - e.grabY}px`), (n.group || i !== "y") && (e.dragged.style.left = `${t.clientX - e.grabX}px`);
      const r = x(t.clientX, t.clientY);
      e.target = r;
      const d = u(r), l = [...r.children].filter(
        (a) => a !== e.dragged && a !== e.placeholder
      );
      let o = !1;
      for (const a of l) {
        const c = a.getBoundingClientRect(), z = d === "x" ? c.left + c.width / 2 : c.top + c.height / 2;
        if ((d === "x" ? t.clientX : t.clientY) < z) {
          a.previousElementSibling !== e.placeholder && r.insertBefore(e.placeholder, a), o = !0;
          break;
        }
      }
      !o && r.lastElementChild !== e.placeholder && r.appendChild(e.placeholder);
    }, p = () => {
      if (!e.dragged || !e.placeholder) return;
      const t = s(), i = e.placeholder.parentElement || e.target || t, r = e.dragged;
      i.insertBefore(r, e.placeholder), e.placeholder.remove();
      for (const l of ["position", "left", "top", "width", "height", "margin", "zIndex", "pointerEvents", "outline", "background"])
        r.style.removeProperty(l.replace(/[A-Z]/g, (o) => "-" + o.toLowerCase()));
      const d = [...i.children].indexOf(r);
      e.dragged = null, e.placeholder = null, e.target = null, i !== t ? n.sort({ oldIndex: e.oldIndex, newIndex: d, from: t, to: i }) : d !== e.oldIndex && n.sort({ oldIndex: e.oldIndex, newIndex: d }), n.end();
    }, f = O(n.gap);
    return /* @__PURE__ */ g(
      "host",
      {
        shadowDom: !0,
        onpointerdown: y,
        onpointermove: v,
        onpointerup: p,
        onpointercancel: p,
        children: /* @__PURE__ */ g("div", { class: "base", part: "base", style: f ? { gap: f } : void 0, children: /* @__PURE__ */ g("slot", {}) })
      }
    );
  },
  {
    props: {
      isHorizontal: { type: Boolean, reflect: !0 },
      /** @deprecated use is-horizontal */
      axis: { type: k("x", "y"), reflect: !0 },
      group: { type: String, reflect: !0 },
      gap: C,
      handle: { type: String },
      isDisabled: { type: Boolean, reflect: !0 },
      start: h({ bubbles: !0, composed: !0 }),
      sort: h({ bubbles: !0, composed: !0 }),
      end: h({ bubbles: !0, composed: !0 })
    },
    styles: P
  }
);
$("z-sortable", S);
export {
  S as ZSortable
};
