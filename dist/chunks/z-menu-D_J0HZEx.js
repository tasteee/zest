import { f as w, k as g, c as G, a as S, e as ne, u as se, j as n, o as z } from "./define-element-Cn3i3xWi.js";
import { i as oe } from "./interaction-styles-DuizKgDH.js";
import { u as ae } from "./use-prop-BQfR5v1d.js";
import { u as I } from "./hooks-Bi6WwU8Q.js";
import { o as A, l as ie } from "./prop-types-CXduLMJE.js";
import { u as ce } from "./child-items-CTb_YxE9.js";
import { m as le, r as de, a as ue, h as pe, g as me, b as he, j as fe, d as ge, c as ve, e as ye, f as be, i as xe, k as we, M as ke, l as De } from "./menu-nav-DT1uqyGU.js";
import { s as Re, a as q, b as N, c as V } from "./overlay-BLgwMxw8.js";
import { s as ze } from "./popup-trigger-BjSYrGNc.js";
import { i as Ie } from "./z-icon-Bm9trsNi.js";
const Se = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, Ce = (i, l = 80) => {
  const [v, c] = I(i ? "open" : "closed"), m = w();
  return g(() => {
    if (clearTimeout(m.current), i) {
      c("open");
      return;
    }
    if (v !== "closed") {
      if (Se()) {
        c("closed");
        return;
      }
      return c("closing"), m.current = setTimeout(() => c("closed"), l), () => clearTimeout(m.current);
    }
  }, [i]), v;
}, Me = G`
	:host {
		display: inline-flex;
		position: relative;
		--tone: var(--accent-primary);
		user-select: none;
		-webkit-user-select: none;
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

	.base {
		display: inline-flex;
	}

	/* Fixed + top-layer (via [popover]) so no ancestor's overflow can clip the
	   panel. display is left unset until :popover-open so the UA stylesheet
	   still hides it while closed. shared/overlay.ts sets left/top. */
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
		min-width: var(--z-menu-min-width, 12rem);
		max-height: var(--z-menu-max-height, none);
		overflow-y: auto;
		background: var(--z-menu-bg, var(--surface-overlay));
		border: var(--control-border-width) solid var(--z-menu-border-color, var(--border-default));
		border-radius: var(--z-menu-radius, var(--radius-md));
		box-shadow: var(--shadow-overlay);
		padding: var(--z-menu-padding, var(--space-1-5));
		gap: 1px;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
	}

	/* enters on mount, exits via .is-closing while useVisibilityPhase keeps it rendered */
	.panel {
		transform-origin: top left;
		animation: z-menu-in var(--motion-fast) var(--ease-enter);
	}

	:host([align='end']) .panel {
		transform-origin: top right;
	}

	.panel.is-closing {
		opacity: 0;
		scale: var(--motion-scale-from);
		pointer-events: none;
		transition:
			opacity var(--motion-exit-fast) var(--ease-exit),
			scale var(--motion-exit-fast) var(--ease-exit);
	}

	.panel.is-committing {
		pointer-events: none;
	}

	@keyframes z-menu-in {
		from {
			opacity: 0;
			scale: var(--motion-scale-from);
			translate: 0 calc(var(--motion-distance-sm) * -1 * var(--motion-travel));
		}
	}

	.item.is-flashing {
		animation: z-menu-flash 220ms step-end;
	}

	@keyframes z-menu-flash {
		0%,
		50% {
			background: color-mix(in oklch, var(--tone) 14%, transparent);
		}
		25%,
		75% {
			background: transparent;
		}
	}

	.item {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-sm);
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		cursor: pointer;
		user-select: none;
		white-space: nowrap;
		background: transparent;
		border: 0;
		font-family: inherit;
		text-align: start;
		width: 100%;
		box-sizing: border-box;
	}

	.item.is-active {
		background: color-mix(in oklch, var(--tone) 14%, transparent);
		color: var(--tone);
	}

	.item.is-error {
		color: var(--status-danger);
	}

	.item.is-error.is-active {
		background: color-mix(in oklch, var(--status-danger) 14%, transparent);
		color: var(--status-danger);
	}

	.item.is-disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.label {
		flex: 1;
	}

	.shortcut {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
	}

	.sep {
		height: var(--control-border-width);
		margin: var(--space-1-5) 0;
		background: var(--border-default);
	}

	::slotted([slot='trigger']) {
		cursor: pointer;
	}

	.icon {
		display: inline-flex;
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
	}
`, Fe = S(
  (i) => {
    var K;
    const l = se(), v = w(), c = w(), m = w({ text: "", time: 0 }), [s, C] = ae("isOpen"), [a, d] = I(-1), [k, M] = I(-1), [O, j] = I(-1), D = w(), y = O >= 0, J = Ce(!!s, 140), $ = ce(De, ke), o = [...$.map(de), ...Array.isArray(i.items) ? i.items : []], H = (e) => fe(o[e]), L = $.map((e) => e.attributes.type);
    g(() => ue(l.current, o, L), [o.length, L.join("|"), o.map((e) => `${e.type}:${e.isChecked}`).join("|")]);
    const p = o.flatMap((e, t) => H(t) ? [t] : []), U = () => {
      var e;
      return (e = v.current) == null ? void 0 : e.assignedElements({ flatten: !0 })[0];
    }, Q = () => {
      var e;
      return (e = U()) == null ? void 0 : e.focus();
    }, F = () => {
      ze(U(), "menu", !!s);
    };
    g(F, [s]);
    const R = (e) => {
      C(!0), d(e);
    };
    g(() => {
      if (!s) return;
      const e = (t) => {
        t.composedPath().includes(l.current) || C(!1);
      };
      return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
    }, [s]);
    const b = () => {
      const e = !!s;
      C(!1), d(-1), M(-1), e && Q();
    }, h = k >= 0 ? o[k] : void 0, T = !!(s && ((K = h == null ? void 0 : h.children) != null && K.length));
    g(() => {
      var f;
      const e = D.current;
      if (!e || !T) return;
      const t = (f = c.current) == null ? void 0 : f.querySelector(`#menu-item-${k}`);
      if (!t) return;
      const r = getComputedStyle(l.current).direction === "rtl";
      return q(t, e, () => {
        N(e, V(t, e, { placement: r ? "left-start" : "right-start", offset: 4, padding: 8 }));
      });
    }, [T, k]);
    const W = (e, t) => {
      var r;
      if (!(e.isSeparator || e.isHeading || e.isDisabled || y)) {
        if ((r = e.children) != null && r.length) {
          d(t), M(t);
          return;
        }
        d(t), j(t), we(() => {
          j(-1), b(), i.select({ value: e.value || e.label || "" });
        });
      }
    }, X = (e) => {
      e.isSeparator || e.isHeading || e.isDisabled || y || (b(), i.select({ value: e.value || e.label || "" }));
    }, Z = (e) => {
      let t = a;
      for (let r = 0; r < o.length && (t = (t + e + o.length) % o.length, !H(t)); r++)
        ;
      d(t);
    }, Y = (e) => {
      if (!y) {
        if (e.key === "Escape") {
          s && (e.preventDefault(), e.stopPropagation()), b();
          return;
        }
        if (e.key === "Tab") {
          s && (c.current && (c.current.inert = !0), D.current && (D.current.inert = !0), b());
          return;
        }
        if (e.key === "ArrowDown") {
          e.preventDefault(), s ? Z(1) : R(p[0] ?? -1);
          return;
        }
        if (e.key === "ArrowUp") {
          e.preventDefault(), s ? Z(-1) : R(p.at(-1) ?? -1);
          return;
        }
        if (e.key === "Home" && s) {
          e.preventDefault(), d(p[0] ?? -1);
          return;
        }
        if (e.key === "End" && s) {
          e.preventDefault(), d(p.at(-1) ?? -1);
          return;
        }
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault(), s ? a >= 0 && o[a] && W(o[a], a) : R(p[0] ?? -1);
          return;
        }
        if (s && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          const t = Date.now(), r = (t - m.current.time < 600 ? m.current.text : "") + e.key.toLowerCase();
          m.current = { text: r, time: t };
          const u = [...r].every((P) => P === r[0]) ? r[0] : r, f = p.indexOf(a), x = [...p.slice(f + 1), ...p.slice(0, f + 1)].find((P) => (o[P].label ?? "").toLowerCase().startsWith(u));
          x !== void 0 && d(x);
        }
      }
    }, B = !s && J === "closing", _ = s || B;
    g(() => {
      const e = c.current;
      if (!e || !e.isConnected) return;
      Re(e);
      const t = i.align === "end" ? "bottom-end" : "bottom-start", r = () => {
        const u = l.current.getBoundingClientRect().width;
        e.style.minWidth = `max(var(--z-menu-min-width, 12rem), ${u}px)`, N(e, V(l.current, e, { placement: t, offset: 6, padding: 8 }));
      };
      return q(l.current, e, r);
    }, [_, i.align]), g(() => {
      var r, u;
      const e = a >= 0;
      s && e && ((u = (r = l.current.shadowRoot) == null ? void 0 : r.querySelector(`#menu-item-${a}`)) == null || u.focus());
    }, [s, a]);
    const ee = ["panel", B ? "is-closing" : "", y ? "is-committing" : ""].join(" "), te = pe(o), re = (e) => {
      var E;
      const t = e.row, r = e.index, u = ["item"].concat(r === a ? ["is-active"] : []).concat(t.isDanger ? ["is-error"] : []).concat(t.isDisabled ? ["is-disabled"] : []).concat(r === O ? ["is-flashing"] : []).join(" "), f = t.description ? ge(r) : void 0;
      return /* @__PURE__ */ z(
        "button",
        {
          type: "button",
          part: "option",
          class: u,
          role: xe(t),
          "aria-checked": be(t),
          "aria-describedby": f,
          "data-index": r,
          id: `menu-item-${r}`,
          tabindex: r === a ? "0" : "-1",
          disabled: t.isDisabled,
          onmouseenter: () => {
            var x;
            y || (d(r), M((x = t.children) != null && x.length ? r : -1));
          },
          onclick: () => W(t, r),
          children: [
            ve(t, te),
            t.icon && /* @__PURE__ */ n("span", { class: "icon", part: "icon", children: Ie(t.icon) ? /* @__PURE__ */ n("z-icon", { src: t.icon }) : /* @__PURE__ */ n("z-icon", { name: t.icon }) }),
            ye(t, r),
            t.shortcut && /* @__PURE__ */ n("span", { class: "shortcut", children: t.shortcut }),
            (E = t.children) != null && E.length ? /* @__PURE__ */ n("svg", { style: "width:0.875rem;height:0.875rem;flex-shrink:0;stroke:currentColor;stroke-width:2;fill:none;margin-inline-start:auto", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ n("polyline", { points: "9 6 15 12 9 18" }) }) : null
          ]
        },
        t.slot || t.value || t.label || r
      );
    };
    return /* @__PURE__ */ n("host", { shadowDom: !0, onkeydown: Y, children: /* @__PURE__ */ z("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ n("div", { class: "trigger", onclick: () => s ? b() : R(-1), children: /* @__PURE__ */ n("slot", { ref: v, name: "trigger", onslotchange: F }) }),
      _ && /* @__PURE__ */ n(
        "div",
        {
          ref: c,
          part: "panel",
          popover: "manual",
          class: ee,
          role: s ? "menu" : void 0,
          inert: B,
          children: me(o).map((e) => {
            if (e.type === "separator") return /* @__PURE__ */ n("div", { class: "sep", role: "separator" }, `sep-${e.index}`);
            const t = e.entries.map(re);
            if (!e.heading) return t;
            const r = he(e.heading.index);
            return /* @__PURE__ */ z("div", { role: "group", "aria-labelledby": r, children: [
              /* @__PURE__ */ n("div", { class: "heading", part: "header", id: r, role: "presentation", children: e.heading.row.label }),
              t
            ] }, r);
          })
        }
      ),
      T && (h == null ? void 0 : h.children) && /* @__PURE__ */ n(
        "div",
        {
          ref: D,
          part: "panel",
          class: "panel is-submenu",
          style: "display:flex;position:fixed;z-index:calc(var(--layer-menu, 200) + 1)",
          role: "menu",
          children: h.children.map(
            (e, t) => e.isSeparator ? /* @__PURE__ */ n("div", { class: "sep", role: "separator" }, `sub-sep-${t}`) : /* @__PURE__ */ z(
              "button",
              {
                type: "button",
                class: e.isDisabled ? "item is-disabled" : "item",
                part: "option",
                role: "menuitem",
                disabled: e.isDisabled,
                onclick: () => X(e),
                children: [
                  /* @__PURE__ */ n("span", { class: "label", children: e.label }),
                  e.shortcut && /* @__PURE__ */ n("span", { class: "shortcut", children: e.shortcut })
                ]
              },
              e.value || e.label || t
            )
          )
        }
      )
    ] }) });
  },
  {
    props: {
      items: { type: ie() },
      isOpen: { type: Boolean, reflect: !0 },
      align: { type: A("start", "end"), reflect: !0 },
      tone: { type: A("primary", "secondary", "tertiary"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      select: ne({ bubbles: !0, composed: !0 })
    },
    styles: [Me, le, oe]
  }
), We = S(
  () => /* @__PURE__ */ n("host", { shadowDom: !0, children: /* @__PURE__ */ n("span", { class: "base", part: "base", children: /* @__PURE__ */ n("slot", {}) }) }),
  {
    props: {
      value: { type: String, reflect: !0 },
      label: { type: String, reflect: !0 },
      shortcut: { type: String, reflect: !0 },
      description: { type: String, reflect: !0 },
      type: { type: A("action", "radio", "checkbox"), reflect: !0 },
      isChecked: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isDanger: { type: Boolean, reflect: !0 }
    },
    styles: G`
			:host {
				display: inline-flex;
				align-items: center;
				gap: var(--space-2-5);
				min-width: 0;
			}

			.base {
				display: inline-flex;
				align-items: center;
				gap: inherit;
				min-width: 0;
			}
		`
  }
), Ze = S(
  () => /* @__PURE__ */ n("host", { shadowDom: !0, children: /* @__PURE__ */ n("span", { class: "base", part: "base" }) }),
  { props: {} }
), _e = S(
  () => /* @__PURE__ */ n("host", { shadowDom: !0, children: /* @__PURE__ */ n("span", { class: "base", part: "base", children: /* @__PURE__ */ n("slot", {}) }) }),
  { props: {} }
);
export {
  We as Z,
  _e as a,
  Ze as b,
  Fe as c
};
