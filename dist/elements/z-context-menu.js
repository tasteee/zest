import { c as $, a as F, e as W, u as _, f as B, k as C, o as h, j as r, d as K } from "../chunks/define-element-Cn3i3xWi.js";
import { u as y } from "../chunks/hooks-Bi6WwU8Q.js";
import { u as N } from "../chunks/child-items-CTb_YxE9.js";
import { m as G, r as X, a as Y, h as Z, g as q, b as J, d as Q, c as V, e as ee, f as te, i as ne, j as oe, k as ae, M as re, l as se } from "../chunks/menu-nav-DT1uqyGU.js";
import { h as ie, s as ce } from "../chunks/overlay-BLgwMxw8.js";
import { o as le, l as de } from "../chunks/prop-types-CXduLMJE.js";
const pe = $`
	:host {
		display: contents;
		--tone: var(--accent-primary-text, var(--accent-primary));
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}
	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	.target {
		display: contents;
	}

	.panel {
		position: fixed;
		left: 0;
		top: 0;
		margin: 0;
		z-index: var(--layer-menu);
		min-width: var(--z-context-menu-min-width, 12rem);
		max-height: var(--z-context-menu-max-height, none);
		overflow-y: auto;
		background: var(--z-context-menu-bg, var(--surface-overlay));
		border: var(--control-border-width) solid var(--z-context-menu-border-color, var(--border-default));
		border-radius: var(--z-context-menu-radius, var(--radius-md));
		box-shadow: var(--shadow-overlay);
		padding: var(--z-context-menu-padding, var(--space-1-5));
		transform-origin: top left;
		opacity: 0;
		scale: var(--motion-scale-from);
		transition:
			opacity var(--motion-exit-fast) var(--ease-exit),
			scale var(--motion-exit-fast) var(--ease-exit);
	}

	.panel[data-state='open'] {
		opacity: 1;
		scale: 1;
		transition:
			opacity var(--motion-fast) var(--ease-enter),
			scale var(--motion-fast) var(--ease-enter);
	}

	.panel.is-committing {
		pointer-events: none;
	}

	.item.is-flashing {
		animation: z-menu-flash 200ms step-end;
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

	/* The Popover API hides a closed popover via a UA display:none rule; setting
	   an author display value would override it and keep the panel always visible,
	   so the flex layout is only applied once the popover is actually open. */
	.panel:focus {
		outline: none;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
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

	.controls {
		display: contents;
	}

	::slotted([slot='controls']) {
		display: flex;
		flex-direction: column;
		gap: var(--space-2-5);
		min-width: 15rem;
		padding: var(--space-2);
	}

	::slotted([slot='controls']:not(:only-child)) {
		margin-bottom: var(--space-1-5);
	}
`, j = (s, x, d) => Math.max(x, Math.min(s, d)), me = F(
  (s) => {
    const x = _(), d = B(), [b, T] = y({ x: 0, y: 0 }), [w, c] = y(!1), [i, p] = y(-1), [k, E] = y(-1), m = k >= 0, I = N(se, re), o = [...I.map(X), ...Array.isArray(s.items) ? s.items : []], L = (e) => oe(o[e]), z = I.map((e) => e.attributes.type);
    C(() => Y(x.current, o, z), [o.length, z.join("|"), o.map((e) => `${e.type}:${e.isChecked}`).join("|")]), C(() => {
      const e = d.current;
      if (!e || !w) {
        e && ie(e);
        return;
      }
      ce(e);
      const t = 8, n = e.offsetWidth, a = e.offsetHeight, u = document.documentElement.clientWidth, M = document.documentElement.clientHeight;
      let { x: v, y: f } = b;
      v + n > u - t && (v = Math.max(t, v - n)), f + a > M - t && (f = Math.max(t, f - a)), e.style.left = `${j(v, t, u - n - t)}px`, e.style.top = `${j(f, t, M - a - t)}px`;
      const g = document.activeElement;
      e.focus({ preventScroll: !0 });
      const R = (l) => {
        l.button !== 2 && (l.composedPath().includes(e) || c(!1));
      }, A = (l) => {
        l.key === "Escape" && c(!1);
      }, S = () => c(!1);
      return document.addEventListener("pointerdown", R), document.addEventListener("keydown", A), window.addEventListener("scroll", S, !0), () => {
        document.removeEventListener("pointerdown", R), document.removeEventListener("keydown", A), window.removeEventListener("scroll", S, !0), e.matches(":focus-within") && (g == null || g.focus({ preventScroll: !0 }));
      };
    }, [w, b]);
    const O = (e) => {
      s.isDisabled || (e.preventDefault(), T({ x: e.clientX, y: e.clientY }), p(-1), c(!0));
    }, D = (e, t) => {
      e.isSeparator || e.isHeading || e.isDisabled || m || (p(t), E(t), ae(() => {
        E(-1), c(!1), s.select({ value: e.value || e.label || "" });
      }));
    }, P = (e) => {
      if (!m)
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const t = e.key === "ArrowDown" ? 1 : -1;
          let n = i;
          for (let a = 0; a < o.length && (n = (n + t + o.length) % o.length, !L(n)); a++)
            ;
          p(n);
        } else (e.key === "Enter" || e.key === " ") && i >= 0 && o[i] && (e.preventDefault(), D(o[i], i));
    }, H = Z(o), U = (e) => {
      const t = e.row, n = e.index, a = ["item"].concat(n === i ? ["is-active"] : []).concat(t.isDanger ? ["is-error"] : []).concat(t.isDisabled ? ["is-disabled"] : []).concat(n === k ? ["is-flashing"] : []).join(" "), u = t.description ? Q(n) : void 0;
      return /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          part: "option",
          class: a,
          role: ne(t),
          "aria-checked": te(t),
          "aria-describedby": u,
          "data-index": n,
          disabled: t.isDisabled,
          onmouseenter: () => !m && p(n),
          onclick: () => D(t, n),
          children: [
            V(t, H),
            ee(t, n),
            t.shortcut && /* @__PURE__ */ r("span", { class: "shortcut", children: t.shortcut })
          ]
        },
        t.slot || t.value || t.label || n
      );
    };
    return /* @__PURE__ */ h("host", { shadowDom: !0, children: [
      /* @__PURE__ */ r("div", { class: "target", oncontextmenu: O, children: /* @__PURE__ */ r("slot", {}) }),
      /* @__PURE__ */ h(
        "div",
        {
          ref: d,
          part: "base panel",
          class: m ? "panel is-committing" : "panel",
          popover: "manual",
          role: "menu",
          tabindex: "-1",
          onmousedown: (e) => e.stopPropagation(),
          onclick: (e) => e.stopPropagation(),
          onkeydown: P,
          children: [
            /* @__PURE__ */ r("div", { class: "controls", children: /* @__PURE__ */ r("slot", { name: "controls" }) }),
            q(o).map((e) => {
              if (e.type === "separator") return /* @__PURE__ */ r("div", { class: "sep", role: "separator" }, `sep-${e.index}`);
              const t = e.entries.map(U);
              if (!e.heading) return t;
              const n = J(e.heading.index);
              return /* @__PURE__ */ h("div", { role: "group", "aria-labelledby": n, children: [
                /* @__PURE__ */ r("div", { class: "heading", part: "header", id: n, role: "presentation", children: e.heading.row.label }),
                t
              ] }, n);
            })
          ]
        }
      )
    ] });
  },
  {
    props: {
      items: { type: de() },
      tone: { type: le("primary", "secondary", "tertiary"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      select: W({ bubbles: !0, composed: !0 })
    },
    styles: [pe, G]
  }
);
K("z-context-menu", me);
export {
  me as ZContextMenu
};
