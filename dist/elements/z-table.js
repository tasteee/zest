// @ts-self-types="./z-table.d.ts"
import { c as Oe, a as Ke, e as q, u as _e, f as fe, k as F, o as g, j as a, d as Pe } from "../chunks/define-element-Cn3i3xWi.js";
import { i as qe } from "../chunks/interaction-styles-DuizKgDH.js";
import { s as Fe, u as Ve } from "../chunks/accessible-Db6mPmsR.js";
import { u as N } from "../chunks/use-prop-BQfR5v1d.js";
import { u as z } from "../chunks/hooks-Bi6WwU8Q.js";
import { t as We } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { u as Ge } from "../chunks/locale-DQ_PhFLX.js";
import { l as L, o as ge } from "../chunks/prop-types-CXduLMJE.js";
import { s as V, c as ve, T as Ie } from "../chunks/table-context-CwGNDzPt.js";
const Ze = Oe`
	:host {
		display: block;
		width: 100%;
	}

	:host([is-hidden]) {
		display: none;
	}

	.wrap {
		width: 100%;
		overflow: auto;
		max-height: var(--z-table-max-height, none);
		border: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
		border-radius: var(--z-table-radius, var(--radius-lg));
		box-sizing: border-box;
	}

	.wrap:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	/* ── Data-driven native <table> mode ── */

	table {
		width: 100%;
		border-collapse: separate;
		border-spacing: 0;
		font-family: inherit;
	}

	thead {
		background: var(--z-table-header-bg, transparent);
	}

	:host([is-sticky-header]) thead {
		position: sticky;
		inset-block-start: 0;
		z-index: 2;
		background: var(--z-table-header-bg, var(--surface-default));
	}

	thead th {
		text-align: start;
		padding: var(--z-table-cell-padding, var(--space-3-5) var(--space-5));
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-secondary);
		border-bottom: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
		white-space: nowrap;
		background: inherit;
	}

	thead th.is-sortable {
		padding: 0;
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

	thead th.align-center .sort-btn {
		justify-content: center;
	}

	thead th.align-end .sort-btn {
		justify-content: flex-end;
	}

	.sort-btn:hover,
	thead th[aria-sort] .sort-btn {
		color: var(--text-primary);
	}

	.sort-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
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

	thead th[aria-sort] .sort-icon {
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

	thead th[aria-sort='ascending'] .sort-icon .asc {
		opacity: 1;
	}

	thead th[aria-sort='descending'] .sort-icon .desc {
		opacity: 1;
	}

	tbody td {
		padding: var(--z-table-cell-padding, var(--space-4) var(--space-5));
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		border-bottom: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
		vertical-align: middle;
	}

	tbody tr:last-child td {
		border-bottom: none;
	}

	:host([is-clickable]) tbody tr.data-row:not(.is-disabled) {
		cursor: pointer;
	}

	tbody tr.data-row {
		transition: background-color var(--motion-instant) var(--ease-enter);
	}

	tbody tr.data-row:not(.is-disabled):hover {
		background: var(--z-table-row-hover-bg, color-mix(in oklch, var(--text-primary) 4%, transparent));
	}

	tbody tr.data-row.is-selected {
		background: var(--z-table-row-selected-bg, color-mix(in oklch, var(--accent-primary) 8%, transparent));
	}

	tbody tr.data-row.is-disabled {
		opacity: var(--control-disabled-opacity);
	}

	:host([is-striped]) tbody tr.data-row.is-even:not(.is-selected) {
		background: var(--z-table-row-stripe-bg, color-mix(in oklch, var(--text-primary) 3%, transparent));
	}

	.aux-col {
		width: 2.5rem;
		padding: var(--space-2) var(--space-2-5);
		text-align: center;
	}

	.detail-row td {
		padding: var(--space-3-5) var(--space-5);
		background: color-mix(in oklch, var(--text-primary) 2%, transparent);
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}

	.align-end {
		text-align: end;
	}
	.align-center {
		text-align: center;
	}
	.is-mono {
		font-family: var(--font-mono);
		font-size: var(--font-size-sm);
	}

	tbody tr.data-row:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -3px;
	}

	.empty {
		padding: var(--space-10);
		text-align: center;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}

	/* ── Checkbox & expand button (data mode) ── */

	.check-wrap {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		vertical-align: middle;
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

	@media (pointer: coarse) {
		.check-wrap::after,
		.expand-btn::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}

	/* ── Loading skeleton rows ── */

	.skeleton-bar {
		display: block;
		height: 0.875rem;
		width: 70%;
		border-radius: var(--radius-sm);
		background: linear-gradient(
			90deg,
			color-mix(in oklch, var(--text-primary) 7%, transparent) 0%,
			color-mix(in oklch, var(--text-primary) 13%, transparent) 50%,
			color-mix(in oklch, var(--text-primary) 7%, transparent) 100%
		);
		background-size: 200% 100%;
		animation: z-table-shimmer 1.4s ease-in-out infinite;
	}

	@keyframes z-table-shimmer {
		from {
			background-position: 200% 0;
		}
		to {
			background-position: -200% 0;
		}
	}

	/* ── Declarative composable mode (CSS Subgrid) ── */

	.grid-table {
		display: grid;
		grid-template-columns: var(--_table-columns, minmax(0, 1fr));
		width: 100%;
		min-width: max-content;
	}

	:host([is-striped]) .grid-table ::slotted(z-table-row:nth-of-type(even)) {
		background: var(--z-table-row-stripe-bg, color-mix(in oklch, var(--text-primary) 3%, transparent));
	}

	:host([is-loading]) .grid-table ::slotted(z-table-row) {
		display: none;
	}

	.grid-skeleton-row {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		border-bottom: var(--control-border-width) solid var(--z-table-border-color, var(--border-default));
	}

	.grid-skeleton-row:last-child {
		border-bottom: none;
	}

	.grid-skeleton-cell {
		display: flex;
		align-items: center;
		padding: var(--z-table-cell-padding, var(--space-4) var(--space-5));
	}

	.grid-empty {
		grid-column: 1 / -1;
		padding: var(--space-10);
		text-align: center;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
	}

	.slot-probe {
		display: none;
	}

	.rendered-node {
		display: contents;
	}
`, Je = "a[href], button, input, select, textarea, summary, z-button, z-link, z-checkbox, z-switch, z-menu, z-popover", ye = (t, c) => {
  for (const b of t.composedPath()) {
    if (b === c) break;
    if (b instanceof HTMLElement && b.matches(Je)) return !0;
  }
  return !1;
}, xe = (t, c) => t.id != null && String(t.id) !== "" ? String(t.id) : String(c), W = ["65%", "82%", "52%", "74%", "60%", "45%"], Qe = (t, c) => {
  const b = t.moveBefore;
  if (typeof b == "function")
    try {
      b.call(t, c, null);
      return;
    } catch {
    }
  t.appendChild(c);
}, Ue = (t, c, b, j, M) => {
  const h = c[t.key];
  if (typeof t.render != "function")
    return String(h ?? "");
  const S = t.render(h, c, j);
  if (S == null || S === !1) return "";
  if (typeof HTMLElement < "u" && S instanceof HTMLElement) {
    const x = `${b}::${t.key}`;
    return M.set(x, S), /* @__PURE__ */ a("span", { class: "rendered-node", "data-render-key": x, staticNode: !0 });
  }
  return String(S);
}, Xe = (t) => {
  if (!t) return !1;
  for (const c of t.children)
    if (c.localName === "z-table-head" || c.localName === "z-table-row") return !0;
  return !1;
}, Ye = Ke(
  (t) => {
    const c = Ge(), b = _e(), j = fe(), M = Ve(), [h, S] = N("sortBy"), [x, ke] = N("sortDirection"), [X, Y] = N("selectedRows"), [ee, we] = N("expandedRows"), [te] = N("hiddenColumns"), [Se, ze] = z(!1), C = Se || Xe(b.current), [Ce, Re] = z("minmax(0, 1fr)"), [Ae, Be] = z(1), [re, De] = z([]), [Te, oe] = z(""), [ae, Ee] = z(0), [G, Ne] = z(!1), R = t.selectionMode || "none", p = R !== "none", v = !!t.isExpandable, A = !!t.isLoading, ne = Number(t.loadingRows) > 0 ? Math.min(20, Math.floor(Number(t.loadingRows))) : 5, I = Array.isArray(te) ? te : [], $ = Array.isArray(X) ? X : [], H = Array.isArray(ee) ? ee : [], ie = new Set(I), O = new Set($), se = new Set(H), K = () => {
      const o = [...b.current.children], r = o.find((i) => i.localName === "z-table-head"), n = o.filter((i) => i.localName === "z-table-row"), s = !!(r || n.length > 0);
      if (ze((i) => i === s ? i : s), !s) return;
      const u = n.filter((i) => !i.hasAttribute("is-disabled") && !i.hasAttribute("is-hidden")).map((i, y) => i.getAttribute("row-id") || String(y)), k = u.join("\0");
      De((i) => i.join("\0") === k ? i : u);
      const w = (r == null ? void 0 : r.querySelector("z-table-row")) ?? n[0], l = (w ? [...w.children].filter((i) => i.localName === "z-table-cell") : []).filter((i) => {
        if (i.hasAttribute("is-hidden")) return !1;
        const y = i.getAttribute("column");
        return !y || !ie.has(y);
      }), B = [];
      v && B.push("2.5rem"), p && B.push("2.75rem");
      const E = l.map((i) => {
        var y;
        return ((y = i.getAttribute("width")) == null ? void 0 : y.trim()) || "minmax(min-content, 1fr)";
      });
      E.length === 0 ? B.push("minmax(0, 1fr)") : B.push(...E);
      const d = Math.max(1, l.length), m = B.join(" ");
      Be((i) => i === d ? i : d), Re((i) => i === m ? i : m);
    };
    F(() => {
      K();
      const e = b.current, o = new MutationObserver(() => {
        K(), Ee((r) => r + 1);
      });
      return o.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["column", "width", "row-id", "is-hidden", "is-disabled"] }), () => o.disconnect();
    }, [v, p, V(I)]), F(() => {
      var E;
      if (!C || !h || t.isSortManual) return;
      const e = b.current, o = [...e.children].find((d) => d.localName === "z-table-head"), r = o ? [...((E = o.querySelector("z-table-row")) == null ? void 0 : E.children) ?? []].filter((d) => d.localName === "z-table-cell") : [], n = r.find((d) => d.getAttribute("column") === h), s = r.indexOf(n), u = (n == null ? void 0 : n.getAttribute("sort-type")) ?? "text", k = x === "descending" ? "descending" : "ascending", w = [...e.children].filter((d) => d.localName === "z-table-row");
      if (w.length < 2) return;
      const T = (d) => {
        var y;
        const m = [...d.children].filter((U) => U.localName === "z-table-cell"), i = m.find((U) => U.getAttribute("column") === h) ?? (s >= 0 ? m[s] : void 0);
        return i ? i.getAttribute("sort-value") ?? ((y = i.textContent) == null ? void 0 : y.trim()) ?? "" : "";
      }, l = w.map((d, m) => ({ row: d, idx: m, val: T(d) }));
      if (l.sort((d, m) => {
        const i = ve(d.val, m.val, u, k);
        return i !== 0 ? i : d.idx - m.idx;
      }), !l.every((d, m) => d.row === w[m]))
        for (const d of l) Qe(e, d.row);
    }, [C, h, x, t.isSortManual, ae]);
    const le = Array.isArray(t.columns) ? t.columns : [], Z = Array.isArray(t.rows) ? t.rows : [], _ = le.filter((e) => !ie.has(e.key)), J = (() => {
      if (!h || t.isSortManual) return Z;
      const e = le.find((r) => r.key === h);
      if (!e) return Z;
      const o = x === "descending" ? "descending" : "ascending";
      return Z.map((r, n) => ({ row: r, idx: n })).sort((r, n) => {
        const s = ve(r.row[e.key], n.row[e.key], e.sortType ?? "text", o);
        return s !== 0 ? s : r.idx - n.idx;
      }).map((r) => r.row);
    })(), P = C ? re : J.filter((e) => !e.isDisabled).map((e, o) => xe(e, o)), ce = P.filter((e) => O.has(e)).length, f = P.length > 0 && ce === P.length, D = ce > 0 && !f, Le = (e, o) => {
      const r = c(o), n = c("sortedBy", { column: e, direction: r });
      oe(""), requestAnimationFrame(() => oe(n));
    }, de = (e, o) => {
      const r = h === e && x === "ascending" ? "descending" : "ascending";
      S(e), ke(r), t.sort({ column: e, direction: r }), Le(o, r);
    }, ue = (e) => {
      if (!p) return;
      let o;
      R === "single" ? o = O.has(e) ? [] : [e] : o = O.has(e) ? $.filter((r) => r !== e) : [...$, e], Y(o), t.selectionchange({ selected: o });
    }, be = () => {
      if (R !== "multiple") return;
      const e = f ? [] : [...P];
      Y(e), t.selectionchange({ selected: e });
    }, he = (e) => {
      if (!v) return;
      const o = !se.has(e), r = o ? [...H, e] : H.filter((n) => n !== e);
      we(r), t.rowexpand({ rowId: e, isExpanded: o, expanded: r });
    }, je = (e, o) => {
      const s = [...b.current.children].filter((u) => u.localName === "z-table-row").indexOf(o);
      t.rowclick({ rowId: e, index: s >= 0 ? s : 0 });
    };
    Ie.useProvider({
      inTable: !0,
      sortBy: h,
      sortDirection: h ? x || "ascending" : void 0,
      selectionMode: R,
      selectedRowsKey: V($),
      expandedRowsKey: V(H),
      hiddenColumnsKey: V(I),
      isStickyHeader: !!t.isStickyHeader,
      isStriped: !!t.isStriped,
      isClickable: !!t.isClickable,
      isExpandable: v,
      isLoading: A,
      allSelected: f,
      someSelected: D,
      hasGridRole: p,
      requestSort: de,
      toggleRowSelect: ue,
      toggleSelectAll: be,
      toggleRowExpand: he,
      activateRow: je
    });
    const Me = (e) => [e.align ? `align-${e.align}` : "", e.isMono ? "is-mono" : ""].filter(Boolean).join(" ") || void 0, pe = _.length + (p ? 1 : 0) + (v ? 1 : 0) || 1, $e = t.caption || M || c("table"), He = Ae + (p ? 1 : 0) + (v ? 1 : 0), Q = /* @__PURE__ */ new Map(), me = fe(Q);
    return me.current = Q, F(() => {
      var r;
      const e = (r = b.current) == null ? void 0 : r.shadowRoot;
      if (!e) return;
      const o = e.querySelectorAll("[data-render-key]");
      for (const n of o) {
        const s = n.getAttribute("data-render-key"), u = s ? me.current.get(s) : void 0;
        u && n.firstChild !== u && n.replaceChildren(u);
      }
    }), F(() => {
      const e = j.current;
      if (!e) return;
      let o = 0;
      const r = () => {
        const u = e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1;
        Ne((k) => k === u ? k : u);
      }, n = () => {
        o || (o = requestAnimationFrame(() => {
          o = 0, r();
        }));
      };
      n();
      let s;
      return typeof ResizeObserver < "u" && (s = new ResizeObserver(n), s.observe(e), e.firstElementChild && s.observe(e.firstElementChild)), () => {
        o && cancelAnimationFrame(o), s == null || s.disconnect();
      };
    }, [C, ae, t.rows, t.columns, t.isStickyHeader]), /* @__PURE__ */ g("host", { shadowDom: !0, children: [
      /* @__PURE__ */ g(
        "div",
        {
          ref: j,
          class: "wrap",
          part: "base",
          tabindex: G ? "0" : void 0,
          role: G ? "region" : void 0,
          "aria-label": G ? $e : void 0,
          children: [
            C ? /* @__PURE__ */ g(
              "div",
              {
                class: "grid-table",
                role: p ? "grid" : "table",
                "aria-label": t.caption || M || void 0,
                "aria-multiselectable": R === "multiple" ? "true" : void 0,
                "aria-busy": A ? "true" : void 0,
                style: `--_table-columns: ${Ce}`,
                children: [
                  /* @__PURE__ */ a("slot", { onslotchange: K }),
                  A && Array.from({ length: ne }).map((e, o) => /* @__PURE__ */ a("div", { class: "grid-skeleton-row", role: "row", part: "row", "aria-hidden": "true", children: Array.from({ length: He }).map((r, n) => /* @__PURE__ */ a("div", { class: "grid-skeleton-cell", role: "cell", part: "cell", children: /* @__PURE__ */ a(
                    "span",
                    {
                      class: "skeleton-bar",
                      style: `width: ${W[(o + n) % W.length]}`
                    }
                  ) }, `sc-${n}`)) }, `skel-${o}`)),
                  !A && re.length === 0 && /* @__PURE__ */ a("div", { class: "grid-empty", role: "row", part: "row", children: /* @__PURE__ */ a("span", { role: "cell", part: "cell", children: t.emptyLabel || c("noData") }) })
                ]
              }
            ) : /* @__PURE__ */ g("table", { "aria-busy": A ? "true" : void 0, children: [
              t.caption && /* @__PURE__ */ a("caption", { class: "sr-only", children: t.caption }),
              /* @__PURE__ */ a("thead", { part: "header", children: /* @__PURE__ */ g("tr", { part: "row", children: [
                v && /* @__PURE__ */ a("th", { scope: "col", class: "aux-col", part: "cell", children: /* @__PURE__ */ a("span", { class: "sr-only", children: c("expandRow") }) }),
                p && /* @__PURE__ */ a("th", { scope: "col", class: "aux-col", part: "cell", children: R === "multiple" ? /* @__PURE__ */ g("label", { class: "check-wrap", children: [
                  /* @__PURE__ */ a(
                    "input",
                    {
                      type: "checkbox",
                      class: "check-input",
                      part: "control",
                      checked: f,
                      indeterminate: D && !f,
                      "aria-label": c("selectAll"),
                      "aria-checked": D && !f ? "mixed" : f ? "true" : "false",
                      onchange: (e) => {
                        e.stopPropagation(), be();
                      }
                    }
                  ),
                  /* @__PURE__ */ a(
                    "span",
                    {
                      class: `check-box${D && !f ? " is-indeterminate" : f ? " is-checked" : ""}`,
                      "aria-hidden": "true",
                      children: D && !f ? /* @__PURE__ */ a("span", { class: "check-dash" }) : f && /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ a("polyline", { points: "4 12 10 18 20 6" }) })
                    }
                  )
                ] }) : /* @__PURE__ */ a("span", { class: "sr-only", children: c("selectRow") }) }),
                _.map((e) => {
                  const r = !!e.isSortable && h === e.key ? x || "ascending" : void 0, n = [e.align ? `align-${e.align}` : "", e.isSortable ? "is-sortable" : ""].filter(Boolean).join(" ") || void 0;
                  return /* @__PURE__ */ a(
                    "th",
                    {
                      scope: "col",
                      part: "cell",
                      class: n,
                      style: e.width ? `width: ${e.width}` : void 0,
                      "aria-sort": r,
                      children: e.isSortable ? /* @__PURE__ */ g(
                        "button",
                        {
                          type: "button",
                          class: "sort-btn",
                          part: "trigger",
                          onclick: () => de(e.key, e.label),
                          children: [
                            /* @__PURE__ */ a("span", { children: e.label }),
                            /* @__PURE__ */ a("span", { class: "sort-icon", "aria-hidden": "true", children: /* @__PURE__ */ g("svg", { viewBox: "0 0 16 16", children: [
                              /* @__PURE__ */ a("polyline", { class: "asc", points: "5 6 8 3 11 6" }),
                              /* @__PURE__ */ a("polyline", { class: "desc", points: "5 10 8 13 11 10" })
                            ] }) })
                          ]
                        }
                      ) : e.label
                    },
                    e.key
                  );
                })
              ] }) }),
              /* @__PURE__ */ a("tbody", { part: "body", children: A ? Array.from({ length: ne }).map((e, o) => /* @__PURE__ */ g("tr", { part: "row", "aria-hidden": "true", children: [
                v && /* @__PURE__ */ a("td", { part: "cell", class: "aux-col" }),
                p && /* @__PURE__ */ a("td", { part: "cell", class: "aux-col" }),
                _.map((r, n) => /* @__PURE__ */ a("td", { part: "cell", children: /* @__PURE__ */ a(
                  "span",
                  {
                    class: "skeleton-bar",
                    style: `width: ${W[(o + n) % W.length]}`
                  }
                ) }, r.key))
              ] }, `skel-${o}`)) : J.length === 0 ? /* @__PURE__ */ a("tr", { part: "row", children: /* @__PURE__ */ a("td", { part: "cell", class: "empty", colspan: String(pe), children: t.emptyLabel || c("noData") }) }) : J.flatMap((e, o) => {
                const r = xe(e, o), n = !!e.isDisabled, s = p && O.has(r), u = v && se.has(r), k = !!e.details, w = [
                  "data-row",
                  o % 2 === 1 ? "is-even" : "",
                  s ? "is-selected" : "",
                  n ? "is-disabled" : ""
                ].filter(Boolean).join(" "), T = /* @__PURE__ */ g(
                  "tr",
                  {
                    part: "row",
                    class: w,
                    "aria-selected": p ? s ? "true" : "false" : void 0,
                    tabindex: t.isClickable && !n ? "0" : void 0,
                    onclick: (l) => {
                      !t.isClickable || n || ye(l, l.currentTarget) || t.rowclick({ row: e, rowId: r, index: o });
                    },
                    onkeydown: (l) => {
                      !t.isClickable || n || l.key !== "Enter" && l.key !== " " || ye(l, l.currentTarget) || (l.preventDefault(), t.rowclick({ row: e, rowId: r, index: o }));
                    },
                    children: [
                      v && /* @__PURE__ */ a("td", { part: "cell", class: "aux-col", children: k && /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          class: "expand-btn",
                          part: "trigger",
                          "aria-expanded": u ? "true" : "false",
                          "aria-label": c(u ? "collapseRow" : "expandRow"),
                          onclick: (l) => {
                            l.stopPropagation(), he(r);
                          },
                          children: /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ a("polyline", { points: "9 6 15 12 9 18" }) })
                        }
                      ) }),
                      p && /* @__PURE__ */ a("td", { part: "cell", class: "aux-col", children: /* @__PURE__ */ g("label", { class: "check-wrap", onclick: (l) => l.stopPropagation(), children: [
                        /* @__PURE__ */ a(
                          "input",
                          {
                            type: "checkbox",
                            class: "check-input",
                            part: "control",
                            checked: s,
                            disabled: n,
                            "aria-label": c("selectRow"),
                            "aria-checked": s ? "true" : "false",
                            onchange: (l) => {
                              l.stopPropagation(), n || ue(r);
                            }
                          }
                        ),
                        /* @__PURE__ */ a("span", { class: `check-box${s ? " is-checked" : ""}`, "aria-hidden": "true", children: s && /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ a("polyline", { points: "4 12 10 18 20 6" }) }) })
                      ] }) }),
                      _.map((l) => /* @__PURE__ */ a("td", { part: "cell", class: Me(l), children: Ue(l, e, r, o, Q) }, l.key))
                    ]
                  },
                  r
                );
                return u && k ? [
                  T,
                  /* @__PURE__ */ a("tr", { part: "row", class: "detail-row", children: /* @__PURE__ */ a("td", { part: "cell", colspan: String(pe), children: e.details }) }, `${r}-detail`)
                ] : [T];
              }) })
            ] }),
            !C && /* @__PURE__ */ a("div", { class: "slot-probe", children: /* @__PURE__ */ a("slot", { onslotchange: K }) })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { class: "sr-only", role: "status", "aria-live": "polite", children: Te })
    ] });
  },
  {
    props: {
      columns: { type: L() },
      rows: { type: L() },
      caption: String,
      emptyLabel: String,
      isStriped: { type: Boolean, reflect: !0 },
      isClickable: { type: Boolean, reflect: !0 },
      isStickyHeader: { type: Boolean, reflect: !0 },
      isLoading: { type: Boolean, reflect: !0 },
      loadingRows: { type: Number, reflect: !0 },
      selectionMode: { type: ge("none", "single", "multiple"), reflect: !0 },
      selectedRows: { type: L() },
      isExpandable: { type: Boolean, reflect: !0 },
      expandedRows: { type: L() },
      sortBy: { type: String, reflect: !0 },
      sortDirection: { type: ge("ascending", "descending"), reflect: !0 },
      isSortManual: { type: Boolean, reflect: !0 },
      hiddenColumns: { type: L() },
      isHidden: { type: Boolean, reflect: !0 },
      rowclick: q({ bubbles: !0, composed: !0 }),
      sort: q({ bubbles: !0, composed: !0 }),
      selectionchange: q({ bubbles: !0, composed: !0 }),
      rowexpand: q({ bubbles: !0, composed: !0 })
    },
    styles: [We, Ze, qe, Fe]
  }
);
Pe("z-table", Ye);
export {
  Ye as ZTable
};
