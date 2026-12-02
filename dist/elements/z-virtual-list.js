// @ts-self-types="./z-virtual-list.d.ts"
import { c as bt, a as wt, e as dt, u as pt, f as J, k as vt, j as L, o as Mt, d as zt } from "../chunks/define-element-Cn3i3xWi.js";
import { t as St } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { f as ft, l as Tt } from "../chunks/prop-types-CXduLMJE.js";
const Rt = bt`
	:host {
		display: block;
		overflow: auto;
		position: relative;
		contain: strict;
		height: var(--z-virtual-list-height, 100%);
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		position: relative;
		min-width: 100%;
		min-height: 100%;
		box-sizing: border-box;
		padding: var(--z-virtual-list-padding, 0px);
	}
	.sizer {
		position: relative;
		min-width: 100%;
	}
	.window {
		position: absolute;
		top: 0;
		left: 0;
		will-change: transform;
		box-sizing: border-box;
	}
	.empty {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 100%;
		width: 100%;
	}
	.empty[hidden] {
		display: none;
	}
`, Nt = wt(
  (e) => {
    const mt = pt(), Q = J(), U = J(), _ = J();
    return vt(() => {
      const o = mt.current, c = U.current, E = Q.current, O = _.current;
      if (!c || !E) return;
      const tt = Array.isArray(e.items) ? e.items : [], h = tt.length, g = Math.max(0, Number(e.gap) || 0), w = Math.max(1, Math.floor(Number(e.lanes) || 1)), W = Math.max(0, Math.floor(e.overscan ?? 4)), s = !!e.isHorizontal, H = Math.max(0, Number(e.paddingStart) || 0), et = Math.max(0, Number(e.paddingEnd) || 0), ht = Math.max(0, Math.floor(e.endReachedThreshold ?? 5)), nt = e.renderItem, it = e.keyFn;
      O && (O.hidden = h > 0), E.hidden = h === 0;
      const u = Math.ceil(h / w), A = e.itemHeight && e.itemHeight > 0 ? Number(e.itemHeight) : void 0, x = !A && e.estimateSize != null && Number(e.estimateSize) > 0, st = (e.estimateSize && Number(e.estimateSize) > 0 ? Number(e.estimateSize) : A) || 40, $ = (A || 40) + g;
      c.style.width = s ? "auto" : "100%", c.style.height = s ? "100%" : "auto", c.style.display = w > 1 ? "grid" : s ? "flex" : "block", w > 1 ? (s ? (c.style.gridAutoFlow = "column", c.style.gridTemplateRows = `repeat(${w}, minmax(0, 1fr))`, c.style.gridTemplateColumns = "") : (c.style.gridTemplateColumns = `repeat(${w}, minmax(0, 1fr))`, c.style.gridTemplateRows = "", c.style.gridAutoFlow = ""), c.style.gap = `${g}px`) : (c.style.gridTemplateColumns = "", c.style.gridTemplateRows = "", c.style.gridAutoFlow = "", c.style.gap = s ? `${g}px` : "");
      const ot = (t) => s ? t.offsetWidth : t.offsetHeight, j = (t) => {
        s ? (E.style.width = `${Math.max(0, t)}px`, E.style.height = "100%") : (E.style.height = `${Math.max(0, t)}px`, E.style.width = "");
      }, P = (t) => {
        c.style.transform = s ? `translateX(${t}px)` : `translateY(${t}px)`;
      }, T = new Array(u).fill(-1), b = new Array(u + 1), lt = (t) => (T[t] >= 0 ? T[t] : st) + g, D = (t) => {
        t <= 0 && (b[0] = H);
        for (let n = Math.max(0, t); n < u; n++)
          b[n + 1] = b[n] + lt(n);
      }, I = () => u === 0 ? H + et : (x ? b[u] - g : H + u * $ - g) + et;
      x && D(0), j(I());
      const ut = (t) => {
        let n = 0, d = u;
        for (; n < d; ) {
          const r = n + d + 1 >> 1;
          b[r] <= t ? n = r : d = r - 1;
        }
        return Math.min(n, Math.max(0, u - 1));
      }, X = /* @__PURE__ */ new Map(), at = /* @__PURE__ */ new WeakMap();
      let k = -1, Y = -1, Z = -1, G = -1, rt = -1;
      const M = x && typeof ResizeObserver < "u" ? new ResizeObserver((t) => {
        let n = 1 / 0, d = 0;
        const r = s ? o.scrollLeft : o.scrollTop;
        for (const f of t) {
          const m = f.target, l = at.get(m);
          if (l === void 0 || l < 0 || l >= u) continue;
          const y = ot(m);
          if (y <= 0) continue;
          const z = T[l] >= 0 ? T[l] : st;
          Math.abs(y - z) > 0.5 && (b[l] < r && (d += y - z), T[l] = y, l < n && (n = l));
        }
        n !== 1 / 0 && (D(n), j(I()), k >= 0 && P(b[k]), Math.abs(d) > 0.5 && (o[s ? "scrollLeft" : "scrollTop"] = Math.max(0, r + d)));
      }) : null, K = (t = !1) => {
        if (h === 0) {
          c.replaceChildren(), k = Y = Z = G = 0;
          return;
        }
        const n = s ? o.clientWidth : o.clientHeight, d = s ? o.scrollLeft : o.scrollTop;
        let r, f;
        if (x) {
          r = Math.max(0, ut(d) - W), f = r;
          const a = d + n;
          for (; f < u && b[f] < a; ) f++;
          f = Math.min(u, f + W);
        } else {
          const a = Math.max(0, d - H);
          r = Math.max(0, Math.floor(a / $) - W), f = Math.min(u, r + Math.ceil(n / $) + W * 2 + 1);
        }
        if (!t && r === k && f === Y) return;
        k = r, Y = f;
        const m = r * w, l = Math.min(h, f * w);
        Z = m, G = l, P(x ? b[r] : H + r * $), M == null || M.disconnect();
        const y = document.createDocumentFragment(), z = /* @__PURE__ */ new Map(), R = [];
        for (let a = m; a < l; a++) {
          const S = Math.floor(a / w), p = tt[a], v = it ? String(it(p, a)) : void 0, F = v ? X.get(v) : void 0, i = F ?? document.createElement("div");
          if (!F) {
            i.setAttribute("part", "item"), i.setAttribute("role", "listitem");
            const q = nt ? nt(p, a) : null;
            typeof q == "string" ? i.innerHTML = q : q instanceof Node && i.appendChild(q);
          }
          i.setAttribute("aria-setsize", String(h)), i.setAttribute("aria-posinset", String(a + 1)), i.dataset.index = String(a), w === 1 ? x ? (i.style.height = "", i.style.width = "", g && !s ? i.style.marginBottom = a < h - 1 ? `${g}px` : "" : i.style.marginBottom = "") : (i.style[s ? "width" : "height"] = `${A || 40}px`, i.style.flexShrink = s ? "0" : "", g && !s ? i.style.marginBottom = a < h - 1 ? `${g}px` : "" : i.style.marginBottom = "") : (i.style.marginBottom = "", i.style[s ? "width" : "height"] = x ? "" : `${A || 40}px`), y.appendChild(i), R.push({ row: S, el: i }), at.set(i, S), v && z.set(v, i);
        }
        if (c.replaceChildren(y), X.clear(), z.forEach((a, S) => X.set(S, a)), x && R.length) {
          const a = /* @__PURE__ */ new Map();
          for (const { row: p, el: v } of R) {
            const F = ot(v);
            if (F > 0) {
              const i = a.get(p) ?? 0;
              F > i && a.set(p, F);
            }
            M == null || M.observe(v);
          }
          let S = 1 / 0;
          for (const [p, v] of a)
            Math.abs(T[p] - v) > 0.5 && (T[p] = v, p < S && (S = p));
          S !== 1 / 0 && (D(S), j(I()), P(b[r]));
        }
        e.visiblerangechange({ start: m, end: l }), h > 0 && l >= h - ht && rt !== h && (rt = h, e.endreached({ index: l - 1, total: h }));
      };
      K(!0);
      let C = 0;
      const ct = () => {
        C || (C = requestAnimationFrame(() => {
          C = 0, K();
        }));
      };
      o.addEventListener("scroll", ct, { passive: !0 });
      const B = typeof ResizeObserver < "u" ? new ResizeObserver(() => {
        K(!0);
      }) : null;
      B == null || B.observe(o);
      const yt = (t) => Math.max(0, Math.min(u - 1, Math.floor(t / w))), gt = (t) => x ? b[t] : H + t * $, xt = (t) => x ? lt(t) - g : A || 40, V = (t, n = "auto") => {
        const d = Math.max(0, t);
        typeof o.scrollTo == "function" ? o.scrollTo({ [s ? "left" : "top"]: d, behavior: n }) : o[s ? "scrollLeft" : "scrollTop"] = d;
      }, N = o;
      return N.scrollToIndex = (t, n = "start") => {
        if (h === 0) return;
        const d = typeof n == "string" ? n : n.align ?? "start", r = typeof n == "string" ? "auto" : n.behavior ?? "auto", f = yt(t), m = gt(f), l = xt(f), y = s ? o.clientWidth : o.clientHeight, z = s ? o.scrollLeft : o.scrollTop;
        let R = m;
        if (d === "center") R = m - y / 2 + l / 2;
        else if (d === "end") R = m - y + l;
        else if (d === "auto") {
          if (m >= z && m + l <= z + y) return;
          R = m < z ? m : m - y + l;
        }
        V(R, r);
      }, N.scrollToOffset = V, N.scrollToTop = (t = "auto") => V(0, t), N.scrollToBottom = (t = "auto") => V(Math.max(s ? o.scrollWidth : o.scrollHeight, I()), t), N.getVisibleRange = () => ({ start: Math.max(0, Z), end: Math.max(0, G) }), N.getTotalSize = () => I(), N.measure = () => {
        x && (T.fill(-1), D(0), j(I())), K(!0);
      }, () => {
        C && cancelAnimationFrame(C), o.removeEventListener("scroll", ct), B == null || B.disconnect(), M == null || M.disconnect();
      };
    }, [
      e.items,
      e.itemHeight,
      e.estimateSize,
      e.gap,
      e.lanes,
      e.overscan,
      e.isHorizontal,
      e.paddingStart,
      e.paddingEnd,
      e.endReachedThreshold,
      e.renderItem,
      e.keyFn
    ]), /* @__PURE__ */ L("host", { shadowDom: !0, children: /* @__PURE__ */ Mt("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ L("div", { class: "sizer", part: "viewport", ref: Q, children: /* @__PURE__ */ L("div", { class: "window", part: "content", role: "list", ref: U, staticNode: !0 }) }),
      /* @__PURE__ */ L("div", { class: "empty", part: "empty", ref: _, hidden: !0, children: /* @__PURE__ */ L("slot", { name: "empty" }) })
    ] }) });
  },
  {
    props: {
      items: { type: Tt() },
      itemHeight: { type: Number, reflect: !0 },
      estimateSize: { type: Number, reflect: !0 },
      overscan: { type: Number, reflect: !0, value: () => 4 },
      lanes: { type: Number, reflect: !0, value: () => 1 },
      gap: { type: Number, reflect: !0, value: () => 0 },
      paddingStart: { type: Number, reflect: !0, value: () => 0 },
      paddingEnd: { type: Number, reflect: !0, value: () => 0 },
      endReachedThreshold: { type: Number, reflect: !0, value: () => 5 },
      isHorizontal: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      renderItem: { type: ft() },
      keyFn: { type: ft() },
      visiblerangechange: dt({
        bubbles: !0,
        composed: !0
      }),
      endreached: dt({
        bubbles: !0,
        composed: !0
      })
    },
    styles: [St, Rt]
  }
);
zt("z-virtual-list", Nt);
export {
  Nt as ZVirtualList
};
