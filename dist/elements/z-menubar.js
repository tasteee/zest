// @ts-self-types="./z-menubar.d.ts"
import { c as w, a as A, u as z, f as O, k as x, j as y, d as E } from "../chunks/define-element-Cn3i3xWi.js";
import { o as M } from "../chunks/prop-types-CXduLMJE.js";
import { u as R } from "../chunks/accessible-Db6mPmsR.js";
import { u as L } from "../chunks/locale-DQ_PhFLX.js";
const H = w`
	:host {
		display: inline-flex;
		align-items: center;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	.bar {
		display: inline-flex;
		align-items: center;
		gap: var(--z-menubar-gap, var(--space-0-5));
		padding: var(--space-1);
		background: var(--z-menubar-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-menubar-border-color, var(--border-default));
		border-radius: var(--z-menubar-radius, var(--radius-md));
	}
`, D = A(
  () => {
    const p = z(), v = L(), k = R(), m = O(0), b = () => Array.from(p.current.querySelectorAll(":scope > z-menu:not([is-hidden])")), u = (e) => e.querySelector('[slot="trigger"]'), f = (e = m.current) => {
      const t = b();
      if (!t.length) return;
      const c = Math.max(0, Math.min(e, t.length - 1));
      m.current = c, t.forEach((s, a) => {
        const r = u(s);
        r && (r.setAttribute("role", "menuitem"), r.setAttribute("tabindex", a === c ? "0" : "-1"));
      });
    };
    x(() => {
      f(0);
      const e = p.current, t = (c) => {
        const s = b(), a = s.find((d) => d.isOpen || d.hasAttribute("is-open"));
        if (!a) return;
        const r = c.target, n = r == null ? void 0 : r.closest("z-menu");
        if (!n || n === a || !s.includes(n)) return;
        const l = u(a);
        l == null || l.click();
        const o = u(n);
        o == null || o.focus(), o == null || o.click(), f(s.indexOf(n));
      };
      return e.addEventListener("pointerover", t), () => e.removeEventListener("pointerover", t);
    }, []);
    const g = (e) => {
      var o;
      const t = b();
      if (!t.length) return;
      const c = getComputedStyle(p.current).direction === "rtl", s = c ? "ArrowLeft" : "ArrowRight", a = c ? "ArrowRight" : "ArrowLeft", r = document.activeElement, n = r == null ? void 0 : r.closest("z-menu"), l = n ? t.indexOf(n) : m.current;
      if (e.key === s || e.key === a || e.key === "Home" || e.key === "End") {
        e.preventDefault();
        const d = e.key === "Home" ? 0 : e.key === "End" ? t.length - 1 : (l + (e.key === s ? 1 : -1) + t.length) % t.length, h = !!(n && (n.isOpen || n.hasAttribute("is-open")));
        h && n && ((o = u(n)) == null || o.click()), f(d);
        const i = u(t[d]);
        i == null || i.focus(), h && (i == null || i.click());
      }
    };
    return /* @__PURE__ */ y("host", { shadowDom: !0, children: /* @__PURE__ */ y(
      "div",
      {
        part: "base",
        class: "bar",
        role: "menubar",
        "aria-label": k || v("menubar"),
        onkeydown: g,
        children: /* @__PURE__ */ y("slot", { onslotchange: () => f(m.current) })
      }
    ) });
  },
  {
    props: {
      tone: { type: M("primary", "secondary", "tertiary"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: H
  }
);
E("z-menubar", D);
export {
  D as ZMenubar
};
