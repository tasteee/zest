// @ts-self-types="./z-range.d.ts"
import { c as q, a as E, e as V, u as W, f as N, k as G, o as v, j as c } from "../chunks/define-element-Cn3i3xWi.js";
import { i as Z } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as J, u as K, d as Q } from "../chunks/form-control-DBapV-w-.js";
import { s as X, d as Y, a as _ } from "../chunks/accessible-Db6mPmsR.js";
import { u as ee, e as te } from "../chunks/field-link-O-QCzj4e.js";
import { u as re, r as A } from "../chunks/group-context-W2CmkHqc.js";
import { u as ae } from "../chunks/locale-DQ_PhFLX.js";
import { u as ne } from "../chunks/use-prop-BQfR5v1d.js";
import { l as se, t as ie } from "../chunks/prop-types-CXduLMJE.js";
const oe = q`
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


	/* Value pill row when does-show-value is set; visible labels belong to z-field. */
	.value-row {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		margin-bottom: var(--space-1-5);
	}

	.value {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		/* margin-left keeps the value flush-right even when there's no label. */
		margin-inline-start: auto;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		font-variant-numeric: tabular-nums;
		background: color-mix(in oklch, var(--text-secondary) 12%, transparent);
		padding: var(--space-0-5) var(--space-2);
		border-radius: var(--radius-full);
		line-height: var(--line-height-snug);
		white-space: nowrap;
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
		width: 100%;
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
`, p = (e, t) => {
  if (e == null || e === "") return t;
  const a = Number(e);
  return Number.isFinite(a) ? a : t;
}, b = (e, t, a) => Math.min(Math.max(e, t), a), le = (e) => e === "secondary" ? "var(--accent-secondary)" : e === "tertiary" ? "var(--accent-tertiary)" : e === "success" ? "var(--status-success)" : e === "warning" ? "var(--status-warning)" : e === "danger" ? "var(--status-danger)" : "var(--text-primary)", P = (e, t, a) => {
  const l = b(p(e == null ? void 0 : e.min, t.min), t.min, t.max), s = b(p(e == null ? void 0 : e.max, t.max), t.min, t.max), r = p(e == null ? void 0 : e.step, t.step) || t.step, o = le(e == null ? void 0 : e.tone), i = (e == null ? void 0 : e.label) || a;
  return { min: l, max: s, step: r, tone: o, label: i };
}, ue = (e, t, a) => {
  const l = p(e.min, 0), s = p(e.max, 100), r = p(e.step, 1) || 1, o = { min: l, max: s, step: r }, i = Array.isArray(e.handles) ? e.handles : [], u = P(i[0], o, t), m = P(i[1], o, a);
  return { domainMin: l, domainMax: s, lower: u, upper: m };
}, ce = (e, t) => {
  const a = Array.isArray(e) ? e : [], l = p(a[0], t.lower.min), s = p(a[1], t.upper.max), r = Math.min(l, s), o = Math.max(l, s), i = b(o, t.upper.min, t.upper.max), u = b(r, t.lower.min, t.lower.max);
  return [u >= i ? Math.max(t.lower.min, i - t.lower.step) : u, i];
}, pe = (e, t) => Array.isArray(e) && e.length === 2 ? Number(e[0]) === t[0] && Number(e[1]) === t[1] : !1, me = (e, t, a) => {
  const l = t === "lower", s = b(e[0], a.lower.min, a.lower.max), r = b(e[1], a.upper.min, a.upper.max);
  return s >= r ? l ? [Math.max(r - a.lower.step, a.lower.min), r] : [s, Math.min(s + a.upper.step, a.upper.max)] : [s, r];
}, L = E(
  (e) => {
    const t = W(), a = ae(), [l, s] = ne("value"), r = ue(e, a("lowerValue"), a("upperValue")), o = ce(l, r), i = o[0], u = o[1], m = N(null), z = N();
    m.current === null && (m.current = o), G(() => {
      pe(l, o) || s(o);
    }, [i, u]);
    const R = () => {
      const n = new FormData(), d = t.current.getAttribute("name") ?? "";
      return n.append(d, String(i)), n.append(d, String(u)), n;
    }, I = (n) => {
      if (!(n instanceof FormData)) return;
      const x = t.current.getAttribute("name") ?? "", h = n.getAll(x).map(Number);
      s([h[0], h[1]]);
    }, M = re(), g = K({
      value: R(),
      isDisabled: A(e.isDisabled, M),
      control: z,
      onReset: () => s(m.current),
      onRestore: I
    }), k = A(e.isDisabled, M, g.isFormDisabled), { accessibleName: j, descriptionText: F, errorText: S } = ee({
      isDisabled: k,
      isInvalid: g.isInvalid,
      isUserInvalid: g.isUserInvalid,
      validationMessage: g.validationMessage
    }), B = r.domainMax - r.domainMin || 1, f = (n) => (n - r.domainMin) / B * 100, H = f(r.lower.min), U = 100 - f(r.upper.max), $ = f(i), O = f(u), w = (n, d, x) => {
      const h = Number(n.value), C = d === "lower", y = me(C ? [h, u] : [i, h], d, r), T = C ? y[0] : y[1];
      n.value = String(T), s(y);
      const D = { value: y };
      x === "input" && e.input(D), x === "change" && e.change(D);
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
              part: "base",
              role: "group",
              "aria-label": j,
              "aria-describedby": Y(F, S),
              "aria-invalid": g.isUserInvalid ? "true" : void 0,
              children: [
                e.doesShowValue && /* @__PURE__ */ c("div", { class: "value-row", children: /* @__PURE__ */ v("span", { class: "value", part: "value", children: [
                  /* @__PURE__ */ v("span", { class: "left", children: [
                    e.valuePrefix,
                    i,
                    e.valueSuffix
                  ] }),
                  /* @__PURE__ */ c("span", { class: "dash", children: "–" }),
                  /* @__PURE__ */ v("span", { class: "right", children: [
                    e.valuePrefix,
                    u,
                    e.valueSuffix
                  ] })
                ] }) }),
                /* @__PURE__ */ v("div", { class: "rail", part: "rail", children: [
                  /* @__PURE__ */ c("div", { class: "track", part: "track" }),
                  /* @__PURE__ */ c("div", { class: "cap", style: { left: "0", width: `${H}%` } }),
                  /* @__PURE__ */ c("div", { class: "cap", style: { right: "0", width: `${U}%` } }),
                  /* @__PURE__ */ c("div", { class: "fill", part: "bar", style: { left: `${$}%`, right: `${100 - O}%` } }),
                  /* @__PURE__ */ c(
                    "input",
                    {
                      ref: z,
                      class: "left",
                      part: "control",
                      type: "range",
                      min: r.domainMin,
                      max: r.domainMax,
                      step: r.lower.step,
                      value: i,
                      disabled: k,
                      "aria-label": r.lower.label,
                      oninput: (n) => w(n.target, "lower", "input"),
                      onchange: (n) => w(n.target, "lower", "change")
                    }
                  ),
                  /* @__PURE__ */ c(
                    "input",
                    {
                      class: "right",
                      part: "control",
                      type: "range",
                      min: r.domainMin,
                      max: r.domainMax,
                      step: r.upper.step,
                      value: u,
                      disabled: k,
                      "aria-label": r.upper.label,
                      oninput: (n) => w(n.target, "upper", "input"),
                      onchange: (n) => w(n.target, "upper", "change")
                    }
                  )
                ] })
              ]
            }
          ),
          _(F, S)
        ]
      }
    );
  },
  {
    props: {
      ...J,
      min: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      step: { type: Number, reflect: !0 },
      value: { type: ie() },
      handles: { type: se() },
      name: { type: String, reflect: !0 },
      doesShowValue: { type: Boolean, reflect: !0 },
      valuePrefix: String,
      valueSuffix: String,
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: V({ bubbles: !0, composed: !0 }),
      change: V({ bubbles: !0, composed: !0 })
    },
    styles: [oe, Z, X],
    form: !0
  }
);
te(L);
Q("z-range", L);
export {
  L as ZRange
};
