// @ts-self-types="./z-select.d.ts"
import { c as Le, a as Ee, e as Ve, u as $e, f as $, k as O, o as D, j as p } from "../chunks/define-element-Cn3i3xWi.js";
import { i as qe } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as Ge, u as Fe, d as Me } from "../chunks/form-control-DBapV-w-.js";
import { s as Ke, d as Te, a as Ue } from "../chunks/accessible-Db6mPmsR.js";
import { u as He, e as Ne } from "../chunks/field-link-O-QCzj4e.js";
import { u as We, a as Xe, r as le } from "../chunks/group-context-W2CmkHqc.js";
import { u as ce } from "../chunks/use-prop-BQfR5v1d.js";
import { u as q } from "../chunks/hooks-Bi6WwU8Q.js";
import { t as Ze } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { h as de, s as ue, a as pe, b as he, c as ve } from "../chunks/overlay-BLgwMxw8.js";
import { o as _, l as fe } from "../chunks/prop-types-CXduLMJE.js";
import { u as _e } from "../chunks/locale-DQ_PhFLX.js";
import { r as Je } from "../chunks/misuse-BkfjLjP6.js";
import { c as Qe, O as Ye, s as er } from "../chunks/option-context-CwG0xsA4.js";
const rr = (o) => {
  let i = 0, n = !1;
  const s = (f) => {
    const m = [];
    for (const y of f) {
      const I = !!y.isGroup;
      if (I && !R(y)) {
        n = !0;
        continue;
      }
      if (I) {
        i += 1;
        const x = `group-${i}`;
        for (const F of s(y.children ?? [])) m.push({ ...F, groupId: x, groupLabel: y.label });
        continue;
      }
      const C = y.children ? s(y.children) : void 0;
      m.push({ ...y, children: C });
    }
    return m;
  };
  return { options: s(o), hasEmptyGroup: n };
}, tr = (o) => {
  const i = [];
  for (const [n, s] of o.entries()) {
    const v = i[i.length - 1];
    if (!!v && v.groupId === s.groupId) {
      v.entries.push({ option: s, index: n });
      continue;
    }
    i.push({ groupId: s.groupId, groupLabel: s.groupLabel, entries: [{ option: s, index: n }] });
  }
  return i;
}, R = (o) => {
  var i;
  return !!((i = o == null ? void 0 : o.children) != null && i.length);
}, B = (o, i) => {
  let n = o, s;
  for (const v of i) {
    if (s = n == null ? void 0 : n[v], !s) return;
    n = s.children;
  }
  return s;
}, ge = (o, i) => {
  var n;
  return i.length <= 1 ? o : ((n = B(o, i.slice(0, -1))) == null ? void 0 : n.children) ?? [];
}, me = (o, i) => {
  if (!(i == null || i === ""))
    for (let n = 0; n < o.length; n++) {
      const s = o[n];
      if (s.value === i) return [n];
      const v = s.children ? me(s.children, i) : void 0;
      if (v) return [n, ...v];
    }
}, be = (o, i) => i.flatMap((n, s) => {
  var v;
  return ((v = B(o, i.slice(0, s + 1))) == null ? void 0 : v.value) ?? [];
}), G = (o) => o.flatMap((i, n) => i.isDisabled ? [] : [n]), or = Le`
	:host {
		display: inline-flex;
		position: relative;
		width: 100%;
		min-width: 0;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-inline]) {
		width: auto;
	}

	:host([is-hidden]) {
		display: none;
	}

	.trigger {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2-5);
		width: 100%;
		box-sizing: border-box;
		background: var(--z-select-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-select-border-color, var(--border-default));
		border-radius: var(--z-button-group-control-radius, var(--z-select-radius, var(--radius-md)));
		color: var(--text-primary);
		font-family: inherit;
		cursor: pointer;
		text-align: start;
		user-select: none;
		-webkit-user-select: none;
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}

	.trigger.is-xs {
		height: var(--control-height-xs);
		padding-inline: var(--space-2-5);
		border-radius: var(--z-button-group-control-radius, var(--z-select-radius, var(--radius-sm)));
		font-size: var(--font-size-xs);
	}
	.trigger.is-sm {
		height: var(--control-height-sm);
		padding-inline: var(--space-3);
		font-size: var(--font-size-sm);
	}
	.trigger.is-md {
		height: var(--control-height-md);
		padding-inline: var(--space-3-5);
		font-size: var(--font-size-sm);
	}
	.trigger.is-lg {
		height: var(--control-height-lg);
		padding-inline: var(--space-4);
		font-size: var(--font-size-md);
	}

	.trigger.is-filled {
		background: var(--z-select-bg, var(--surface-subtle));
		border-color: var(--z-select-border-color, transparent);
	}

	.trigger.is-subtle {
		background: var(--z-select-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-select-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
	}

	.trigger.is-ghost, .trigger.is-soft {
		border-color: transparent;
	}

	.trigger.is-ghost {
		background: transparent;
	}

	.trigger.is-soft {
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.trigger:hover {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.trigger.is-filled:hover {
		background: var(--surface-strong);
		border-color: transparent;
	}

	.trigger.is-subtle:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		border-color: var(--border-default);
	}

	.trigger.is-open {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
	}

	.trigger.is-filled.is-open {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.trigger.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.trigger.is-ghost.is-open,
	.trigger.is-ghost:active {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.trigger.is-invalid:not(.is-ghost) {
		border-color: var(--status-danger);
	}

	.trigger.is-ghost.is-invalid {
		background: color-mix(in oklch, var(--status-danger) 18%, transparent);
	}

	.trigger.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	.trigger:focus-visible {
		outline: 1px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset, -1px);
	}

	.value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

	.value.is-placeholder {
		color: var(--text-secondary);
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1);
		min-width: 0;
		flex: 1 1 auto;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		padding: 0 var(--space-1-5);
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
		color: var(--tone);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-normal);
	}

	.chip-remove {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border: 0;
		padding: 0;
		background: transparent;
		color: inherit;
		cursor: pointer;
		font-size: 0.875em;
		line-height: var(--line-height-none);
	}

	.clear-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.25rem;
		height: 1.25rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
	}
	.clear-btn:hover { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 8%, transparent); }
	.clear-btn svg { width: 0.875rem; height: 0.875rem; stroke: currentColor; stroke-width: var(--icon-stroke-width); stroke-linecap: round; stroke-linejoin: round; fill: none; }
	.trail { display: inline-flex; align-items: center; gap: var(--space-1); flex-shrink: 0; }

	.chevron {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--text-secondary);
		transition: transform var(--motion-fast) var(--ease-enter);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.trigger.is-ghost:not(:hover, :focus-visible, .is-open) .chevron {
		visibility: hidden;
	}

	.trigger.is-open .chevron {
		transform: rotate(180deg);
		color: var(--tone);
	}

	/* Fixed + top-layer (via [popover]) rather than absolute-in-:host, so the
	   panel escapes any scrollable ancestor (e.g. a dialog body) instead of
	   enlarging its scrollable overflow. The display property is left unset
	   here (outside :popover-open) so the UA's popover stylesheet still hides
	   it when closed — an author display declaration would out-cascade that
	   regardless of specificity, since origin wins first. See shared/overlay.ts. */
	.panel {
		position: fixed;
		box-sizing: border-box;
		margin: 0;
		/* physical: shared/overlay.ts positions the panel from measured rects */
		left: 0;
		top: 0;
		right: auto; /* physical */
		bottom: auto;
		z-index: var(--layer-menu);
		background: var(--surface-overlay);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-overlay);
		padding: var(--space-1-5);
		max-height: var(--z-select-max-height, 16rem);
		overflow-y: auto;
		gap: 1px;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
	}

	.group-heading {
		padding: var(--space-2) var(--space-2-5) var(--space-1);
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		user-select: none;
	}

	.option {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-sm);
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		cursor: pointer;
		user-select: none;
		white-space: nowrap;
	}

	.option.is-active {
		background: color-mix(in oklch, var(--tone) 14%, transparent);
		color: var(--tone);
	}

	.option.is-selected,
	.option.is-ancestor {
		color: var(--tone);
		font-weight: var(--font-weight-semibold);
	}

	.levels {
		display: contents;
	}

	.panel.submenu {
		min-width: 10rem;
	}

	.branch-chevron {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	:host(:dir(rtl)) .branch-chevron {
		transform: scaleX(-1);
	}

	.option.is-disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.tick {
		width: 0.875rem;
		height: 0.875rem;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.empty {
		padding: var(--space-2-5);
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
		text-align: center;
	}
`, nr = (o) => o === "xs" ? "is-xs" : o === "sm" ? "is-sm" : o === "lg" ? "is-lg" : "is-md", ye = Ee(
  (o) => {
    const i = _e(), n = $e(), s = $(), v = $(), [f, m] = ce("value"), [y, I] = ce("values"), C = !!o.isMultiple, x = C ? Array.isArray(y) ? y : f ? f.split(",").map((e) => e.trim()).filter(Boolean) : [] : f != null && f !== "" ? [f] : [], F = $(f), [l, w] = q(!1), M = We(), J = Xe(o.size, M), [c, k] = q([]), [xe, z] = q(!1), [ke, Q] = q(0);
    O(() => {
      const e = n.current, r = new MutationObserver(() => Q((t) => t + 1));
      return r.observe(e, {
        childList: !0,
        subtree: !0,
        characterData: !0,
        attributes: !0,
        attributeFilter: ["value", "label", "description", "keywords", "is-disabled", "is-hidden"]
      }), () => r.disconnect();
    }, []);
    const Y = Array.isArray(o.options) ? o.options : [], ee = Qe(n.current), L = ee.length > 0 && Y.length === 0, K = L ? {
      options: ee.map((e) => ({ value: e.value, label: e.label, isDisabled: e.isDisabled })),
      hasEmptyGroup: !1
    } : rr(Y), u = K.options;
    O(() => {
      K.hasEmptyGroup && Je(n.current, "empty-group", "z-select: an option has isGroup but no children, so it is not shown.");
    }, [K.hasEmptyGroup]);
    const j = me(u, f), T = j ? B(u, j) : void 0, re = x.length > 0, { isFormDisabled: we, isInvalid: ze, isUserInvalid: U, validationMessage: De } = Fe({
      value: f ?? "",
      isDisabled: le(o.isDisabled, M),
      control: v,
      validity: o.isRequired && !re ? { flags: { valueMissing: !0 }, message: i("selectAnItemInTheList") } : { flags: {} },
      onReset: () => m(F.current),
      onRestore: (e) => {
        typeof e == "string" && m(e);
      }
    }), g = le(o.isDisabled, M, we), { accessibleName: te, descriptionText: oe, errorText: ne } = He({
      isRequired: o.isRequired,
      isDisabled: g,
      size: J,
      isInvalid: ze,
      isUserInvalid: U,
      validationMessage: De
    });
    O(() => {
      if (!l) return;
      const e = (r) => {
        r.composedPath().includes(n.current) || w(!1);
      };
      return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
    }, [l]), O(() => {
      const e = s.current;
      if (!e) return;
      if (!l) {
        de(e);
        return;
      }
      ue(e);
      const r = () => {
        e.style.width = `${n.current.getBoundingClientRect().width}px`, he(e, ve(n.current, e, { placement: "bottom-start", offset: 6, padding: 8 }));
      }, t = pe(n.current, e, r);
      return () => {
        t(), de(e);
      };
    }, [l]);
    const H = G(u), P = B(u, c), je = c.length ? `option-${c.join("-")}` : void 0, ie = () => getComputedStyle(n.current).direction === "rtl", V = [{ nodes: u, parentPath: [] }];
    if (l) {
      let e = u;
      for (let r = 0; r < c.length; r++) {
        const t = e[c[r]];
        if (!R(t) || r === c.length - 1 && !xe) break;
        e = t.children, V.push({ nodes: e, parentPath: c.slice(0, r + 1) });
      }
    }
    const Pe = V.map((e) => e.parentPath.join("-")).join("|"), N = (e = !1) => {
      var t;
      if (g) return;
      const r = j && !((t = B(u, j)) != null && t.isDisabled) ? j : void 0;
      k(r ?? [(e ? H.at(-1) : H[0]) ?? -1]), z(!1), w(!0);
    }, W = (e, r) => {
      var t, d;
      if (!(g || e.isDisabled || R(e))) {
        if (C) {
          const a = x.includes(e.value) ? x.filter((h) => h !== e.value) : [...x, e.value];
          I(a), m(a.join(",")), o.change({ value: a.join(","), values: a, path: be(u, r) });
          return;
        }
        w(!1), e.value !== f && (m(e.value), o.change({ value: e.value, path: be(u, r) })), (d = (t = n.current.shadowRoot) == null ? void 0 : t.querySelector(".trigger")) == null || d.focus();
      }
    }, Se = (e) => {
      e.stopPropagation(), !g && (m(""), C && I([]), o.change({ value: "", values: [], path: [] }));
    }, Oe = (e, r) => {
      if (r.stopPropagation(), g) return;
      const t = x.filter((d) => d !== e);
      I(t), m(t.join(",")), o.change({ value: t.join(","), values: t, path: [] });
    }, se = (e) => {
      const r = B(u, e);
      if (!r || r.isDisabled || !R(r)) return;
      const t = G(r.children)[0];
      k(t === void 0 ? e : [...e, t]), z(!0);
    }, ae = () => {
      k(c.slice(0, -1)), z(!1);
    }, Be = (e, r) => R(e) ? se(r) : W(e, r);
    Ye.useProvider({
      inList: L,
      selectedValuesKey: er(x),
      activeValue: l && P ? P.value : void 0,
      query: "",
      isFiltering: !1,
      isDisabled: g,
      selectOption: (e) => {
        const r = u.findIndex((t) => t.value === e);
        r >= 0 && W(u[r], [r]);
      },
      highlightOption: (e) => {
        const r = u.findIndex((t) => t.value === e);
        r >= 0 && (k([r]), z(!1));
      }
    }), O(() => {
      g && w(!1);
    }, [g]), O(() => {
      var e, r;
      if (l) {
        if (!P || P.isDisabled) {
          k([H[0] ?? -1]);
          return;
        }
        L || (r = (e = n.current.shadowRoot) == null ? void 0 : e.querySelector(`#option-${c.join("-")}`)) == null || r.scrollIntoView({ block: "nearest" });
      }
    }, [l, c.join("-"), o.options, ke]), O(() => {
      if (!l) return;
      const e = n.current.shadowRoot, r = [];
      return e == null || e.querySelectorAll(".submenu").forEach((t) => {
        const d = e.querySelector(`#${t.dataset.parent}`);
        if (!d) return;
        t.matches(":popover-open") || ue(t);
        const b = ie() ? "left-start" : "right-start";
        r.push(pe(d, t, () => he(t, ve(d, t, { placement: b, offset: 2, padding: 8 }))));
      }), () => r.forEach((t) => t());
    }, [l, Pe]);
    const X = $({ text: "", time: 0 }), Ie = (e) => {
      if (!g) {
        if (e.key === "Tab") {
          w(!1);
          return;
        }
        if (e.key === "Escape") {
          if (!l) return;
          e.preventDefault(), e.stopPropagation(), c.length > 1 ? ae() : w(!1);
          return;
        }
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault(), l ? P && Be(P, c) : N();
          return;
        }
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          if (!l) return;
          e.preventDefault(), e.key === "ArrowRight" !== ie() ? se(c) : c.length > 1 && ae();
          return;
        }
        if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
          if (e.preventDefault(), !l) {
            N(e.key === "ArrowUp" || e.key === "End");
            return;
          }
          const r = G(ge(u, c)), t = c.at(-1), d = r.indexOf(t), b = e.key === "Home" ? r[0] : e.key === "End" ? r.at(-1) : r[(d + (e.key === "ArrowDown" ? 1 : -1) + r.length) % r.length];
          k([...c.slice(0, -1), b ?? -1]), z(!1);
          return;
        }
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          const r = Date.now(), t = (r - X.current.time < 600 ? X.current.text : "") + e.key.toLowerCase();
          X.current = { text: t, time: r };
          const d = [...t].every((A) => A === t[0]) ? t[0] : t, b = l ? ge(u, c) : u, a = G(b), h = l ? a.indexOf(c.at(-1)) : -1, S = [...a.slice(h + 1), ...a.slice(0, h + 1)].find((A) => b[A].label.toLowerCase().startsWith(d));
          S !== void 0 && (l || w(!0), k([...l ? c.slice(0, -1) : [], S]), z(!1));
        }
      }
    }, Ce = (e, r, t, d, b) => {
      var A;
      const a = [...t.parentPath, r], h = R(e), E = h && j !== void 0 && a.every((Z, Re) => j[Re] === Z), S = ["option"].concat(r === b ? ["is-active"] : []).concat(!h && e.value === f ? ["is-selected"] : []).concat(E ? ["is-ancestor"] : []).concat(e.isDisabled ? ["is-disabled"] : []).join(" ");
      return /* @__PURE__ */ D(
        "div",
        {
          part: "option",
          class: S,
          role: "option",
          id: `option-${a.join("-")}`,
          "aria-disabled": e.isDisabled ? "true" : void 0,
          "aria-selected": !h && e.value === f ? "true" : "false",
          "aria-haspopup": h ? "listbox" : void 0,
          "aria-expanded": h ? ((A = V[d + 1]) == null ? void 0 : A.parentPath.join("-")) === a.join("-") ? "true" : "false" : void 0,
          onmouseenter: () => {
            e.isDisabled || (k(a), z(h));
          },
          onmousedown: (Z) => Z.preventDefault(),
          onclick: () => {
            if (!h) return W(e, a);
            e.isDisabled || (k(a), z(!0));
          },
          children: [
            /* @__PURE__ */ p("span", { children: e.label }),
            h ? /* @__PURE__ */ p("svg", { class: "branch-chevron", viewBox: "0 0 24 24", children: /* @__PURE__ */ p("polyline", { points: "9 6 15 12 9 18" }) }) : e.value === f && /* @__PURE__ */ p("svg", { class: "tick", viewBox: "0 0 24 24", children: /* @__PURE__ */ p("polyline", { points: "4 12 10 18 20 6" }) })
          ]
        },
        e.value
      );
    }, Ae = ["trigger", nr(J)].concat(o.kind && o.kind !== "outline" ? [`is-${o.kind}`] : []).concat(l ? ["is-open"] : []).concat(U ? ["is-invalid"] : []).concat(g ? ["is-disabled"] : []).join(" ");
    return /* @__PURE__ */ D("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ D(
        "button",
        {
          ref: v,
          part: "base trigger control",
          type: "button",
          class: Ae,
          disabled: g,
          role: "combobox",
          "aria-required": o.isRequired ? "true" : void 0,
          "aria-haspopup": "listbox",
          "aria-controls": "select-options",
          "aria-activedescendant": l && P && !L ? je : void 0,
          "aria-label": te,
          "aria-describedby": Te(oe, ne),
          "aria-invalid": U ? "true" : void 0,
          "aria-expanded": l ? "true" : "false",
          onclick: () => l ? w(!1) : N(),
          onkeydown: Ie,
          children: [
            C && x.length > 0 ? /* @__PURE__ */ p("span", { part: "value", class: "chips", children: x.map((e) => {
              const r = u.find((d) => d.value === e), t = (r == null ? void 0 : r.label) ?? e;
              return /* @__PURE__ */ D("span", { class: "chip", children: [
                /* @__PURE__ */ p("span", { children: t }),
                /* @__PURE__ */ p(
                  "span",
                  {
                    role: "button",
                    tabindex: -1,
                    class: "chip-remove",
                    "aria-label": i("removeItem", { label: t }),
                    onclick: (d) => Oe(e, d),
                    children: "×"
                  }
                )
              ] }, e);
            }) }) : /* @__PURE__ */ p("span", { part: "value", class: T ? "value" : "value is-placeholder", children: T ? `${o.valuePrefix ?? ""}${T.label}` : o.placeholder || i("selectPlaceholder") }),
            /* @__PURE__ */ D("span", { class: "trail", children: [
              o.canClear && re && !g && /* @__PURE__ */ p(
                "span",
                {
                  role: "button",
                  tabindex: -1,
                  part: "close",
                  class: "clear-btn",
                  "aria-label": i("clearInput"),
                  onclick: Se,
                  children: /* @__PURE__ */ D("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                    /* @__PURE__ */ p("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                    /* @__PURE__ */ p("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                  ] })
                }
              ),
              /* @__PURE__ */ p("svg", { part: "icon", class: "chevron", viewBox: "0 0 24 24", children: /* @__PURE__ */ p("polyline", { points: "6 9 12 15 18 9" }) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ p("div", { class: "levels", children: V.map((e, r) => {
        const t = r === 0, d = t ? void 0 : B(u, e.parentPath), b = c.length > r ? c[r] : -1;
        return /* @__PURE__ */ D(
          "div",
          {
            ref: t ? s : void 0,
            part: "panel",
            id: t ? "select-options" : `select-options-${e.parentPath.join("-")}`,
            class: t ? "panel" : "panel submenu",
            role: "listbox",
            "aria-label": t ? te || o.placeholder || i("options") : d == null ? void 0 : d.label,
            "data-parent": t ? void 0 : `option-${e.parentPath.join("-")}`,
            popover: "manual",
            children: [
              t && /* @__PURE__ */ p("slot", { onslotchange: () => Q((a) => a + 1) }),
              t && u.length === 0 && /* @__PURE__ */ p("div", { class: "empty", children: i("noOptions") }),
              !L && tr(e.nodes).map((a) => {
                const h = a.entries.map((S) => Ce(S.option, S.index, e, r, b));
                if (!a.groupId) return h;
                const E = `${a.groupId}-heading`;
                return /* @__PURE__ */ D("div", { role: "group", "aria-labelledby": E, children: [
                  /* @__PURE__ */ p("div", { class: "group-heading", id: E, role: "presentation", children: a.groupLabel }),
                  h
                ] }, a.groupId);
              })
            ]
          },
          `level-${e.parentPath.join("-")}`
        );
      }) }),
      Ue(oe, ne)
    ] });
  },
  {
    props: {
      ...Ge,
      value: { type: String, reflect: !0 },
      values: { type: fe() },
      name: { type: String, reflect: !0 },
      placeholder: String,
      // Text shown before the selected label in the trigger, e.g. "Weight: ".
      // The options in the panel are not affected.
      valuePrefix: String,
      options: { type: fe() },
      kind: { type: _("outline", "filled", "subtle", "soft", "ghost"), reflect: !0 },
      size: { type: _("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: _("primary", "secondary", "tertiary"), reflect: !0 },
      isMultiple: { type: Boolean, reflect: !0 },
      canClear: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isInline: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: Ve({ bubbles: !0, composed: !0 })
    },
    styles: [Ze, or, qe, Ke],
    form: !0
  }
);
Ne(ye);
Me("z-select", ye);
export {
  ye as ZSelect
};
