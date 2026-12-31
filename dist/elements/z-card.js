import { c as n, a as s, j as a, o as t, d } from "../chunks/define-element-Cn3i3xWi.js";
import { s as l, c } from "../chunks/layout-schema-BbqZvdsh.js";
import { o as i } from "../chunks/prop-types-CXduLMJE.js";
import { w as h } from "../chunks/deprecate-DrGNNffe.js";
const g = n`
	/* A card is a flex column by default; is-horizontal lays its
	   children in a row, and gap spaces them on the spacing scale. */
	:host {
		display: flex;
		flex-direction: column;
		gap: var(--z-card-gap, 0);
		box-sizing: border-box;
		border-radius: var(--z-card-radius, var(--radius-lg));
		padding: var(--z-card-padding, var(--space-6));
		transition: border-color var(--motion-instant) linear, background-color var(--motion-instant) linear, box-shadow var(--motion-instant) linear;
		border: var(--control-border-width) solid var(--z-card-border-color, var(--border-default));
		color: var(--text-primary);
		background: var(--z-card-bg, var(--card-surface));
		box-shadow: var(--z-card-shadow, var(--card-shadow));
	}

	:host([kind='filled']) {
		background: var(--z-card-bg, var(--surface-default));
	}

	:host([kind='subtle']) {
		background: var(--z-card-bg, var(--surface-subtle));
		border-color: var(--z-card-border-color, transparent);
	}

	:host([kind='elevated']) {
		background: var(--z-card-bg, var(--surface-overlay));
		box-shadow: var(--z-card-shadow, var(--shadow-card));
	}

	:host([is-horizontal]),
	:host([direction='horizontal']) {
		flex-direction: row;
		align-items: center;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-reactive]:hover),
	:host([is-reactive]:focus-within) {
		border-color: color-mix(in oklch, var(--text-primary) 50%, transparent);
	}

	.base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		gap: inherit;
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
	}

	/* Same title treatment as z-dialog, z-sheet, and z-drawer, from the same
	   tokens: every surface that can carry a title should title itself the same
	   way, and that consistency is the whole reason this lives in the component
	   instead of being retyped as a z-heading in every card. */
	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		/* Unconditional, because knowing whether anything was slotted below
		   would mean observing the slot — too much machinery for a card whose
		   header is nearly always followed by content. A heading-only card just
		   reads as slightly deeper bottom padding. */
		margin-bottom: var(--space-3);
	}

	.title {
		margin: 0;
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-heading, var(--line-height-snug));
		letter-spacing: var(--font-heading-tracking, inherit);
		color: var(--text-primary);
	}

	.description {
		margin: 0;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}
`, v = s(
  (e) => {
    h({ tag: "z-card", attribute: "direction", value: e.direction, flag: "is-horizontal", flagValue: "horizontal" });
    const o = !!e.heading || !!e.description, r = c(e.gap);
    return /* @__PURE__ */ a("host", { shadowDom: !0, style: r ? { "--z-card-gap": r } : {}, children: /* @__PURE__ */ t("div", { class: "base", part: "base", children: [
      o && /* @__PURE__ */ t("div", { class: "header", part: "header", children: [
        e.heading && /* @__PURE__ */ a("h3", { class: "title", part: "title", children: e.heading }),
        e.description && /* @__PURE__ */ a("p", { class: "description", part: "description", children: e.description })
      ] }),
      /* @__PURE__ */ a("slot", {})
    ] }) });
  },
  {
    props: {
      heading: String,
      description: String,
      kind: { type: i("outline", "filled", "subtle", "elevated"), reflect: !0 },
      gap: l,
      isHorizontal: { type: Boolean, reflect: !0 },
      /** @deprecated use is-horizontal */
      direction: { type: i("vertical", "horizontal"), reflect: !0 },
      isReactive: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: g
  }
);
d("z-card", v);
export {
  v as ZCard
};
