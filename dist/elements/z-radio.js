// @ts-self-types="./z-radio.d.ts"
import { c as p, a as h, e as m, u as g, k as y, j as r, o as k, d as x } from "../chunks/define-element-Cn3i3xWi.js";
import { i as z } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as C, r as w, d as G } from "../chunks/group-context-W2CmkHqc.js";
import { R as j } from "../chunks/group-channels-Dlk-rcxR.js";
import { r as D } from "../chunks/misuse-BkfjLjP6.js";
import { u as B } from "../chunks/use-prop-BQfR5v1d.js";
import { o as R } from "../chunks/prop-types-CXduLMJE.js";
const S = p`
	:host {
		display: flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	label {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2-5);
		cursor: pointer;
		font-family: inherit;
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		user-select: none;
		--tone: var(--accent-primary);
	}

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

	.ring {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--z-radio-size, 1.125rem);
		height: var(--z-radio-size, 1.125rem);
		border: var(--control-border-width) solid var(--z-radio-border-color, var(--border-default));
		border-radius: var(--radius-full);
		background: var(--control-surface);
		transition: border-color var(--motion-instant) var(--ease-enter);
	}

	label:hover .ring {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}

	.ring.is-checked {
		border-color: var(--tone);
	}

	.dot {
		width: var(--z-radio-dot-size, 0.55rem);
		height: var(--z-radio-dot-size, 0.55rem);
		border-radius: var(--radius-full);
		background: var(--tone);
		transform: scale(0);
		transition: transform var(--motion-instant) var(--ease-enter);
	}

	.ring.is-checked .dot {
		transform: scale(1);
	}

	input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		margin: 0;
	}

	input:focus-visible + .ring {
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
`, E = h(
  (e) => {
    var n;
    const o = g(), [l, c] = B("isChecked"), s = C(), a = j.useConsumer(), t = w(e.isDisabled, s), d = G(e.tone, s.tone, "primary"), i = a.inGroup ? e.value != null && a.value === e.value : !!l;
    y(() => {
      !a.inGroup || !e.isChecked || D(
        o.current,
        "radio-checked-in-group",
        "z-radio: is-checked is ignored inside z-radio-group; set value on z-radio-group instead."
      );
    }, [a.inGroup, e.isChecked]);
    const u = ["label", `is-${d}`].concat(t ? ["is-disabled"] : []).join(" "), v = ["ring"].concat(i ? ["is-checked"] : []).join(" "), b = ((n = o.current) == null ? void 0 : n.getAttribute("aria-label")) || void 0;
    return /* @__PURE__ */ r("host", { shadowDom: { delegatesFocus: !0 }, children: /* @__PURE__ */ k("label", { class: u, part: "base", children: [
      /* @__PURE__ */ r(
        "input",
        {
          type: "radio",
          checked: i,
          disabled: t,
          value: e.value,
          "aria-label": b,
          "aria-checked": i ? "true" : "false",
          onchange: (f) => {
            f.stopPropagation(), !t && (a.inGroup || c(!0), e.select({ value: e.value }));
          }
        }
      ),
      /* @__PURE__ */ r("span", { class: v, part: "control", "aria-hidden": "true", children: /* @__PURE__ */ r("span", { class: "dot", part: "dot" }) }),
      /* @__PURE__ */ r("span", { class: "label-text", part: "label", children: /* @__PURE__ */ r("slot", { children: e.label }) })
    ] }) });
  },
  {
    props: {
      isChecked: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      tone: { type: R("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      value: String,
      label: String,
      select: m({ bubbles: !0, composed: !0 })
    },
    styles: [S, z]
  }
);
x("z-radio", E);
export {
  E as ZRadio
};
