// @ts-self-types="./z-checkbox.d.ts"
import { c as M, a as O, e as P, u as T, f as g, k as E, o as y, j as o } from "../chunks/define-element-Cn3i3xWi.js";
import { i as N } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as A, u as K, d as U } from "../chunks/form-control-DBapV-w-.js";
import { s as Z, d as $, a as J } from "../chunks/accessible-Db6mPmsR.js";
import { u as Q, e as W } from "../chunks/field-link-O-QCzj4e.js";
import { u as X, a as Y, d as _, r as z } from "../chunks/group-context-W2CmkHqc.js";
import { C as ee, h as re } from "../chunks/group-channels-Dlk-rcxR.js";
import { r as te } from "../chunks/misuse-BkfjLjP6.js";
import { u as C } from "../chunks/use-prop-BQfR5v1d.js";
import { o as w } from "../chunks/prop-types-CXduLMJE.js";
const oe = M`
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
`, se = (e) => e === "sm" || e === "xs" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", S = O(
  (e) => {
    var x;
    const h = T(), c = g(), [b, d] = C("isChecked"), [s, B] = C("isIndeterminate"), R = g(!!b), l = X(), u = ee.useConsumer(), r = !!(u.inGroup && h.current.getRootNode() !== ((x = u.groupHost) == null ? void 0 : x.shadowRoot)), m = Y(e.size, l), D = _(e.tone, l.tone, "primary"), f = e.value ?? "on", i = r ? re(u.valuesKey, f) : !!b;
    E(() => {
      !r || !e.isChecked || te(
        h.current,
        "checkbox-checked-in-group",
        "z-checkbox: is-checked is ignored inside z-checkbox-group; set value on z-checkbox-group instead."
      );
    }, [r, e.isChecked]);
    const { isFormDisabled: I, isInvalid: j, isUserInvalid: v, validationMessage: F } = K({
      value: r ? null : i ? f : null,
      isDisabled: z(e.isDisabled, l),
      control: c,
      onReset: () => {
        r || d(R.current);
      },
      onRestore: (t) => {
        r || d(t != null && t !== "");
      }
    }), a = z(e.isDisabled, l, I), { accessibleName: G, descriptionText: p, errorText: k } = Q({
      isRequired: e.isRequired,
      isDisabled: a,
      size: m,
      isInvalid: j,
      isUserInvalid: v,
      validationMessage: F,
      onActivateFromLabel: () => {
        var t, n;
        a || ((t = c.current) == null || t.focus(), (n = c.current) == null || n.click());
      }
    }), q = ["label", se(m), `is-${D}`].concat(a ? ["is-disabled"] : []).join(" "), V = ["box", s ? "is-indeterminate" : i && !s ? "is-checked" : ""].join(" ").trim(), H = s ? "mixed" : i ? "true" : "false", L = s ? /* @__PURE__ */ o("span", { class: "dash", part: "icon" }) : /* @__PURE__ */ o("svg", { class: "check", part: "icon", viewBox: "0 0 24 24", children: /* @__PURE__ */ o("polyline", { points: "4 12 10 18 20 6" }) });
    return /* @__PURE__ */ y("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ y("label", { class: q, part: "base", children: [
        /* @__PURE__ */ o(
          "input",
          {
            ref: c,
            type: "checkbox",
            checked: i,
            value: e.value,
            disabled: a,
            required: e.isRequired,
            "aria-label": G,
            "aria-describedby": $(p, k),
            "aria-invalid": v ? "true" : void 0,
            indeterminate: !!s,
            "aria-checked": H,
            onchange: (t) => {
              if (t.stopPropagation(), a) return;
              const n = !i;
              B(!1), r || d(n), e.change({ checked: n, value: e.value });
            }
          }
        ),
        /* @__PURE__ */ o("span", { class: V, part: "control", "aria-hidden": "true", children: L }),
        /* @__PURE__ */ o("span", { class: "label-text", part: "label", children: /* @__PURE__ */ o("slot", { children: e.label }) })
      ] }),
      J(p, k)
    ] });
  },
  {
    props: {
      ...A,
      isChecked: { type: Boolean, reflect: !0 },
      isIndeterminate: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      size: { type: w("sm", "md", "lg"), reflect: !0 },
      tone: { type: w("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      name: { type: String, reflect: !0 },
      value: String,
      label: String,
      change: P({ bubbles: !0, composed: !0 })
    },
    styles: [oe, N, Z],
    form: !0
  }
);
W(S);
U("z-checkbox", S);
export {
  S as ZCheckbox
};
