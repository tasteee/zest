// @ts-self-types="./z-relative-time.d.ts"
import { c as d, a as l, k as f, j as u, d as m } from "../chunks/define-element-Cn3i3xWi.js";
import { u as h } from "../chunks/hooks-Bi6WwU8Q.js";
const b = d`
	:host {
		display: inline;
		color: var(--z-relative-time-color, inherit);
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		font: inherit;
		color: inherit;
	}
`, y = 864e5, N = (e, r) => {
  const t = Date.now() - e;
  if (t < 0) return "just now";
  const n = Math.round(t / 1e3);
  if (n < 45) return "just now";
  const s = Math.round(n / 60);
  if (s < 60) return `${s}m`;
  const a = Math.round(s / 60);
  if (a < 24) return `${a}h`;
  const c = Math.round(a / 24);
  return t < r ? c === 1 ? "Yesterday" : `${c}d` : new Date(e).toLocaleDateString();
}, o = /* @__PURE__ */ new Set();
let i = null;
const p = (e, r) => (o.add(e), i || (i = setInterval(() => {
  o.forEach((t) => t());
}, r)), () => {
  o.delete(e), !o.size && i && (clearInterval(i), i = null);
}), w = (e) => {
  if (typeof e == "number") return e;
  if (typeof e == "string") {
    const r = Number(e);
    return Number.isFinite(r) && e.trim() !== "" ? r : Date.parse(e);
  }
  return NaN;
}, D = l(
  (e) => {
    const [, r] = h(0), t = w(e.datetime), n = !Number.isNaN(t);
    return f(() => p(() => r((s) => s + 1), e.refresh || 6e4), [e.refresh]), /* @__PURE__ */ u("host", { shadowDom: !0, title: n ? new Date(t).toLocaleString() : "", children: /* @__PURE__ */ u("time", { class: "base", part: "base", datetime: n ? new Date(t).toISOString() : void 0, children: n ? N(t, e.threshold || 7 * y) : "" }) });
  },
  {
    props: {
      datetime: { type: String, reflect: !0 },
      threshold: { type: Number, reflect: !0 },
      refresh: { type: Number, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: b
  }
);
m("z-relative-time", D);
export {
  D as ZRelativeTime
};
