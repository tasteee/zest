// @ts-self-types="./z-surface.d.ts"
import { c as s, a as n, j as r, d as i } from "../chunks/define-element-Cn3i3xWi.js";
import { o as a } from "../chunks/prop-types-CXduLMJE.js";
import { b as d, p as l, r as c, a as u, d as h, j as v } from "../chunks/layout-schema-BbqZvdsh.js";
const p = s`
	:host {
		display: block;
		--tone: var(--text-secondary);
		background: var(--z-surface-bg, transparent);
		color: var(--text-primary);
		border: var(--control-border-width) solid var(--z-surface-border-color, transparent);
		border-radius: var(--z-surface-radius, var(--radius-lg));
		box-shadow: var(--z-surface-shadow, var(--card-shadow));
		padding-top: var(--z-surface-pad-top, var(--space-3));
		padding-bottom: var(--z-surface-pad-bottom, var(--space-3));
		padding-inline-start: var(--z-surface-pad-left, var(--space-3));
		padding-inline-end: var(--z-surface-pad-right, var(--space-3));
	}

	.base {
		display: block;
		width: 100%;
		height: 100%;
	}

	:host([is-full-width]) {
		width: 100%;
	}

	/* tones set --tone */
	:host([tone='primary']) {
		--tone: var(--text-secondary);
	}
	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}
	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}
	:host([tone='success']) {
		--tone: var(--status-success);
	}
	:host([tone='warning']) {
		--tone: var(--status-warning);
	}
	:host([tone='danger']) {
		--tone: var(--status-danger);
	}

	/* kinds compose the tone */
	:host([kind='plain']) {
		background: var(--surface-subtle);
	}
	:host([kind='solid']) {
		background: var(--tone);
		color: var(--on-accent);
	}
	/* purple/pink fills are light; dark text reads better on them */
	:host([kind='solid'][tone='secondary']),
	:host([kind='solid'][tone='tertiary']) {
		color: var(--text-primary);
	}
	/* Tone tints are mixed with transparent, NOT the background: the neutral
	   background carries a faint green hue, and interpolating hue against it in
	   oklch drags the result around the colour wheel (purple → olive). Mixing
	   with transparent keeps the tone's hue and just lowers its alpha, the same
	   approach z-badge uses. */
	:host([kind='soft']) {
		background: color-mix(in oklch, var(--tone) 16%, transparent);
	}
	:host([kind='outline']) {
		background: transparent;
		border-color: color-mix(in oklab, var(--tone) 45%, var(--border-default));
	}
	:host([kind='ghost']) {
		background: transparent;
		border-color: transparent;
	}

	/* Neutral elevation levels, stepped straight from the theme's neutral ramp
	   (level 0 = page base … 3 = overlay). The everyday way to reach for a
	   surface, layering UI without touching tone/kind. Each gets a hairline
	   so it reads on its own. */
	:host([level]) {
		border-color: var(--border-default);
	}
	:host([level='0']) {
		background: var(--surface-page);
	}
	:host([level='1']) {
		background: var(--surface-default);
	}
	:host([level='2']) {
		background: var(--surface-subtle);
	}
	:host([level='3']) {
		background: var(--surface-strong);
	}

	/* explicit toggles */
	:host([is-bordered]) {
		border-color: color-mix(in oklab, var(--tone) 45%, var(--border-default));
	}
	/* Elevated surfaces lift with a subtle card shadow and a tinted hairline. */
	:host([is-elevated]) {
		background: var(--z-surface-bg, var(--surface-subtle));
		border-color: var(--z-surface-border-color, color-mix(in oklab, var(--tone) 30%, var(--border-default)));
		box-shadow: var(--z-surface-shadow, var(--shadow-card));
	}
	:host([is-interactive]) {
		cursor: pointer;
		transition: border-color var(--motion-fast) var(--ease-enter);
	}
	:host([is-interactive]:hover),
	:host([is-interactive]:focus-within) {
		border-color: color-mix(in oklch, var(--text-primary) 40%, transparent);
	}
`, f = (e) => {
  const t = { ...h(e, "--z-surface") }, o = v(e.radius);
  return o && (t["--z-surface-radius"] = o), t;
}, b = n(
  (e) => /* @__PURE__ */ r("host", { shadowDom: !0, style: f(e), children: /* @__PURE__ */ r("div", { class: "base", part: "base", children: /* @__PURE__ */ r("slot", {}) }) }),
  {
    props: {
      level: { type: a("0", "1", "2", "3"), reflect: !0 },
      tone: { type: a("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      kind: { type: a("solid", "soft", "outline", "ghost", "plain"), reflect: !0 },
      radius: String,
      isBordered: { type: Boolean, reflect: !0 },
      isElevated: { type: Boolean, reflect: !0 },
      isInteractive: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      ...l
    },
    styles: [d, c([...u("--z-surface"), "--z-surface-radius"]), p]
  }
);
i("z-surface", b);
export {
  b as ZSurface
};
