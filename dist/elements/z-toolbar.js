// @ts-self-types="./z-toolbar.d.ts"
import { c as ae, a as se, u as le, f as L, k as F, o as C, j as f, d as ce } from "../chunks/define-element-Cn3i3xWi.js";
import { u as B } from "../chunks/hooks-Bi6WwU8Q.js";
import { t as de } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { i as ue } from "../chunks/interaction-styles-DuizKgDH.js";
import { s as fe } from "../chunks/accessible-Db6mPmsR.js";
import { o as K } from "../chunks/prop-types-CXduLMJE.js";
import { w as he } from "../chunks/deprecate-DrGNNffe.js";
import { u as ve } from "../chunks/locale-DQ_PhFLX.js";
import { h as ge } from "../chunks/slot-BEZITgh8.js";
import { h as me, s as pe, a as be, b as we, c as xe } from "../chunks/overlay-BLgwMxw8.js";
const ye = ae`
	:host {
		display: flex;
		align-items: center;
		gap: var(--z-toolbar-gap, var(--space-2));
		min-width: 0;
		background: var(--z-toolbar-bg, transparent);
		padding: var(--z-toolbar-padding, 0);
		border-radius: var(--z-toolbar-radius, 0);
	}
	:host([is-vertical]),
	:host([direction='vertical']) {
		flex-direction: column;
		align-items: stretch;
	}
	:host(:not([is-vertical]):not([direction='vertical'])) ::slotted(z-separator[is-vertical]) {
		height: var(--toolbar-divider-height, auto);
		align-self: var(--toolbar-divider-align, stretch);
	}
	:host([size='sm']) {
		gap: var(--z-toolbar-gap, var(--space-1));
	}
	:host([size='lg']) {
		gap: var(--z-toolbar-gap, var(--space-3));
	}
	:host([overflow='scroll']) {
		overflow: auto;
		scrollbar-width: none;
		scroll-snap-type: x proximity;
	}
	:host([overflow='scroll'])::-webkit-scrollbar {
		display: none;
	}
	:host([overflow='wrap']) {
		flex-wrap: wrap;
	}
	:host([is-disabled]) {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}
	.base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		flex-wrap: inherit;
		gap: inherit;
		flex: 1 1 auto;
		min-width: 0;
	}
	:host([overflow='scroll']) .base {
		min-width: max-content;
	}
	:host([overflow='menu']:not([is-vertical]):not([direction='vertical'])) .base {
		flex-wrap: nowrap;
		overflow: hidden;
	}
	.items {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		flex-wrap: inherit;
		gap: inherit;
		flex: 0 1 auto;
		min-width: 0;
	}
	:host([overflow='menu']:not([is-vertical]):not([direction='vertical'])) .items {
		flex: 1 1 auto;
		flex-wrap: nowrap;
	}
	::slotted([data-z-overflow]) {
		display: none !important;
	}
	.overflow {
		margin-inline-start: auto;
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}
	.overflow[hidden] {
		display: none;
	}
	.overflow-trigger {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--control-height-md);
		height: var(--control-height-md);
		padding: 0;
		border: var(--control-border-width) solid transparent;
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--text-primary);
		font-family: inherit;
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}
	:host([size='sm']) .overflow-trigger {
		width: var(--control-height-sm);
		height: var(--control-height-sm);
	}
	:host([size='lg']) .overflow-trigger {
		width: var(--control-height-lg);
		height: var(--control-height-lg);
	}
	@media (hover: hover) {
		.overflow-trigger:hover {
			background: color-mix(in oklch, var(--text-primary) 10%, transparent);
		}
	}
	.overflow-trigger[aria-expanded='true'],
	.overflow-trigger:active {
		background: color-mix(in oklch, var(--text-primary) 16%, transparent);
	}
	.overflow-trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
	.overflow-trigger svg {
		width: 1rem;
		height: 1rem;
		fill: currentColor;
	}

	@media (pointer: coarse) {
		.overflow-trigger::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}

	.overflow-panel {
		position: fixed;
		left: 0;
		top: 0;
		right: auto;
		bottom: auto;
		margin: 0;
		z-index: var(--layer-menu);
		min-width: 11rem;
		max-width: min(20rem, calc(100vw - 1rem));
		padding: var(--space-1);
		box-sizing: border-box;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		background: var(--surface-overlay);
		color: var(--text-primary);
		box-shadow: var(--shadow-overlay);
		--travel: calc(var(--motion-distance-sm) * var(--motion-travel));
		opacity: 0;
		scale: var(--motion-scale-from);
		translate: 0 var(--travel);
		transition:
			opacity var(--motion-exit-fast) var(--ease-exit),
			scale var(--motion-exit-fast) var(--ease-exit),
			translate var(--motion-exit-fast) var(--ease-exit);
	}
	.overflow-panel[data-side='top'] {
		translate: 0 calc(var(--travel) * -1);
		transform-origin: bottom center;
	}
	.overflow-panel[data-side='bottom'] {
		transform-origin: top center;
	}
	.overflow-panel[data-state='open'] {
		opacity: 1;
		scale: 1;
		translate: 0 0;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			scale var(--motion-fast) var(--ease-enter),
			translate var(--motion-fast) var(--ease-enter);
	}
	.overflow-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
	}
	.menu-item {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		width: 100%;
		min-height: var(--control-height-sm);
		padding: var(--space-1-5) var(--space-2-5);
		box-sizing: border-box;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-align: start;
		cursor: pointer;
		transition: background-color var(--motion-instant) var(--ease-enter);
	}
	@media (hover: hover) {
		.menu-item:hover:not(:disabled) {
			background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		}
	}
	.menu-item:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}
	.menu-item:disabled {
		opacity: var(--control-disabled-opacity);
		cursor: not-allowed;
	}
	.menu-check {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--accent-primary);
	}
	.menu-check svg {
		width: 0.875rem;
		height: 0.875rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.menu-label {
		flex: 1 1 auto;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.menu-sep {
		height: 0;
		margin: var(--space-1) var(--space-1);
		border: 0;
		border-top: var(--control-border-width) solid var(--border-default);
	}
	.slotted-overflow {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}
	.slotted-overflow[hidden] {
		display: none;
	}
`, $ = 'z-button, z-toggle-button, z-toggle-button-group-item, z-tool-button, [role="button"], button, a[href]', ke = (r) => r.hasAttribute("disabled") || r.hasAttribute("is-disabled") || r.getAttribute("aria-disabled") === "true", J = (r) => r.localName === "z-separator" || r.getAttribute("role") === "separator", Ae = (r) => {
  var v, a, m, p;
  const l = (v = r.getAttribute("aria-label")) == null ? void 0 : v.trim();
  if (l) return l;
  const g = (a = r.label) == null ? void 0 : a.trim();
  if (g) return g;
  const d = (m = r.textContent) == null ? void 0 : m.replace(/\s+/g, " ").trim();
  return d || ((p = r.getAttribute("title")) == null ? void 0 : p.trim()) || r.localName;
}, ze = (r) => r.localName === "z-toggle-button" || r.localName === "z-toggle-button-group-item" || r.hasAttribute("aria-pressed") || r.hasAttribute("is-pressed"), Ee = (r) => r.getAttribute("aria-pressed") === "true" || r.hasAttribute("is-pressed") ? !0 : !!r.isPressed, Oe = (r) => {
  const l = [];
  let g = 0;
  const d = () => {
    l.length === 0 || l[l.length - 1].kind === "separator" || l.push({ kind: "separator", key: `sep-${g++}` });
  }, v = (a) => {
    a.hasAttribute("hidden") || a.hasAttribute("is-hidden") || l.push({
      kind: "action",
      key: `act-${g++}`,
      label: Ae(a),
      isToggle: ze(a),
      isChecked: Ee(a),
      isDisabled: ke(a),
      source: a
    });
  };
  for (const a of r) {
    if (a.hasAttribute("hidden") || a.hasAttribute("is-hidden")) continue;
    if (J(a)) {
      d();
      continue;
    }
    if (a.matches($)) {
      v(a);
      continue;
    }
    const m = [...a.querySelectorAll($)];
    if (m.length > 0) {
      d();
      for (const p of m) v(p);
      d();
    }
  }
  for (; l.length > 0 && l[l.length - 1].kind === "separator"; )
    l.pop();
  return l;
}, Le = 44, De = (r, l) => {
  if (r.length !== l.length) return !1;
  for (let g = 0; g < r.length; g += 1) {
    const d = r[g], v = l[g];
    if (d.kind !== v.kind || d.kind === "action" && v.kind === "action" && (d.source !== v.source || d.label !== v.label || d.isToggle !== v.isToggle || d.isChecked !== v.isChecked || d.isDisabled !== v.isDisabled))
      return !1;
  }
  return !0;
}, Se = se(
  (r) => {
    he({ tag: "z-toolbar", attribute: "direction", value: r.direction, flag: "is-vertical", flagValue: "vertical" });
    const l = ve(), g = le(), d = L(), v = L(), a = L(), m = L(), p = L(), Q = L(/* @__PURE__ */ new WeakMap()), R = L(void 0), D = !!r.isVertical || r.direction === "vertical", M = r.overflow === "menu" && !D, Y = D ? "vertical" : "horizontal", [S, ee] = B(!1), [j, W] = B([]), [V, k] = B(!1), [te, G] = B(""), [re, oe] = B(0), H = () => {
      const e = ge(a.current);
      ee((o) => o === e ? o : e);
    }, N = () => {
      var Z;
      const e = g.current, o = [...e.children].filter(
        (t) => t instanceof HTMLElement && !t.getAttribute("slot")
      );
      if (!M) {
        for (const t of o) t.removeAttribute("data-z-overflow");
        W((t) => t.length ? [] : t), k(!1);
        return;
      }
      const i = d.current;
      if (!i) return;
      const n = i.clientWidth;
      if (n <= 0) return;
      const b = getComputedStyle(e), E = Number.parseFloat(b.columnGap || b.gap || "0") || 0, O = Q.current, h = o.filter((t) => !t.hasAttribute("hidden") && !t.hasAttribute("is-hidden")), u = [];
      for (const t of h) {
        const T = t.hasAttribute("data-z-overflow"), z = O.get(t);
        if (T && z && z > 0) {
          u.push(z);
          continue;
        }
        T && t.removeAttribute("data-z-overflow");
        const P = Math.ceil(t.getBoundingClientRect().width);
        P > 0 && O.set(t, P), u.push(P > 0 ? P : z ?? 0);
      }
      const q = u.reduce((t, T, z) => t + T + (z > 0 ? E : 0), 0);
      if (!(S || q > n + 0.5)) {
        for (const t of h)
          t.hasAttribute("data-z-overflow") && t.removeAttribute("data-z-overflow");
        W((t) => t.length ? [] : t), k((t) => t && !1);
        return;
      }
      const s = ((Z = m.current) == null ? void 0 : Z.offsetWidth) || Le, w = Math.max(0, n - s - E);
      let A = 0, x = h.length;
      for (let t = 0; t < h.length; t += 1) {
        const T = u[t], z = A + (t > 0 ? E : 0) + T;
        if (z > w + 0.5) {
          x = t;
          break;
        }
        A = z;
      }
      for (; x > 0 && J(h[x - 1]); )
        x -= 1;
      const I = [];
      for (let t = 0; t < h.length; t += 1)
        t >= x ? (h[t].hasAttribute("data-z-overflow") || h[t].setAttribute("data-z-overflow", ""), I.push(h[t])) : h[t].hasAttribute("data-z-overflow") && h[t].removeAttribute("data-z-overflow");
      const y = Oe(I);
      W((t) => De(t, y) ? t : y), y.length === 0 && !S && k((t) => t && !1);
    };
    F(() => {
      H(), N();
      const e = g.current;
      let o = 0;
      const i = () => {
        o || (o = requestAnimationFrame(() => {
          o = 0, N();
        }));
      };
      let n;
      typeof ResizeObserver < "u" && (n = new ResizeObserver(i), n.observe(e));
      const b = new MutationObserver(i);
      return b.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["hidden", "is-hidden", "is-disabled", "disabled", "is-pressed", "aria-pressed", "aria-label", "label"] }), () => {
        o && cancelAnimationFrame(o), n == null || n.disconnect(), b.disconnect();
      };
    }, [M, S, re]), F(() => {
      const e = p.current, o = m.current;
      if (!e || !o) return;
      if (!V) {
        me(e);
        return;
      }
      pe(e);
      const i = be(o, e, () => {
        we(e, xe(o, e, { placement: "bottom-end", offset: 6 }));
      });
      return requestAnimationFrame(() => {
        const n = e.querySelector(".menu-item:not(:disabled)");
        n == null || n.focus();
      }), () => i();
    }, [V]), F(() => {
      const e = p.current;
      if (!e) return;
      const o = (i) => {
        i.newState === "closed" && k(!1);
      };
      return e.addEventListener("toggle", o), () => e.removeEventListener("toggle", o);
    }, []), F(() => () => {
      R.current && clearTimeout(R.current);
    }, []);
    const U = M && (j.length > 0 || S);
    F(() => {
      const e = g.current, o = () => {
        const c = [...e.querySelectorAll($)].filter(
          (s) => !s.hasAttribute("data-z-overflow") && !s.closest("[data-z-overflow]")
        );
        return U && m.current && c.push(m.current), c;
      }, i = (c = 0) => {
        const s = o();
        if (!s.length) return;
        const w = Math.max(0, Math.min(c, s.length - 1));
        s.forEach((A, x) => {
          A.tabIndex = x === w ? 0 : -1;
        });
      }, n = (c, s) => {
        const w = c.composedPath();
        for (const A of w) {
          const x = s.indexOf(A);
          if (x >= 0) return x;
        }
        return -1;
      }, b = (c) => {
        if (p.current && c.composedPath().includes(p.current)) return;
        const s = o();
        if (!s.length) return;
        const w = n(c, s);
        if (w < 0) return;
        const A = !D && getComputedStyle(e).direction === "rtl", x = D ? "ArrowDown" : A ? "ArrowLeft" : "ArrowRight", I = D ? "ArrowUp" : A ? "ArrowRight" : "ArrowLeft";
        let y = w;
        if (c.key === x) y = (w + 1) % s.length;
        else if (c.key === I) y = (w - 1 + s.length) % s.length;
        else if (c.key === "Home") y = 0;
        else if (c.key === "End") y = s.length - 1;
        else return;
        c.preventDefault(), i(y), s[y].focus();
      }, E = (c) => {
        if (p.current && c.composedPath().includes(p.current)) return;
        const s = o(), w = n(c, s);
        w >= 0 && i(w);
      }, O = b, h = E;
      i(), e.addEventListener("keydown", O), e.addEventListener("focusin", h);
      const u = e.shadowRoot;
      u == null || u.addEventListener("keydown", O), u == null || u.addEventListener("focusin", h);
      const q = new MutationObserver(() => i());
      return q.observe(e, { childList: !0, subtree: !0 }), () => {
        e.removeEventListener("keydown", O), e.removeEventListener("focusin", h), u == null || u.removeEventListener("keydown", O), u == null || u.removeEventListener("focusin", h), q.disconnect();
      };
    }, [D, r.overflow, U, j.length]);
    const _ = (e, o = 0) => {
      R.current && clearTimeout(R.current);
      const i = () => {
        G(""), requestAnimationFrame(() => G(e));
      };
      o > 0 ? R.current = setTimeout(i, o) : i();
    }, X = (e, o) => {
      var b;
      if (e.isDisabled) return;
      e.source.click(), oe((E) => E + 1);
      const i = e.isToggle ? !e.isChecked : !1, n = e.isToggle ? `${e.label} ${i ? "on" : "off"}` : e.label;
      o ? _(n, 0) : (k(!1), (b = m.current) == null || b.focus(), _(n, 350));
    }, ie = (e) => {
      var b;
      const o = p.current;
      if (!o) return;
      const i = [...o.querySelectorAll(".menu-item:not(:disabled)")];
      if (!i.length) return;
      const n = i.indexOf(e.composedPath()[0] ?? null);
      e.key === "ArrowDown" ? (e.preventDefault(), i[(n + 1) % i.length].focus()) : e.key === "ArrowUp" ? (e.preventDefault(), i[(n - 1 + i.length) % i.length].focus()) : e.key === "Home" ? (e.preventDefault(), i[0].focus()) : e.key === "End" ? (e.preventDefault(), i[i.length - 1].focus()) : e.key === "Escape" ? (e.preventDefault(), k(!1), (b = m.current) == null || b.focus()) : e.key === "Tab" && k(!1);
    }, ne = (e) => {
      e.key === "ArrowDown" && !V && (e.preventDefault(), k(!0));
    };
    return /* @__PURE__ */ C("host", { shadowDom: !0, role: "toolbar", "aria-orientation": Y, children: [
      /* @__PURE__ */ C("div", { class: "base", part: "base", ref: d, children: [
        /* @__PURE__ */ f("div", { class: "items", children: /* @__PURE__ */ f("slot", { ref: v, onslotchange: N }) }),
        !M && /* @__PURE__ */ f("div", { class: "overflow", hidden: !S, children: /* @__PURE__ */ f("slot", { ref: a, name: "overflow", onslotchange: H }) }),
        M && /* @__PURE__ */ C("div", { class: "overflow", hidden: !U, children: [
          /* @__PURE__ */ f(
            "button",
            {
              ref: m,
              type: "button",
              class: "overflow-trigger",
              part: "trigger",
              "aria-label": l("moreActions"),
              "aria-haspopup": "menu",
              "aria-expanded": V ? "true" : "false",
              onclick: () => k((e) => !e),
              onkeydown: ne,
              children: /* @__PURE__ */ C("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                /* @__PURE__ */ f("circle", { cx: "12", cy: "5", r: "1.75" }),
                /* @__PURE__ */ f("circle", { cx: "12", cy: "12", r: "1.75" }),
                /* @__PURE__ */ f("circle", { cx: "12", cy: "19", r: "1.75" })
              ] })
            }
          ),
          /* @__PURE__ */ f(
            "div",
            {
              ref: p,
              class: "overflow-panel",
              part: "panel",
              popover: "auto",
              role: "menu",
              "aria-label": l("moreActions"),
              onkeydown: ie,
              children: /* @__PURE__ */ C("div", { class: "overflow-list", children: [
                j.map(
                  (e) => e.kind === "separator" ? /* @__PURE__ */ f("div", { class: "menu-sep", role: "separator" }, e.key) : /* @__PURE__ */ C(
                    "button",
                    {
                      type: "button",
                      class: "menu-item",
                      part: "option",
                      role: e.isToggle ? "menuitemcheckbox" : "menuitem",
                      "aria-checked": e.isToggle ? e.isChecked ? "true" : "false" : void 0,
                      disabled: e.isDisabled,
                      tabindex: "-1",
                      onclick: () => X(e, !1),
                      onkeydown: (o) => {
                        o.key === " " && e.isToggle && (o.preventDefault(), X(e, !0));
                      },
                      children: [
                        e.isToggle && /* @__PURE__ */ f("span", { class: "menu-check", "aria-hidden": "true", children: e.isChecked && /* @__PURE__ */ f("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ f("polyline", { points: "5 12 10 17 19 6" }) }) }),
                        /* @__PURE__ */ f("span", { class: "menu-label", children: e.label })
                      ]
                    },
                    e.key
                  )
                ),
                /* @__PURE__ */ f("div", { class: "slotted-overflow", hidden: !S, children: /* @__PURE__ */ f("slot", { ref: a, name: "overflow", onslotchange: H }) })
              ] })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f("span", { class: "sr-only", role: "status", "aria-live": "polite", children: te })
    ] });
  },
  {
    props: {
      size: { type: K("sm", "md", "lg"), reflect: !0 },
      isVertical: { type: Boolean, reflect: !0 },
      /** @deprecated use is-vertical */
      direction: { type: K("horizontal", "vertical"), reflect: !0 },
      overflow: { type: K("scroll", "wrap", "menu"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 }
    },
    styles: [de, ye, ue, fe]
  }
);
ce("z-toolbar", Se);
export {
  Se as ZToolbar
};
