import { c as F, a as B, e as j, u as L, f as m, o as f, j as s } from "../chunks/define-element-Cn3i3xWi.js";
import { i as q } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as P, u as I, d as O } from "../chunks/form-control-B5PNRvZk.js";
import { s as T, d as H, a as A } from "../chunks/accessible-Db6mPmsR.js";
import { u as G, e as M } from "../chunks/field-link-O-QCzj4e.js";
import { u as N, a as U, r as v } from "../chunks/group-context-W2CmkHqc.js";
import { u as V } from "../chunks/use-prop-BQfR5v1d.js";
import { u as W } from "../chunks/option-label-CBlFcijr.js";
import { o as g } from "../chunks/prop-types-CXduLMJE.js";
const X = F`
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

	label.is-xs { min-height: var(--control-height-xs); font-size: var(--font-size-xs); }
	label.is-sm { min-height: var(--control-height-sm); }
	label.is-lg { min-height: var(--control-height-lg); }

	:host([tone='secondary']) label {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) label {
		--tone: var(--accent-tertiary);
	}

	label.is-unlabelled { gap: 0; }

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

	label.is-xs .track {
		--switch-width: var(--z-switch-width, 1.75rem);
		--switch-height: var(--z-switch-height, 1rem);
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
`, Z = (e) => e === "xs" ? "is-xs" : e === "sm" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", p = B(
  (e) => {
    const w = L(), o = m(), [i, n] = V("isChecked"), k = m(!!i), l = N(), h = U(e.size, l), { isFormDisabled: y, isInvalid: x, isUserInvalid: d, validationMessage: z } = I({
      value: i ? e.value ?? "on" : null,
      isDisabled: v(e.isDisabled, l),
      control: o,
      onReset: () => n(k.current),
      onRestore: (t) => n(t != null && t !== "")
    }), r = v(e.isDisabled, l, y), { accessibleName: C, descriptionText: u, errorText: b } = G({
      isRequired: e.isRequired,
      isDisabled: r,
      size: h,
      isInvalid: x,
      isUserInvalid: d,
      validationMessage: z,
      onActivateFromLabel: () => {
        var t, a;
        r || ((t = o.current) == null || t.focus(), (a = o.current) == null || a.click());
      }
    }), c = W(e.label), S = ["label", Z(h)].concat(r ? ["is-disabled"] : []).concat(c.hasLabel ? [] : ["is-unlabelled"]).join(" "), D = ["track"].concat(i ? ["is-on"] : []).join(" "), R = () => {
      if (r) return;
      const t = !i;
      n(t), e.change({ checked: t, value: e.value });
    };
    return /* @__PURE__ */ f("host", { shadowDom: { delegatesFocus: !0 }, onclick: (t) => {
      t.composedPath()[0] === w.current && R();
    }, children: [
      /* @__PURE__ */ f("label", { class: S, part: "base", children: [
        /* @__PURE__ */ s(
          "input",
          {
            ref: o,
            type: "checkbox",
            role: "switch",
            checked: i,
            value: e.value,
            disabled: r,
            required: e.isRequired,
            "aria-label": C,
            "aria-describedby": H(u, b),
            "aria-invalid": d ? "true" : void 0,
            "aria-checked": i ? "true" : "false",
            onchange: (t) => {
              if (t.stopPropagation(), r) return;
              const a = t.target.checked;
              n(a), e.change({ checked: a, value: e.value });
            }
          }
        ),
        /* @__PURE__ */ s("span", { class: D, part: "control track", "aria-hidden": "true", children: /* @__PURE__ */ s("span", { class: "knob", part: "thumb" }) }),
        /* @__PURE__ */ s("span", { class: "label-text", part: "label", children: /* @__PURE__ */ s("slot", { ref: c.slotRef, onslotchange: c.syncSlot, children: e.label }) })
      ] }),
      A(u, b)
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
      size: { type: g("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: g("primary", "secondary", "tertiary"), reflect: !0 },
      name: { type: String, reflect: !0 },
      value: String,
      label: String,
      change: j({ bubbles: !0, composed: !0 })
    },
    styles: [X, q, T],
    form: !0
  }
);
M(p);
O("z-switch", p);
export {
  p as ZSwitch
};
