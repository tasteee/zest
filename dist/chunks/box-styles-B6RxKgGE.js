import { s as i, c as g } from "./layout-schema-BbqZvdsh.js";
import { c as w } from "./define-element-Cn3i3xWi.js";
const b = (t) => /^-?\d+$/.test(t), d = (t) => {
  if (!(t == null || t === ""))
    return b(t) ? `${t}px` : t;
}, v = {
  isInline: { type: Boolean, reflect: !0 },
  doesWrapText: { type: Boolean, reflect: !0 },
  isFullWidth: { type: Boolean, reflect: !0 },
  isFullHeight: { type: Boolean, reflect: !0 }
}, u = {
  margin: i,
  marginTop: i,
  marginRight: i,
  marginBottom: i,
  marginLeft: i,
  marginX: i,
  marginY: i,
  padding: i,
  paddingTop: i,
  paddingRight: i,
  paddingBottom: i,
  paddingLeft: i,
  paddingX: i,
  paddingY: i,
  width: String,
  minWidth: String,
  maxWidth: String,
  height: String,
  minHeight: String,
  maxHeight: String
}, y = { ...v, ...u }, W = (t) => [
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
], X = (t, a) => {
  const o = {}, n = (c, s) => {
    s !== void 0 && (o[c] = s);
  }, m = g(t.padding), e = g(t.paddingX), $ = g(t.paddingY);
  n(`${a}-pad-top`, g(t.paddingTop) ?? $ ?? m), n(`${a}-pad-bottom`, g(t.paddingBottom) ?? $ ?? m), n(`${a}-pad-left`, g(t.paddingLeft) ?? e ?? m), n(`${a}-pad-right`, g(t.paddingRight) ?? e ?? m);
  const h = g(t.margin), l = g(t.marginX), r = g(t.marginY);
  return n(`${a}-margin-top`, g(t.marginTop) ?? r ?? h), n(`${a}-margin-bottom`, g(t.marginBottom) ?? r ?? h), n(`${a}-margin-left`, g(t.marginLeft) ?? l ?? h), n(`${a}-margin-right`, g(t.marginRight) ?? l ?? h), n(`${a}-width`, d(t.width)), n(`${a}-min-width`, d(t.minWidth)), n(`${a}-max-width`, d(t.maxWidth)), n(`${a}-height`, d(t.height)), n(`${a}-min-height`, d(t.minHeight)), n(`${a}-max-height`, d(t.maxHeight)), o;
}, Y = (t) => w`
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
`;
export {
  Y as a,
  y as b,
  X as c,
  W as d
};
