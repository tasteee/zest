import { c as m, a as y, e as d, u as w, f as k, j as l, o as j, k as S } from "./define-element-Cn3i3xWi.js";
import { a as z } from "./prop-types-CXduLMJE.js";
let e = null;
const f = /* @__PURE__ */ new Set(), c = (r, s, t) => r.dispatchEvent(new CustomEvent(s, { detail: t, bubbles: !0, composed: !0 })), x = (r, s, t) => {
  if (r.hasAttribute("is-disabled") || (r.getAttribute("group") || "") !== t) return !1;
  const n = (r.getAttribute("accept") || "*").trim();
  return n === "" || n === "*" ? !0 : n.split(/\s+/).includes(s);
}, D = (r, s) => {
  var t;
  for (const n of document.elementsFromPoint(r, s)) {
    const u = (t = n.closest) == null ? void 0 : t.call(n, "z-drop-target");
    if (u && f.has(u)) return u;
  }
  return null;
}, g = (r, s) => ({
  data: e.data,
  type: e.type,
  source: e.source,
  x: r,
  y: s
}), A = (r, s, t) => {
  if (e) {
    if (e.over === r) {
      r && c(r, "dragover", g(s, t));
      return;
    }
    e.over && (e.over.removeAttribute("data-state"), c(e.over, "dragleave", g(s, t))), e.over = r, r && (r.setAttribute("data-state", x(r, e.type, e.group) ? "over" : "reject"), c(r, "dragenter", g(s, t)));
  }
}, C = m`
	:host {
		display: block;
		touch-action: none;
	}
	:host([is-disabled]) {
		touch-action: auto;
	}
	:host(.is-dragging) {
		opacity: var(--z-draggable-dragging-opacity, 0.4);
	}
	.base {
		display: block;
		width: 100%;
		height: 100%;
	}
	::slotted([slot='preview']) {
		display: none;
	}
`, P = y(
  (r) => {
    const s = w(), t = k({ downX: 0, downY: 0, started: !1, active: !1 }).current, n = (o, a) => {
      const i = s.current, p = (i.querySelector('[slot="preview"]') ?? i).cloneNode(!0);
      p.removeAttribute("slot");
      const b = i.getBoundingClientRect();
      return Object.assign(p.style, {
        position: "fixed",
        left: "0",
        top: "0",
        width: `${b.width}px`,
        margin: "0",
        pointerEvents: "none",
        opacity: "0.85",
        zIndex: "var(--layer-toast)"
      }), p.style.display = "block", document.body.appendChild(p), e.offsetX = o - b.left, e.offsetY = a - b.top, p;
    }, u = (o, a) => {
      e != null && e.preview && (e.preview.style.transform = `translate(${o - e.offsetX}px, ${a - e.offsetY}px)`);
    }, X = (o) => {
      r.isDisabled || r.handle && !o.target.closest(r.handle) || (o.currentTarget.setPointerCapture(o.pointerId), t.downX = o.clientX, t.downY = o.clientY, t.started = !0, t.active = !1);
    }, Y = (o) => {
      if (t.started) {
        if (!t.active) {
          if (Math.hypot(o.clientX - t.downX, o.clientY - t.downY) < 4) return;
          t.active = !0, e = {
            source: s.current,
            type: r.type || "",
            data: r.data,
            group: r.group || "",
            preview: null,
            over: null,
            offsetX: 0,
            offsetY: 0
          }, e.preview = n(t.downX, t.downY), s.current.classList.add("is-dragging"), c(s.current, "dragstart", { type: e.type, data: e.data });
        }
        u(o.clientX, o.clientY), A(D(o.clientX, o.clientY), o.clientX, o.clientY), c(s.current, "dragmove", {
          x: o.clientX,
          y: o.clientY,
          over: (e == null ? void 0 : e.over) ?? null
        });
      }
    }, h = (o) => {
      var v;
      if (!t.started || (t.started = !1, !t.active)) return;
      t.active = !1;
      const a = (e == null ? void 0 : e.over) ?? null, i = !!(a && e && x(a, e.type, e.group));
      a && i && c(a, "dropitem", g(o.clientX, o.clientY)), a && a.removeAttribute("data-state"), s.current.classList.remove("is-dragging"), c(s.current, "dragend", { dropped: i, target: i ? a : null }), (v = e == null ? void 0 : e.preview) == null || v.remove(), e = null;
    };
    return /* @__PURE__ */ l("host", { shadowDom: !0, onpointerdown: X, onpointermove: Y, onpointerup: h, onpointercancel: h, children: /* @__PURE__ */ j("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ l("slot", {}),
      /* @__PURE__ */ l("slot", { name: "preview" })
    ] }) });
  },
  {
    props: {
      type: { type: String, reflect: !0 },
      data: { type: z() },
      group: { type: String, reflect: !0 },
      handle: { type: String },
      isDisabled: { type: Boolean, reflect: !0 },
      dragstart: d({ bubbles: !0, composed: !0 }),
      dragmove: d({
        bubbles: !0,
        composed: !0
      }),
      dragend: d({
        bubbles: !0,
        composed: !0
      })
    },
    styles: C
  }
), E = m`
	:host {
		display: block;
		border-radius: var(--z-drop-target-radius, var(--radius-md));
		transition:
			background var(--motion-fast) var(--ease-enter),
			box-shadow var(--motion-fast) var(--ease-enter);
	}
	.base {
		display: block;
		width: 100%;
		height: 100%;
	}
	:host([data-state='over']) {
		background: var(--z-drop-target-over-bg, color-mix(in oklch, var(--tone) 12%, transparent));
		box-shadow: inset 0 0 0 2px var(--z-drop-target-over-color, var(--tone));
	}
	:host([data-state='reject']) {
		background: var(--z-drop-target-reject-bg, color-mix(in oklch, var(--status-danger) 10%, transparent));
		box-shadow: inset 0 0 0 2px var(--z-drop-target-reject-color, var(--status-danger));
	}
`, T = y(
  (r) => {
    const s = w();
    return S(() => {
      const t = s.current;
      return f.add(t), () => f.delete(t);
    }, []), /* @__PURE__ */ l("host", { shadowDom: !0, children: /* @__PURE__ */ l("div", { class: "base", part: "base", children: /* @__PURE__ */ l("slot", {}) }) });
  },
  {
    props: {
      accept: { type: String, reflect: !0 },
      group: { type: String, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      dragenter: d({ bubbles: !0, composed: !0 }),
      dragover: d({ bubbles: !0, composed: !0 }),
      dragleave: d({ bubbles: !0, composed: !0 }),
      dropitem: d({
        bubbles: !0,
        composed: !0
      })
    },
    styles: E
  }
);
export {
  P as Z,
  T as a
};
