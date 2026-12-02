// @ts-self-types="./z-stepper.d.ts"
import { c as d, a as h, e as v, u as y, j as i, d as g } from "../chunks/define-element-Cn3i3xWi.js";
import { i as b } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as x } from "../chunks/accessible-Db6mPmsR.js";
import { e as N } from "../chunks/group-context-W2CmkHqc.js";
import { S as z } from "../chunks/group-channels-Dlk-rcxR.js";
import { u as B } from "../chunks/use-prop-BQfR5v1d.js";
import { u as S } from "../chunks/hooks-Bi6WwU8Q.js";
import { u as V } from "../chunks/use-listener-BSg3pyHw.js";
import { o as r } from "../chunks/prop-types-CXduLMJE.js";
import { u as w } from "../chunks/locale-DQ_PhFLX.js";
import "./z-step.js";
const M = d`
	:host {
		display: flex;
		align-items: center;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-vertical]) {
		flex-direction: column;
		align-items: stretch;
	}

	:host(:not([is-vertical])) ::slotted(z-step:last-of-type) {
		flex: 0 0 auto;
	}

	.list {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		gap: var(--z-stepper-gap, 0);
		width: 100%;
	}
`, P = h(
  (e) => {
    const l = w(), n = y(), [c, u] = B("value"), [p, m] = S(0), a = Math.max(0, Math.floor(c ?? 0));
    N({
      size: e.size,
      tone: e.tone
    }), z.useProvider({
      inGroup: !0,
      current: a,
      isVertical: !!e.isVertical,
      isNavigable: !!e.isNavigable,
      revision: p
    }), V(n, "select", (t) => {
      const s = t;
      if (s.target.localName !== "z-step") return;
      s.stopPropagation();
      const o = s.detail.index - 1;
      e.isNavigable && o < a && (u(o), e.change({ value: o }));
    });
    const f = x();
    return /* @__PURE__ */ i("host", { shadowDom: !0, children: /* @__PURE__ */ i("div", { class: "list", part: "base", role: "list", "aria-label": f || l("steps"), children: /* @__PURE__ */ i("slot", { onslotchange: () => m((t) => t + 1) }) }) });
  },
  {
    props: {
      value: { type: Number, reflect: !0 },
      size: { type: r("sm", "md"), reflect: !0 },
      tone: { type: r("primary", "secondary", "tertiary", "success"), reflect: !0 },
      isVertical: { type: Boolean, reflect: !0 },
      isNavigable: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: v({ bubbles: !0, composed: !0 })
    },
    styles: [M, b]
  }
);
g("z-stepper", P);
export {
  P as ZStepper
};
