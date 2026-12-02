// @ts-self-types="./z-filter.d.ts"
import { c as j, a as B, e as L, o as y, j as s } from "../chunks/define-element-Cn3i3xWi.js";
import { c as S, u as A, d as M } from "../chunks/form-control-DBapV-w-.js";
import { s as O, d as I, a as R } from "../chunks/accessible-Db6mPmsR.js";
import { u as T, e as V } from "../chunks/field-link-O-QCzj4e.js";
import { u as E, a as G, r as w } from "../chunks/group-context-W2CmkHqc.js";
import { u as H } from "../chunks/locale-DQ_PhFLX.js";
import { u as N } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as k, l as U } from "../chunks/prop-types-CXduLMJE.js";
const W = j`
	:host {
		display: block;
		--filter-accent: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--filter-accent: var(--accent-secondary);
	}
	:host([tone='tertiary']) {
		--filter-accent: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-disabled]) .filter {
		opacity: 0.55;
		pointer-events: none;
	}

	.filter {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--z-filter-gap, var(--space-1-5));
	}

	.pill {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		font-family: inherit;
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-none);
		white-space: nowrap;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--z-filter-radius, var(--radius-full));
		background: var(--z-filter-bg, var(--control-surface));
		/* resting / candidate: the less-prominent neutral state */
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter),
			opacity var(--motion-fast) var(--ease-enter);
	}

	.filter.is-sm .pill {
		font-size: var(--font-size-xs);
		padding: var(--space-1-5) var(--space-3);
	}
	.filter.is-md .pill {
		font-size: var(--font-size-sm);
		padding: var(--space-2) var(--space-3-5);
	}

	.pill:hover {
		border-color: color-mix(in oklab, var(--filter-accent) 45%, var(--border-default));
		color: var(--text-primary);
	}

	/* chosen, a crumb (drilled ancestor) or the active frontier leaf. Wins over
	   the muted resting look with an accent tint + border. */
	.pill.is-active,
	.pill.is-crumb {
		background: color-mix(in oklch, var(--filter-accent) 14%, transparent);
		border-color: color-mix(in oklch, var(--filter-accent) 50%, transparent);
		color: var(--filter-accent);
		font-weight: var(--font-weight-semibold);
	}
	/* neutral tone === foreground, which reads fine as text on the faint tint */
	:host(:not([tone])) .pill.is-active,
	:host(:not([tone])) .pill.is-crumb,
	:host([tone='primary']) .pill.is-active,
	:host([tone='primary']) .pill.is-crumb {
		color: var(--text-primary);
	}

	.pill.is-disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.pill:focus-visible,
	.reset:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	/* reset ✕ */
	.reset {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--z-filter-radius, var(--radius-full));
		background: var(--control-surface);
		color: var(--text-secondary);
		cursor: pointer;
		padding: 0;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}
	.filter.is-sm .reset {
		width: 1.625rem;
		height: 1.625rem;
	}
	.filter.is-md .reset {
		width: 1.875rem;
		height: 1.875rem;
	}
	.reset:hover {
		border-color: color-mix(in oklab, var(--status-danger) 50%, var(--border-default));
		color: var(--status-danger);
	}
	.reset svg {
		width: 0.7rem;
		height: 0.7rem;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: round;
		fill: none;
	}

	/* › between the crumb trail and the current frontier */
	.sep {
		display: inline-flex;
		align-items: center;
		color: var(--text-secondary);
		opacity: 0.5;
	}
	.sep svg {
		width: 0.85rem;
		height: 0.85rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
`, Z = (r) => !!(r && r.children && r.children.length), $ = (r, v, i) => {
  const l = [r], t = [];
  let a = r;
  for (const n of v) {
    const o = a.find((p) => p.value === n);
    if (!o) break;
    t.push(o), a = o.children || [], l.push(a);
  }
  if (t.length === 0)
    return { crumbs: [], frontier: r, frontierParent: [] };
  const f = t[t.length - 1], u = t.map((n) => n.value), c = (n) => n.map((o, p) => ({ node: o, level: p }));
  return Z(f) ? { crumbs: c(t), frontier: f.children, frontierParent: u } : i ? { crumbs: c(t), frontier: [], frontierParent: u } : {
    crumbs: c(t.slice(0, -1)),
    frontier: l[t.length - 1],
    frontierParent: u.slice(0, -1),
    frontierChosen: f.value
  };
}, x = B(
  (r) => {
    const v = H(), [i, l] = N([]), t = E(), a = G(r.size, t), { isFormDisabled: f, isInvalid: u, isUserInvalid: c, validationMessage: n } = A({
      value: i.length ? i[i.length - 1] : null,
      isDisabled: w(r.isDisabled, t),
      onReset: () => l([]),
      onRestore: (e) => {
        typeof e == "string" && l(e ? [e] : []);
      }
    }), o = w(r.isDisabled, t, f), { accessibleName: p, descriptionText: m, errorText: b } = T({
      isDisabled: o,
      size: a,
      isInvalid: u,
      isUserInvalid: c,
      validationMessage: n
    }), z = Array.isArray(r.options) ? r.options : [], D = !r.isDrilldown, d = $(z, i, D), h = (e) => {
      o || (l(e), r.change({ value: e.length ? e[e.length - 1] : void 0, path: e }));
    }, C = (e) => {
      e.isDisabled || h([...d.frontierParent, e.value]);
    }, F = ["filter", a === "sm" || a === "xs" ? "is-sm" : "is-md"].join(" ");
    return /* @__PURE__ */ y("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ y(
        "div",
        {
          class: F,
          part: "base",
          role: "group",
          "aria-label": p,
          "aria-describedby": I(m, b),
          "aria-invalid": c ? "true" : void 0,
          children: [
            i.length > 0 && /* @__PURE__ */ s("button", { type: "button", class: "reset", part: "close", "aria-label": r.resetLabel || v("clear"), onclick: () => h([]), children: /* @__PURE__ */ s("svg", { viewBox: "0 0 12 12", children: /* @__PURE__ */ s("path", { d: "M3 3l6 6M9 3l-6 6" }) }) }),
            d.crumbs.map((e) => /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                class: "pill is-crumb",
                part: "option",
                onclick: () => h(i.slice(0, e.level + 1)),
                children: e.node.label
              },
              `crumb-${e.level}`
            )),
            d.crumbs.length > 0 && d.frontier.length > 0 && /* @__PURE__ */ s("span", { class: "sep", "aria-hidden": "true", children: /* @__PURE__ */ s("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ s("polyline", { points: "9 6 15 12 9 18" }) }) }),
            d.frontier.map((e) => {
              const g = e.value === d.frontierChosen, P = ["pill"].concat(g ? ["is-active"] : []).concat(e.isDisabled ? ["is-disabled"] : []).join(" ");
              return /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  class: P,
                  part: "option",
                  "aria-pressed": g ? "true" : "false",
                  onclick: () => C(e),
                  children: e.label
                },
                e.value
              );
            })
          ]
        }
      ),
      R(m, b)
    ] });
  },
  {
    props: {
      ...S,
      options: { type: U() },
      name: { type: String, reflect: !0 },
      tone: { type: k("primary", "secondary", "tertiary"), reflect: !0 },
      size: { type: k("sm", "md", "lg"), reflect: !0 },
      resetLabel: String,
      isDrilldown: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: L({ bubbles: !0, composed: !0 })
    },
    styles: [W, O],
    form: !0
  }
);
V(x);
M("z-filter", x);
export {
  x as ZFilter
};
