import { s as a, c as g } from "./layout-schema-BbqZvdsh.js";
import { c as w } from "./define-element-Cn3i3xWi.js";
const b = (t) => /^-?\d+$/.test(t), d = (t) => {
  if (!(t == null || t === ""))
    return b(t) ? `${t}px` : t;
}, u = {
  isInline: { type: Boolean, reflect: !0 },
  doesWrapText: { type: Boolean, reflect: !0 },
  isFullWidth: { type: Boolean, reflect: !0 },
  isFullHeight: { type: Boolean, reflect: !0 },
  isHidden: { type: Boolean, reflect: !0 }
}, v = {
  margin: a,
  marginTop: a,
  marginRight: a,
  marginBottom: a,
  marginLeft: a,
  marginX: a,
  marginY: a,
  padding: a,
  paddingTop: a,
  paddingRight: a,
  paddingBottom: a,
  paddingLeft: a,
  paddingX: a,
  paddingY: a,
  width: String,
  minWidth: String,
  maxWidth: String,
  height: String,
  minHeight: String,
  maxHeight: String
}, S = { ...u, ...v }, H = (t) => [
  `${t}-pad-top`,
  `${t}-pad-bottom`,
  `${t}-pad-left`,
  `${t}-pad-right`,
  `${t}-margin-top`,
  `${t}-margin-bottom`,
  `${t}-margin-left`,
  `${t}-margin-right`,
  `${t}-width`,
  `${t}-min-width`,
  `${t}-max-width`,
  `${t}-height`,
  `${t}-min-height`,
  `${t}-max-height`
], W = (t, n) => {
  const h = {}, i = (c, s) => {
    s !== void 0 && (h[c] = s);
  }, m = g(t.padding), e = g(t.paddingX), $ = g(t.paddingY);
  i(`${n}-pad-top`, g(t.paddingTop) ?? $ ?? m), i(`${n}-pad-bottom`, g(t.paddingBottom) ?? $ ?? m), i(`${n}-pad-left`, g(t.paddingLeft) ?? e ?? m), i(`${n}-pad-right`, g(t.paddingRight) ?? e ?? m);
  const o = g(t.margin), l = g(t.marginX), r = g(t.marginY);
  return i(`${n}-margin-top`, g(t.marginTop) ?? r ?? o), i(`${n}-margin-bottom`, g(t.marginBottom) ?? r ?? o), i(`${n}-margin-left`, g(t.marginLeft) ?? l ?? o), i(`${n}-margin-right`, g(t.marginRight) ?? l ?? o), i(`${n}-width`, d(t.width)), i(`${n}-min-width`, d(t.minWidth)), i(`${n}-max-width`, d(t.maxWidth)), i(`${n}-height`, d(t.height)), i(`${n}-min-height`, d(t.minHeight)), i(`${n}-max-height`, d(t.maxHeight)), h;
}, X = (t) => w`
	:host {
		margin-top: var(${t}-margin-top, 0);
		margin-inline-end: var(${t}-margin-right, 0);
		margin-bottom: var(${t}-margin-bottom, 0);
		margin-inline-start: var(${t}-margin-left, 0);
		padding-top: var(${t}-pad-top, 0);
		padding-inline-end: var(${t}-pad-right, 0);
		padding-bottom: var(${t}-pad-bottom, 0);
		padding-inline-start: var(${t}-pad-left, 0);
		width: var(${t}-width);
		min-width: var(${t}-min-width, 0);
		max-width: var(${t}-max-width);
		height: var(${t}-height);
		min-height: var(${t}-min-height);
		max-height: var(${t}-max-height);
	}

	:host([does-wrap-text]) {
		white-space: normal;
	}

	:host([is-full-width]) {
		width: 100%;
	}

	:host([is-full-height]) {
		height: 100%;
	}

	:host([is-hidden]) {
		display: none !important;
	}
`;
export {
  X as a,
  S as b,
  W as c,
  H as d
};
