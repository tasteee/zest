// @ts-self-types="./z-table-row.d.ts"
import { c as E, a as C, u as j, f as k, k as D, j as r, o as v, d as T } from "../chunks/define-element-Cn3i3xWi.js";
import { i as B } from "../chunks/interaction-styles-DuizKgDH.js";
import { s as H } from "../chunks/accessible-Db6mPmsR.js";
import { T as I, a as P, h as y } from "../chunks/table-context-CwGNDzPt.js";
import { h as K } from "../chunks/slot-BEZITgh8.js";
import { u as A } from "../chunks/locale-DQ_PhFLX.js";
import { u as G } from "../chunks/hooks-Bi6WwU8Q.js";
const L = E`
	:host {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		transition: background-color var(--motion-instant) var(--ease-enter);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([data-disabled]) {
		opacity: var(--control-disabled-opacity);
	}

	.base {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		border-bottom: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
	}

	:host(:not([data-header]):last-of-type) .base {
		border-bottom: none;
	}

	.row {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		align-items: stretch;
	}

	:host([data-clickable]:not([data-header]):not([data-disabled])) .row {
		cursor: pointer;
	}

	:host(:not([data-header]):not([data-disabled])) .row:hover {
		background: var(--z-table-row-hover-bg, color-mix(in oklch, var(--text-primary) 4%, transparent));
	}

	:host([data-selected]:not([data-header])) .base {
		background: var(--z-table-row-selected-bg, color-mix(in oklch, var(--accent-primary) 8%, transparent));
	}

	:host([data-clickable]:not([data-header]):not([data-disabled])) .row:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -3px;
	}

	.aux-cell {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-2) var(--space-2-5);
		box-sizing: border-box;
	}

	.aux-cell.is-header {
		padding-block: var(--space-3);
	}

	.check-wrap {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
	}

	.check-input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		margin: 0;
	}

	.check-box {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1rem;
		height: 1rem;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-sm);
		background: var(--control-surface);
		color: var(--on-accent);
		box-sizing: border-box;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.check-wrap:hover .check-box {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}

	.check-box.is-checked,
	.check-box.is-indeterminate {
		background: var(--accent-primary);
		border-color: var(--accent-primary);
	}

	.check-input:focus-visible + .check-box {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.check-box svg {
		width: 0.7rem;
		height: 0.7rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.check-dash {
		width: 60%;
		height: 2px;
		border-radius: var(--radius-xs);
		background: var(--on-accent);
	}

	.expand-btn {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.5rem;
		height: 1.5rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.expand-btn[hidden] {
		visibility: hidden;
		pointer-events: none;
	}

	.expand-btn:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.expand-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.expand-btn svg {
		width: 0.875rem;
		height: 0.875rem;
		fill: none;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform var(--motion-fast) var(--ease-enter);
	}

	.expand-btn[aria-expanded='true'] svg {
		transform: rotate(90deg);
	}

	.detail {
		grid-column: 1 / -1;
		padding: var(--space-3-5) var(--space-5);
		border-top: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
		background: color-mix(in oklch, var(--text-primary) 2%, transparent);
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
	}

	.detail[hidden] {
		display: none;
	}

	@media (pointer: coarse) {
		.check-wrap::after,
		.expand-btn::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
`, M = 'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"]), z-button, z-link, z-checkbox, z-switch, z-radio, z-input, z-select, z-combobox, z-menu, z-popover, z-toggle-button, z-chip', w = (s, n) => {
  for (const i of s.composedPath()) {
    if (i === n) break;
    if (i instanceof HTMLElement && i.matches(M)) return !0;
  }
  return !1;
}, O = (s, n) => {
  if (n) return n;
  const i = s.parentElement;
  if (!i) return "0";
  const p = [...i.children].filter((h) => h.localName === "z-table-row").indexOf(s);
  return String(p >= 0 ? p : 0);
}, N = C(
  (s) => {
    const n = A(), i = j(), l = k(), p = k(), [h, R] = G(!1), e = I.useConsumer(), a = P.useConsumer().inHead, x = () => {
      const t = K(p.current);
      R((o) => o === t ? o : t);
    };
    D(x, []);
    const c = a ? "" : O(i.current, s.rowId), u = !!s.isDisabled, g = e.selectionMode !== "none", d = !a && g && y(e.selectedRowsKey, c), b = !a && e.isExpandable && y(e.expandedRowsKey, c), m = !a && e.isClickable && !u, z = (t) => {
      var o;
      !m || !l.current || w(t, l.current) || (o = e.activateRow) == null || o.call(e, c, i.current);
    }, S = (t) => {
      var o;
      !m || !l.current || t.key !== "Enter" && t.key !== " " || w(t, l.current) || (t.preventDefault(), (o = e.activateRow) == null || o.call(e, c, i.current));
    }, f = e.someSelected && !e.allSelected;
    return /* @__PURE__ */ r(
      "host",
      {
        shadowDom: !0,
        role: "row",
        "aria-selected": !a && g ? d ? "true" : "false" : void 0,
        "aria-disabled": u ? "true" : void 0,
        "data-header": a ? "" : null,
        "data-selected": d ? "" : null,
        "data-expanded": b ? "" : null,
        "data-clickable": m ? "" : null,
        "data-disabled": u ? "" : null,
        children: /* @__PURE__ */ v("div", { class: "base", part: "base", children: [
          /* @__PURE__ */ v(
            "div",
            {
              ref: l,
              class: "row",
              part: "row",
              tabindex: m ? "0" : void 0,
              onclick: z,
              onkeydown: S,
              children: [
                e.isExpandable && /* @__PURE__ */ r(
                  "div",
                  {
                    class: a ? "aux-cell is-header" : "aux-cell",
                    role: a ? "columnheader" : e.hasGridRole ? "gridcell" : "cell",
                    part: "cell",
                    children: a ? /* @__PURE__ */ r("span", { class: "sr-only", children: n("expandRow") }) : /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        class: "expand-btn",
                        part: "trigger",
                        hidden: !h,
                        "aria-expanded": b ? "true" : "false",
                        "aria-label": n(b ? "collapseRow" : "expandRow"),
                        onclick: (t) => {
                          var o;
                          t.stopPropagation(), (o = e.toggleRowExpand) == null || o.call(e, c);
                        },
                        children: /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ r("polyline", { points: "9 6 15 12 9 18" }) })
                      }
                    )
                  }
                ),
                g && /* @__PURE__ */ r(
                  "div",
                  {
                    class: a ? "aux-cell is-header" : "aux-cell",
                    role: a ? "columnheader" : e.hasGridRole ? "gridcell" : "cell",
                    part: "cell",
                    children: a ? e.selectionMode === "multiple" ? /* @__PURE__ */ v("label", { class: "check-wrap", onclick: (t) => t.stopPropagation(), children: [
                      /* @__PURE__ */ r(
                        "input",
                        {
                          type: "checkbox",
                          class: "check-input",
                          part: "control",
                          checked: e.allSelected,
                          indeterminate: f,
                          "aria-label": n("selectAll"),
                          "aria-checked": f ? "mixed" : e.allSelected ? "true" : "false",
                          onchange: (t) => {
                            var o;
                            t.stopPropagation(), (o = e.toggleSelectAll) == null || o.call(e);
                          }
                        }
                      ),
                      /* @__PURE__ */ r(
                        "span",
                        {
                          class: `check-box${f ? " is-indeterminate" : e.allSelected ? " is-checked" : ""}`,
                          "aria-hidden": "true",
                          children: f ? /* @__PURE__ */ r("span", { class: "check-dash" }) : e.allSelected && /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ r("polyline", { points: "4 12 10 18 20 6" }) })
                        }
                      )
                    ] }) : /* @__PURE__ */ r("span", { class: "sr-only", children: n("selectRow") }) : /* @__PURE__ */ v("label", { class: "check-wrap", onclick: (t) => t.stopPropagation(), children: [
                      /* @__PURE__ */ r(
                        "input",
                        {
                          type: "checkbox",
                          class: "check-input",
                          part: "control",
                          checked: d,
                          disabled: u,
                          "aria-label": n("selectRow"),
                          "aria-checked": d ? "true" : "false",
                          onchange: (t) => {
                            var o;
                            t.stopPropagation(), u || (o = e.toggleRowSelect) == null || o.call(e, c);
                          }
                        }
                      ),
                      /* @__PURE__ */ r("span", { class: `check-box${d ? " is-checked" : ""}`, "aria-hidden": "true", children: d && /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ r("polyline", { points: "4 12 10 18 20 6" }) }) })
                    ] })
                  }
                ),
                /* @__PURE__ */ r("slot", {})
              ]
            }
          ),
          /* @__PURE__ */ r(
            "div",
            {
              class: "detail",
              part: "body",
              role: e.hasGridRole ? "gridcell" : "cell",
              hidden: !b || !h,
              children: /* @__PURE__ */ r("slot", { ref: p, name: "detail", onslotchange: x })
            }
          )
        ] })
      }
    );
  },
  {
    props: {
      rowId: { type: String, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [L, B, H]
  }
);
T("z-table-row", N);
export {
  N as ZTableRow
};
