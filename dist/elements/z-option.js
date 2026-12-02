// @ts-self-types="./z-option.d.ts"
import { c as C, a as L, u as H, f as c, k as g, j as t, o as d, d as V } from "../chunks/define-element-Cn3i3xWi.js";
import { i as j } from "../chunks/interaction-styles-DuizKgDH.js";
import { h as u } from "../chunks/slot-BEZITgh8.js";
import { O as B, a as E, h as R, r as q, m as F } from "../chunks/option-context-CwG0xsA4.js";
import { u as p } from "../chunks/hooks-Bi6WwU8Q.js";
const A = C`
	:host {
		display: block;
	}

	:host([is-hidden]),
	:host([data-filtered-out]) {
		display: none;
	}

	.option {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--z-option-radius, var(--radius-sm));
		background: var(--z-option-bg, transparent);
		font-size: var(--font-size-sm);
		color: var(--z-option-color, var(--text-primary));
		cursor: pointer;
		user-select: none;
		-webkit-user-select: none;
		transition: background-color var(--motion-instant) var(--ease-enter), color var(--motion-instant) var(--ease-enter);
	}

	:host([data-active]) .option {
		background: color-mix(in oklch, var(--tone, var(--accent-primary)) 14%, transparent);
		color: var(--tone, var(--accent-primary));
	}

	:host([data-selected]) .option {
		color: var(--tone, var(--accent-primary));
		font-weight: var(--font-weight-semibold);
	}

	:host([data-disabled]) .option {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
		cursor: default;
	}

	.start,
	.end {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
		gap: var(--space-1-5);
	}

	.start.is-empty,
	.end.is-empty {
		display: none;
	}

	.content {
		display: flex;
		flex-direction: column;
		min-width: 0;
		flex: 1 1 auto;
		gap: 1px;
	}

	.label {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.description {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-regular);
		color: var(--text-secondary);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.shortcut {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-regular);
		color: var(--text-secondary);
		flex-shrink: 0;
		margin-inline-start: auto;
	}

	.tick {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
`, G = L(
  (s) => {
    const h = H(), e = B.useConsumer(), y = E.useConsumer(), f = c(), v = c(), m = c(), [b, w] = p(!1), [x, k] = p(!1), [S, z] = p(!1), o = () => {
      w(u(f.current)), k(u(v.current)), z(u(m.current));
    };
    g(o, []);
    const n = s.value ?? "", r = !!(s.isDisabled || y.isDisabled || e.isDisabled), i = e.inList && R(e.selectedValuesKey, n), l = e.inList && e.activeValue != null && e.activeValue === n, D = q(h.current), O = e.inList && e.isFiltering && e.query.trim() !== "" && !F(D, e.query, s.description ?? "", s.keywords ?? "");
    return g(() => {
      l && h.current.scrollIntoView({ block: "nearest" });
    }, [l]), /* @__PURE__ */ t(
      "host",
      {
        shadowDom: !0,
        role: "option",
        "aria-selected": i ? "true" : "false",
        "aria-disabled": r ? "true" : null,
        "data-active": l ? "" : null,
        "data-selected": i ? "" : null,
        "data-disabled": r ? "" : null,
        "data-filtered-out": O ? "" : null,
        children: /* @__PURE__ */ d(
          "div",
          {
            part: "base option",
            class: "option",
            onmouseenter: () => {
              var a;
              r || (a = e.highlightOption) == null || a.call(e, n);
            },
            onmousedown: (a) => a.preventDefault(),
            onclick: () => {
              var a;
              r || (a = e.selectOption) == null || a.call(e, n);
            },
            children: [
              /* @__PURE__ */ t("span", { class: b ? "start" : "start is-empty", children: /* @__PURE__ */ t("slot", { ref: f, name: "start", onslotchange: o }) }),
              /* @__PURE__ */ d("span", { class: "content", children: [
                /* @__PURE__ */ d("span", { part: "label", class: "label", children: [
                  /* @__PURE__ */ t("slot", { ref: v, onslotchange: o }),
                  !x && (s.label || n)
                ] }),
                s.description && /* @__PURE__ */ t("span", { part: "description", class: "description", children: s.description })
              ] }),
              s.shortcut && /* @__PURE__ */ t("span", { class: "shortcut", children: s.shortcut }),
              /* @__PURE__ */ t("span", { class: S ? "end" : "end is-empty", children: /* @__PURE__ */ t("slot", { ref: m, name: "end", onslotchange: o }) }),
              i && /* @__PURE__ */ t("svg", { part: "icon", class: "tick", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ t("polyline", { points: "4 12 10 18 20 6" }) })
            ]
          }
        )
      }
    );
  },
  {
    props: {
      value: { type: String, reflect: !0 },
      label: String,
      description: String,
      shortcut: String,
      keywords: String,
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [A, j]
  }
);
V("z-option", G);
export {
  G as ZOption
};
