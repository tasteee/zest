import { c as W, a as Z, e as V, k as q, j as r, o as b, d as J } from "./define-element-Cn3i3xWi.js";
import { u as A } from "./hooks-Bi6WwU8Q.js";
import { o as T, l as X } from "./prop-types-CXduLMJE.js";
import { u as $ } from "./locale-DQ_PhFLX.js";
const d = {
  dark: "dark",
  light: "light"
}, n = {
  ...d,
  system: "system"
}, y = {
  dark: "dark",
  light: "light"
}, ee = {
  dark: y.dark,
  light: y.light
}, D = (e) => ee[e], Me = () => Object.values(d), _ = "zest-theme-preference", B = "data-theme", te = "(prefers-color-scheme: dark)", S = /* @__PURE__ */ new Set();
let o = n.dark;
const c = () => typeof document < "u", re = Object.values(n), P = (e) => e === null ? !1 : re.includes(e), ne = () => {
  if (!c()) return null;
  try {
    const e = window.localStorage.getItem(_);
    return P(e) ? e : null;
  } catch {
    return null;
  }
}, se = (e) => {
  if (c())
    try {
      window.localStorage.setItem(_, e);
    } catch {
      return;
    }
}, R = () => typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia(te) : null, oe = () => {
  const e = R();
  return e ? e.matches ? d.dark : d.light : d.dark;
}, g = (e) => e === n.system ? oe() : e, k = () => o, m = () => g(o), w = () => ({ preference: o, theme: g(o) }), E = () => {
  c() && document.documentElement.setAttribute(B, g(o));
}, ie = Object.values(d), ce = (e) => e === null ? !1 : ie.includes(e), ae = () => {
  if (!c()) return null;
  const e = document.documentElement.getAttribute(B);
  return ce(e) ? e : null;
}, le = () => {
  const e = w();
  for (const t of S) t(e);
}, z = "isThemeFading", he = "--theme-fade-out-duration", L = 500, de = (e) => {
  const t = e.trim();
  if (t.endsWith("ms")) {
    const i = Number.parseFloat(t);
    return Number.isFinite(i) ? i : null;
  }
  if (!t.endsWith("s")) return null;
  const u = Number.parseFloat(t);
  return Number.isFinite(u) ? u * 1e3 : null;
}, O = () => {
  if (!c()) return L;
  const e = getComputedStyle(document.documentElement).getPropertyValue(he), t = de(e);
  return t === null ? L : t;
};
let x = 0;
const ue = (e) => {
  const t = document.documentElement, a = O();
  window.clearTimeout(x), t.classList.add(z), x = window.setTimeout(() => {
    e(), t.classList.remove(z);
  }, a);
}, v = () => {
  c() && (window.clearTimeout(x), document.documentElement.classList.remove(z)), E(), le();
}, j = () => {
  if (!c()) {
    v();
    return;
  }
  if (O() <= 0) {
    v();
    return;
  }
  ue(v);
}, N = (e) => {
  if (!P(e)) return;
  const t = g(o);
  if (o = e, se(e), g(e) === t) {
    v();
    return;
  }
  j();
}, me = () => {
  const e = D(m()) === y.dark;
  N(e ? n.light : n.dark);
}, ge = (e) => (S.add(e), () => {
  S.delete(e);
}), fe = () => {
  const e = R();
  e && e.addEventListener("change", () => {
    o === n.system && j();
  });
}, pe = () => {
  if (!c()) return w();
  const e = ne();
  if (e)
    return o = e, E(), w();
  const t = ae();
  return t && (o = t), E(), w();
};
let F = !1;
const we = () => {
  F || !c() || (F = !0, pe(), fe());
};
we();
const ve = W`
	:host {
		display: inline-flex;
		user-select: none;
		-webkit-user-select: none;
		--switcher-height: var(--control-height-md);
		--switcher-padding-inline: 0.75rem;
		--switcher-font-size: var(--font-size-sm);
		--switcher-icon-size: 0.9375rem;
		--switcher-gap: 0.4375rem;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([size='sm']) {
		--switcher-height: var(--control-height-sm);
		--switcher-padding-inline: 0.5625rem;
		--switcher-font-size: var(--font-size-xs);
		--switcher-icon-size: 0.8125rem;
		--switcher-gap: 0.375rem;
	}

	:host([size='lg']) {
		--switcher-height: var(--control-height-lg);
		--switcher-padding-inline: 1rem;
		--switcher-font-size: var(--font-size-md);
		--switcher-icon-size: 1.125rem;
		--switcher-gap: 0.5rem;
	}

	/* The accent the selected segment and the icon button paint with. Neutral
	   by default so the control reads as chrome rather than as a call to
	   action; the tone attributes below opt into the accents. */
	:host {
		--switcher-accent: var(--text-primary);
		--switcher-accent-foreground: var(--on-accent);
	}

	:host([tone='secondary']) {
		--switcher-accent: var(--accent-secondary);
		--switcher-accent-foreground: white;
	}

	:host([tone='tertiary']) {
		--switcher-accent: var(--accent-tertiary);
		--switcher-accent-foreground: white;
	}

	.segmented {
		display: inline-flex;
		align-items: center;
		box-sizing: border-box;
		padding: 3px;
		gap: 2px;
		border: var(--control-border-width) solid var(--z-theme-switcher-border-color, var(--border-default));
		border-radius: var(--z-theme-switcher-radius, var(--radius-lg));
		background: var(--z-theme-switcher-bg, var(--control-surface));
	}

	.segment {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--switcher-gap);
		box-sizing: border-box;
		height: var(--switcher-height);
		padding-inline: var(--switcher-padding-inline);
		border: var(--control-border-width) solid transparent;
		border-radius: calc(var(--z-theme-switcher-radius, var(--radius-lg)) - 3px);
		background: transparent;
		color: var(--text-secondary);
		font-family: inherit;
		font-size: var(--switcher-font-size);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-none);
		white-space: nowrap;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter), border-color var(--motion-fast) var(--ease-enter);
	}

	.segment:hover {
		color: var(--text-primary);
	}

	.segment[aria-checked='true'] {
		background: var(--z-theme-switcher-active-bg, var(--switcher-accent));
		border-color: var(--z-theme-switcher-active-bg, var(--switcher-accent));
		color: var(--z-theme-switcher-active-color, var(--switcher-accent-foreground));
	}

	.segment:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.iconButton {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		width: calc(var(--switcher-height) + var(--space-1));
		height: calc(var(--switcher-height) + var(--space-1));
		border: var(--control-border-width) solid var(--z-theme-switcher-border-color, var(--border-default));
		border-radius: var(--z-theme-switcher-radius, var(--radius-lg));
		background: var(--z-theme-switcher-bg, var(--control-surface));
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter);
	}


	.iconButton:hover {
		color: var(--text-primary);
		border-color: var(--border-strong);
	}

	.iconButton:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	/* The two glyphs are stacked in the same cell and cross-faded, so the
	   button never changes size and the swap reads as one object turning
	   rather than two icons replacing each other. */
	.glyphStack {
		display: grid;
		place-items: center;
		width: var(--switcher-icon-size);
		height: var(--switcher-icon-size);
	}

	.glyph {
		grid-area: 1 / 1;
		display: inline-flex;
		transition: opacity var(--motion-base) var(--ease-enter), transform var(--motion-base) var(--ease-enter);
	}

	.glyph.is-hidden {
		opacity: 0;
		transform: scale(0.7) rotate(-40deg);
	}

	.glyph.is-shown {
		opacity: 1;
		transform: none;
	}

	svg {
		display: block;
		width: var(--switcher-icon-size);
		height: var(--switcher-icon-size);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
`, K = () => /* @__PURE__ */ b("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
  /* @__PURE__ */ r("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ r("path", { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" })
] }), H = () => /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ r("path", { d: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" }) }), be = () => /* @__PURE__ */ b("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
  /* @__PURE__ */ r("rect", { x: "2.5", y: "4", width: "19", height: "13", rx: "2" }),
  /* @__PURE__ */ r("path", { d: "M9 20.5h6M12 17v3.5" })
] }), C = {
  [n.light]: { preference: n.light, labelKey: "themeLight", icon: K },
  [n.dark]: { preference: n.dark, labelKey: "themeDark", icon: H },
  [n.system]: { preference: n.system, labelKey: "themeSystem", icon: be }
}, I = [n.light, n.dark, n.system], ye = (e) => {
  const a = Array.isArray(e) && e.length > 0 ? e : I, l = [];
  for (const i of a) {
    const f = C[String(i)];
    f && l.push(f);
  }
  return l.length === 0 ? I.map((i) => C[i]) : l;
}, Te = (e, t) => D(e) === y.dark ? t("switchToLight") : t("switchToDark"), ke = Z(
  (e) => {
    const t = $(), [a, l] = A(k), [u, i] = A(m);
    q(() => {
      const s = ge((h) => {
        l(h.preference), i(h.theme);
      });
      return l(k()), i(m()), s;
    }, []);
    const f = e.kind === "icon", U = !e.isIconOnly, Q = (s) => {
      N(s), e.change({ preference: s, theme: m() });
    }, Y = () => {
      me(), e.change({ preference: k(), theme: m() });
    };
    if (f) {
      const s = u === d.dark, h = Te(u, t);
      return /* @__PURE__ */ r("host", { shadowDom: !0, children: /* @__PURE__ */ r(
        "button",
        {
          class: "iconButton",
          part: "base control",
          type: "button",
          "aria-label": h,
          title: h,
          onclick: Y,
          children: /* @__PURE__ */ b("span", { class: "glyphStack", part: "icon", children: [
            /* @__PURE__ */ r("span", { class: s ? "glyph is-hidden" : "glyph is-shown", children: /* @__PURE__ */ r(K, {}) }),
            /* @__PURE__ */ r("span", { class: s ? "glyph is-shown" : "glyph is-hidden", children: /* @__PURE__ */ r(H, {}) })
          ] })
        }
      ) });
    }
    const G = ye(e.themes).map((s) => {
      const h = s.preference === a, M = s.icon, p = t(s.labelKey);
      return /* @__PURE__ */ b(
        "button",
        {
          class: "segment",
          part: "control",
          type: "button",
          role: "radio",
          "aria-checked": h,
          "aria-label": p,
          title: p,
          onclick: () => Q(s.preference),
          children: [
            /* @__PURE__ */ r("span", { class: "icon", part: "icon", children: /* @__PURE__ */ r(M, {}) }),
            U ? /* @__PURE__ */ r("span", { part: "label", children: p }) : null
          ]
        }
      );
    });
    return /* @__PURE__ */ r("host", { shadowDom: !0, children: /* @__PURE__ */ r("div", { class: "segmented", part: "base", role: "radiogroup", "aria-label": t("colorTheme"), children: G }) });
  },
  {
    props: {
      kind: { type: T("segmented", "icon"), reflect: !0 },
      tone: { type: T("primary", "secondary", "tertiary"), reflect: !0 },
      themes: { type: X() },
      isIconOnly: { type: Boolean, reflect: !0 },
      size: { type: T("sm", "md", "lg"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: V({ bubbles: !0, composed: !0 })
    },
    styles: ve
  }
);
J("z-theme-switcher", ke);
export {
  d as T,
  ke as Z,
  n as a,
  y as b,
  oe as c,
  m as d,
  k as e,
  D as f,
  Me as g,
  we as h,
  pe as i,
  ge as j,
  g as r,
  N as s,
  me as t
};
