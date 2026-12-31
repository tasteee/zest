import { c as p, a as y, f as c, k as x, j as r, o as z, d as k } from "../chunks/define-element-Cn3i3xWi.js";
import { i as w } from "../chunks/interaction-styles-DuizKgDH.js";
import { h as l } from "../chunks/slot-BEZITgh8.js";
import { u as g } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as n } from "../chunks/prop-types-CXduLMJE.js";
const S = p`
	:host {
		display: inline-flex;
		vertical-align: middle;
		user-select: none;
		-webkit-user-select: none;
	}

	:host([is-hidden]) {
		display: none;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		font-family: inherit;
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-none);
		white-space: nowrap;
		border: var(--control-border-width) solid var(--z-badge-border-color, transparent);
		border-radius: var(--z-badge-radius, var(--radius-full));
		--tone: var(--accent-primary);
	}

	/* tones set --tone */
	.badge.is-secondary { --tone: var(--accent-secondary); }
	.badge.is-tertiary { --tone: var(--accent-tertiary); }
	.badge.is-primary { --tone: var(--accent-primary); }
	.badge.is-primary:not(.is-solid) { --tone: var(--accent-primary-text, var(--accent-primary)); }
	.badge.is-secondary:not(.is-solid) { --tone: var(--accent-secondary-text, var(--accent-secondary)); }
	.badge.is-success { --tone: var(--status-success); }
	.badge.is-warning { --tone: var(--status-warning); }
	.badge.is-error { --tone: var(--status-danger); }

	/* Trim to cap height where supported; line-height-none keeps centering clean elsewhere. */
	.label {
		line-height: var(--line-height-none);
	}
	@supports (text-box: trim-both cap alphabetic) {
		.label {
			text-box: trim-both cap alphabetic;
		}
	}

	/* sizes: a fixed height, so trimming the text never changes the size */
	.badge.is-sm {
		box-sizing: border-box;
		height: 1.3125rem;
		font-size: var(--font-size-2xs);
		padding: 0 var(--space-2);
		letter-spacing: 0.01em;
	}
	.badge.is-md {
		box-sizing: border-box;
		height: 1.625rem;
		font-size: var(--font-size-xs);
		padding: 0 var(--space-2-5);
	}

	/* kinds */
	.badge.is-soft {
		background: var(--z-badge-bg, color-mix(in oklch, var(--tone) 18%, transparent));
		color: var(--z-badge-color, color-mix(in oklab, var(--tone) 70%, var(--text-primary)));
	}
	.badge.is-solid {
		background: var(--z-badge-bg, var(--tone));
		color: var(--z-badge-color, var(--on-accent));
	}
	.badge.is-solid.is-primary { color: var(--z-badge-color, var(--on-accent)); }
	.badge.is-solid.is-secondary { color: var(--z-badge-color, var(--on-secondary, var(--on-accent))); }
	.badge.is-solid.is-neutral { color: var(--z-badge-color, var(--on-neutral, var(--on-accent))); }

	.badge.is-outline {
		background: var(--z-badge-bg, transparent);
		border-color: var(--z-badge-border-color, color-mix(in oklab, var(--tone) 45%, var(--border-default)));
		color: var(--z-badge-color, var(--tone));
	}
	.badge.is-primary.is-outline {
		color: var(--z-badge-color, var(--text-secondary));
		border-color: var(--z-badge-border-color, var(--border-default));
	}

	/* inline status: dot + uppercase tracked text */
	.badge.is-dot {
		background: var(--z-badge-bg, transparent);
		border-color: var(--z-badge-border-color, transparent);
		padding: var(--space-1) var(--space-1-5);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-size: var(--font-size-2xs);
		color: var(--z-badge-color, var(--tone));
		gap: var(--space-1-5);
	}
	.dot {
		width: 0.4375rem;
		height: 0.4375rem;
		border-radius: var(--radius-full);
		background: var(--tone);
		flex-shrink: 0;
	}

	.adornment {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		flex-shrink: 0;
		max-height: 100%;
	}
	.adornment[hidden] {
		display: none;
	}

	::slotted(svg) {
		width: 0.875em;
		height: 0.875em;
	}
	.adornment.is-start ::slotted(img) {
		width: 1.125rem;
		height: 1.125rem;
		border-radius: var(--radius-full);
		margin-inline-start: -0.25rem;
		object-fit: cover;
	}
	.adornment.is-end ::slotted(img) {
		width: 1.125rem;
		height: 1.125rem;
		border-radius: var(--radius-full);
		margin-inline-end: -0.25rem;
		object-fit: cover;
	}
`, j = (e) => e.tone === "secondary" ? "is-secondary" : e.tone === "tertiary" ? "is-tertiary" : e.tone === "success" ? "is-success" : e.tone === "warning" ? "is-warning" : e.tone === "danger" ? "is-error" : "is-primary", C = (e) => e.kind === "solid" ? "is-solid" : e.kind === "outline" ? "is-outline" : "is-soft", E = y(
  (e) => {
    const s = c(), o = c(), [b, m] = g(!1), [h, v] = g(!1), t = () => {
      const i = l(s.current), d = l(o.current);
      m((a) => a === i ? a : i), v((a) => a === d ? a : d);
    };
    x(t, []);
    const u = e.size === "sm" ? "is-sm" : "is-md", f = [
      "badge",
      j(e),
      e.isDot ? "is-dot" : C(e),
      u
    ].join(" ");
    return /* @__PURE__ */ r("host", { shadowDom: !0, children: /* @__PURE__ */ z("span", { class: f, part: "base", children: [
      e.isDot && /* @__PURE__ */ r("span", { class: "dot", part: "dot", "aria-hidden": "true" }),
      /* @__PURE__ */ r("span", { class: "adornment is-start", hidden: !b, children: /* @__PURE__ */ r("slot", { ref: s, name: "start", onslotchange: t }) }),
      /* @__PURE__ */ r("span", { class: "label", part: "label", children: e.label ? e.label : /* @__PURE__ */ r("slot", {}) }),
      /* @__PURE__ */ r("span", { class: "adornment is-end", hidden: !h, children: /* @__PURE__ */ r("slot", { ref: o, name: "end", onslotchange: t }) })
    ] }) });
  },
  {
    props: {
      tone: { type: n("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      kind: { type: n("soft", "solid", "outline"), reflect: !0 },
      size: { type: n("sm", "md"), reflect: !0 },
      label: String,
      isDot: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [S, w]
  }
);
k("z-badge", E);
export {
  E as ZBadge
};
