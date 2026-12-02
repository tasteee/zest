// @ts-self-types="./z-switch.d.ts"
import { c as F, a as R, e as B, u as j, f as b, o as m, j as s } from "../chunks/define-element-Cn3i3xWi.js";
import { i as q } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as P, u as I, d as L } from "../chunks/form-control-DBapV-w-.js";
import { s as T, d as H, a as O } from "../chunks/accessible-Db6mPmsR.js";
import { u as A, e as G } from "../chunks/field-link-O-QCzj4e.js";
import { u as M, a as N, r as v } from "../chunks/group-context-W2CmkHqc.js";
import { u as U } from "../chunks/use-prop-BQfR5v1d.js";
import { o as f } from "../chunks/prop-types-CXduLMJE.js";
const V = F`
	:host {
		display: inline-flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-full-width]) {
		display: flex;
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
		--tone: var(--accent-primary);
	}

	label.is-sm { min-height: var(--control-height-sm); }
	label.is-lg { min-height: var(--control-height-lg); }

	:host([tone='secondary']) label {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) label {
		--tone: var(--accent-tertiary);
	}

	label.is-disabled {
		opacity: 0.5;
		pointer-events: none;
	}

	.track {
		--switch-width: var(--z-switch-width, 2.5rem);
		--switch-height: var(--z-switch-height, 1.375rem);
		position: relative;
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
		width: var(--switch-width);
		height: var(--switch-height);
		padding: 2px;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--z-switch-radius, var(--radius-full));
		background: var(--control-surface);
		box-sizing: border-box;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter);
	}

	label.is-sm .track {
		--switch-width: var(--z-switch-width, 2.125rem);
		--switch-height: var(--z-switch-height, 1.2rem);
	}
	label.is-lg .track {
		--switch-width: var(--z-switch-width, 3rem);
		--switch-height: var(--z-switch-height, 1.625rem);
	}

	label:hover .track {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}

	.track.is-on {
		background: var(--tone);
		border-color: var(--tone);
	}

	/* The knob is the one part of a switch that is unambiguously an object
	   sitting on top of something else, so it takes the raised stack. */
	.knob {
		width: calc(var(--switch-height) - 6px);
		height: calc(var(--switch-height) - 6px);
		border-radius: var(--radius-full);
		background: var(--text-secondary);
		transition:
			transform var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.track.is-on .knob {
		background: var(--on-accent);
		transform: translateX(calc(var(--switch-width) - var(--switch-height)));
	}

	input {
		position: absolute;
		inset: 0;
		z-index: 1;
		opacity: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		cursor: inherit;
	}

	input:focus-visible + .track {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	@media (pointer: coarse) {
		label::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
`, W = (e) => e === "sm" || e === "xs" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", g = R(
  (e) => {
    const p = j(), o = b(), [r, n] = U("isChecked"), k = b(!!r), l = M(), c = N(e.size, l), { isFormDisabled: w, isInvalid: y, isUserInvalid: d, validationMessage: x } = I({
      value: r ? e.value ?? "on" : null,
      isDisabled: v(e.isDisabled, l),
      control: o,
      onReset: () => n(k.current),
      onRestore: (t) => n(t != null && t !== "")
    }), i = v(e.isDisabled, l, w), { accessibleName: z, descriptionText: h, errorText: u } = A({
      isRequired: e.isRequired,
      isDisabled: i,
      size: c,
      isInvalid: y,
      isUserInvalid: d,
      validationMessage: x,
      onActivateFromLabel: () => {
        var t, a;
        i || ((t = o.current) == null || t.focus(), (a = o.current) == null || a.click());
      }
    }), C = ["label", W(c)].concat(i ? ["is-disabled"] : []).join(" "), D = ["track"].concat(r ? ["is-on"] : []).join(" "), S = () => {
      if (i) return;
      const t = !r;
      n(t), e.change({ checked: t, value: e.value });
    };
    return /* @__PURE__ */ m("host", { shadowDom: { delegatesFocus: !0 }, onclick: (t) => {
      t.composedPath()[0] === p.current && S();
    }, children: [
      /* @__PURE__ */ m("label", { class: C, part: "base", children: [
        /* @__PURE__ */ s(
          "input",
          {
            ref: o,
            type: "checkbox",
            role: "switch",
            checked: r,
            value: e.value,
            disabled: i,
            required: e.isRequired,
            "aria-label": z,
            "aria-describedby": H(h, u),
            "aria-invalid": d ? "true" : void 0,
            "aria-checked": r ? "true" : "false",
            onchange: (t) => {
              if (t.stopPropagation(), i) return;
              const a = t.target.checked;
              n(a), e.change({ checked: a, value: e.value });
            }
          }
        ),
        /* @__PURE__ */ s("span", { class: D, part: "control track", "aria-hidden": "true", children: /* @__PURE__ */ s("span", { class: "knob", part: "thumb" }) }),
        /* @__PURE__ */ s("span", { class: "label-text", part: "label", children: /* @__PURE__ */ s("slot", { children: e.label }) })
      ] }),
      O(h, u)
    ] });
  },
  {
    props: {
      ...P,
      isChecked: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      size: { type: f("sm", "md", "lg"), reflect: !0 },
      tone: { type: f("primary", "secondary", "tertiary"), reflect: !0 },
      name: { type: String, reflect: !0 },
      value: String,
      label: String,
      change: B({ bubbles: !0, composed: !0 })
    },
    styles: [V, q, T],
    form: !0
  }
);
G(g);
L("z-switch", g);
export {
  g as ZSwitch
};
