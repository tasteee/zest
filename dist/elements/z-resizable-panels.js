// @ts-self-types="./z-resizable-panels.d.ts"
import { c as nt, a as rt, e as it, u as ct, f as ut, k as ft, j as U, d as dt } from "../chunks/define-element-Cn3i3xWi.js";
import { a as pt } from "../chunks/prop-types-CXduLMJE.js";
const mt = Symbol.for("zest/panel-group-engine"), y = 1e-3, ht = nt`
	:host {
		display: flex;
		width: 100%;
		height: 100%;
		overflow: hidden;
		gap: var(--z-resizable-panels-gap, 0px);
	}
	:host([is-hidden]) {
		display: none;
	}
	:host([is-vertical]) {
		flex-direction: column;
	}
	.base {
		display: contents;
	}
	::slotted(z-panel) {
		overflow: hidden;
		min-width: 0;
		min-height: 0;
	}
`, B = (m, A, e) => {
  if (!m) return e;
  const b = m.trim();
  if (!b) return e;
  if (b.endsWith("%")) {
    const D = parseFloat(b);
    return Number.isFinite(D) ? Math.max(0, Math.min(100, D)) : e;
  }
  if (b.endsWith("px")) {
    const D = parseFloat(b);
    return Number.isFinite(D) && A > 0 ? Math.max(0, Math.min(100, D / A * 100)) : e;
  }
  const z = parseFloat(b);
  return Number.isFinite(z) ? Math.max(0, Math.min(100, z)) : e;
}, gt = () => {
  try {
    if (typeof window < "u" && window.localStorage)
      return window.localStorage;
  } catch {
  }
  return null;
}, yt = (m, A) => {
  if (!m) return null;
  try {
    const e = m.getItem(A);
    if (!e) return null;
    const b = JSON.parse(e);
    if (Array.isArray(b) && b.every((z) => typeof z == "number" && Number.isFinite(z)))
      return { sizes: b, collapsed: b.map(() => !1) };
    if (b && Array.isArray(b.sizes) && b.sizes.every((z) => typeof z == "number" && Number.isFinite(z)))
      return {
        sizes: b.sizes,
        collapsed: Array.isArray(b.collapsed) ? b.collapsed.map(Boolean) : b.sizes.map(() => !1)
      };
  } catch {
  }
  return null;
}, tt = (m, A, e) => {
  if (m)
    try {
      m.setItem(A, JSON.stringify(e));
    } catch {
    }
}, bt = (m, A) => {
  var e;
  if (m)
    try {
      (e = m.removeItem) == null || e.call(m, A);
    } catch {
    }
}, N = (m, A, e) => Math.max(A, Math.min(e, m)), Mt = rt(
  (m) => {
    const A = ct(), e = ut({
      layout: [],
      collapsed: [],
      sizeOf: /* @__PURE__ */ new WeakMap(),
      collapsedOf: /* @__PURE__ */ new WeakMap(),
      expandedOf: /* @__PURE__ */ new WeakMap(),
      initedSignature: "",
      dragStartLayout: null,
      dragStartCollapsed: null
    }).current, b = () => A.current, z = !!m.isVertical, D = () => !z && getComputedStyle(b()).direction === "rtl", E = () => m.storage ?? gt(), x = () => {
      const t = [...b().querySelectorAll(":scope > z-panel")];
      return t.some((a) => a.hasAttribute("order")) ? t.map((a, c) => ({
        panel: a,
        domIndex: c,
        order: a.hasAttribute("order") ? Number(a.getAttribute("order")) : c
      })).sort((a, c) => a.order !== c.order ? a.order - c.order : a.domIndex - c.domIndex).map((a) => a.panel) : t;
    }, Z = () => [...b().querySelectorAll(":scope > z-panel-handle")], et = () => Z().reduce((t, n) => t + (z ? n.offsetHeight : n.offsetWidth), 0), k = () => {
      const t = b(), n = z ? t.clientHeight : t.clientWidth, a = n - et();
      return a > 0 ? a : n;
    }, Q = (t) => t.map((n, a) => n.getAttribute("panel-id") || n.id || `#${a}`).join("|"), W = (t) => m.autoSaveId ? `z-panels:${m.autoSaveId}:${Q(t)}` : null, w = (t, n) => {
      const a = t.hasAttribute("default-size"), c = B(t.getAttribute("min-size"), n, 0), l = Math.max(c, B(t.getAttribute("max-size"), n, 100)), o = t.hasAttribute("is-collapsible"), s = Math.min(c, B(t.getAttribute("collapsed-size"), n, 0)), i = o ? s + (c - s) * 0.5 : c, r = t.hasAttribute("collapse-threshold") ? B(t.getAttribute("collapse-threshold"), n, i) : i;
      return {
        defaultPct: a ? B(t.getAttribute("default-size"), n, 0) : null,
        min: c,
        max: l,
        collapsible: o,
        collapsed: s,
        threshold: r,
        defaultCollapsed: o && t.hasAttribute("is-default-collapsed")
      };
    }, st = (t, n) => {
      var c;
      const a = Z();
      for (const l of a) {
        const o = $.panelIndexOfHandle(l), s = t[o], i = s ? w(s, n) : null, r = {
          isVertical: z,
          isDisabled: !!m.isDisabled,
          valueNow: Math.round(e.layout[o] ?? 0),
          valueMin: Math.round(i ? i.collapsible ? i.collapsed : i.min : 0),
          valueMax: Math.round(i ? i.max : 100),
          controlsId: (s == null ? void 0 : s.id) || void 0
        };
        (c = l.__syncFromGroup) == null || c.call(l, r);
      }
    }, L = (t = !0, n = !0) => {
      const a = x(), c = k();
      if (!a.length) return;
      const l = e.layout.reduce((o, s) => o + s, 0);
      if (l > y && Math.abs(l - 100) > y && (e.layout = e.layout.map((o) => o / l * 100)), a.forEach((o, s) => {
        var g, p, P;
        const i = e.layout[s] ?? 0, r = e.sizeOf.get(o), f = !!e.collapsed[s], u = !!e.collapsedOf.get(o);
        if (o.style.flex = "1 1 0%", o.style.flexGrow = String(i), o.style.flexShrink = "1", o.style.flexBasis = "0%", o.hasAttribute("order") && (o.style.order = o.getAttribute("order") || ""), e.sizeOf.set(o, i), e.collapsedOf.set(o, f), (g = o.__syncCollapsed) == null || g.call(o, f), t) {
          if (r !== void 0 && Math.abs(r - i) > y) {
            const R = c > 0 ? Math.round(i / 100 * c) : 0;
            (p = o.__emitSizeChange) == null || p.call(o, i, R);
          }
          u !== f && ((P = o.__emitCollapseChange) == null || P.call(o, f));
        }
      }), st(a, c), t && m.layout({ sizes: [...e.layout] }), n) {
        const o = W(a);
        o && tt(E(), o, { sizes: [...e.layout], collapsed: [...e.collapsed] });
      }
    }, H = (t, n, a, c) => {
      const l = a.map((r) => w(r, c)), o = [...t];
      let s = 0;
      for (let r = 0; r < a.length; r++) {
        const f = l[r];
        if (n[r] && f.collapsible)
          s += o[r] - f.collapsed, o[r] = f.collapsed;
        else {
          const u = N(o[r], f.min, f.max);
          s += o[r] - u, o[r] = u;
        }
      }
      if (Math.abs(s) > y)
        for (let r = 0; r < 3 && Math.abs(s) > y; r++) {
          const f = [];
          for (let p = 0; p < a.length; p++)
            n[p] && l[p].collapsible || (s > 0 && o[p] < l[p].max - y && f.push(p), s < 0 && o[p] > l[p].min + y && f.push(p));
          if (!f.length) break;
          const u = s / f.length;
          let g = 0;
          for (const p of f) {
            const P = N(o[p] + u, l[p].min, l[p].max);
            g += P - o[p], o[p] = P;
          }
          if (s -= g, Math.abs(g) < y) break;
        }
      const i = o.reduce((r, f) => r + f, 0);
      return i > y && Math.abs(i - 100) > y ? o.map((r) => r / i * 100) : o;
    }, X = (t, n) => {
      const a = t.map((u) => w(u, n));
      let c = 0, l = 0;
      const o = a.map((u) => u.defaultCollapsed), s = a.map((u, g) => o[g] ? (c += u.collapsed, u.collapsed) : u.defaultPct !== null ? (c += u.defaultPct, u.defaultPct) : (l++, -1)), i = Math.max(0, 100 - c), r = l > 0 ? i / l : 0, f = s.map((u, g) => u >= 0 ? u : N(r, a[g].min, a[g].max));
      return {
        sizes: H(f, o, t, n),
        collapsed: o
      };
    }, F = (t = !1) => {
      const n = x();
      if (!n.length) return;
      const a = k(), c = Q(n), l = W(n), o = !t && l ? yt(E(), l) : null;
      let s, i;
      if (o && o.sizes.length === n.length)
        i = o.collapsed, s = H(o.sizes, i, n, a);
      else if (!t && e.initedSignature && e.initedSignature !== c) {
        const r = n.map((f) => w(f, a));
        i = n.map(
          (f, u) => e.collapsedOf.has(f) ? !!e.collapsedOf.get(f) : r[u].defaultCollapsed
        ), s = n.map((f, u) => i[u] ? r[u].collapsed : e.sizeOf.has(f) ? e.sizeOf.get(f) : r[u].defaultPct !== null ? r[u].defaultPct : 100 / n.length), s = H(s, i, n, a);
      } else {
        const r = X(n, a);
        s = r.sizes, i = r.collapsed;
      }
      e.layout = s, e.collapsed = i, e.initedSignature = c, L(!1, !1);
    }, G = (t, n, a, c, l, o) => {
      const s = [...t], i = [...n];
      if (a < 0 || a >= l.length - 1) return { sizes: s, collapsed: i };
      const r = l.map((d) => w(d, o)), f = a, u = a + 1, g = r[f], p = r[u];
      if (c < 0) {
        const d = s[f] + c;
        if (g.collapsible && !i[f] && d < g.threshold) {
          const M = s[f] - g.collapsed;
          e.expandedOf.set(l[f], Math.max(g.min, s[f])), s[f] = g.collapsed, i[f] = !0;
          let v = M;
          for (let S = u; S < l.length && v > y; S++) {
            if (i[S] && r[S].collapsible) continue;
            const C = Math.max(0, r[S].max - s[S]), h = Math.min(v, C);
            s[S] += h, v -= h;
          }
          return { sizes: s, collapsed: i };
        }
        if (p.collapsible && i[u]) {
          const M = s[u] - c;
          if (M < p.threshold)
            return { sizes: s, collapsed: i };
          const S = N(Math.max(p.min, M), p.min, p.max) - s[u];
          let C = 0;
          for (let h = f; h >= 0; h--)
            i[h] && r[h].collapsible || (C += Math.max(0, s[h] - r[h].min));
          if (C >= p.min - s[u] - y) {
            let h = Math.min(S, C);
            s[u] += h, i[u] = !1;
            for (let O = f; O >= 0 && h > y; O--) {
              if (i[O] && r[O].collapsible) continue;
              const K = Math.max(0, s[O] - r[O].min), T = Math.min(h, K);
              s[O] -= T, h -= T;
            }
          }
          return { sizes: s, collapsed: i };
        }
      } else if (c > 0) {
        const d = s[u] - c;
        if (p.collapsible && !i[u] && d < p.threshold) {
          const M = s[u] - p.collapsed;
          e.expandedOf.set(l[u], Math.max(p.min, s[u])), s[u] = p.collapsed, i[u] = !0;
          let v = M;
          for (let S = f; S >= 0 && v > y; S--) {
            if (i[S] && r[S].collapsible) continue;
            const C = Math.max(0, r[S].max - s[S]), h = Math.min(v, C);
            s[S] += h, v -= h;
          }
          return { sizes: s, collapsed: i };
        }
        if (g.collapsible && i[f]) {
          const M = s[f] + c;
          if (M < g.threshold)
            return { sizes: s, collapsed: i };
          const S = N(Math.max(g.min, M), g.min, g.max) - s[f];
          let C = 0;
          for (let h = u; h < l.length; h++)
            i[h] && r[h].collapsible || (C += Math.max(0, s[h] - r[h].min));
          if (C >= g.min - s[f] - y) {
            let h = Math.min(S, C);
            s[f] += h, i[f] = !1;
            for (let O = u; O < l.length && h > y; O++) {
              if (i[O] && r[O].collapsible) continue;
              const K = Math.max(0, s[O] - r[O].min), T = Math.min(h, K);
              s[O] -= T, h -= T;
            }
          }
          return { sizes: s, collapsed: i };
        }
      }
      const P = [], R = [];
      if (c > 0) {
        for (let d = f; d >= 0; d--)
          i[d] || P.push(d);
        for (let d = u; d < l.length; d++)
          i[d] || R.push(d);
      } else if (c < 0) {
        for (let d = u; d < l.length; d++)
          i[d] || P.push(d);
        for (let d = f; d >= 0; d--)
          i[d] || R.push(d);
      } else
        return { sizes: s, collapsed: i };
      const ot = Math.abs(c), at = P.reduce((d, M) => d + Math.max(0, r[M].max - s[M]), 0), lt = R.reduce((d, M) => d + Math.max(0, s[M] - r[M].min), 0), q = Math.min(ot, at, lt);
      if (q <= y) return { sizes: s, collapsed: i };
      let I = q;
      for (const d of P) {
        const M = Math.max(0, r[d].max - s[d]), v = Math.min(I, M);
        if (s[d] += v, I -= v, I <= y) break;
      }
      let J = q;
      for (const d of R) {
        const M = Math.max(0, s[d] - r[d].min), v = Math.min(J, M);
        if (s[d] -= v, J -= v, J <= y) break;
      }
      return { sizes: s, collapsed: i };
    }, _ = (t) => {
      const n = x(), a = n[t];
      if (!a || e.collapsed[t]) return;
      const c = k(), l = w(a, c);
      if (!l.collapsible) return;
      e.expandedOf.set(a, Math.max(l.min, e.layout[t]));
      const o = e.layout[t] - l.collapsed;
      e.layout[t] = l.collapsed, e.collapsed[t] = !0;
      const s = [];
      if (t + 1 < n.length)
        for (let r = t + 1; r < n.length; r++) s.push(r);
      for (let r = t - 1; r >= 0; r--) s.push(r);
      let i = o;
      for (const r of s) {
        if (e.collapsed[r]) continue;
        const f = w(n[r], c), u = Math.max(0, f.max - e.layout[r]), g = Math.min(i, u);
        if (e.layout[r] += g, i -= g, i <= y) break;
      }
      L(!0, !0);
    }, Y = (t) => {
      const n = x(), a = n[t];
      if (!a || !e.collapsed[t]) return;
      const c = k(), l = w(a, c), o = l.defaultPct ?? Math.max(l.min, 20), s = N(e.expandedOf.get(a) ?? o, l.min, l.max), i = Math.max(0, s - e.layout[t]), r = [];
      if (t + 1 < n.length)
        for (let u = t + 1; u < n.length; u++) r.push(u);
      for (let u = t - 1; u >= 0; u--) r.push(u);
      let f = 0;
      for (const u of r) {
        if (e.collapsed[u]) continue;
        const g = w(n[u], c), p = Math.max(0, e.layout[u] - g.min), P = Math.min(i - f, p);
        if (e.layout[u] -= P, f += P, f >= i - y) break;
      }
      e.layout[t] += f, e.collapsed[t] = !1, L(!0, !0);
    }, j = (t) => {
      e.collapsed[t] ? Y(t) : _(t);
    }, V = (t, n) => {
      const a = x();
      if (t < 0 || t >= a.length) return;
      const c = k(), l = typeof n == "number" ? N(n, 0, 100) : B(n, c, e.layout[t]), o = w(a[t], c);
      if (o.collapsible && l <= o.collapsed + y) {
        _(t);
        return;
      }
      e.collapsed[t] && l > o.collapsed + y && (e.collapsed[t] = !1);
      const i = N(l, o.min, o.max) - e.layout[t];
      if (Math.abs(i) <= y) return;
      const r = t < a.length - 1 ? t : t - 1, f = t < a.length - 1 ? i : -i, u = G(e.layout, e.collapsed, r, f, a, c);
      e.layout = u.sizes, e.collapsed = u.collapsed, L(!0, !0);
    }, $ = {
      isVertical: () => z,
      isDisabled: () => !!m.isDisabled,
      isRtl: D,
      extent: k,
      keyboardStep: () => m.keyboardStep ?? 5,
      panelIndex: (t) => x().indexOf(t),
      panelIndexOfHandle: (t) => {
        let n = -1, a = t;
        for (; a = a.previousElementSibling; )
          a.tagName.toLowerCase() === "z-panel" && n++;
        return n;
      },
      startDrag: () => {
        e.dragStartLayout = [...e.layout], e.dragStartCollapsed = [...e.collapsed];
      },
      dragTo: (t, n) => {
        const a = x(), c = k();
        if (!a.length || c <= 0 || !e.dragStartLayout || !e.dragStartCollapsed) return;
        const o = (D() ? -n : n) / c * 100, s = G(
          e.dragStartLayout,
          e.dragStartCollapsed,
          t,
          o,
          a,
          c
        );
        e.layout = s.sizes, e.collapsed = s.collapsed, L(!0, !1);
      },
      endDrag: () => {
        e.dragStartLayout = null, e.dragStartCollapsed = null;
        const t = x(), n = W(t);
        n && tt(E(), n, { sizes: [...e.layout], collapsed: [...e.collapsed] });
      },
      stepResize: (t, n) => {
        const a = x(), c = k();
        if (!a.length) return;
        const l = G(e.layout, e.collapsed, t, n, a, c);
        e.layout = l.sizes, e.collapsed = l.collapsed, L(!0, !0);
      },
      collapseToMin: (t) => {
        const a = x()[t];
        if (!a) return;
        const c = k(), l = w(a, c);
        l.collapsible && e.layout[t] <= l.min + y ? _(t) : V(t, l.min);
      },
      expandToMax: (t) => {
        const a = x()[t];
        if (!a) return;
        const c = k(), l = w(a, c);
        V(t, l.max);
      },
      handleDoubleClick: (t) => {
        const n = x(), a = n[t], c = n[t + 1];
        if (!a || !c) return;
        const l = a.hasAttribute("is-collapsible"), o = c.hasAttribute("is-collapsible");
        if (l && !o) {
          j(t);
          return;
        }
        if (o && !l) {
          j(t + 1);
          return;
        }
        const s = k(), i = X(n, s), r = e.layout[t] + e.layout[t + 1], f = i.sizes[t] + i.sizes[t + 1] || 1;
        e.collapsed[t] = !1, e.collapsed[t + 1] = !1, e.layout[t] = i.sizes[t] / f * r, e.layout[t + 1] = i.sizes[t + 1] / f * r, e.layout = H(e.layout, e.collapsed, n, s), L(!0, !0);
      },
      collapsePanel: _,
      expandPanel: Y,
      togglePanel: j,
      resizePanel: V,
      getPanelSize: (t) => e.layout[t] ?? 0,
      getPanelPixelSize: (t) => {
        const n = k();
        return n > 0 ? Math.round((e.layout[t] ?? 0) / 100 * n) : 0;
      },
      isPanelCollapsed: (t) => !!e.collapsed[t],
      getHandleAria: (t) => {
        const n = x(), a = k(), c = $.panelIndexOfHandle(t), l = n[c], o = l ? w(l, a) : null;
        return {
          isVertical: z,
          isDisabled: !!m.isDisabled,
          valueNow: Math.round(e.layout[c] ?? 0),
          valueMin: Math.round(o ? o.collapsible ? o.collapsed : o.min : 0),
          valueMax: Math.round(o ? o.max : 100),
          controlsId: (l == null ? void 0 : l.id) || void 0
        };
      }
    };
    return ft(() => {
      const t = A.current;
      t[mt] = $, t.getLayout = () => [...e.layout], t.setLayout = (c) => {
        const l = x();
        if (!l.length || !Array.isArray(c) || c.length !== l.length) return;
        const o = k(), s = c.map(
          (f, u) => typeof f == "number" ? N(f, 0, 100) : B(f, o, e.layout[u] ?? 0)
        ), i = l.map((f) => w(f, o)), r = s.map((f, u) => i[u].collapsible && f <= i[u].collapsed + y);
        e.collapsed = r, e.layout = H(s, r, l, o), L(!0, !0);
      }, t.reset = () => {
        const c = x(), l = W(c);
        l && bt(E(), l), e.sizeOf = /* @__PURE__ */ new WeakMap(), e.collapsedOf = /* @__PURE__ */ new WeakMap(), e.expandedOf = /* @__PURE__ */ new WeakMap(), e.initedSignature = "", F(!0), m.layout({ sizes: [...e.layout] });
      }, t.getPanel = (c) => x().find((l) => l.getAttribute("panel-id") === c || l.id === c) ?? null, F();
      const n = new MutationObserver(() => F());
      n.observe(b(), { childList: !0 });
      const a = new ResizeObserver(() => {
        const c = x(), l = k();
        !c.length || l <= 0 || !e.layout.length || (e.layout = H(e.layout, e.collapsed, c, l), L(!1, !1));
      });
      return a.observe(b()), () => {
        n.disconnect(), a.disconnect();
      };
    }, [z, m.autoSaveId, m.isDisabled, m.keyboardStep, m.storage]), /* @__PURE__ */ U("host", { shadowDom: !0, children: /* @__PURE__ */ U("div", { class: "base", part: "base", children: /* @__PURE__ */ U("slot", {}) }) });
  },
  {
    props: {
      isVertical: { type: Boolean, reflect: !0 },
      autoSaveId: { type: String, reflect: !0 },
      storage: { type: pt() },
      keyboardStep: { type: Number, reflect: !0, value: () => 5 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      layout: it({ bubbles: !0, composed: !0 })
    },
    styles: ht
  }
);
dt("z-resizable-panels", Mt);
export {
  mt as PANEL_GROUP_ENGINE,
  Mt as ZResizablePanels
};
