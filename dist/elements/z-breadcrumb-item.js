// @ts-self-types="./z-breadcrumb-item.d.ts"
import { c as b, a as v, u as g, k as y, j as e, o as x, d as k } from "../chunks/define-element-Cn3i3xWi.js";
import { B as z, h as w } from "../chunks/nav-context-kj81nnrp.js";
import { u as B } from "../chunks/hooks-Bi6WwU8Q.js";
const C = b`
	:host {
		display: inline-flex;
		align-items: center;
		gap: var(--z-breadcrumbs-gap, var(--space-2));
		font-size: var(--font-size-sm);
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: inline-flex;
		align-items: center;
		gap: var(--z-breadcrumbs-gap, var(--space-2));
	}

	.crumb,
	::slotted(a),
	::slotted(z-link) {
		color: var(--z-breadcrumbs-color, var(--text-secondary));
		text-decoration: none;
		background: transparent;
		border: 0;
		padding: 0;
		font-family: inherit;
		font-size: inherit;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.crumb:hover,
	::slotted(a:hover) {
		color: var(--tone, var(--accent-primary));
	}

	.crumb:focus-visible,
	::slotted(a:focus-visible) {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.crumb.is-current,
	:host([is-current]) ::slotted(a) {
		color: var(--z-breadcrumbs-current-color, var(--text-primary));
		font-weight: var(--font-weight-medium);
		cursor: default;
		pointer-events: none;
	}

	.sep {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		color: var(--z-breadcrumbs-separator-color, var(--text-secondary));
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	:host(:last-of-type) .sep,
	:host([is-current]) .sep {
		display: none;
	}
`, S = v(
  (s) => {
    const o = g(), a = z.useConsumer(), [u, d] = B(!1), r = () => d(w(o.current));
    y(r, []);
    const t = !!s.isCurrent, n = t ? "crumb is-current" : "crumb", m = () => {
      var i, c, l;
      if (t) return;
      const p = Array.from(((i = o.current.parentElement) == null ? void 0 : i.querySelectorAll(":scope > z-breadcrumb-item")) ?? []), h = Math.max(0, p.indexOf(o.current)), f = s.value || ((c = o.current.textContent) == null ? void 0 : c.trim()) || "";
      (l = a.navigate) == null || l.call(a, f, h);
    };
    return /* @__PURE__ */ e("host", { shadowDom: !0, role: "listitem", children: /* @__PURE__ */ x("span", { part: "base", class: "base", children: [
      u ? /* @__PURE__ */ e("span", { class: n, part: "control", "aria-current": t ? "page" : void 0, children: /* @__PURE__ */ e("slot", { onslotchange: r }) }) : s.href && !t ? /* @__PURE__ */ e("a", { class: n, part: "control", href: s.href, children: /* @__PURE__ */ e("slot", { onslotchange: r }) }) : t ? /* @__PURE__ */ e("span", { class: n, part: "control", "aria-current": "page", children: /* @__PURE__ */ e("slot", { onslotchange: r }) }) : /* @__PURE__ */ e("button", { type: "button", class: n, part: "control", onclick: m, children: /* @__PURE__ */ e("slot", { onslotchange: r }) }),
      /* @__PURE__ */ e("svg", { class: "sep", part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ e("polyline", { points: "9 6 15 12 9 18" }) })
    ] }) });
  },
  {
    props: {
      href: String,
      value: String,
      isCurrent: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: C
  }
);
k("z-breadcrumb-item", S);
export {
  S as ZBreadcrumbItem
};
