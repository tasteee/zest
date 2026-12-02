// @ts-self-types="./z-collapsible.d.ts"
import { c as m, a as b, e as h, u as y, k as x, j as r, o as g, d as k } from "../chunks/define-element-Cn3i3xWi.js";
import { i as z } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as w, r as O } from "../chunks/group-context-W2CmkHqc.js";
import { A as C, h as B } from "../chunks/group-channels-Dlk-rcxR.js";
import { r as D } from "../chunks/misuse-BkfjLjP6.js";
import { u as j } from "../chunks/use-prop-BQfR5v1d.js";
import { o as A } from "../chunks/prop-types-CXduLMJE.js";
const E = m`
	:host {
		display: block;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	.trigger {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		width: 100%;
		box-sizing: border-box;
		background: transparent;
		border: 0;
		padding: var(--z-collapsible-padding-block, var(--space-3-5)) 0;
		font-family: inherit;
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		text-align: start;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.trigger:hover {
		color: var(--tone);
	}

	.trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.trigger:disabled {
		opacity: 0.5;
		pointer-events: none;
	}

	.chevron {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--text-secondary);
		transition:
			transform var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.trigger:hover .chevron,
	.trigger.is-open .chevron {
		color: var(--tone);
	}

	.trigger.is-open .chevron {
		transform: rotate(180deg);
	}

	.content {
		display: none;
		padding: 0 0 var(--z-collapsible-content-padding-bottom, var(--space-4));
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}

	.content.is-open {
		display: block;
	}
`, S = (e) => {
  const t = e.parentElement;
  if (!t) return "0";
  const n = [...t.children].filter((s) => s.localName === "z-collapsible").indexOf(e);
  return String(n >= 0 ? n : 0);
}, G = b(
  (e) => {
    const t = y(), [l, n] = j("isOpen"), s = w(), a = C.useConsumer(), o = !!(a.inGroup && t.current.parentElement === a.accordionHost), c = e.value || t.current.getAttribute("value") || (o ? S(t.current) : ""), d = O(e.isDisabled, s), i = o ? B(a.openKey, c) : !!l;
    x(() => {
      !o || !e.isOpen || D(
        t.current,
        "collapsible-open-in-accordion",
        "z-collapsible: is-open is ignored inside z-accordion; set value on z-accordion instead."
      );
    }, [o, e.isOpen]);
    const u = () => {
      if (d) return;
      const p = !i;
      o || n(p), e.toggle({ value: c, open: p });
    }, f = i ? "trigger is-open" : "trigger", v = i ? "content is-open" : "content";
    return /* @__PURE__ */ r("host", { shadowDom: !0, children: /* @__PURE__ */ g("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ g(
        "button",
        {
          type: "button",
          id: "trigger",
          class: f,
          part: "trigger",
          disabled: d,
          "aria-expanded": i ? "true" : "false",
          onclick: u,
          children: [
            /* @__PURE__ */ r("slot", { name: "trigger", children: e.label }),
            /* @__PURE__ */ r("svg", { class: "chevron", part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ r("polyline", { points: "6 9 12 15 18 9" }) })
          ]
        }
      ),
      /* @__PURE__ */ r("div", { class: v, part: "panel", role: "region", "aria-labelledby": "trigger", children: /* @__PURE__ */ r("slot", {}) })
    ] }) });
  },
  {
    props: {
      value: { type: String, reflect: !0 },
      label: String,
      tone: { type: A("primary", "secondary", "tertiary"), reflect: !0 },
      isOpen: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      toggle: h({ bubbles: !0, composed: !0 })
    },
    styles: [E, z]
  }
);
k("z-collapsible", G);
export {
  G as ZCollapsible
};
