// @ts-self-types="./z-toggle-button-group.d.ts"
import { c as G, a as k, e as M, u as R, f as W, k as E, j as C } from "../chunks/define-element-Cn3i3xWi.js";
import { i as P } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as j, u as H, d as N } from "../chunks/form-control-DBapV-w-.js";
import { u as U, e as q } from "../chunks/field-link-O-QCzj4e.js";
import { u as K, a as Z, r as T, G as _, b as J } from "../chunks/group-context-W2CmkHqc.js";
import { T as Q, s as X } from "../chunks/group-channels-Dlk-rcxR.js";
import { u as Y } from "../chunks/use-prop-BQfR5v1d.js";
import { u as $ } from "../chunks/use-listener-BSg3pyHw.js";
import { t as ee } from "../chunks/toggle-schema-Bfv9wC6t.js";
import { o as te, l as se } from "../chunks/prop-types-CXduLMJE.js";
import { w as oe } from "../chunks/deprecate-DrGNNffe.js";
import { r as re } from "../chunks/misuse-BkfjLjP6.js";
const ie = G`
	:host {
		display: flex;
		width: fit-content;
		align-items: center;
		user-select: none;
		-webkit-user-select: none;
	}

	/* align-items: center on the base :host cross-aligns by height in
	   horizontal mode, which is fine since every item shares one height. In
	   vertical mode the cross axis becomes width, and centering there lets
	   each item sit at its own fit-content width — shorter labels end up
	   narrower than longer ones, staircasing instead of stacking flush. */
	:host([is-vertical]),
	:host([direction='vertical']) {
		flex-direction: column;
		align-items: stretch;
	}

	.base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		width: 100%;
	}

	::slotted(*) {
		--z-toggle-button-radius: 0;
		flex-shrink: 0;
		min-width: 0;
	}

	::slotted(:only-child) {
		--z-toggle-button-radius: var(--z-toggle-button-group-radius, var(--radius-md));
	}

	:host(:not([is-vertical]):not([direction='vertical']):not([columns])) ::slotted(:first-child) {
		--z-toggle-button-radius: var(--z-toggle-button-group-radius, var(--radius-md)) 0 0 var(--z-toggle-button-group-radius, var(--radius-md));
	}

	:host(:not([is-vertical]):not([direction='vertical']):not([columns])) ::slotted(:last-child) {
		--z-toggle-button-radius: 0 var(--z-toggle-button-group-radius, var(--radius-md)) var(--z-toggle-button-group-radius, var(--radius-md)) 0;
	}

	:host(:not([is-vertical]):not([direction='vertical']):not([columns])) ::slotted(:not(:first-child)) {
		margin-inline-start: calc(var(--control-border-width) * -1);
	}

	:host([is-vertical]:not([columns])) ::slotted(:first-child),
	:host([direction='vertical']:not([columns])) ::slotted(:first-child) {
		--z-toggle-button-radius: var(--z-toggle-button-group-radius, var(--radius-md)) var(--z-toggle-button-group-radius, var(--radius-md)) 0 0;
	}

	:host([is-vertical]:not([columns])) ::slotted(:last-child),
	:host([direction='vertical']:not([columns])) ::slotted(:last-child) {
		--z-toggle-button-radius: 0 0 var(--z-toggle-button-group-radius, var(--radius-md)) var(--z-toggle-button-group-radius, var(--radius-md));
	}

	:host([is-vertical]:not([columns])) ::slotted(:not(:first-child)),
	:host([direction='vertical']:not([columns])) ::slotted(:not(:first-child)) {
		margin-top: calc(var(--control-border-width) * -1);
	}

	/* Stacking ladder: items overlap by 1px (above) so neighbouring borders
	   collapse into a single seam. Earlier items are laid ABOVE later ones so
	   each item paints its OWN right/bottom border at the seam rather than being
	   covered by the next item's leading border. The hovered/focused/selected
	   item jumps above everything so its full (tone) border is never clipped. */
	::slotted(*) {
		position: relative;
		z-index: 1;
	}
	::slotted(:nth-child(1)) {
		z-index: 9;
	}
	::slotted(:nth-child(2)) {
		z-index: 8;
	}
	::slotted(:nth-child(3)) {
		z-index: 7;
	}
	::slotted(:nth-child(4)) {
		z-index: 6;
	}
	::slotted(:nth-child(5)) {
		z-index: 5;
	}
	::slotted(:nth-child(6)) {
		z-index: 4;
	}
	::slotted(:nth-child(7)) {
		z-index: 3;
	}
	::slotted(:nth-child(8)) {
		z-index: 2;
	}
	::slotted(:hover),
	::slotted(:state(pressed)),
	::slotted(:focus-visible) {
		z-index: 20;
	}

	/* columns: a grid of separate items instead of one joined strip. Seams
	   only make sense along a single line, so every item keeps its own full
	   radius and the grid gap separates them. Overrides is-vertical. */
	:host([columns]) {
		align-items: stretch;
	}

	:host([columns]) .base {
		display: grid;
		grid-template-columns: repeat(var(--columns, 1), minmax(0, 1fr));
		gap: var(--z-toggle-button-group-gap, var(--space-1));
		align-items: stretch;
		width: 100%;
	}

	:host([columns]) ::slotted(*) {
		--z-toggle-button-radius: var(--z-toggle-button-group-radius, var(--radius-md));
		margin: 0;
	}

	:host([is-hidden]) {
		display: none;
	}
`, D = "z-toggle-button-group-item", ne = (t) => [...t.querySelectorAll(D)], O = (t) => t.value ?? t.getAttribute("value") ?? "", ae = (t, s) => {
  const o = [];
  for (const c of ne(t)) {
    const g = O(c);
    g && s.has(g) && !o.includes(g) && o.push(g);
  }
  for (const c of s)
    c && !o.includes(c) && o.push(c);
  return o;
}, B = k(
  (t) => {
    oe({ tag: "z-toggle-button-group", attribute: "direction", value: t.direction, flag: "is-vertical", flagValue: "vertical" });
    const s = R(), [o, c] = Y("value"), g = Array.isArray(o) ? o : [], d = t.isMultiple ? g : g.slice(0, 1), b = W(d), y = () => {
      if (d.length === 0) return null;
      if (!t.isMultiple) return d[0];
      const i = new FormData(), n = s.current.getAttribute("name") ?? "";
      for (const f of d) i.append(n, f);
      return i;
    }, p = K(), F = Z(t.size, p), { internals: h, isFormDisabled: A, isInvalid: S, isUserInvalid: z, validationMessage: V } = H({
      value: y(),
      isDisabled: T(t.isDisabled, p),
      onReset: () => c(b.current),
      onRestore: (i) => {
        if (typeof i == "string") {
          c(i ? [i] : []);
          return;
        }
        if (i instanceof FormData) {
          const n = s.current.getAttribute("name") ?? "";
          c(i.getAll(n).map(String));
        }
      }
    }), v = T(t.isDisabled, p, A);
    _.useProvider(J(p, {
      isDisabled: v,
      size: t.size,
      tone: t.tone,
      kind: t.kind
    })), Q.useProvider({
      inGroup: !0,
      valuesKey: X(d)
    });
    const { accessibleName: e, descriptionText: r, errorText: a } = U({
      isDisabled: v,
      size: F,
      isInvalid: S,
      isUserInvalid: z,
      validationMessage: V
    });
    E(() => {
      if (!h) return;
      "ariaLabel" in h && (h.ariaLabel = e ?? null);
      const i = [r, a].filter(Boolean).join(" ");
      "ariaDescription" in h && (h.ariaDescription = i || null), "ariaInvalid" in h && (h.ariaInvalid = z ? "true" : null);
    }, [h, e, r, a, z]), $(
      s,
      "press",
      (i) => {
        const n = i, f = n.target;
        if (f.localName !== D || v || f.isDisabled || f.hasAttribute("is-disabled")) return;
        const w = n.detail.value ?? O(f);
        if (!w) return;
        if (t.isMultiple) {
          const I = new Set(d);
          n.detail.pressed ? I.add(w) : I.delete(w);
          const x = ae(s.current, I);
          c(x), t.change({ value: x });
          return;
        }
        const L = n.detail.pressed ? [w] : [];
        c(L), t.change({ value: L[0] });
      },
      { passive: !0 }
    );
    const m = le(t.columns), l = !!t.isVertical || t.direction === "vertical", u = m > 0;
    return E(() => {
      u && l && re(s.current, "columns-vertical", "z-toggle-button-group: columns and is-vertical are both set. columns wins; remove one.");
    }, [u, l]), ue(s, { columns: m, isVertical: l, pressed: d, isDisabled: v }), E(() => {
      const i = s.current.style;
      u && i.setProperty("--columns", String(m)), u || i.removeProperty("--columns");
    }, [m, u]), /* @__PURE__ */ C("host", { shadowDom: !0, role: "group", "aria-disabled": v ? "true" : void 0, children: /* @__PURE__ */ C("div", { class: "base", part: "base", children: /* @__PURE__ */ C("slot", {}) }) });
  },
  {
    props: {
      ...ee,
      ...j,
      value: { type: se() },
      name: { type: String, reflect: !0 },
      isVertical: { type: Boolean, reflect: !0 },
      columns: { type: Number, reflect: !0 },
      /** @deprecated use is-vertical */
      direction: { type: te("horizontal", "vertical"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      isMultiple: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      change: M({ bubbles: !0, composed: !0 })
    },
    styles: [ie, P],
    form: !0
  }
), le = (t) => {
  const s = Math.floor(Number(t));
  return Number.isFinite(s) && s >= 1 ? s : 0;
}, ue = (t, s) => {
  E(() => {
    var v;
    const o = t.current;
    if (!!((v = o.parentElement) != null && v.closest("z-toolbar"))) return;
    const g = () => [...o.querySelectorAll(D)], d = (e) => !s.isDisabled && !e.isDisabled && !e.hasAttribute("is-disabled") && !e.hasAttribute("is-hidden"), b = (e) => {
      for (const r of g()) r.tabIndex = r === e ? 0 : -1;
    }, y = () => {
      const e = g(), r = new Set(s.pressed), a = e.find((l) => r.has(O(l)) && d(l)), m = e.find(d);
      return a ?? m;
    }, p = () => getComputedStyle(o).direction === "rtl", F = (e, r, a, m) => {
      for (const l of e.keys()) {
        const u = r + a * (l + 1);
        if ((u < 0 || u >= e.length) && !m) return;
        const n = (u % e.length + e.length) % e.length, f = e[n];
        if (d(f)) return f;
      }
    }, h = (e) => {
      const r = p() ? "ArrowLeft" : "ArrowRight", a = p() ? "ArrowRight" : "ArrowLeft";
      if (s.columns > 0)
        return e === r ? { step: 1, shouldWrap: !0 } : e === a ? { step: -1, shouldWrap: !0 } : e === "ArrowDown" ? { step: s.columns, shouldWrap: !1 } : e === "ArrowUp" ? { step: -s.columns, shouldWrap: !1 } : void 0;
      const l = s.isVertical ? "ArrowDown" : r, u = s.isVertical ? "ArrowUp" : a;
      if (e === l) return { step: 1, shouldWrap: !0 };
      if (e === u) return { step: -1, shouldWrap: !0 };
    }, A = (e) => {
      const r = g(), a = e.target.closest(D), m = a ? r.indexOf(a) : -1;
      if (m < 0) return;
      const l = r.filter(d), u = e.key === "Home", i = e.key === "End", n = h(e.key);
      if (!(u || i || !!n)) return;
      e.preventDefault();
      const w = l[0], L = l[l.length - 1], I = n ? F(r, m, n.step, n.shouldWrap) : void 0, x = u ? w : i ? L : I;
      x && (b(x), x.focus());
    }, S = (e) => {
      const r = e.target.closest(D);
      !!r && r.parentElement === o && b(r);
    }, z = (e) => {
      const r = e.relatedTarget;
      (!r || !o.contains(r)) && b(y());
    };
    b(y()), o.addEventListener("keydown", A), o.addEventListener("focusin", S), o.addEventListener("focusout", z);
    const V = new MutationObserver(() => {
      o.contains(document.activeElement) || b(y());
    });
    return V.observe(o, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["is-disabled", "is-hidden"] }), () => {
      o.removeEventListener("keydown", A), o.removeEventListener("focusin", S), o.removeEventListener("focusout", z), V.disconnect();
    };
  }, [s.columns, s.isVertical, s.isDisabled, s.pressed.join("\0")]);
};
q(B);
N("z-toggle-button-group", B);
export {
  B as ZToggleButtonGroup
};
