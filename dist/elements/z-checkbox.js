import { c as M, a as P, e as T, u as E, f as y, k as N, o as z, j as r } from "../chunks/define-element-Cn3i3xWi.js";
import { i as A } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as K, u as U, d as Z } from "../chunks/form-control-B5PNRvZk.js";
import { s as $, d as J, a as Q } from "../chunks/accessible-Db6mPmsR.js";
import { u as W, e as X } from "../chunks/field-link-O-QCzj4e.js";
import { u as Y, a as _, d as ee, r as C } from "../chunks/group-context-W2CmkHqc.js";
import { C as te, h as oe } from "../chunks/group-channels-Dlk-rcxR.js";
import { r as re } from "../chunks/misuse-BkfjLjP6.js";
import { u as w } from "../chunks/use-prop-BQfR5v1d.js";
import { u as se } from "../chunks/option-label-CBlFcijr.js";
import { o as S } from "../chunks/prop-types-CXduLMJE.js";
const ie = M`
	:host {
		display: inline-flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	label {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2-5);
		min-height: var(--control-height-md);
		cursor: pointer;
		font-family: inherit;
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		user-select: none;
		-webkit-user-select: none;
		--tone: var(--accent-primary);
	}

	label.is-sm { min-height: var(--control-height-sm); font-size: var(--font-size-xs); }
	label.is-md { font-size: var(--font-size-sm); }
	label.is-lg { min-height: var(--control-height-lg); font-size: var(--font-size-md); }

	label.is-primary { --tone: var(--accent-primary); }
	label.is-secondary { --tone: var(--accent-secondary); }
	label.is-tertiary { --tone: var(--accent-tertiary); }
	label.is-success { --tone: var(--status-success); }
	label.is-warning { --tone: var(--status-warning); }
	label.is-danger { --tone: var(--status-danger); }

	label.is-unlabelled { gap: 0; }

	label.is-disabled {
		opacity: 0.5;
		pointer-events: none;
	}

	.box {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--z-checkbox-size, 1.125rem);
		height: var(--z-checkbox-size, 1.125rem);
		border: var(--control-border-width) solid var(--z-checkbox-border-color, var(--border-default));
		border-radius: var(--z-checkbox-radius, var(--radius-sm));
		background: var(--control-surface);
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	label.is-sm .box {
		width: var(--z-checkbox-size, 1rem);
		height: var(--z-checkbox-size, 1rem);
	}
	label.is-lg .box {
		width: var(--z-checkbox-size, 1.375rem);
		height: var(--z-checkbox-size, 1.375rem);
	}

	label:hover .box {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}

	.box.is-checked,
	.box.is-indeterminate {
		background: var(--tone);
		border-color: var(--tone);
	}

	.dash {
		width: 60%;
		height: 2px;
		border-radius: var(--radius-xs);
		background: var(--on-accent);
	}

	/* hidden native input drives focus + a11y */
	input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		margin: 0;
	}

	input:focus-visible + .box {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.check {
		width: 70%;
		height: 70%;
		color: var(--on-accent);
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		opacity: 0;
		transform: scale(0.6);
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			transform var(--motion-fast) var(--ease-enter);
	}

	.box.is-checked .check {
		opacity: 1;
		transform: scale(1);
	}

	@media (pointer: coarse) {
		label::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
`, ae = (e) => e === "sm" || e === "xs" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", B = P(
  (e) => {
    var g;
    const b = E(), c = y(), [m, d] = w("isChecked"), [s, R] = w("isIndeterminate"), D = y(!!m), l = Y(), u = te.useConsumer(), t = !!(u.inGroup && b.current.getRootNode() !== ((g = u.groupHost) == null ? void 0 : g.shadowRoot)), f = _(e.size, l), I = ee(e.tone, l.tone, "primary"), v = e.value ?? "on", i = t ? oe(u.valuesKey, v) : !!m;
    N(() => {
      !t || !e.isChecked || re(
        b.current,
        "checkbox-checked-in-group",
        "z-checkbox: is-checked is ignored inside z-checkbox-group; set value on z-checkbox-group instead."
      );
    }, [t, e.isChecked]);
    const { isFormDisabled: j, isInvalid: F, isUserInvalid: p, validationMessage: G } = U({
      value: t ? null : i ? v : null,
      isDisabled: C(e.isDisabled, l),
      control: c,
      onReset: () => {
        t || d(D.current);
      },
      onRestore: (o) => {
        t || d(o != null && o !== "");
      }
    }), a = C(e.isDisabled, l, j), { accessibleName: L, descriptionText: k, errorText: x } = W({
      isRequired: e.isRequired,
      isDisabled: a,
      size: f,
      isInvalid: F,
      isUserInvalid: p,
      validationMessage: G,
      onActivateFromLabel: () => {
        var o, n;
        a || ((o = c.current) == null || o.focus(), (n = c.current) == null || n.click());
      }
    }), h = se(e.label), q = ["label", ae(f), `is-${I}`].concat(a ? ["is-disabled"] : []).concat(h.hasLabel ? [] : ["is-unlabelled"]).join(" "), O = ["box", s ? "is-indeterminate" : i && !s ? "is-checked" : ""].join(" ").trim(), V = s ? "mixed" : i ? "true" : "false", H = s ? /* @__PURE__ */ r("span", { class: "dash", part: "icon" }) : /* @__PURE__ */ r("svg", { class: "check", part: "icon", viewBox: "0 0 24 24", children: /* @__PURE__ */ r("polyline", { points: "4 12 10 18 20 6" }) });
    return /* @__PURE__ */ z("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ z("label", { class: q, part: "base", children: [
        /* @__PURE__ */ r(
          "input",
          {
            ref: c,
            type: "checkbox",
            checked: i,
            value: e.value,
            disabled: a,
            required: e.isRequired,
            "aria-label": L,
            "aria-describedby": J(k, x),
            "aria-invalid": p ? "true" : void 0,
            indeterminate: !!s,
            "aria-checked": V,
            onchange: (o) => {
              if (o.stopPropagation(), a) return;
              const n = !i;
              R(!1), t || d(n), e.change({ checked: n, value: e.value });
            }
          }
        ),
        /* @__PURE__ */ r("span", { class: O, part: "control", "aria-hidden": "true", children: H }),
        /* @__PURE__ */ r("span", { class: "label-text", part: "label", children: /* @__PURE__ */ r("slot", { ref: h.slotRef, onslotchange: h.syncSlot, children: e.label }) })
      ] }),
      Q(k, x)
    ] });
  },
  {
    props: {
      ...K,
      isChecked: { type: Boolean, reflect: !0 },
      isIndeterminate: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      size: { type: S("sm", "md", "lg"), reflect: !0 },
      tone: { type: S("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      name: { type: String, reflect: !0 },
      value: String,
      label: String,
      change: T({ bubbles: !0, composed: !0 })
    },
    styles: [ie, A, $],
    form: !0
  }
);
X(B);
Z("z-checkbox", B);
export {
  B as ZCheckbox
};
