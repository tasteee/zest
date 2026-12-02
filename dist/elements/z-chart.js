// @ts-self-types="./z-chart.d.ts"
import { c as be, a as we, e as ve, u as Me, k as ke, j as i, o as M, d as $e } from "../chunks/define-element-Cn3i3xWi.js";
import { u as ne } from "../chunks/hooks-Bi6WwU8Q.js";
import { f as Se, o as se, l as ie } from "../chunks/prop-types-CXduLMJE.js";
import { u as Fe } from "../chunks/locale-DQ_PhFLX.js";
const N = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)"
], J = {
  primary: "var(--accent-primary)",
  secondary: "var(--chart-1)",
  tertiary: "var(--chart-2)",
  success: "var(--status-success)",
  warning: "var(--status-warning)",
  danger: "var(--status-danger)"
}, xe = (e, u, l) => e.color ? e.color : e.tone && J[e.tone] ? J[e.tone] : u === 0 && l && J[l] ? J[l] : N[u % N.length], ze = (e) => {
  if (!Number.isFinite(e)) return "0";
  const u = Math.abs(e);
  return u >= 1e6 ? `${(e / 1e6).toFixed(1).replace(/\.0$/, "")}M` : u >= 1e4 ? `${(e / 1e3).toFixed(1).replace(/\.0$/, "")}k` : Number.isInteger(e) ? String(e) : e.toFixed(1).replace(/\.0$/, "");
}, Ae = (e, u = 4) => {
  if (e <= 0) return 1;
  const l = e / u, o = Math.pow(10, Math.floor(Math.log10(l))), h = l / o;
  return (h <= 1 ? 1 : h <= 2 ? 2 : h <= 5 ? 5 : 10) * o;
}, Be = (e, u, l = !0) => {
  let o = l ? Math.min(0, e) : e, h = l ? Math.max(0, u) : u;
  o === h && (h = o === 0 ? 10 : o + Math.abs(o) * 0.25);
  const m = Ae(h - o, 4), n = Math.floor(o / m) * m, y = Math.ceil(h / m) * m, z = [];
  for (let v = n; v <= y + m * 1e-3 && (z.push(Math.round(v * 1e6) / 1e6), !(z.length > 10)); v += m)
    ;
  return { min: n, max: y, ticks: z };
}, Le = (e, u) => {
  if (!e.length) return "";
  if (e.length === 1) return `M ${e[0].x.toFixed(1)} ${e[0].y.toFixed(1)}`;
  if (u === "step") {
    let l = `M ${e[0].x.toFixed(1)} ${e[0].y.toFixed(1)}`;
    for (let o = 1; o < e.length; o++) {
      const h = ((e[o - 1].x + e[o].x) / 2).toFixed(1);
      l += ` H ${h} V ${e[o].y.toFixed(1)} H ${e[o].x.toFixed(1)}`;
    }
    return l;
  }
  if (u === "smooth") {
    const l = e.length, o = [];
    for (let n = 0; n < l - 1; n++) {
      const y = e[n + 1].x - e[n].x || 1;
      o.push((e[n + 1].y - e[n].y) / y);
    }
    const h = [o[0]];
    for (let n = 1; n < l - 1; n++)
      o[n - 1] * o[n] <= 0 ? h.push(0) : h.push((o[n - 1] + o[n]) / 2);
    h.push(o[l - 2]);
    let m = `M ${e[0].x.toFixed(1)} ${e[0].y.toFixed(1)}`;
    for (let n = 0; n < l - 1; n++) {
      const y = (e[n + 1].x - e[n].x) / 3, z = e[n].x + y, v = e[n].y + h[n] * y, I = e[n + 1].x - y, x = e[n + 1].y - h[n + 1] * y;
      m += ` C ${z.toFixed(1)} ${v.toFixed(1)}, ${I.toFixed(1)} ${x.toFixed(1)}, ${e[n + 1].x.toFixed(1)} ${e[n + 1].y.toFixed(1)}`;
    }
    return m;
  }
  return e.map((l, o) => `${o === 0 ? "M" : "L"} ${l.x.toFixed(1)} ${l.y.toFixed(1)}`).join(" ");
}, De = (e, u, l, o, h) => {
  const m = Math.min(h - o, Math.PI * 1.9999), n = e + l * Math.cos(o), y = u + l * Math.sin(o), z = e + l * Math.cos(o + m), v = u + l * Math.sin(o + m), I = m > Math.PI ? 1 : 0;
  return `M ${n.toFixed(2)} ${y.toFixed(2)} A ${l.toFixed(2)} ${l.toFixed(2)} 0 ${I} 1 ${z.toFixed(2)} ${v.toFixed(2)}`;
}, He = be`
	:host {
		display: block;
		position: relative;
		font-family: var(--font-sans);
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		width: 100%;
	}
	.stage {
		position: relative;
		width: 100%;
		height: var(--z-chart-height, 240px);
	}
	:host([type='sparkline']) .stage {
		height: var(--z-chart-height, 48px);
	}
	svg {
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.stage:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 2px;
		border-radius: var(--radius-sm);
	}
	.grid {
		stroke: var(--border-subtle, var(--border-default));
		stroke-width: 1;
		stroke-dasharray: 2 3;
	}
	.zero-line {
		stroke: var(--border-strong, var(--border-default));
		stroke-width: 1;
	}
	.crosshair {
		stroke: var(--border-strong, var(--border-default));
		stroke-width: 1;
		stroke-dasharray: 3 3;
		pointer-events: none;
	}
	.bar {
		transition: opacity var(--motion-fast) var(--ease-enter);
		cursor: pointer;
	}
	.bar.is-dim {
		opacity: 0.35;
	}
	.area {
		opacity: 0.14;
		pointer-events: none;
	}
	.line {
		fill: none;
		stroke-width: var(--z-chart-stroke-width, 2);
		stroke-linejoin: round;
		stroke-linecap: round;
		pointer-events: none;
	}
	.point {
		fill: var(--surface-page);
		stroke-width: 2;
		transition: r var(--motion-fast) var(--ease-enter);
		pointer-events: none;
	}
	.axis-label {
		fill: var(--text-secondary);
		font-family: var(--font-sans);
		font-size: var(--font-size-2xs);
		font-variant-numeric: tabular-nums;
	}
	.x-label {
		text-anchor: middle;
	}
	.y-label {
		text-anchor: end;
		dominant-baseline: middle;
	}
	.hit {
		fill: transparent;
		cursor: pointer;
	}
	.donut-slice {
		fill: none;
		cursor: pointer;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			stroke-width var(--motion-fast) var(--ease-enter);
	}
	.donut-slice.is-dim {
		opacity: 0.35;
	}
	.donut-total {
		fill: var(--text-primary);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-semibold);
		font-variant-numeric: tabular-nums;
		text-anchor: middle;
		dominant-baseline: central;
	}
	.donut-sub {
		fill: var(--text-secondary);
		font-size: var(--font-size-2xs);
		text-anchor: middle;
		dominant-baseline: central;
	}
	.tooltip {
		position: absolute;
		top: 8px;
		z-index: 2;
		pointer-events: none;
		background: var(--surface-elevated, var(--surface-default));
		color: var(--text-primary);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-overlay);
		padding: var(--space-2) var(--space-2-5);
		font-size: var(--font-size-xs);
		min-width: 7.5rem;
		max-width: 15rem;
		transition: opacity var(--motion-fast) var(--ease-enter);
	}
	.tooltip-title {
		font-weight: var(--font-weight-semibold);
		color: var(--text-primary);
		margin-bottom: var(--space-1);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.tooltip-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		line-height: var(--leading-normal);
	}
	.tooltip-name {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		color: var(--text-secondary);
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.tooltip-val {
		font-weight: var(--font-weight-medium);
		font-variant-numeric: tabular-nums;
		color: var(--text-primary);
	}
	.swatch {
		width: 8px;
		height: 8px;
		border-radius: var(--radius-full);
		flex: 0 0 auto;
	}
	.legend {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
	}
	.legend-item {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		padding: var(--space-0-5) var(--space-2);
		border: 1px solid transparent;
		border-radius: var(--radius-full);
		background: transparent;
		color: var(--text-secondary);
		font-family: var(--font-sans);
		font-size: var(--font-size-xs);
		cursor: pointer;
		transition:
			background var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter),
			opacity var(--motion-fast) var(--ease-enter);
	}
	.legend-item:hover {
		background: color-mix(in oklch, var(--text-primary) 6%, transparent);
		color: var(--text-primary);
	}
	.legend-item[aria-pressed='false'] {
		opacity: 0.4;
		text-decoration: line-through;
	}
	.legend-item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 1px;
	}
	.empty {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}
`, Re = we(
  (e) => {
    const u = Me(), l = Fe(), [o, h] = ne(-1), [m, n] = ne({}), [y, z] = ne({ w: 560, h: 240 });
    ke(() => {
      var c;
      const t = (c = u.current.shadowRoot) == null ? void 0 : c.querySelector(".stage");
      if (!t) return;
      const a = () => {
        const d = t.getBoundingClientRect();
        d.width > 0 && d.height > 0 && z({ w: Math.round(d.width), h: Math.round(d.height) });
      };
      if (a(), typeof ResizeObserver > "u") return;
      const r = new ResizeObserver(a);
      return r.observe(t), () => r.disconnect();
    }, [e.type, e.height]);
    const v = e.type || "bar", I = e.curve || "linear", x = v === "sparkline", le = v === "donut", Q = !!e.isStacked, X = typeof e.formatValue == "function" ? e.formatValue : ze, ee = Array.isArray(e.series) ? e.series : [], Y = Array.isArray(e.data) ? e.data : [], te = Array.isArray(e.labels) ? e.labels : [];
    let L = [], D = [];
    if (ee.length > 0) {
      const t = Math.max(0, ...ee.map((a) => Array.isArray(a.data) ? a.data.length : 0));
      L = Array.from({ length: t }, (a, r) => String(te[r] ?? r + 1)), D = ee.map((a, r) => ({
        name: a.name || `Series ${r + 1}`,
        values: Array.from({ length: t }, (c, d) => {
          var b;
          return Number((b = a.data) == null ? void 0 : b[d]) || 0;
        }),
        color: xe(a, r, e.tone)
      }));
    } else if (Y.length > 0) {
      L = Y.map(
        (r, c) => String(typeof r == "number" ? te[c] ?? c + 1 : (r == null ? void 0 : r.label) ?? te[c] ?? c + 1)
      );
      const t = Y.map((r) => typeof r == "number" ? r : Number(r == null ? void 0 : r.value) || 0), a = Y.map(
        (r, c) => typeof r == "object" && (r != null && r.color) ? r.color : le ? N[c % N.length] : void 0
      );
      D = [
        {
          name: l("chart"),
          values: t,
          color: xe({}, 0, e.tone),
          colors: a
        }
      ];
    }
    const k = L.length, p = D.map((t, a) => ({ ...t, index: a })).filter((t) => !m[t.index]), A = (t) => {
      t !== o && (h(t), e.pointhover({ index: t, label: t >= 0 ? L[t] ?? "" : "" }));
    }, P = (t, a = 0) => {
      if (t < 0 || t >= k) return;
      const r = D[a] ?? D[0];
      r && e.pointclick({
        index: t,
        label: L[t] ?? "",
        seriesIndex: a,
        seriesName: r.name,
        value: r.values[t] ?? 0
      });
    }, ce = (t) => {
      n((a) => ({ ...a, [t]: !a[t] }));
    }, de = (t) => {
      var a;
      k !== 0 && (t.key === "ArrowRight" ? (t.preventDefault(), A(o < k - 1 ? o + 1 : 0)) : t.key === "ArrowLeft" ? (t.preventDefault(), A(o > 0 ? o - 1 : k - 1)) : t.key === "Escape" ? A(-1) : (t.key === "Enter" || t.key === " ") && o >= 0 && (t.preventDefault(), P(o, ((a = p[0]) == null ? void 0 : a.index) ?? 0)));
    }, ae = u.current.getAttribute("aria-label") || l("chart");
    if (k === 0)
      return /* @__PURE__ */ i("host", { shadowDom: !0, style: { "--z-chart-height": e.height || "" }, children: /* @__PURE__ */ i("div", { class: "base", part: "base", children: /* @__PURE__ */ i("div", { class: "stage", children: /* @__PURE__ */ i("div", { class: "empty", children: /* @__PURE__ */ i("slot", { name: "empty", children: l("noChartData") }) }) }) }) });
    const S = y.w, R = y.h;
    if (le) {
      const t = D[0], a = L.map((s, g) => {
        var j;
        return {
          index: g,
          label: s,
          value: Math.max(0, t.values[g] ?? 0),
          color: ((j = t.colors) == null ? void 0 : j[g]) ?? N[g % N.length],
          hidden: !!m[g]
        };
      }), r = a.filter((s) => !s.hidden && s.value > 0), c = r.reduce((s, g) => s + g.value, 0) || 1, d = S / 2, b = R / 2, f = Math.max(16, Math.min(S, R) * 0.14), B = Math.max(20, Math.min(S, R) / 2 - f / 2 - 8), w = r.length > 1 ? 0.025 : 0;
      let F = -Math.PI / 2;
      const H = r.map((s) => {
        const g = s.value / c * Math.PI * 2, j = F + w / 2, ye = F + g - w / 2;
        return F += g, { ...s, start: j, end: Math.max(j + 0.01, ye), pct: Math.round(s.value / c * 100) };
      }), $ = o >= 0 ? H.find((s) => s.index === o) : null;
      return /* @__PURE__ */ i("host", { shadowDom: !0, style: { "--z-chart-height": e.height || "" }, children: /* @__PURE__ */ M("div", { class: "base", part: "base", children: [
        /* @__PURE__ */ i(
          "div",
          {
            class: "stage",
            tabindex: "0",
            role: "img",
            "aria-label": ae,
            onkeydown: de,
            onmouseleave: () => A(-1),
            children: /* @__PURE__ */ M("svg", { part: "svg", viewBox: `0 0 ${S} ${R}`, children: [
              H.map((s) => {
                const g = o === s.index;
                return /* @__PURE__ */ i(
                  "path",
                  {
                    class: o === -1 || g ? "donut-slice" : "donut-slice is-dim",
                    d: De(d, b, B, s.start, s.end),
                    stroke: s.color,
                    "stroke-width": g ? f + 4 : f,
                    onmouseenter: () => A(s.index),
                    onclick: () => P(s.index, 0)
                  },
                  s.index
                );
              }),
              /* @__PURE__ */ i("text", { class: "donut-total", x: d, y: b - 6, children: X($ ? $.value : c) }),
              /* @__PURE__ */ i("text", { class: "donut-sub", x: d, y: b + 14, children: $ ? `${$.label} (${$.pct}%)` : ae })
            ] })
          }
        ),
        e.doesShowLegend && /* @__PURE__ */ i("div", { class: "legend", part: "legend", children: a.map((s) => /* @__PURE__ */ M(
          "button",
          {
            type: "button",
            class: "legend-item",
            "aria-pressed": s.hidden ? "false" : "true",
            onclick: () => ce(s.index),
            children: [
              /* @__PURE__ */ i("span", { class: "swatch", style: { background: s.color } }),
              /* @__PURE__ */ i("span", { children: s.label })
            ]
          },
          s.index
        )) })
      ] }) });
    }
    const he = !x && !e.isUnlabeled, re = !x && !!e.doesShowYAxis, E = x ? 4 : re ? 46 : 16, ue = x ? 4 : 16, V = x ? 6 : 16, pe = x ? 6 : he ? 28 : 12, W = Math.max(10, S - E - ue), G = Math.max(10, R - V - pe);
    let _ = 0, U = 0;
    if (p.length > 0)
      if (Q)
        for (let t = 0; t < k; t++) {
          let a = 0, r = 0;
          for (const c of p) {
            const d = c.values[t] ?? 0;
            d >= 0 ? a += d : r += d;
          }
          a > U && (U = a), r < _ && (_ = r);
        }
      else {
        const t = p.flatMap((a) => a.values);
        _ = Math.min(...t), U = Math.max(...t);
      }
    const O = Be(_, U, !x || _ >= 0), ge = O.max - O.min || 1, C = (t) => V + G - (t - O.min) / ge * G, q = C(Math.max(O.min, Math.min(O.max, 0))), K = W / Math.max(1, k), Z = (t) => k === 1 ? E + W / 2 : v === "bar" ? E + K * t + K / 2 : E + t / (k - 1) * W, oe = Math.min(K * 0.72, 64), me = "var(--z-chart-radius, 3)", T = o >= 0 ? Z(o) : 0, fe = T > S * 0.62;
    return /* @__PURE__ */ i("host", { shadowDom: !0, style: { "--z-chart-height": e.height || "" }, children: /* @__PURE__ */ M("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ M(
        "div",
        {
          class: "stage",
          tabindex: x ? void 0 : "0",
          role: "img",
          "aria-label": ae,
          onkeydown: de,
          onmouseleave: () => A(-1),
          children: [
            /* @__PURE__ */ M("svg", { part: "svg", viewBox: `0 0 ${S} ${R}`, preserveAspectRatio: "none", children: [
              !x && (e.doesShowGrid || re) && O.ticks.map((t, a) => {
                const r = C(t);
                return /* @__PURE__ */ M("g", { children: [
                  e.doesShowGrid && /* @__PURE__ */ i(
                    "line",
                    {
                      class: t === 0 && O.min < 0 ? "zero-line" : "grid",
                      x1: E,
                      y1: r,
                      x2: S - ue,
                      y2: r
                    }
                  ),
                  re && /* @__PURE__ */ i("text", { class: "axis-label y-label", x: E - 8, y: r, children: X(t) })
                ] }, `t-${a}`);
              }),
              v === "bar" && Array.from({ length: k }, (t, a) => {
                const r = Z(a), c = o !== -1 && o !== a;
                if (Q) {
                  let f = 0, B = 0;
                  return /* @__PURE__ */ i("g", { children: p.map((w) => {
                    const F = w.values[a] ?? 0, H = F >= 0 ? f : B, $ = H + F;
                    F >= 0 ? f = $ : B = $;
                    const s = C(Math.max(H, $)), g = C(Math.min(H, $)), j = Math.max(0, g - s);
                    return /* @__PURE__ */ i(
                      "rect",
                      {
                        class: c ? "bar is-dim" : "bar",
                        fill: w.color,
                        x: r - oe / 2,
                        y: s,
                        width: oe,
                        height: j,
                        rx: me,
                        onmouseenter: () => A(a),
                        onclick: () => P(a, w.index)
                      },
                      `b-${w.index}-${a}`
                    );
                  }) }, `bg-${a}`);
                }
                const d = Math.max(4, (oe - (p.length - 1) * 3) / Math.max(1, p.length)), b = r - (d * p.length + (p.length - 1) * 3) / 2;
                return /* @__PURE__ */ i("g", { children: p.map((f, B) => {
                  var s;
                  const w = f.values[a] ?? 0, F = C(w), H = Math.min(F, q), $ = Math.max(1, Math.abs(q - F));
                  return /* @__PURE__ */ i(
                    "rect",
                    {
                      class: c ? "bar is-dim" : "bar",
                      fill: ((s = f.colors) == null ? void 0 : s[a]) ?? f.color,
                      x: b + B * (d + 3),
                      y: H,
                      width: d,
                      height: $,
                      rx: me,
                      onmouseenter: () => A(a),
                      onclick: () => P(a, f.index)
                    },
                    `b-${f.index}-${a}`
                  );
                }) }, `bg-${a}`);
              }),
              (v === "line" || v === "area" || x) && p.map((t, a) => {
                const r = t.values.map((b, f) => {
                  let B = b;
                  if (Q && a > 0)
                    for (let w = 0; w < a; w++) B += p[w].values[f] ?? 0;
                  return { x: Z(f), y: C(B) };
                }), c = Le(r, I), d = r.length > 0 ? `${c} L ${r[r.length - 1].x.toFixed(1)} ${q.toFixed(1)} L ${r[0].x.toFixed(1)} ${q.toFixed(1)} Z` : "";
                return /* @__PURE__ */ M("g", { children: [
                  (v === "area" || x) && d && /* @__PURE__ */ i("path", { class: "area", fill: t.color, d }),
                  c && /* @__PURE__ */ i("path", { class: "line", stroke: t.color, d: c }),
                  !x && r.map((b, f) => /* @__PURE__ */ i(
                    "circle",
                    {
                      class: "point",
                      stroke: t.color,
                      cx: b.x,
                      cy: b.y,
                      r: o === f ? 4.5 : 3
                    },
                    `p-${t.index}-${f}`
                  ))
                ] }, `s-${t.index}`);
              }),
              !x && o >= 0 && v !== "bar" && /* @__PURE__ */ i("line", { class: "crosshair", x1: T, y1: V, x2: T, y2: V + G }),
              L.map((t, a) => {
                const r = Z(a), c = k === 1 ? W : v === "bar" ? K : W / (k - 1);
                return /* @__PURE__ */ M("g", { children: [
                  !x && /* @__PURE__ */ i(
                    "rect",
                    {
                      class: "hit",
                      x: Math.max(E, r - c / 2),
                      y: V,
                      width: c,
                      height: G,
                      onmouseenter: () => A(a),
                      onclick: () => {
                        var d;
                        return P(a, ((d = p[0]) == null ? void 0 : d.index) ?? 0);
                      }
                    }
                  ),
                  he && /* @__PURE__ */ i("text", { class: "axis-label x-label", x: r, y: R - 8, children: t })
                ] }, `hit-${a}`);
              })
            ] }),
            !x && o >= 0 && p.length > 0 && /* @__PURE__ */ M(
              "div",
              {
                class: "tooltip",
                part: "tooltip",
                style: {
                  left: fe ? "auto" : `${Math.min(S - 140, Math.max(8, T + 12))}px`,
                  right: fe ? `${Math.max(8, S - T + 12)}px` : "auto"
                },
                children: [
                  /* @__PURE__ */ i("div", { class: "tooltip-title", children: L[o] }),
                  p.map((t) => /* @__PURE__ */ M("div", { class: "tooltip-row", children: [
                    /* @__PURE__ */ M("span", { class: "tooltip-name", children: [
                      /* @__PURE__ */ i("span", { class: "swatch", style: { background: t.color } }),
                      t.name
                    ] }),
                    /* @__PURE__ */ i("span", { class: "tooltip-val", children: X(t.values[o] ?? 0) })
                  ] }, t.index))
                ]
              }
            )
          ]
        }
      ),
      e.doesShowLegend && D.length > 1 && /* @__PURE__ */ i("div", { class: "legend", part: "legend", children: D.map((t, a) => /* @__PURE__ */ M(
        "button",
        {
          type: "button",
          class: "legend-item",
          "aria-pressed": m[a] ? "false" : "true",
          onclick: () => ce(a),
          children: [
            /* @__PURE__ */ i("span", { class: "swatch", style: { background: t.color } }),
            /* @__PURE__ */ i("span", { children: t.name })
          ]
        },
        a
      )) })
    ] }) });
  },
  {
    props: {
      data: { type: ie() },
      series: { type: ie() },
      labels: { type: ie() },
      type: { type: se("bar", "line", "area", "donut", "sparkline"), reflect: !0, value: () => "bar" },
      curve: { type: se("linear", "smooth", "step"), reflect: !0, value: () => "linear" },
      tone: { type: se("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      height: { type: String, reflect: !0 },
      doesShowGrid: { type: Boolean, reflect: !0 },
      doesShowYAxis: { type: Boolean, reflect: !0 },
      doesShowLegend: { type: Boolean, reflect: !0 },
      isStacked: { type: Boolean, reflect: !0 },
      isUnlabeled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      formatValue: { type: Se() },
      pointclick: ve({ bubbles: !0, composed: !0 }),
      pointhover: ve({ bubbles: !0, composed: !0 })
    },
    styles: He
  }
);
$e("z-chart", Re);
export {
  Re as ZChart
};
