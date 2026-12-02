// @ts-self-types="./z-alert.d.ts"
import { c as R, a as j, e as E, f as a, k as A, j as e, o as s, d as C } from "../chunks/define-element-Cn3i3xWi.js";
import { i as D } from "../chunks/interaction-styles-DuizKgDH.js";
import { h as n } from "../chunks/slot-BEZITgh8.js";
import { u as L } from "../chunks/use-prop-BQfR5v1d.js";
import { u as i } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as N } from "../chunks/prop-types-CXduLMJE.js";
import { u as O } from "../chunks/locale-DQ_PhFLX.js";
const U = R`
	:host {
		display: block;
		--alert-color: var(--text-secondary);
	}

	:host([tone='secondary']) { --alert-color: var(--accent-secondary); }
	:host([tone='tertiary']) { --alert-color: var(--accent-tertiary); }
	:host([tone='success']) { --alert-color: var(--status-success); }
	:host([tone='warning']) { --alert-color: var(--status-warning); }
	:host([tone='danger']) { --alert-color: var(--status-danger); }

	:host([is-hidden]) {
		display: none;
	}

	.alert {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		box-sizing: border-box;
		padding: var(--z-alert-padding, var(--space-2-5) var(--space-3-5));
		border: var(--control-border-width) solid var(--z-alert-border-color, color-mix(in oklab, var(--alert-color) 40%, var(--border-default)));
		border-radius: var(--z-alert-radius, var(--radius-md));
		background: var(--z-alert-bg, color-mix(in oklch, var(--alert-color) 8%, transparent));
		color: var(--text-primary);
	}

	.alert.is-expanded {
		align-items: flex-start;
		padding: var(--z-alert-padding, var(--space-3) var(--space-4));
	}

	.icon {
		display: inline-flex;
		flex-shrink: 0;
		width: 1.125rem;
		height: 1.125rem;
		color: var(--alert-color);
	}

	.alert.is-expanded .icon {
		margin-top: 0.0625rem;
	}

	.icon svg {
		width: 100%;
		height: 100%;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.content {
		flex: 1 1 auto;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
	}

	.title {
		margin: 0;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-snug);
		color: var(--text-primary);
	}

	.title[hidden],
	.body[hidden],
	.actions[hidden] {
		display: none;
	}

	.title a,
	::slotted(a) {
		color: inherit;
	}

	.body {
		font-size: var(--font-size-sm);
		line-height: var(--line-height-snug);
		color: var(--text-secondary);
	}

	.alert:not(.is-expanded) .body {
		color: var(--text-primary);
	}

	.actions {
		display: inline-flex;
		align-items: center;
		flex-wrap: wrap;
		gap: var(--space-2);
		flex-shrink: 0;
		margin-inline-start: auto;
	}

	.close {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		flex-shrink: 0;
		margin-inline-end: calc(var(--space-1) * -1);
		background: transparent;
		border: 0;
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.alert.is-expanded .close {
		margin-top: -0.125rem;
	}

	.close:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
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
		fill: none;
	}
`, f = {
  primary: /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "9" }),
  success: /* @__PURE__ */ e("polyline", { points: "5 13 10 18 19 6" }),
  warning: /* @__PURE__ */ e("path", { d: "M12 3 2 20h20L12 3Z M12 10v5 M12 17.5v.5" }),
  danger: /* @__PURE__ */ e("path", { d: "M12 3 2 20h20L12 3Z M12 10v5 M12 17.5v.5" }),
  neutral: /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "9" })
}, Z = ["danger", "warning"], I = j(
  (r) => {
    const y = O(), [, x] = L("isHidden"), l = a(), c = a(), d = a(), h = r.tone || "neutral", [b, k] = i(!1), [g, w] = i(!1), [S, z] = i(!1), o = () => {
      const m = n(l.current), u = n(c.current), v = n(d.current);
      k((t) => t === m ? t : m), w((t) => t === u ? t : u), z((t) => t === v ? t : v);
    };
    A(o, []);
    const p = !!r.heading || b, H = p && g, B = Z.includes(h) ? "alert" : "status", M = () => {
      x(!0), r.dismiss();
    };
    return /* @__PURE__ */ e("host", { shadowDom: !0, children: /* @__PURE__ */ s("div", { class: H ? "alert is-expanded" : "alert", part: "base", role: B, children: [
      /* @__PURE__ */ e("span", { class: "icon", part: "icon", "aria-hidden": "true", children: /* @__PURE__ */ e("slot", { name: "icon", children: /* @__PURE__ */ e("svg", { viewBox: "0 0 24 24", children: f[h] || f.neutral }) }) }),
      /* @__PURE__ */ s("div", { class: "content", children: [
        /* @__PURE__ */ e("p", { class: "title", part: "title", hidden: !p, children: /* @__PURE__ */ e("slot", { ref: l, name: "heading", onslotchange: o, children: r.heading }) }),
        /* @__PURE__ */ e("div", { class: "body", part: "body", hidden: !g, children: /* @__PURE__ */ e("slot", { ref: c, onslotchange: o }) })
      ] }),
      /* @__PURE__ */ e("div", { class: "actions", hidden: !S, children: /* @__PURE__ */ e("slot", { ref: d, name: "actions", onslotchange: o }) }),
      r.isDismissable && /* @__PURE__ */ e("button", { type: "button", class: "close", part: "close", "aria-label": y("dismiss"), onclick: M, children: /* @__PURE__ */ s("svg", { viewBox: "0 0 24 24", children: [
        /* @__PURE__ */ e("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
        /* @__PURE__ */ e("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
      ] }) })
    ] }) });
  },
  {
    props: {
      tone: { type: N("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      heading: String,
      isDismissable: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      dismiss: E({ bubbles: !0, composed: !0 })
    },
    styles: [U, D]
  }
);
C("z-alert", I);
export {
  I as ZAlert
};
