import { c as g } from "./define-element-Cn3i3xWi.js";
const f = {
  xs: "20rem",
  sm: "30rem",
  md: "48rem",
  lg: "64rem",
  xl: "80rem",
  "2xl": "96rem",
  "3xl": "120rem",
  full: "100%",
  screen: "100vw"
}, h = {
  none: "0",
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
  "2xl": "calc(var(--radius) + 8px)",
  full: "9999px"
}, m = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  between: "space-between",
  around: "space-around",
  evenly: "space-evenly",
  stretch: "stretch"
}, v = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
  between: "stretch",
  around: "stretch",
  evenly: "stretch"
}, x = {
  start: "start",
  center: "center",
  end: "end",
  stretch: "stretch",
  between: "stretch",
  around: "stretch",
  evenly: "stretch"
}, n = (t, e) => (s) => {
  if (!(s == null || s === ""))
    return t[s] ?? (e ? s : void 0);
}, S = n(f, !0), $ = n(h, !0), w = n(m, !1), A = n(v, !1), E = n(x, !1), b = /^\d+(?:-\d+)?$/, a = (t) => {
  if (t == null || t === "") return;
  const e = String(t).trim();
  if (e)
    return e === "0" ? "0" : b.test(e) ? `var(--space-${e})` : e;
}, o = { type: String }, M = (t) => {
  if (t === "start") return "flex-start";
  if (t === "center") return "center";
  if (t === "end") return "flex-end";
}, z = (t, e) => {
  const s = a(t.padding), d = a(t.paddingX), c = a(t.paddingY), i = c ?? s, l = c ?? s, p = d ?? s, u = d ?? s, r = {};
  return i && (r[`${e}-pad-top`] = i), l && (r[`${e}-pad-bottom`] = l), p && (r[`${e}-pad-left`] = p), u && (r[`${e}-pad-right`] = u), r;
}, N = {
  padding: o,
  paddingX: o,
  paddingY: o
}, P = (t) => {
  const e = t.map((s) => s + ": initial;").join(" ");
  return g`
		:host {
			${e}
		}
	`;
}, V = (t) => [
  t + "-pad-top",
  t + "-pad-bottom",
  t + "-pad-left",
  t + "-pad-right"
], j = g`
	:host {
		box-sizing: border-box;
	}
	:host([hidden]) {
		display: none !important;
	}
`;
export {
  V as a,
  j as b,
  a as c,
  z as d,
  M as e,
  S as f,
  w as g,
  A as h,
  E as i,
  $ as j,
  N as p,
  P as r,
  o as s
};
