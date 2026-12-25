import { c as j, a as C, u as I, f as u, k as f, j as d, o as R, d as L } from "./define-element-Cn3i3xWi.js";
import { o as w } from "./prop-types-CXduLMJE.js";
import { h as M } from "./slot-BEZITgh8.js";
import { u as p } from "./hooks-Bi6WwU8Q.js";
const h = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), A = () => {
  for (const t of m) t();
}, V = (t, e) => {
  h.set(t, e), l.clear(), A();
}, Z = (t) => {
  h.delete(t) && (l.clear(), A());
}, N = (t = "default") => h.get(t), O = (t) => (m.add(t), () => m.delete(t)), D = /* @__PURE__ */ new Set(["script", "foreignobject", "iframe", "object", "embed"]), S = (t) => {
  if (!t || typeof DOMParser > "u") return null;
  const e = t.trim();
  if (!e.startsWith("<")) return null;
  const s = new DOMParser().parseFromString(e, "image/svg+xml"), r = s.documentElement;
  if (!r || r.localName.toLowerCase() !== "svg" || s.querySelector("parsererror")) return null;
  const n = (o) => {
    for (const a of Array.from(o.children)) {
      if (D.has(a.localName.toLowerCase())) {
        a.remove();
        continue;
      }
      n(a);
    }
    for (const a of Array.from(o.attributes)) {
      const i = a.name.toLowerCase();
      if (i.startsWith("on")) {
        o.removeAttribute(a.name);
        continue;
      }
      (i === "href" || i === "xlink:href") && /^\s*javascript:/i.test(a.value) && o.removeAttribute(a.name);
    }
  };
  return n(r), document.importNode(r, !0);
}, x = (t) => t.trimStart().startsWith("<svg"), q = (t) => {
  const e = t.trimStart();
  return e.startsWith("<svg") || e.startsWith("http://") || e.startsWith("https://") || e.startsWith("/") || e.startsWith("./") || e.startsWith("data:");
}, k = (t) => {
  const e = l.get(t);
  if (e) return e;
  const s = (async () => {
    try {
      if (t.startsWith("data:image/svg+xml")) {
        const n = t.indexOf(",");
        if (n < 0) return null;
        const o = t.slice(0, n), a = t.slice(n + 1);
        return o.includes(";base64") ? atob(a) : decodeURIComponent(a);
      }
      const r = await fetch(t, { mode: "cors" });
      return r.ok ? await r.text() : null;
    } catch {
      return null;
    }
  })();
  return l.set(t, s), s;
}, E = async (t) => {
  if (t.src) {
    const o = x(t.src) ? t.src : await k(t.src);
    return o ? S(o) : null;
  }
  if (!t.name) return null;
  const e = N(t.library || "default");
  if (!e) return null;
  const s = await e.resolver(t.name);
  if (!s) return null;
  const r = x(s) ? s : await k(s);
  if (!r) return null;
  const n = S(r);
  return n && e.mutator && e.mutator(n), n;
}, B = j`
	:host {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--z-icon-size, 1rem);
		height: var(--z-icon-size, 1rem);
		color: var(--z-icon-color, currentColor);
		line-height: var(--line-height-none);
		vertical-align: middle;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([size='xs']) {
		--z-icon-size: 0.75rem;
	}

	:host([size='sm']) {
		--z-icon-size: 0.875rem;
	}

	:host([size='md']) {
		--z-icon-size: 1rem;
	}

	:host([size='lg']) {
		--z-icon-size: 1.25rem;
	}

	:host([size='xl']) {
		--z-icon-size: 1.5rem;
	}

	:host([tone='primary']) {
		color: var(--z-icon-color, var(--accent-primary));
	}

	:host([tone='secondary']) {
		color: var(--z-icon-color, var(--accent-secondary));
	}

	:host([tone='tertiary']) {
		color: var(--z-icon-color, var(--accent-tertiary));
	}

	:host([tone='success']) {
		color: var(--z-icon-color, var(--status-success));
	}

	:host([tone='warning']) {
		color: var(--z-icon-color, var(--status-warning));
	}

	:host([tone='danger']) {
		color: var(--z-icon-color, var(--status-danger));
	}

	:host([tone='neutral']) {
		color: var(--z-icon-color, var(--text-secondary));
	}

	.base {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
	}

	.base svg,
	.base ::slotted(svg) {
		display: block;
		width: 100%;
		height: 100%;
		stroke-width: var(--z-icon-stroke-width, var(--icon-stroke-width, 2));
	}

	.base svg:not([fill]):not([stroke]),
	.base ::slotted(svg:not([fill]):not([stroke])) {
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
`, H = C(
  (t) => {
    const e = I(), s = u(), r = u(), n = u(null), [o, a] = p(!1), [i, W] = p(0);
    f(() => O(() => W((v) => v + 1)), []);
    const g = () => a(M(s.current));
    f(g, []), f(() => {
      if (!r.current) return;
      const b = () => {
        n.current && (n.current.remove(), n.current = null);
      };
      if (o) {
        b();
        return;
      }
      let z = !1;
      return E({
        name: t.name,
        library: t.library,
        src: t.src
      }).then((c) => {
        z || !r.current || (b(), c && (c.setAttribute("aria-hidden", "true"), c.setAttribute("focusable", "false"), r.current.appendChild(c), n.current = c));
      }), () => {
        z = !0;
      };
    }, [t.name, t.library, t.src, o, i]);
    const y = !!e.current.getAttribute("aria-label") || !!e.current.getAttribute("aria-labelledby");
    return /* @__PURE__ */ d(
      "host",
      {
        shadowDom: !0,
        role: y ? "img" : null,
        "aria-hidden": y ? null : "true",
        children: /* @__PURE__ */ R("span", { part: "base icon", class: "base", children: [
          /* @__PURE__ */ d("slot", { ref: s, onslotchange: g }),
          /* @__PURE__ */ d("span", { ref: r, style: o ? "display:none" : "display:contents" })
        ] })
      }
    );
  },
  {
    props: {
      name: { type: String, reflect: !0 },
      library: { type: String, reflect: !0 },
      src: { type: String, reflect: !0 },
      size: { type: w("xs", "sm", "md", "lg", "xl"), reflect: !0 },
      tone: { type: w("neutral", "primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: B
  }
);
L("z-icon", H);
export {
  H as Z,
  N as g,
  q as i,
  V as r,
  Z as u
};
