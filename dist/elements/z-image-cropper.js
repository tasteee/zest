// @ts-self-types="./z-image-cropper.d.ts"
import { c as Vt, a as Yt, e as K, u as _t, f as I, k as Y, j as l, o as T, d as Wt } from "../chunks/define-element-Cn3i3xWi.js";
import { i as Nt } from "../chunks/interaction-styles-DuizKgDH.js";
import { s as jt } from "../chunks/accessible-Db6mPmsR.js";
import { u as Ft } from "../chunks/use-prop-BQfR5v1d.js";
import { u as Z } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as it } from "../chunks/prop-types-CXduLMJE.js";
import { u as Xt } from "../chunks/locale-DQ_PhFLX.js";
import "./z-slider.js";
const Kt = Vt`
	:host {
		display: block;
		width: 100%;
		min-width: 0;
		--frame-color: color-mix(in oklch, var(--text-strong) 90%, transparent);
		--grid-color: color-mix(in oklch, var(--text-strong) 35%, transparent);
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		width: 100%;
		min-width: 0;
	}

	.stage {
		position: relative;
		height: var(--z-image-cropper-height, 20rem);
		overflow: hidden;
		border: var(--control-border-width) solid var(--z-image-cropper-border-color, var(--border-default));
		border-radius: var(--z-image-cropper-radius, var(--radius-lg));
		background: var(--z-image-cropper-bg, var(--surface-subtle));
		cursor: grab;
		touch-action: none;
		user-select: none;
		-webkit-user-select: none;
		outline: none;
	}

	.stage:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.stage.is-dragging {
		cursor: grabbing;
	}

	.stage.is-disabled {
		cursor: default;
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	.stage.is-empty {
		cursor: default;
	}

	img {
		position: absolute;
		top: 0;
		left: 0;
		max-width: none;
		transform-origin: 0 0;
		will-change: transform;
		pointer-events: none;
		opacity: 0;
		transition: opacity var(--motion-slow) var(--ease-enter);
	}

	img.is-ready {
		opacity: 1;
	}

	.overlay {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	.veil {
		fill: var(--surface-scrim);
		fill-rule: evenodd;
	}

	.frame-line {
		fill: none;
		stroke: var(--frame-color);
		stroke-width: 1;
	}

	.corner {
		fill: none;
		stroke: var(--frame-color);
		stroke-width: 2.5;
		stroke-linecap: round;
	}

	.grid {
		stroke: var(--grid-color);
		stroke-width: 1;
		opacity: 0;
		transition: opacity var(--motion-fast) var(--ease-enter);
	}

	.stage.is-dragging .grid,
	.stage.is-zooming .grid {
		opacity: 1;
	}

	.placeholder {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--text-tertiary);
	}

	.placeholder svg {
		width: 1.75rem;
		height: 1.75rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.controls {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		margin-top: var(--space-3);
	}

	.controls[hidden] {
		display: none;
	}

	.controls z-slider {
		flex: 1 1 auto;
	}

	.zoom-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--control-height-sm);
		height: var(--control-height-sm);
		padding: 0;
		border: none;
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}

	.zoom-button:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-primary);
	}

	.zoom-button:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.zoom-button:disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	.zoom-button svg {
		width: 1rem;
		height: 1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
	}
`, st = 24, Ut = 10, Gt = 50, U = 0.1, Qt = 220, A = (o, e, s) => Math.min(s, Math.max(e, o)), qt = (o) => {
  if (!o) return 1;
  const e = o.replace(":", "/").split("/"), s = Number(e[0]), a = e.length > 1 ? Number(e[1]) : 1;
  return s > 0 && a > 0 ? s / a : 1;
}, Jt = (o, e) => {
  const s = Math.max(0, o.width - st * 2), a = Math.max(0, o.height - st * 2);
  return s / Math.max(a, 1) > e ? { width: a * e, height: a } : { width: s, height: s / e };
}, Et = (o, e) => e.width > 0 && e.height > 0 ? Math.max(o.width / e.width, o.height / e.height) : 1, at = (o, e, s, a) => {
  const d = e.width / 2 / a, c = e.height / 2 / a, m = A(o.x, d, Math.max(d, s.width - d)), y = A(o.y, c, Math.max(c, s.height - c));
  return { x: m, y };
}, ct = (o) => ({ x: Math.round(o.x), y: Math.round(o.y), width: Math.round(o.width), height: Math.round(o.height) }), ht = (o, e) => Math.hypot(o.x - e.x, o.y - e.y), te = (o, e) => ({ x: (o.x + e.x) / 2, y: (o.y + e.y) / 2 }), ee = (o, e, s) => {
  const a = (o.width - e.width) / 2, d = (o.height - e.height) / 2, c = `M0 0H${o.width}V${o.height}H0Z`;
  if (!s) return `${c}M${a} ${d}h${e.width}v${e.height}h${-e.width}Z`;
  const m = e.width / 2, y = e.height / 2, B = d + y, _ = `M${a} ${B}a${m} ${y} 0 1 0 ${e.width} 0a${m} ${y} 0 1 0 ${-e.width} 0Z`;
  return `${c}${_}`;
}, oe = (o, e) => {
  const s = Math.min(16, e.width / 4, e.height / 4), a = (o.width - e.width) / 2, d = (o.height - e.height) / 2, c = a + e.width, m = d + e.height;
  return [
    `M${a} ${d + s}V${d}H${a + s}`,
    `M${c - s} ${d}H${c}V${d + s}`,
    `M${c} ${m - s}V${m}H${c - s}`,
    `M${a + s} ${m}H${a}V${m - s}`
  ];
}, ne = (o, e) => {
  const s = (o.width - e.width) / 2, a = (o.height - e.height) / 2, d = e.width / 3, c = e.height / 3, m = `M${s + d} ${a}v${e.height}M${s + d * 2} ${a}v${e.height}`, y = `M${s} ${a + c}h${e.width}M${s} ${a + c * 2}h${e.width}`;
  return `${m}${y}`;
}, re = () => /* @__PURE__ */ T("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
  /* @__PURE__ */ l("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2.5" }),
  /* @__PURE__ */ l("circle", { cx: "9", cy: "10", r: "1.75" }),
  /* @__PURE__ */ l("path", { d: "M21 16l-5-5-9 9" })
] }), ie = () => /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ l("path", { d: "M6 12h12" }) }), se = () => /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ l("path", { d: "M6 12h12M12 6v12" }) }), ae = Yt(
  (o) => {
    const e = Xt(), s = _t(), a = I(), d = I(), c = I(/* @__PURE__ */ new Map()), m = I(null), y = I(null), B = I(!1), [_, G] = Ft("zoom"), [g, lt] = Z({ width: 0, height: 0 }), [f, Q] = Z({ width: 0, height: 0 }), [dt, q] = Z({ x: 0, y: 0 }), [ut, J] = Z(!1), [gt, E] = Z(!1), [mt, wt] = Z(""), D = Math.max(1, o.maxZoom ?? 3), w = A(_ ?? 1, 1, D), W = qt(o.aspect), O = o.shape === "circle", M = !!o.isDisabled, z = f.width > 0 && f.height > 0, p = Jt(g, W), L = Et(p, f), b = L * w, u = at(dt, p, f, b), N = (t, n) => {
      const r = p.width / n, i = p.height / n;
      return { x: t.x - r / 2, y: t.y - i / 2, width: r, height: i };
    }, tt = (t, n) => ({ ...ct(N(t, L * n)), zoom: n }), pt = (t, n) => {
      const r = Math.round(t.x / Math.max(f.width, 1) * 100), i = Math.round(t.y / Math.max(f.height, 1) * 100);
      return e("cropPosition", { x: r, y: i, zoom: n.toFixed(1) });
    }, R = (t, n) => {
      const r = A(n, 1, D), i = L * r, h = at(t, p, f, i);
      return q(h), G(r), o.input(tt(h, r)), { center: h, zoom: r };
    }, S = (t) => {
      o.change(tt(t.center, t.zoom));
    }, C = (t, n) => {
      const r = A(t, 1, D), i = n.x - g.width / 2, h = n.y - g.height / 2, P = u.x + i / b, v = u.y + h / b, k = L * r, H = { x: P - i / k, y: v - h / k };
      return R(H, r);
    }, j = () => ({ x: g.width / 2, y: g.height / 2 }), et = (t, n) => {
      var i;
      const r = (i = a.current) == null ? void 0 : i.getBoundingClientRect();
      return r ? { x: t - r.left, y: n - r.top } : { x: 0, y: 0 };
    }, ft = () => {
      const t = { x: f.width / 2, y: f.height / 2 }, n = R(t, 1);
      S(n);
    };
    Y(() => {
      const t = a.current;
      if (!t || !(typeof ResizeObserver < "u")) return;
      const r = new ResizeObserver((i) => {
        const h = i[0].contentRect;
        lt({ width: h.width, height: h.height });
      });
      return r.observe(t), () => r.disconnect();
    }, []), Y(() => {
      Q({ width: 0, height: 0 });
      const t = !B.current;
      B.current = !0, !t && G(1);
    }, [o.src]);
    const xt = () => {
      const t = d.current;
      if (!t) return;
      const n = { width: t.naturalWidth, height: t.naturalHeight };
      Q(n), q({ x: n.width / 2, y: n.height / 2 }), o.load({ width: n.width, height: n.height });
    }, yt = (t) => {
      if (!(z && !M)) return;
      const r = a.current;
      if (r == null || r.setPointerCapture(t.pointerId), c.current.set(t.pointerId, { x: t.clientX, y: t.clientY }), c.current.size === 2) {
        const h = [...c.current.values()];
        m.current = { distance: ht(h[0], h[1]), zoom: w };
      }
      J(!0);
    }, bt = (t) => {
      const n = c.current.get(t.pointerId);
      if (!n) return;
      const r = { x: t.clientX, y: t.clientY };
      if (c.current.set(t.pointerId, r), c.current.size >= 2 && m.current !== null) {
        const v = [...c.current.values()], H = ht(v[0], v[1]) / Math.max(1, m.current.distance), x = te(v[0], v[1]), $ = m.current.zoom * H;
        C($, et(x.x, x.y));
        return;
      }
      const h = r.x - n.x, P = r.y - n.y;
      R({ x: u.x - h / b, y: u.y - P / b }, w);
    }, ot = (t) => {
      !c.current.delete(t.pointerId) || (c.current.size < 2 && (m.current = null), !(c.current.size === 0)) || (J(!1), S({ center: u, zoom: w }));
    }, nt = (t) => {
      if (!(z && !M)) return;
      t.preventDefault();
      const r = Math.exp(-t.deltaY * 2e-3), i = C(w * r, et(t.clientX, t.clientY));
      E(!0), y.current && clearTimeout(y.current), y.current = setTimeout(() => {
        E(!1), S(i);
      }, Qt);
    };
    Y(() => {
      const t = a.current;
      if (t)
        return t.addEventListener("wheel", nt, { passive: !1 }), () => t.removeEventListener("wheel", nt);
    });
    const vt = (t) => {
      const n = (t.shiftKey ? Gt : Ut) / b;
      return t.key === "ArrowLeft" ? { center: { x: u.x - n, y: u.y }, zoom: w } : t.key === "ArrowRight" ? { center: { x: u.x + n, y: u.y }, zoom: w } : t.key === "ArrowUp" ? { center: { x: u.x, y: u.y - n }, zoom: w } : t.key === "ArrowDown" ? { center: { x: u.x, y: u.y + n }, zoom: w } : t.key === "+" || t.key === "=" ? { center: u, zoom: w + U } : t.key === "-" || t.key === "_" ? { center: u, zoom: w - U } : t.key === "0" ? { center: { x: f.width / 2, y: f.height / 2 }, zoom: 1 } : null;
    }, $t = (t) => {
      if (!(z && !M)) return;
      const r = vt(t);
      if (!(r !== null)) return;
      t.preventDefault();
      const h = R(r.center, r.zoom);
      S(h), wt(pt(h.center, h.zoom));
    }, zt = (t) => {
      t.stopPropagation(), C(t.detail.value, j());
    }, Mt = (t) => {
      t.stopPropagation();
      const n = C(t.detail.value, j());
      S(n);
    }, rt = (t) => {
      const n = C(w + t * U * 2, j());
      S(n);
    }, F = (t) => {
      const n = d.current;
      if (!(!!n && z)) return null;
      const i = N(u, b), h = typeof (t == null ? void 0 : t.width) == "number", P = typeof (t == null ? void 0 : t.height) == "number", v = P ? (t == null ? void 0 : t.height) * W : i.width, k = Math.round(h ? t == null ? void 0 : t.width : v), H = Math.round(P ? t == null ? void 0 : t.height : k / W), x = document.createElement("canvas");
      x.width = Math.max(1, k), x.height = Math.max(1, H);
      const $ = x.getContext("2d");
      return $ ? ($.imageSmoothingQuality = "high", O && ($.beginPath(), $.ellipse(x.width / 2, x.height / 2, x.width / 2, x.height / 2, 0, 0, Math.PI * 2), $.clip()), $.drawImage(n, i.x, i.y, i.width, i.height, 0, 0, x.width, x.height), x) : null;
    };
    Y(() => {
      const t = {
        getCrop: () => z ? ct(N(u, b)) : null,
        toCanvas: (n) => F(n),
        toBlob: (n = "image/png", r) => {
          const i = F();
          return i ? new Promise((h) => i.toBlob(h, n, r)) : Promise.resolve(null);
        },
        toDataURL: (n = "image/png", r) => {
          const i = F();
          return i ? i.toDataURL(n, r) : null;
        },
        reset: () => ft()
      };
      Object.assign(s.current, t);
    });
    const St = g.width / 2 - u.x * b, Pt = g.height / 2 - u.y * b, kt = {
      width: `${f.width}px`,
      height: `${f.height}px`,
      transform: `translate(${St}px, ${Pt}px) scale(${b})`
    }, It = z ? "is-ready" : "", V = !!o.src, Zt = g.width > 0 && g.height > 0 && V, Dt = ee(g, p, O), Ct = (g.width - p.width) / 2, Ht = (g.height - p.height) / 2, Tt = O ? [] : oe(g, p), At = ne(g, p), Bt = o.alt ? `${e("cropImage")}: ${o.alt}` : e("cropImage"), Ot = w <= 1, Lt = w >= D, X = M || !z, Rt = ["stage"].concat(ut ? ["is-dragging"] : []).concat(gt ? ["is-zooming"] : []).concat(M ? ["is-disabled"] : []).concat(V ? [] : ["is-empty"]).join(" ");
    return /* @__PURE__ */ l("host", { shadowDom: !0, children: /* @__PURE__ */ T("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ T(
        "div",
        {
          ref: a,
          class: Rt,
          part: "stage",
          role: "group",
          "aria-label": Bt,
          "aria-roledescription": e("cropImage"),
          tabindex: M ? "-1" : "0",
          onpointerdown: yt,
          onpointermove: bt,
          onpointerup: ot,
          onpointercancel: ot,
          onkeydown: $t,
          children: [
            V && /* @__PURE__ */ l(
              "img",
              {
                ref: d,
                class: It,
                crossorigin: o.crossOrigin,
                src: o.src,
                alt: "",
                draggable: !1,
                style: kt,
                onload: xt
              }
            ),
            !V && /* @__PURE__ */ l("div", { class: "placeholder", children: /* @__PURE__ */ l(re, {}) }),
            Zt && /* @__PURE__ */ T("svg", { class: "overlay", viewBox: `0 0 ${g.width} ${g.height}`, "aria-hidden": "true", children: [
              /* @__PURE__ */ l("path", { class: "veil", d: Dt }),
              /* @__PURE__ */ l("path", { class: "grid", d: At }),
              O ? /* @__PURE__ */ l(
                "ellipse",
                {
                  class: "frame-line",
                  cx: g.width / 2,
                  cy: g.height / 2,
                  rx: p.width / 2,
                  ry: p.height / 2
                }
              ) : /* @__PURE__ */ l("rect", { class: "frame-line", x: Ct, y: Ht, width: p.width, height: p.height }),
              Tt.map((t) => /* @__PURE__ */ l("path", { class: "corner", d: t }))
            ] }),
            /* @__PURE__ */ l("span", { class: "sr-only", "aria-live": "polite", children: mt })
          ]
        }
      ),
      /* @__PURE__ */ T("div", { class: "controls", part: "controls", hidden: !!o.isZoomHidden, children: [
        /* @__PURE__ */ l(
          "button",
          {
            class: "zoom-button",
            type: "button",
            "aria-label": e("zoomOut"),
            disabled: X || Ot,
            onclick: () => rt(-1),
            children: /* @__PURE__ */ l(ie, {})
          }
        ),
        /* @__PURE__ */ l(
          "z-slider",
          {
            "aria-label": e("zoom"),
            min: 1,
            max: D,
            step: 0.01,
            value: w,
            isDisabled: X,
            oninput: zt,
            onchange: Mt
          }
        ),
        /* @__PURE__ */ l(
          "button",
          {
            class: "zoom-button",
            type: "button",
            "aria-label": e("zoomIn"),
            disabled: X || Lt,
            onclick: () => rt(1),
            children: /* @__PURE__ */ l(se, {})
          }
        )
      ] })
    ] }) });
  },
  {
    props: {
      src: String,
      alt: String,
      aspect: String,
      zoom: { type: Number, reflect: !0 },
      maxZoom: { type: Number, reflect: !0 },
      shape: { type: it("rect", "circle"), reflect: !0 },
      crossOrigin: { type: it("anonymous", "use-credentials"), reflect: !0 },
      isZoomHidden: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      load: K({ bubbles: !0, composed: !0 }),
      // Written out, not CropDetailT, so the generated JSX types can
      // carry it: they only keep shapes a consumer could write.
      input: K({ bubbles: !0, composed: !0 }),
      change: K({ bubbles: !0, composed: !0 })
    },
    styles: [Kt, Nt, jt]
  }
);
Wt("z-image-cropper", ae);
export {
  ae as ZImageCropper
};
