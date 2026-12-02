// @ts-self-types="./z-rating.d.ts"
import { c as te, a as ie, e as re, f as k, o as C, j as l } from "../chunks/define-element-Cn3i3xWi.js";
import { i as ne } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as se, u as ae, d as oe } from "../chunks/form-control-DBapV-w-.js";
import { s as le, d as ce, a as de } from "../chunks/accessible-Db6mPmsR.js";
import { u as ue, e as ve } from "../chunks/field-link-O-QCzj4e.js";
import { u as fe, a as me, r as L } from "../chunks/group-context-W2CmkHqc.js";
import { u as he } from "../chunks/use-prop-BQfR5v1d.js";
import { u as ge } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as D } from "../chunks/prop-types-CXduLMJE.js";
import { u as pe } from "../chunks/locale-DQ_PhFLX.js";
const ye = te`
	:host {
		display: inline-flex;
		flex-direction: column;
		gap: var(--space-1);
		--tone: var(--accent-primary);
		--rating-size: var(--z-rating-size, 1.25rem);
		--rating-empty: var(--z-rating-empty, color-mix(in oklch, var(--text-primary) 14%, transparent));
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }
	:host([tone='success']) { --tone: var(--status-success); }
	:host([tone='warning']) { --tone: var(--status-warning); }
	:host([tone='danger']) { --tone: var(--status-danger); }

	:host([size='sm']) { --rating-size: var(--z-rating-size, 1rem); }
	:host([size='lg']) { --rating-size: var(--z-rating-size, 1.75rem); }

	.row {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2-5);
	}

	.icons {
		display: inline-flex;
		align-items: center;
		gap: var(--z-rating-gap, calc(var(--rating-size) * 0.18));
		border-radius: var(--radius-sm);
		outline: none;
		touch-action: none;
	}

	.icons.is-interactive {
		cursor: pointer;
	}

	.icons:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 2px;
	}

	.icons.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	.icon {
		position: relative;
		display: inline-flex;
		width: var(--rating-size);
		height: var(--rating-size);
		flex-shrink: 0;
		transition: transform var(--motion-instant) var(--ease-enter);
	}

	.icons.is-interactive .icon.is-hovered {
		transform: scale(1.12);
	}

	.icon svg {
		width: 100%;
		height: 100%;
		display: block;
	}

	.empty svg {
		fill: var(--rating-empty);
		stroke: var(--rating-empty);
	}

	.fill {
		position: absolute;
		inset-block: 0;
		inset-inline-start: 0;
		overflow: hidden;
		transition: width var(--motion-fast) var(--ease-enter);
	}

	.fill svg {
		width: var(--rating-size);
		fill: var(--tone);
		stroke: var(--tone);
	}

	svg {
		stroke-width: 1.5;
		stroke-linejoin: round;
	}

	.icons.is-previewing .fill svg {
		fill: color-mix(in oklch, var(--tone) 70%, transparent);
		stroke: color-mix(in oklch, var(--tone) 70%, transparent);
	}

	.value {
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		font-variant-numeric: tabular-nums;
		line-height: var(--line-height-none);
	}

	:host([size='lg']) .value {
		font-size: var(--font-size-md);
	}
`, be = "M12 2.8l2.83 5.73 6.32.92-4.57 4.46 1.08 6.3L12 17.24l-5.66 2.97 1.08-6.3-4.57-4.46 6.32-.92z", we = "M12 20.3s-7.6-4.55-9.2-9.1C1.6 7.8 3.75 4.6 7.05 4.6c2.05 0 3.6 1.15 4.95 2.95 1.35-1.8 2.9-2.95 4.95-2.95 3.3 0 5.45 3.2 4.25 6.6-1.6 4.55-9.2 9.1-9.2 9.1z", O = (e) => {
  const i = e.shape === "heart";
  return e.shape === "circle" ? /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ l("circle", { cx: "12", cy: "12", r: "8.5" }) }) : /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ l("path", { d: i ? we : be }) });
}, v = (e, i, n) => Math.min(n, Math.max(i, e)), xe = (e, i) => Math.round(e / i) * i, T = (e) => Number.isInteger(e) ? String(e) : e.toFixed(1), P = (e, i, n, s) => {
  const c = i.getBoundingClientRect(), d = getComputedStyle(i).direction === "rtl" ? c.right - e.clientX : e.clientX - c.left, w = v(d / c.width, 0, 1);
  return s < 1 && w <= 0.5 ? n + 0.5 : n + 1;
}, ze = (e, i, n, s) => e === "ArrowRight" || e === "ArrowUp" ? v(i + n, 0, s) : e === "ArrowLeft" || e === "ArrowDown" ? v(i - n, 0, s) : e === "Home" ? 0 : e === "End" ? s : /^[0-9]$/.test(e) ? v(Number(e), 0, s) : null, V = ie(
  (e) => {
    const i = pe(), n = k(), [s, c] = he("value"), [h, d] = ge(null), w = k(s ?? 0), g = fe(), H = me(e.size, g), u = Math.max(1, Math.round(e.max ?? 5)), p = e.step === 0.5 ? 0.5 : 1, A = e.shape ?? "star", a = v(s ?? 0, 0, u), B = a > 0, y = !!e.isReadOnly, q = { flags: { valueMissing: !0 }, message: i("selectOneOfTheseOptions") }, U = !!e.isRequired && !B, f = ae({
      value: B ? String(a) : null,
      isDisabled: L(e.isDisabled, g),
      isReadOnly: y,
      control: n,
      validity: U ? q : { flags: {} },
      onReset: () => c(w.current),
      onRestore: (t) => {
        typeof t == "string" && c(Number(t));
      }
    }), m = L(e.isDisabled, g, f.isFormDisabled), b = !m && !y, { accessibleName: x, descriptionText: M, errorText: F } = ue({
      isRequired: e.isRequired,
      isDisabled: m,
      isReadOnly: y,
      size: H,
      isInvalid: f.isInvalid,
      isUserInvalid: f.isUserInvalid,
      validationMessage: f.validationMessage
    }), j = (t) => {
      const o = !!e.canClear && t === a ? 0 : xe(t, p);
      o !== a && (c(o), e.change({ value: o }));
    }, $ = (t, r) => {
      if (!b) return;
      const o = t.currentTarget;
      d(P(t, o, r, p));
    }, W = (t, r) => {
      if (!b) return;
      const o = t.currentTarget;
      j(P(t, o, r, p)), d(null);
    }, _ = () => d(null), K = (t) => {
      if (!b) return;
      const r = ze(t.key, a, p, u);
      !(r !== null) || (t.preventDefault(), r === a) || (c(r), e.change({ value: r }));
    }, z = h !== null, S = z ? h : a, X = Array.from({ length: u }, (t, r) => r), G = i("ratingValue", { value: T(a), max: u }), I = i("ratedValue", { value: T(a), max: u }), Z = x ? `${x}, ${I}` : I, E = ["icons"].concat(b ? ["is-interactive"] : []).concat(z ? ["is-previewing"] : []).concat(m ? ["is-disabled"] : []).join(" "), J = {
      role: "slider",
      tabindex: m ? "-1" : "0",
      "aria-label": x ?? i("rating"),
      "aria-valuemin": "0",
      "aria-valuemax": String(u),
      "aria-valuenow": String(a),
      "aria-valuetext": G,
      "aria-disabled": m ? "true" : void 0,
      "aria-required": e.isRequired ? "true" : void 0,
      "aria-invalid": f.isUserInvalid ? "true" : void 0,
      "aria-describedby": ce(M, F)
    }, Q = y ? { role: "img", "aria-label": Z } : J, Y = (t) => {
      const o = `${v(S - t, 0, 1) * 100}%`, ee = z && t < S ? "icon is-hovered" : "icon";
      return /* @__PURE__ */ C(
        "span",
        {
          class: ee,
          part: "icon",
          onpointermove: (R) => $(R, t),
          onclick: (R) => W(R, t),
          children: [
            /* @__PURE__ */ l("span", { class: "empty", children: /* @__PURE__ */ l(O, { shape: A }) }),
            /* @__PURE__ */ l("span", { class: "fill", style: { width: o }, children: /* @__PURE__ */ l(O, { shape: A }) })
          ]
        }
      );
    };
    return /* @__PURE__ */ C("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ C("div", { class: "row", part: "base", children: [
        /* @__PURE__ */ l(
          "div",
          {
            ref: n,
            class: E,
            part: "control icons",
            onkeydown: K,
            onpointerleave: _,
            ...Q,
            children: X.map(Y)
          }
        ),
        e.doesShowValue && /* @__PURE__ */ l("span", { class: "value", part: "value", "aria-hidden": "true", children: T(S) })
      ] }),
      de(M, F)
    ] });
  },
  {
    props: {
      ...se,
      value: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      step: { type: Number, reflect: !0 },
      name: { type: String, reflect: !0 },
      shape: { type: D("star", "heart", "circle"), reflect: !0 },
      size: { type: D("sm", "md", "lg"), reflect: !0 },
      tone: { type: D("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      doesShowValue: { type: Boolean, reflect: !0 },
      canClear: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: re({ bubbles: !0, composed: !0 })
    },
    styles: [ye, ne, le],
    form: !0
  }
);
ve(V);
oe("z-rating", V);
export {
  V as ZRating
};
