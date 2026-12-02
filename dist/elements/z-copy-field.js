// @ts-self-types="./z-copy-field.d.ts"
import { c as b, a as v, e as y, f as m, k as n, j as s, o as h, d as g } from "../chunks/define-element-Cn3i3xWi.js";
import { u as x } from "../chunks/hooks-Bi6WwU8Q.js";
import { i as w } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as k } from "../chunks/accessible-Db6mPmsR.js";
import { u as z } from "../chunks/locale-DQ_PhFLX.js";
const B = b`
	:host { display: block; }
	:host([is-hidden]) { display: none; }
	.copyField { display: flex; align-items: stretch; background: var(--z-copy-field-bg, var(--control-surface)); border: var(--control-border-width) solid var(--z-copy-field-border-color, var(--border-default)); border-radius: var(--z-copy-field-radius, var(--radius-md)); overflow: hidden; }
	.value { min-width: 0; flex: 1; border: 0; background: transparent; color: var(--text-primary); font: inherit; padding: var(--space-3); }
	.copyButton { border: 0; border-inline-start: var(--control-border-width) solid var(--z-copy-field-border-color, var(--border-default)); background: var(--surface-default); color: var(--text-primary); font: inherit; padding-inline: var(--space-4); cursor: pointer; }
	.copyButton:hover { background: var(--surface-subtle); }
	.copyButton:focus-visible, .value:focus-visible { outline: 2px solid var(--border-focus); outline-offset: -2px; }
`, C = v(
  (e) => {
    const r = z(), o = m(), [a, t] = x(!1);
    n(() => {
      t(!1);
    }, [e.value]), n(() => {
      if (!a) return;
      const i = setTimeout(() => {
        t(!1);
      }, 1600);
      return () => {
        clearTimeout(i);
      };
    }, [a]);
    const d = r(a ? "copied" : "copy"), u = k() || r("copyValue"), p = async () => {
      var l, c;
      if (!!!navigator.clipboard) {
        (l = o.current) == null || l.select();
        return;
      }
      try {
        await navigator.clipboard.writeText(e.value || ""), t(!0), e.copy({ value: e.value || "" });
      } catch (f) {
        console.warn("z-copy-field: copy failed", f), (c = o.current) == null || c.select();
      }
    };
    return /* @__PURE__ */ s("host", { shadowDom: !0, children: /* @__PURE__ */ h("div", { class: "copyField", part: "base", children: [
      /* @__PURE__ */ s("input", { ref: o, class: "value", part: "control", value: e.value || "", readonly: !0, "aria-label": u }),
      /* @__PURE__ */ s("button", { class: "copyButton", part: "trigger", type: "button", onclick: p, "aria-live": "polite", children: d })
    ] }) });
  },
  {
    props: {
      value: String,
      isHidden: { type: Boolean, reflect: !0 },
      copy: y({ bubbles: !0, composed: !0 })
    },
    styles: [B, w]
  }
);
g("z-copy-field", C);
export {
  C as ZCopyField
};
