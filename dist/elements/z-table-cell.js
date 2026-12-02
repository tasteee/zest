// @ts-self-types="./z-table-cell.d.ts"
import { c as g, a as p, u as y, j as t, o as a, d as b } from "../chunks/define-element-Cn3i3xWi.js";
import { i as x } from "../chunks/interaction-styles-DuizKgDH.js";
import { T as v, a as w, h as z } from "../chunks/table-context-CwGNDzPt.js";
import { o as s } from "../chunks/prop-types-CXduLMJE.js";
const S = g`
	:host {
		display: flex;
		align-items: center;
		min-width: 0;
		box-sizing: border-box;
	}

	:host([is-hidden]),
	:host([data-column-hidden]) {
		display: none;
	}

	.cell {
		display: flex;
		align-items: center;
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
		padding: var(--z-table-cell-padding, var(--space-4) var(--space-5));
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		text-align: start;
	}

	.cell.is-header {
		padding: var(--z-table-cell-padding, var(--space-3-5) var(--space-5));
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-secondary);
		white-space: nowrap;
	}

	.cell.is-sortable {
		padding: 0;
	}

	.cell.align-center {
		justify-content: center;
		text-align: center;
	}

	.cell.align-end {
		justify-content: flex-end;
		text-align: end;
	}

	.cell.is-mono {
		font-family: var(--font-mono);
		font-size: var(--font-size-sm);
	}

	.sort-btn {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		width: 100%;
		min-block-size: 24px;
		box-sizing: border-box;
		padding: var(--z-table-cell-padding, var(--space-3-5) var(--space-5));
		border: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		letter-spacing: inherit;
		text-transform: inherit;
		text-align: inherit;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.cell.align-center .sort-btn {
		justify-content: center;
	}

	.cell.align-end .sort-btn {
		justify-content: flex-end;
	}

	.sort-btn:hover {
		color: var(--text-primary);
	}

	.sort-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
	}

	:host([aria-sort]) .sort-btn {
		color: var(--text-primary);
	}

	.sort-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 0.875rem;
		height: 0.875rem;
		opacity: 0.45;
		transition: opacity var(--motion-fast) var(--ease-enter);
	}

	:host([aria-sort]) .sort-icon {
		opacity: 1;
		color: var(--accent-primary);
	}

	.sort-icon svg {
		width: 100%;
		height: 100%;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.sort-icon .asc,
	.sort-icon .desc {
		opacity: 0.35;
	}

	:host([aria-sort='ascending']) .sort-icon .asc {
		opacity: 1;
	}

	:host([aria-sort='descending']) .sort-icon .desc {
		opacity: 1;
	}
`, C = p(
  (e) => {
    const l = y(), n = v.useConsumer(), c = w.useConsumer(), o = !!e.isHeader || c.inHead, d = !!e.column && z(n.hiddenColumnsKey, e.column), r = o && !!e.isSortable && !!e.column, u = r && n.sortBy === e.column ? n.sortDirection || "ascending" : void 0, m = o ? "columnheader" : n.hasGridRole ? "gridcell" : "cell", h = [
      "cell",
      o ? "is-header" : "",
      r ? "is-sortable" : "",
      e.align && e.align !== "start" ? `align-${e.align}` : "",
      e.isMono ? "is-mono" : ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ t(
      "host",
      {
        shadowDom: !0,
        role: m,
        "aria-sort": u,
        "data-header": o ? "" : null,
        "data-column-hidden": d ? "" : null,
        children: /* @__PURE__ */ t("div", { class: h, part: "base cell", children: r ? /* @__PURE__ */ a("button", { type: "button", class: "sort-btn", part: "trigger", onclick: () => {
          var i;
          if (!e.column) return;
          const f = (l.current.textContent || e.column).replace(/\s+/g, " ").trim();
          (i = n.requestSort) == null || i.call(n, e.column, f);
        }, children: [
          /* @__PURE__ */ t("span", { class: "sort-label", children: /* @__PURE__ */ t("slot", {}) }),
          /* @__PURE__ */ t("span", { class: "sort-icon", part: "icon", "aria-hidden": "true", children: /* @__PURE__ */ a("svg", { viewBox: "0 0 16 16", children: [
            /* @__PURE__ */ t("polyline", { class: "asc", points: "5 6 8 3 11 6" }),
            /* @__PURE__ */ t("polyline", { class: "desc", points: "5 10 8 13 11 10" })
          ] }) })
        ] }) : /* @__PURE__ */ t("slot", {}) })
      }
    );
  },
  {
    props: {
      column: { type: String, reflect: !0 },
      align: { type: s("start", "center", "end"), reflect: !0 },
      width: { type: String, reflect: !0 },
      isHeader: { type: Boolean, reflect: !0 },
      isSortable: { type: Boolean, reflect: !0 },
      sortType: { type: s("text", "number", "date"), reflect: !0 },
      sortValue: { type: String, reflect: !0 },
      isMono: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [S, x]
  }
);
b("z-table-cell", C);
export {
  C as ZTableCell
};
