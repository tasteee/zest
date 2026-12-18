import { c as J, a as K, e as P, u as Q, f as S, k as R, o as v, j as p } from "../chunks/define-element-Cn3i3xWi.js";
import { i as X } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as Y, u as _, d as ee } from "../chunks/form-control-DBapV-w-.js";
import { s as te, d as re, a as ae } from "../chunks/accessible-Db6mPmsR.js";
import { u as ne, e as se } from "../chunks/field-link-O-QCzj4e.js";
import { u as ie, r as L } from "../chunks/group-context-W2CmkHqc.js";
import { u as oe } from "../chunks/locale-DQ_PhFLX.js";
import { u as le } from "../chunks/use-prop-BQfR5v1d.js";
import { u as ue } from "../chunks/hooks-Bi6WwU8Q.js";
import { h as ce } from "../chunks/slot-BEZITgh8.js";
import { l as pe, t as me } from "../chunks/prop-types-CXduLMJE.js";
const de = J`
	:host {
		display: block;
		width: 100%;
		--tone: var(--accent-primary);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-disabled]) {
		opacity: 0.5;
		pointer-events: none;
	}


	.track-row {
display: flex;
align-items: center;
gap: var(--space-2-5);
width: 100%;
min-width: 0;
}

.value {
flex-shrink: 0;
display: inline-flex;
align-items: center;
gap: var(--space-1-5);
font-size: var(--font-size-xs);
font-weight: var(--font-weight-semibold);
font-variant-numeric: tabular-nums;
padding: var(--space-0-5) var(--space-2);
border-radius: var(--radius-full);
background: color-mix(in oklch, var(--tone) 12%, transparent);
line-height: var(--line-height-snug);
white-space: nowrap;
}
.value[hidden] {
display: none;
}
	.value .left {
		color: var(--left-accent, var(--tone));
	}
	.value .right {
		color: var(--right-accent, var(--tone));
	}
	.value .dash {
		color: var(--text-secondary);
		font-weight: var(--font-weight-regular);
	}

	.rail {
		position: relative;
		display: flex;
		align-items: center;
		height: var(--z-range-thumb-size, 1rem);
		flex: 1 1 auto;
min-width: 0;
	}

	/* Layered track segments, all non-interactive. */
	.track,
	.cap,
	.fill {
		position: absolute;
		height: var(--z-range-track-height, 4px);
		border-radius: var(--radius-full);
		pointer-events: none;
	}
	/* reachable but unselected */
	.track {
		left: 0;
		right: 0;
		background: var(--z-range-track-bg, var(--border-default));
		z-index: 1;
	}
	/* off-limits ends, clearly distinct from both rail and active range */
	.cap {
		background: color-mix(in oklch, var(--text-secondary) 32%, transparent);
		z-index: 2;
	}
	/* active range between the handles */
	.fill {
		background: var(--tone);
		z-index: 3;
	}

	/* Two inputs share the track; only the thumbs take pointer events so either
	   handle can be grabbed independently. */
	input {
		position: absolute;
		left: 0;
		right: 0;
		width: 100%;
		height: var(--z-range-thumb-size, 1rem);
		margin: 0;
		appearance: none;
		background: transparent;
		pointer-events: none;
	}
	input.left {
		z-index: 4;
	}
	input.right {
		z-index: 5;
	}
	input:focus-visible,
	input:active {
		z-index: 6;
	}

	input::-webkit-slider-runnable-track {
		height: var(--z-range-track-height, 4px);
		background: transparent;
	}
	input::-moz-range-track {
		height: var(--z-range-track-height, 4px);
		background: transparent;
	}
	input::-moz-range-progress {
		background: transparent;
	}

	input::-webkit-slider-thumb {
		pointer-events: auto;
		appearance: none;
		width: var(--z-range-thumb-size, 1rem);
		height: var(--z-range-thumb-size, 1rem);
		margin-top: calc((var(--z-range-track-height, 4px) - var(--z-range-thumb-size, 1rem)) / 2);
		border-radius: var(--radius-full);
		border: 2px solid var(--surface-page);
		cursor: pointer;
		transition: transform var(--motion-instant) var(--ease-enter);
	}
	input::-moz-range-thumb {
		pointer-events: auto;
		width: var(--z-range-thumb-size, 1rem);
		height: var(--z-range-thumb-size, 1rem);
		border-radius: var(--radius-full);
		border: 2px solid var(--surface-page);
		cursor: pointer;
	}
	input:active::-webkit-slider-thumb {
		transform: scale(1.15);
	}

	input.left::-webkit-slider-thumb {
		background: var(--left-accent, var(--tone));
	}
	input.left::-moz-range-thumb {
		background: var(--left-accent, var(--tone));
	}
	input.right::-webkit-slider-thumb {
		background: var(--right-accent, var(--tone));
	}
	input.right::-moz-range-thumb {
		background: var(--right-accent, var(--tone));
	}

	input:focus-visible::-webkit-slider-thumb {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
	input:focus-visible::-moz-range-thumb {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
`, m = (e, t) => {
  if (e == null || e === "") return t;
  const a = Number(e);
  return Number.isFinite(a) ? a : t;
}, g = (e, t, a) => Math.min(Math.max(e, t), a), ve = (e) => e === "secondary" ? "var(--accent-secondary)" : e === "tertiary" ? "var(--accent-tertiary)" : e === "success" ? "var(--status-success)" : e === "warning" ? "var(--status-warning)" : e === "danger" ? "var(--status-danger)" : "var(--text-primary)", I = (e, t, a) => {
  const l = g(m(e == null ? void 0 : e.min, t.min), t.min, t.max), s = g(m(e == null ? void 0 : e.max, t.max), t.min, t.max), r = m(e == null ? void 0 : e.step, t.step) || t.step, o = ve(e == null ? void 0 : e.tone), i = (e == null ? void 0 : e.label) || a;
  return { min: l, max: s, step: r, tone: o, label: i };
}, ge = (e, t, a) => {
  const l = m(e.min, 0), s = m(e.max, 100), r = m(e.step, 1) || 1, o = { min: l, max: s, step: r }, i = Array.isArray(e.handles) ? e.handles : [], u = I(i[0], o, t), d = I(i[1], o, a);
  return { domainMin: l, domainMax: s, lower: u, upper: d };
}, he = (e, t) => {
  const a = Array.isArray(e) ? e : [], l = m(a[0], t.lower.min), s = m(a[1], t.upper.max), r = Math.min(l, s), o = Math.max(l, s), i = g(o, t.upper.min, t.upper.max), u = g(r, t.lower.min, t.lower.max);
  return [u >= i ? Math.max(t.lower.min, i - t.lower.step) : u, i];
}, be = (e, t) => Array.isArray(e) && e.length === 2 ? Number(e[0]) === t[0] && Number(e[1]) === t[1] : !1, fe = (e, t, a) => {
  const l = t === "lower", s = g(e[0], a.lower.min, a.lower.max), r = g(e[1], a.upper.min, a.upper.max);
  return s >= r ? l ? [Math.max(r - a.lower.step, a.lower.min), r] : [s, Math.min(s + a.upper.step, a.upper.max)] : [s, r];
}, B = K(
  (e) => {
    const t = Q(), a = oe(), [l, s] = le("value"), r = ge(e, a("lowerValue"), a("upperValue")), o = he(l, r), i = o[0], u = o[1], d = S(null), k = S(), M = S(), [H, U] = ue(!1), F = () => {
      const n = ce(M.current);
      U((c) => c === n ? c : n);
    };
    R(F, []), d.current === null && (d.current = o), R(() => {
      be(l, o) || s(o);
    }, [i, u]);
    const $ = () => {
      const n = new FormData(), c = t.current.getAttribute("name") ?? "";
      return n.append(c, String(i)), n.append(c, String(u)), n;
    }, j = (n) => {
      if (!(n instanceof FormData)) return;
      const w = t.current.getAttribute("name") ?? "", b = n.getAll(w).map(Number);
      s([b[0], b[1]]);
    }, V = ie(), h = _({
      value: $(),
      isDisabled: L(e.isDisabled, V),
      control: k,
      onReset: () => s(d.current),
      onRestore: j
    }), z = L(e.isDisabled, V, h.isFormDisabled), { accessibleName: O, descriptionText: C, errorText: D } = ne({
      isDisabled: z,
      isInvalid: h.isInvalid,
      isUserInvalid: h.isUserInvalid,
      validationMessage: h.validationMessage
    }), T = r.domainMax - r.domainMin || 1, f = (n) => (n - r.domainMin) / T * 100, q = f(r.lower.min), E = 100 - f(r.upper.max), W = f(i), G = f(u), x = (n, c, w) => {
      const b = Number(n.value), N = c === "lower", y = fe(N ? [b, u] : [i, b], c, r), Z = N ? y[0] : y[1];
      n.value = String(Z), s(y);
      const A = { value: y };
      w === "input" && e.input(A), w === "change" && e.change(A);
    };
    return /* @__PURE__ */ v(
      "host",
      {
        shadowDom: { delegatesFocus: !0 },
        style: { "--left-accent": r.lower.tone, "--right-accent": r.upper.tone },
        children: [
          /* @__PURE__ */ v(
            "div",
            {
              class: "track-row",
              part: "base",
              role: "group",
              "aria-label": O,
              "aria-describedby": re(C, D),
              "aria-invalid": h.isUserInvalid ? "true" : void 0,
              children: [
                /* @__PURE__ */ v("div", { class: "rail", part: "rail", children: [
                  /* @__PURE__ */ p("div", { class: "track", part: "track" }),
                  /* @__PURE__ */ p("div", { class: "cap", style: { left: "0", width: `${q}%` } }),
                  /* @__PURE__ */ p("div", { class: "cap", style: { right: "0", width: `${E}%` } }),
                  /* @__PURE__ */ p("div", { class: "fill", part: "bar", style: { left: `${W}%`, right: `${100 - G}%` } }),
                  /* @__PURE__ */ p(
                    "input",
                    {
                      ref: k,
                      class: "left",
                      part: "control",
                      type: "range",
                      min: r.domainMin,
                      max: r.domainMax,
                      step: r.lower.step,
                      value: i,
                      disabled: z,
                      "aria-label": r.lower.label,
                      oninput: (n) => x(n.target, "lower", "input"),
                      onchange: (n) => x(n.target, "lower", "change")
                    }
                  ),
                  /* @__PURE__ */ p(
                    "input",
                    {
                      class: "right",
                      part: "control",
                      type: "range",
                      min: r.domainMin,
                      max: r.domainMax,
                      step: r.upper.step,
                      value: u,
                      disabled: z,
                      "aria-label": r.upper.label,
                      oninput: (n) => x(n.target, "upper", "input"),
                      onchange: (n) => x(n.target, "upper", "change")
                    }
                  )
                ] }),
                /* @__PURE__ */ p("span", { class: "value", part: "value", hidden: !(e.doesShowValue || H), children: /* @__PURE__ */ v("slot", { ref: M, name: "value", onslotchange: F, children: [
                  /* @__PURE__ */ v("span", { class: "left", children: [
                    e.valuePrefix,
                    i,
                    e.valueSuffix
                  ] }),
                  /* @__PURE__ */ p("span", { class: "dash", children: "–" }),
                  /* @__PURE__ */ v("span", { class: "right", children: [
                    e.valuePrefix,
                    u,
                    e.valueSuffix
                  ] })
                ] }) })
              ]
            }
          ),
          ae(C, D)
        ]
      }
    );
  },
  {
    props: {
      ...Y,
      min: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      step: { type: Number, reflect: !0 },
      value: { type: me() },
      handles: { type: pe() },
      name: { type: String, reflect: !0 },
      doesShowValue: { type: Boolean, reflect: !0 },
      valuePrefix: String,
      valueSuffix: String,
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: P({ bubbles: !0, composed: !0 }),
      change: P({ bubbles: !0, composed: !0 })
    },
    styles: [de, X, te],
    form: !0
  }
);
se(B);
ee("z-range", B);
export {
  B as ZRange
};
