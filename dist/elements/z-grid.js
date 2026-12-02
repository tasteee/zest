// @ts-self-types="./z-grid.d.ts"
import { c as w, a as b, j as a, d as y } from "../chunks/define-element-Cn3i3xWi.js";
import { b as C, d as x, a as S, c as j } from "../chunks/box-styles-B6RxKgGE.js";
import { b as X, s as n, r as Y, c as e, i as p } from "../chunks/layout-schema-BbqZvdsh.js";
import { o as v } from "../chunks/prop-types-CXduLMJE.js";
const P = (i) => /^\d+$/.test(i), s = (i) => {
  if (i == null || i === "") return;
  const r = i.trim();
  if (r)
    return P(r) ? `repeat(${r}, minmax(0, 1fr))` : r;
}, G = w`
	:host {
		display: block;
		gap: var(--z-grid-gap, 0);
		row-gap: var(--z-grid-row-gap, var(--z-grid-gap, 0));
		column-gap: var(--z-grid-column-gap, var(--z-grid-gap, 0));
	}

	:host([is-inline]) {
		display: inline-block;
	}

	.base {
		display: grid;
		gap: inherit;
		row-gap: inherit;
		column-gap: inherit;
		grid-template-columns: var(--z-grid-columns, none);
		grid-template-rows: var(--z-grid-rows, none);
		justify-items: var(--z-grid-justify, stretch);
		align-items: var(--z-grid-align, stretch);
		width: 100%;
		height: 100%;
	}

	:host([is-inline]) .base {
		display: inline-grid;
		width: auto;
		height: auto;
	}

	@media (min-width: 40rem) {
		.base {
			grid-template-columns: var(--z-grid-small-columns, var(--z-grid-columns, none));
		}
	}

	@media (min-width: 48rem) {
		.base {
			grid-template-columns: var(
				--z-grid-medium-columns,
				var(--z-grid-small-columns, var(--z-grid-columns, none))
			);
		}
	}

	@media (min-width: 64rem) {
		.base {
			grid-template-columns: var(
				--z-grid-large-columns,
				var(--z-grid-medium-columns, var(--z-grid-small-columns, var(--z-grid-columns, none)))
			);
		}
	}

	@media (min-width: 80rem) {
		.base {
			grid-template-columns: var(
				--z-grid-extra-large-columns,
				var(
					--z-grid-large-columns,
					var(--z-grid-medium-columns, var(--z-grid-small-columns, var(--z-grid-columns, none)))
				)
			);
		}
	}
`, L = {
  columns: String,
  rows: String,
  smallColumns: String,
  mediumColumns: String,
  largeColumns: String,
  extraLargeColumns: String,
  minColumnWidth: String,
  gap: n,
  gapX: n,
  gapY: n,
  alignsX: { type: v("start", "center", "end", "stretch") },
  alignsY: { type: v("start", "center", "end", "stretch") }
}, M = (i) => {
  const r = { ...j(i, "--z-grid") };
  if (i.minColumnWidth)
    r["--z-grid-columns"] = `repeat(auto-fit, minmax(min(${i.minColumnWidth}, 100%), 1fr))`;
  else {
    const c = s(i.columns), u = s(i.smallColumns), z = s(i.mediumColumns), f = s(i.largeColumns), h = s(i.extraLargeColumns);
    c && (r["--z-grid-columns"] = c), u && (r["--z-grid-small-columns"] = u), z && (r["--z-grid-medium-columns"] = z), f && (r["--z-grid-large-columns"] = f), h && (r["--z-grid-extra-large-columns"] = h);
  }
  const l = s(i.rows);
  l && (r["--z-grid-rows"] = l);
  const m = e(i.gap), t = e(i.gapX), g = e(i.gapY);
  m && (r["--z-grid-gap"] = m), t && (r["--z-grid-column-gap"] = t), g && (r["--z-grid-row-gap"] = g);
  const o = p(i.alignsX), d = p(i.alignsY);
  return o && (r["--z-grid-justify"] = o), d && (r["--z-grid-align"] = d), r;
}, V = b(
  (i) => /* @__PURE__ */ a("host", { shadowDom: !0, style: M(i), children: /* @__PURE__ */ a("div", { class: "base", part: "base", children: /* @__PURE__ */ a("slot", {}) }) }),
  {
    props: {
      ...C,
      ...L
    },
    styles: [
      X,
      Y([
        ...x("--z-grid"),
        "--z-grid-gap",
        "--z-grid-row-gap",
        "--z-grid-column-gap",
        "--z-grid-columns",
        "--z-grid-small-columns",
        "--z-grid-medium-columns",
        "--z-grid-large-columns",
        "--z-grid-extra-large-columns",
        "--z-grid-rows",
        "--z-grid-justify",
        "--z-grid-align"
      ]),
      S("--z-grid"),
      G
    ]
  }
);
y("z-grid", V);
export {
  V as ZGrid
};
