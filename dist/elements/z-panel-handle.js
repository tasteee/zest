// @ts-self-types="./z-panel-handle.d.ts"
import { c as M, a as E, e as R, u as V, f as v, k as b, j as c, d as H } from "../chunks/define-element-Cn3i3xWi.js";
import { u as N } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as P } from "../chunks/prop-types-CXduLMJE.js";
import { u as S } from "../chunks/locale-DQ_PhFLX.js";
import { PANEL_GROUP_ENGINE as _ } from "./z-resizable-panels.js";
const O = M`
	:host {
		flex: 0 0 auto;
		display: flex;
		align-items: center;
		justify-content: center;
		align-self: stretch;
		position: relative;
		background: transparent;
		touch-action: none;
		user-select: none;
		cursor: col-resize;
		padding-inline: var(--z-panel-handle-size, 4px);
		padding-block: 0;
	}
	:host([is-hidden]) {
		display: none;
	}
	:host([data-vertical]) {
		cursor: row-resize;
		padding-inline: 0;
		padding-block: var(--z-panel-handle-size, 4px);
	}
	:host([data-disabled]) {
		cursor: default;
		pointer-events: none;
		opacity: 0.45;
	}
	@media (pointer: coarse) {
		:host::after {
			content: '';
			position: absolute;
			inset: -8px;
		}
	}
	.base {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
	}
	.grip {
		background: var(--z-panel-handle-color, var(--border-default));
		border-radius: var(--radius-full);
		transition:
			background var(--motion-fast) var(--ease-enter),
			width var(--motion-fast) var(--ease-enter),
			height var(--motion-fast) var(--ease-enter),
			opacity var(--motion-fast) var(--ease-enter);
	}
	/* kind="line" (default): full-length hairline */
	:host(:not([data-vertical])) .grip {
		width: 1px;
		height: 100%;
	}
	:host([data-vertical]) .grip {
		height: 1px;
		width: 100%;
	}
	:host(:not([data-vertical]):hover) .grip,
	:host(:not([data-vertical])[data-dragging]) .grip,
	:host(:not([data-vertical]):focus-visible) .grip {
		background: var(--z-panel-handle-active-color, var(--border-focus));
		width: 2px;
	}
	:host([data-vertical]:hover) .grip,
	:host([data-vertical][data-dragging]) .grip,
	:host([data-vertical]:focus-visible) .grip {
		background: var(--z-panel-handle-active-color, var(--border-focus));
		height: 2px;
	}
	/* grip="pill": centered tactile pill grip */
	:host([grip='pill']:not([data-vertical])) .grip {
		width: 4px;
		height: 24px;
		border-radius: var(--radius-full);
		background: var(--z-panel-handle-color, var(--border-strong));
	}
	:host([grip='pill'][data-vertical]) .grip {
		height: 4px;
		width: 24px;
		border-radius: var(--radius-full);
		background: var(--z-panel-handle-color, var(--border-strong));
	}
	:host([grip='pill']:hover) .grip,
	:host([grip='pill'][data-dragging]) .grip,
	:host([grip='pill']:focus-visible) .grip {
		background: var(--z-panel-handle-active-color, var(--border-focus));
	}
	/* grip="none": hit area only, shows highlight only while dragging/focused */
	:host([grip='none']) .grip {
		opacity: 0;
	}
	:host([grip='none'][data-dragging]) .grip,
	:host([grip='none']:focus-visible) .grip {
		opacity: 1;
	}
	:host(:focus-visible) {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
		border-radius: var(--radius-sm);
	}
`, T = E(
  (d) => {
    const n = V(), y = S(), g = v(null), i = v({ active: !1, origin: 0, handleIndex: -1 }).current, [o, m] = N({
      isVertical: !1,
      isDisabled: !1,
      valueNow: 50,
      valueMin: 0,
      valueMax: 100
    }), s = () => {
      var e;
      return (e = n.current.parentElement) == null ? void 0 : e[_];
    }, l = !!(d.isDisabled || o.isDisabled);
    b(() => {
      const e = n.current;
      if (!g.current && typeof e.attachInternals == "function")
        try {
          g.current = e.attachInternals();
        } catch {
        }
      e.__syncFromGroup = (a) => {
        m(
          (r) => r.isVertical === a.isVertical && r.isDisabled === a.isDisabled && r.valueNow === a.valueNow && r.valueMin === a.valueMin && r.valueMax === a.valueMax && r.controlsId === a.controlsId ? r : a
        );
      };
      const t = s();
      t && e.__syncFromGroup(t.getHandleAria(e));
    }, []), b(() => {
      const e = n.current;
      e.toggleAttribute("data-vertical", o.isVertical), e.toggleAttribute("data-disabled", l);
    }, [o.isVertical, l]);
    const u = (e) => {
      var r;
      n.current.toggleAttribute("data-dragging", e);
      const a = (r = g.current) == null ? void 0 : r.states;
      a && (e ? a.add("dragging") : a.delete("dragging"));
    }, x = (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const t = s();
      if (l || !t) return;
      const a = t.panelIndexOfHandle(n.current);
      a < 0 || (e.preventDefault(), i.active = !0, i.handleIndex = a, i.origin = t.isVertical() ? e.clientY : e.clientX, e.currentTarget.setPointerCapture(e.pointerId), t.startDrag(a), u(!0), d.dragging({ isDragging: !0 }));
    }, w = (e) => {
      if (!i.active) return;
      const t = s();
      if (!t) return;
      const a = t.isVertical() ? e.clientY : e.clientX;
      t.dragTo(i.handleIndex, a - i.origin);
    }, p = () => {
      if (!i.active) return;
      i.active = !1;
      const e = s();
      e == null || e.endDrag(i.handleIndex), u(!1), d.dragging({ isDragging: !1 });
    }, D = () => {
      const e = s();
      if (l || !e) return;
      const t = e.panelIndexOfHandle(n.current);
      t >= 0 && e.handleDoubleClick(t);
    }, k = (e) => {
      const t = s();
      if (l || !t) return;
      const a = t.panelIndexOfHandle(n.current);
      if (a < 0) return;
      const r = t.isVertical(), f = t.isRtl(), I = r ? "ArrowDown" : f ? "ArrowLeft" : "ArrowRight", A = r ? "ArrowUp" : f ? "ArrowRight" : "ArrowLeft", h = e.shiftKey ? 1 : t.keyboardStep();
      e.key === I ? (e.preventDefault(), t.stepResize(a, h)) : e.key === A ? (e.preventDefault(), t.stepResize(a, -h)) : e.key === "Home" ? (e.preventDefault(), t.collapseToMin(a)) : e.key === "End" ? (e.preventDefault(), t.expandToMax(a)) : e.key === "Enter" && (e.preventDefault(), t.handleDoubleClick(a));
    }, z = n.current.getAttribute("aria-label") || y("resizePanels");
    return /* @__PURE__ */ c(
      "host",
      {
        shadowDom: !0,
        role: "separator",
        tabindex: l ? "-1" : "0",
        "aria-orientation": o.isVertical ? "horizontal" : "vertical",
        "aria-valuenow": String(o.valueNow),
        "aria-valuemin": String(o.valueMin),
        "aria-valuemax": String(o.valueMax),
        "aria-controls": o.controlsId,
        "aria-disabled": l ? "true" : void 0,
        "aria-label": z,
        onpointerdown: x,
        onpointermove: w,
        onpointerup: p,
        onpointercancel: p,
        ondblclick: D,
        onkeydown: k,
        children: /* @__PURE__ */ c("div", { class: "base", part: "base", children: /* @__PURE__ */ c("slot", { children: /* @__PURE__ */ c("div", { class: "grip", part: "grip" }) }) })
      }
    );
  },
  {
    props: {
      grip: { type: P("line", "pill", "none"), reflect: !0, value: () => "line" },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      dragging: R({ bubbles: !0, composed: !0 })
    },
    styles: O
  }
);
H("z-panel-handle", T);
export {
  T as ZPanelHandle
};
