import { c as w } from "./define-element-Cn3i3xWi.js";
import { d as j, a as v, c as k } from "./box-styles-B6RxKgGE.js";
import { s as i, r as p, c, g as $, h as f } from "./layout-schema-BbqZvdsh.js";
import { o as h } from "./prop-types-CXduLMJE.js";
const A = {
  gap: i,
  gapX: i,
  gapY: i,
  alignsX: { type: h("start", "center", "end", "between", "around", "evenly", "stretch") },
  alignsY: { type: h("start", "center", "end", "between", "around", "evenly", "stretch") },
  doesWrap: { type: Boolean, reflect: !0 }
}, b = {
  small: "40rem",
  medium: "48rem",
  large: "64rem",
  "extra-large": "80rem"
}, L = (t) => p([
  ...j(t),
  `${t}-gap`,
  `${t}-row-gap`,
  `${t}-column-gap`,
  `${t}-justify`,
  `${t}-align`,
  `${t}-stacked-justify`,
  `${t}-stacked-align`
]), M = (t, a) => [
  v(t),
  w`
		:host {
			display: flex;
			flex-direction: ${a};
			gap: var(${t}-gap, 0);
			row-gap: var(${t}-row-gap, var(${t}-gap, 0));
			column-gap: var(${t}-column-gap, var(${t}-gap, 0));
			justify-content: var(${t}-justify, flex-start);
			align-items: var(${t}-align, stretch);
		}

		:host([is-inline]) {
			display: inline-flex;
		}

		:host([does-wrap]) {
			flex-wrap: wrap;
		}

		.base {
			display: flex;
			flex-direction: inherit;
			align-items: inherit;
			justify-content: inherit;
			flex-wrap: inherit;
			gap: inherit;
			row-gap: inherit;
			column-gap: inherit;
			flex: 1 1 auto;
			min-width: 0;
			min-height: 0;
		}
	`
], S = (t, a, e) => {
  const s = "@media (max-width: calc(" + e + " - 0.02px))", n = ":host([stack-below='" + a + "'])", l = "justify-content: var(" + t + "-stacked-justify, flex-start);", o = "align-items: var(" + t + "-stacked-align, stretch);";
  return s + " { " + n + " { flex-direction: column; flex-wrap: nowrap; " + l + " " + o + " } }";
}, X = (t) => Object.entries(b).map(([a, e]) => S(t, a, e)).join(`
`), O = (t) => w`
	${X(t)}
`, P = (t, a, e) => {
  const s = { ...k(t, a) }, n = c(t.gap), l = c(t.gapX), o = c(t.gapY), r = e === "row" ? t.alignsX : t.alignsY, g = e === "row" ? t.alignsY : t.alignsX, m = $(r), u = f(g);
  n && (s[`${a}-gap`] = n), l && (s[`${a}-column-gap`] = l), o && (s[`${a}-row-gap`] = o), m && (s[`${a}-justify`] = m), u && (s[`${a}-align`] = u);
  const d = $(g), y = f(r);
  return d && (s[`${a}-stacked-justify`] = d), y && (s[`${a}-stacked-align`] = y), s;
};
export {
  L as a,
  M as b,
  P as c,
  A as f,
  O as s
};
