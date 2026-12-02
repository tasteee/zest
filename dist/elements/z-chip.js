// @ts-self-types="./z-chip.d.ts"
import { c as A, a as F, e as y, u as M, f as m, k as g, j as s, o as S, d as Z } from "../chunks/define-element-Cn3i3xWi.js";
import { i as q } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as J, r as N, d as h } from "../chunks/group-context-W2CmkHqc.js";
import { a as Q, h as U } from "../chunks/group-channels-Dlk-rcxR.js";
import { r as W } from "../chunks/misuse-BkfjLjP6.js";
import { h as C } from "../chunks/slot-BEZITgh8.js";
import { u as X } from "../chunks/use-prop-BQfR5v1d.js";
import { u as x } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as f } from "../chunks/prop-types-CXduLMJE.js";
import { u as Y } from "../chunks/locale-DQ_PhFLX.js";
import { c as _, C as $, R as ee, r as te, a as se, b as ne } from "../chunks/chip-styles-MKacKBOz.js";
const ae = A`
	:host {
		display: inline-flex;
		max-width: 100%;
		vertical-align: middle;
	}

	:host([is-hidden]) {
		display: none;
	}

	.adornment {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		flex-shrink: 0;
		max-height: 100%;
	}
	.adornment[hidden] {
		display: none;
	}

	::slotted(svg) {
		width: 1em;
		height: 1em;
	}

	.adornment.is-start ::slotted(img) {
		width: 1.25em;
		height: 1.25em;
		margin-inline-start: calc(var(--space-1-5) * -1);
		border-radius: var(--radius-full);
		object-fit: cover;
	}

	.adornment.is-end ::slotted(img) {
		width: 1.25em;
		height: 1.25em;
		margin-inline-end: calc(var(--space-1-5) * -1);
		border-radius: var(--radius-full);
		object-fit: cover;
	}
`, ie = (e, l) => {
  var a;
  return l || (((a = e.textContent) == null ? void 0 : a.trim()) ?? "");
}, oe = F(
  (e) => {
    var b;
    const l = Y(), a = M(), R = m(), p = m(), v = m(), [k, w] = x(!1), [z, D] = x(!1), [G, B] = X("isSelected"), o = J(), r = Q.useConsumer(), c = () => {
      const t = C(p.current), u = C(v.current);
      w((i) => i === t ? i : t), D((i) => i === u ? i : u);
    };
    g(c, []);
    const n = N(e.isDisabled, o), K = e.value ?? a.current.getAttribute("value") ?? ((b = a.current.textContent) == null ? void 0 : b.trim()) ?? "", d = r.inGroup ? U(r.valuesKey, K) : !!G;
    g(() => {
      !r.inGroup || !e.isSelected || W(
        a.current,
        "chip-selected-in-group",
        "z-chip: is-selected is ignored inside z-chip-group; set value on z-chip-group instead."
      );
    }, [r.inGroup, e.isSelected]);
    const j = o.size === "xs" ? "sm" : o.size, T = h(e.size, j, void 0), H = h(e.tone, o.tone, void 0), I = h(e.kind, o.kind, void 0), E = ie(a.current, e.label), V = l("removeItem", { label: E }), L = [
      "chip",
      "is-interactive",
      te(T),
      se(H),
      ne(I)
    ].concat(d ? ["is-selected"] : []).concat(n ? ["is-disabled"] : []).filter(Boolean).join(" "), O = () => {
      if (n) return;
      const t = !d;
      r.inGroup || B(t), e.select({ value: e.value, selected: t });
    }, P = (t) => {
      t.stopPropagation(), !n && e.remove({ value: e.value });
    };
    return /* @__PURE__ */ s("host", { shadowDom: { delegatesFocus: !0 }, children: /* @__PURE__ */ S("span", { class: L, part: "base chip", children: [
      /* @__PURE__ */ s(
        "button",
        {
          ref: R,
          class: "main",
          part: "control",
          type: "button",
          disabled: n,
          "aria-pressed": d ? "true" : "false",
          "aria-labelledby": "label",
          onclick: O,
          onkeydown: (t) => {
            (t.key === "Delete" || t.key === "Backspace") && e.isRemovable && !n && (t.preventDefault(), e.remove({ value: e.value }));
          }
        }
      ),
      /* @__PURE__ */ S("span", { class: "content", children: [
        /* @__PURE__ */ s($, {}),
        /* @__PURE__ */ s("span", { class: "adornment is-start", hidden: !k, inert: n || void 0, children: /* @__PURE__ */ s("slot", { ref: p, name: "start", onslotchange: c }) }),
        /* @__PURE__ */ s("span", { class: "label", id: "label", part: "label", children: /* @__PURE__ */ s("slot", { children: e.label }) }),
        /* @__PURE__ */ s("span", { class: "adornment is-end", hidden: !z, inert: n || void 0, children: /* @__PURE__ */ s("slot", { ref: v, name: "end", onslotchange: c }) })
      ] }),
      e.isRemovable && /* @__PURE__ */ s(
        "button",
        {
          class: "remove",
          part: "close",
          type: "button",
          tabindex: "-1",
          disabled: n,
          "aria-label": V,
          onclick: P,
          children: /* @__PURE__ */ s(ee, {})
        }
      )
    ] }) });
  },
  {
    props: {
      label: String,
      value: { type: String, reflect: !0 },
      tone: { type: f("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      size: { type: f("sm", "md", "lg"), reflect: !0 },
      kind: { type: f("outline", "soft"), reflect: !0 },
      isSelected: { type: Boolean, reflect: !0 },
      isRemovable: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      select: y({ bubbles: !0, composed: !0 }),
      remove: y({ bubbles: !0, composed: !0 })
    },
    styles: [_, ae, q]
  }
);
Z("z-chip", oe);
export {
  oe as ZChip
};
