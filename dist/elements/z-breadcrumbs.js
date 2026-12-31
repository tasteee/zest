import { c as p, a as v, e as f, j as t, o as c, d as b } from "../chunks/define-element-Cn3i3xWi.js";
import { u as h } from "../chunks/accessible-Db6mPmsR.js";
import { u as y } from "../chunks/locale-DQ_PhFLX.js";
import { B as g } from "../chunks/nav-context-kj81nnrp.js";
import { o as x, l as k } from "../chunks/prop-types-CXduLMJE.js";
const w = p`
	:host {
		display: block;
		--tone: var(--accent-primary-text, var(--accent-primary));
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	ol {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--z-breadcrumbs-gap, var(--space-2));
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: var(--font-size-sm);
	}

	li {
		display: inline-flex;
		align-items: center;
		gap: var(--z-breadcrumbs-gap, var(--space-2));
	}

	.crumb {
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

	.crumb:hover {
		color: var(--tone);
	}

	.crumb:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.crumb.is-current {
		color: var(--z-breadcrumbs-current-color, var(--text-primary));
		font-weight: var(--font-weight-medium);
		cursor: default;
		pointer-events: none;
	}

	.ellipsis {
		color: var(--text-secondary);
		user-select: none;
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
`, z = () => /* @__PURE__ */ t("svg", { class: "sep", part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ t("polyline", { points: "9 6 15 12 9 18" }) }), B = v(
  (a) => {
    const d = y(), u = h();
    g.useProvider({
      inBreadcrumbs: !0,
      navigate: (e, r) => a.navigate({ value: e, index: r })
    });
    const n = Array.isArray(a.items) ? a.items : [], o = typeof a.max == "number" && a.max > 0 ? a.max : 0, s = o > 0 && n.length > o ? [n[0], null, ...n.slice(n.length - (o - 1))] : n, i = (e) => n.indexOf(e), m = (e) => {
      const r = e.isCurrent || i(e) === n.length - 1, l = r ? "crumb is-current" : "crumb";
      return e.href && !r ? /* @__PURE__ */ t("a", { class: l, part: "control", href: e.href, "aria-current": r ? "page" : void 0, children: e.label }) : /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          class: l,
          part: "control",
          "aria-current": r ? "page" : void 0,
          onclick: () => !r && a.navigate({ value: e.label, index: i(e) }),
          children: e.label
        }
      );
    };
    return /* @__PURE__ */ t("host", { shadowDom: !0, children: /* @__PURE__ */ t("nav", { part: "base", "aria-label": u || d("breadcrumbs"), children: /* @__PURE__ */ c("ol", { children: [
      /* @__PURE__ */ t("slot", {}),
      s.map((e, r) => /* @__PURE__ */ c("li", { children: [
        e ? m(e) : /* @__PURE__ */ t("span", { class: "ellipsis", children: "…" }),
        r < s.length - 1 && /* @__PURE__ */ t(z, {})
      ] }, e ? e.label + r : "ellipsis"))
    ] }) }) });
  },
  {
    props: {
      items: { type: k() },
      max: { type: Number },
      tone: { type: x("primary", "secondary", "tertiary"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      navigate: f({ bubbles: !0, composed: !0 })
    },
    styles: w
  }
);
b("z-breadcrumbs", B);
export {
  B as ZBreadcrumbs
};
