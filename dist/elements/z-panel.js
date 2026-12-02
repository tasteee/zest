// @ts-self-types="./z-panel.d.ts"
import { c as d, a as u, e as c, u as g, f as h, k as f, j as i, d as m } from "../chunks/define-element-Cn3i3xWi.js";
import { PANEL_GROUP_ENGINE as b } from "./z-resizable-panels.js";
const y = d`
	:host {
		display: block;
		position: relative;
		min-width: 0;
		min-height: 0;
		overflow: hidden;
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		width: 100%;
		height: 100%;
		min-width: 0;
		min-height: 0;
		box-sizing: border-box;
	}
`, z = u(
  (r) => {
    const p = g(), a = h(null);
    return f(() => {
      const t = p.current;
      if (!a.current && typeof t.attachInternals == "function")
        try {
          a.current = t.attachInternals();
        } catch {
        }
      const l = () => {
        var e;
        return (e = t.parentElement) == null ? void 0 : e[b];
      }, n = () => {
        var e;
        return ((e = l()) == null ? void 0 : e.panelIndex(t)) ?? -1;
      };
      t.__syncCollapsed = (e) => {
        var o;
        t.toggleAttribute("is-collapsed", e), t.toggleAttribute("data-collapsed", e);
        const s = (o = a.current) == null ? void 0 : o.states;
        s && (e ? s.add("collapsed") : s.delete("collapsed"));
      }, t.__emitSizeChange = (e, s) => {
        r.sizechange({ size: e, pixelSize: s });
      }, t.__emitCollapseChange = (e) => {
        r.collapsechange({ isCollapsed: e });
      }, t.collapse = () => {
        var e;
        return (e = l()) == null ? void 0 : e.collapsePanel(n());
      }, t.expand = () => {
        var e;
        return (e = l()) == null ? void 0 : e.expandPanel(n());
      }, t.toggle = () => {
        var e;
        return (e = l()) == null ? void 0 : e.togglePanel(n());
      }, t.resize = (e) => {
        var s;
        return (s = l()) == null ? void 0 : s.resizePanel(n(), e);
      }, t.getSize = () => {
        var e;
        return ((e = l()) == null ? void 0 : e.getPanelSize(n())) ?? 0;
      }, t.getPixelSize = () => {
        var e;
        return ((e = l()) == null ? void 0 : e.getPanelPixelSize(n())) ?? 0;
      }, t.isCollapsed = () => {
        var e;
        return ((e = l()) == null ? void 0 : e.isPanelCollapsed(n())) ?? !1;
      };
    }, []), /* @__PURE__ */ i("host", { shadowDom: !0, children: /* @__PURE__ */ i("div", { class: "base", part: "base", children: /* @__PURE__ */ i("slot", {}) }) });
  },
  {
    props: {
      panelId: { type: String, reflect: !0 },
      defaultSize: { type: String, reflect: !0 },
      minSize: { type: String, reflect: !0 },
      maxSize: { type: String, reflect: !0 },
      isCollapsible: { type: Boolean, reflect: !0 },
      isDefaultCollapsed: { type: Boolean, reflect: !0 },
      collapsedSize: { type: String, reflect: !0 },
      collapseThreshold: { type: String, reflect: !0 },
      order: { type: Number, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      sizechange: c({ bubbles: !0, composed: !0 }),
      collapsechange: c({ bubbles: !0, composed: !0 })
    },
    styles: y
  }
);
m("z-panel", z);
export {
  z as ZPanel
};
