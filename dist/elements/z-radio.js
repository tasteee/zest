import { c as h, a as m, e as g, u as y, k, j as r, o as x, d as z } from "../chunks/define-element-Cn3i3xWi.js";
import { i as C } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as w, r as G, d as j } from "../chunks/group-context-W2CmkHqc.js";
import { R as D } from "../chunks/group-channels-Dlk-rcxR.js";
import { r as B } from "../chunks/misuse-BkfjLjP6.js";
import { u as L } from "../chunks/use-prop-BQfR5v1d.js";
import { u as R } from "../chunks/option-label-CBlFcijr.js";
import { o as S } from "../chunks/prop-types-CXduLMJE.js";
const O = h`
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

	label.is-unlabelled { gap: 0; }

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
`, E = m(
  (e) => {
    var l;
    const s = y(), [c, d] = L("isChecked"), n = w(), a = D.useConsumer(), t = G(e.isDisabled, n), u = j(e.tone, n.tone, "primary"), o = a.inGroup ? e.value != null && a.value === e.value : !!c;
    k(() => {
      !a.inGroup || !e.isChecked || B(
        s.current,
        "radio-checked-in-group",
        "z-radio: is-checked is ignored inside z-radio-group; set value on z-radio-group instead."
      );
    }, [a.inGroup, e.isChecked]);
    const i = R(e.label), b = ["label", `is-${u}`].concat(t ? ["is-disabled"] : []).concat(i.hasLabel ? [] : ["is-unlabelled"]).join(" "), f = ["ring"].concat(o ? ["is-checked"] : []).join(" "), p = ((l = s.current) == null ? void 0 : l.getAttribute("aria-label")) || void 0;
    return /* @__PURE__ */ r("host", { shadowDom: { delegatesFocus: !0 }, children: /* @__PURE__ */ x("label", { class: b, part: "base", children: [
      /* @__PURE__ */ r(
        "input",
        {
          type: "radio",
          checked: o,
          disabled: t,
          value: e.value,
          "aria-label": p,
          "aria-checked": o ? "true" : "false",
          onchange: (v) => {
            v.stopPropagation(), !t && (a.inGroup || d(!0), e.select({ value: e.value }));
          }
        }
      ),
      /* @__PURE__ */ r("span", { class: f, part: "control", "aria-hidden": "true", children: /* @__PURE__ */ r("span", { class: "dot", part: "dot" }) }),
      /* @__PURE__ */ r("span", { class: "label-text", part: "label", children: /* @__PURE__ */ r("slot", { ref: i.slotRef, onslotchange: i.syncSlot, children: e.label }) })
    ] }) });
  },
  {
    props: {
      isChecked: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      tone: { type: S("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      value: String,
      label: String,
      select: g({ bubbles: !0, composed: !0 })
    },
    styles: [O, C]
  }
);
z("z-radio", E);
export {
  E as ZRadio
};
