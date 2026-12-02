// @ts-self-types="./z-banner.d.ts"
import { c as x, a as k, e as w, f as a, k as z, j as e, o as s, d as D } from "../chunks/define-element-Cn3i3xWi.js";
import { o as i } from "../chunks/prop-types-CXduLMJE.js";
import { u as j } from "../chunks/accessible-Db6mPmsR.js";
import { u as B } from "../chunks/locale-DQ_PhFLX.js";
import { h as c } from "../chunks/slot-BEZITgh8.js";
import { u as A } from "../chunks/use-prop-BQfR5v1d.js";
import { u as l } from "../chunks/hooks-Bi6WwU8Q.js";
const H = x`
	:host {
		display: block;
		width: 100%;
		--tone: var(--accent-primary);
	}

	:host([is-hidden]),
	:host([is-dismissed]) {
		display: none;
	}

	:host([position='top']) {
		position: sticky;
		inset-block-start: 0;
		z-index: var(--layer-toolbar, 100);
	}

	:host([position='bottom']) {
		position: sticky;
		inset-block-end: 0;
		z-index: var(--layer-toolbar, 100);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([tone='success']) {
		--tone: var(--status-success);
	}

	:host([tone='warning']) {
		--tone: var(--status-warning);
	}

	:host([tone='danger']) {
		--tone: var(--status-danger);
	}

	.banner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		width: 100%;
		box-sizing: border-box;
		padding: var(--z-banner-padding, var(--space-2-5) var(--space-4));
		background: var(--z-banner-bg, color-mix(in oklch, var(--tone) 12%, transparent));
		border-block-end: var(--control-border-width) solid var(--z-banner-border-color, color-mix(in oklch, var(--tone) 28%, transparent));
		color: var(--z-banner-color, var(--text-primary));
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}

	:host([position='bottom']) .banner {
		border-block-end: none;
		border-block-start: var(--control-border-width) solid var(--z-banner-border-color, color-mix(in oklch, var(--tone) 28%, transparent));
	}

	:host([tone='neutral']) .banner {
		background: var(--z-banner-bg, var(--surface-subtle));
		border-color: var(--z-banner-border-color, var(--border-default));
	}

	.lead {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		min-width: 0;
		flex: 1 1 auto;
	}

	.icon-slot {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
		color: var(--tone);
	}

	:host([tone='neutral']) .icon-slot {
		color: var(--text-secondary);
	}

	.icon-slot.is-empty {
		display: none;
	}

	.body {
		min-width: 0;
		flex: 1 1 auto;
	}

	.trail {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		flex-shrink: 0;
	}

	.actions {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
	}

	.actions.is-empty {
		display: none;
	}

	.close {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 1.75rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
		transition: background-color var(--motion-fast) var(--ease-enter), color var(--motion-fast) var(--ease-enter);
	}

	.close:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-primary);
	}

	.close:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.close svg {
		width: 0.875rem;
		height: 0.875rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
`, I = k(
  (o) => {
    const d = B(), m = j(), [b, p] = A("isDismissed"), r = a(), n = a(), [u, h] = l(!1), [v, f] = l(!1), t = () => {
      h(c(r.current)), f(c(n.current));
    };
    z(t, []);
    const y = o.tone === "warning" || o.tone === "danger" ? "alert" : o.tone === "success" ? "status" : "region", g = () => {
      p(!0), o.dismiss();
    };
    return /* @__PURE__ */ e("host", { shadowDom: !0, children: /* @__PURE__ */ s(
      "div",
      {
        part: "base",
        class: "banner",
        role: y,
        "aria-label": m || void 0,
        hidden: !!b,
        children: [
          /* @__PURE__ */ s("div", { class: "lead", children: [
            /* @__PURE__ */ e("span", { class: u ? "icon-slot" : "icon-slot is-empty", children: /* @__PURE__ */ e("slot", { ref: r, name: "icon", onslotchange: t }) }),
            /* @__PURE__ */ e("div", { part: "body", class: "body", children: /* @__PURE__ */ e("slot", {}) })
          ] }),
          /* @__PURE__ */ s("div", { class: "trail", children: [
            /* @__PURE__ */ e("div", { class: v ? "actions" : "actions is-empty", children: /* @__PURE__ */ e("slot", { ref: n, name: "actions", onslotchange: t }) }),
            o.isDismissable && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                part: "close",
                class: "close",
                "aria-label": d("dismiss"),
                onclick: g,
                children: /* @__PURE__ */ s("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ e("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                  /* @__PURE__ */ e("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                ] })
              }
            )
          ] })
        ]
      }
    ) });
  },
  {
    props: {
      tone: { type: i("neutral", "primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      position: { type: i("static", "top", "bottom"), reflect: !0 },
      isDismissable: { type: Boolean, reflect: !0 },
      isDismissed: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      dismiss: w({ bubbles: !0, composed: !0 })
    },
    styles: H
  }
);
D("z-banner", I);
export {
  I as ZBanner
};
