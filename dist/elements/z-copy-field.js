import { c as f, a as b, e as y, f as m, k as l, j as i, o as h, d as g } from "../chunks/define-element-Cn3i3xWi.js";
import { u as w } from "../chunks/hooks-Bi6WwU8Q.js";
import { i as x } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as z } from "../chunks/accessible-Db6mPmsR.js";
import { u as k } from "../chunks/locale-DQ_PhFLX.js";
const B = f`
	:host { display: block; }
	:host([is-hidden]) { display: none; }
	.copyField { display: flex; align-items: stretch; background: var(--z-copy-field-bg, var(--control-surface)); border: var(--control-border-width) solid var(--z-copy-field-border-color, var(--border-default)); border-radius: var(--z-copy-field-radius, var(--radius-md)); overflow: hidden; }
	.value { min-width: 0; flex: 1; border: 0; border-start-start-radius: calc(var(--z-copy-field-radius, var(--radius-md)) - var(--control-border-width)); border-end-start-radius: calc(var(--z-copy-field-radius, var(--radius-md)) - var(--control-border-width)); background: transparent; color: var(--text-primary); font: inherit; padding: var(--space-3); }
	.copyButton { border: 0; border-inline-start: var(--control-border-width) solid var(--z-copy-field-border-color, var(--border-default)); border-start-end-radius: calc(var(--z-copy-field-radius, var(--radius-md)) - var(--control-border-width)); border-end-end-radius: calc(var(--z-copy-field-radius, var(--radius-md)) - var(--control-border-width)); background: var(--surface-default); color: var(--text-primary); font: inherit; padding-inline: var(--space-4); cursor: pointer; }
	.copyButton:hover { background: var(--surface-subtle); }
	.copyButton:focus-visible, .value:focus-visible { outline: 2px solid var(--border-focus); outline-offset: -2px; }
`, C = b(
  (r) => {
    const e = k(), a = m(), [o, t] = w(!1);
    l(() => {
      t(!1);
    }, [r.value]), l(() => {
      if (!o) return;
      const s = setTimeout(() => {
        t(!1);
      }, 1600);
      return () => {
        clearTimeout(s);
      };
    }, [o]);
    const n = e(o ? "copied" : "copy"), u = z() || e("copyValue"), p = async () => {
      var d, c;
      if (!!!navigator.clipboard) {
        (d = a.current) == null || d.select();
        return;
      }
      try {
        await navigator.clipboard.writeText(r.value || ""), t(!0), r.copy({ value: r.value || "" });
      } catch (v) {
        console.warn("z-copy-field: copy failed", v), (c = a.current) == null || c.select();
      }
    };
    return /* @__PURE__ */ i("host", { shadowDom: !0, children: /* @__PURE__ */ h("div", { class: "copyField", part: "base", children: [
      /* @__PURE__ */ i("input", { ref: a, class: "value", part: "control", value: r.value || "", readonly: !0, "aria-label": u }),
      /* @__PURE__ */ i("button", { class: "copyButton", part: "trigger", type: "button", onclick: p, "aria-live": "polite", children: n })
    ] }) });
  },
  {
    props: {
      value: String,
      isHidden: { type: Boolean, reflect: !0 },
      copy: y({ bubbles: !0, composed: !0 })
    },
    styles: [B, x]
  }
);
g("z-copy-field", C);
export {
  C as ZCopyField
};
