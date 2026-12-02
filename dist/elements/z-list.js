// @ts-self-types="./z-list.d.ts"
import { c as o, a as s, j as e, o as a, d as t } from "../chunks/define-element-Cn3i3xWi.js";
const l = o`
	:host {
		display: block;
		background: var(--z-list-bg, var(--surface-default));
		border: var(--control-border-width) solid var(--z-list-border-color, var(--border-default));
		border-radius: var(--z-list-radius, var(--radius-lg));
		overflow: hidden;
	}

	:host([is-plain]) {
		background: transparent;
		border: none;
		border-radius: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: flex;
		flex-direction: column;
		gap: var(--z-list-gap, 0);
	}

	.label {
		display: block;
		padding: var(--space-3-5) var(--space-4) var(--space-2);
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-medium);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-secondary);
	}

	/* Hairline dividers between rows. ::slotted() only accepts a compound
	   selector (no sibling combinators), so draw a top border on every row but
	   the first. The label lives in the shadow DOM, so :first-child here is the
	   first slotted light-DOM row. */
	::slotted(z-list-row:not(:first-child)) {
		border-top: var(--control-border-width) solid var(--z-list-border-color, var(--border-default));
	}
`, i = s(
  (r) => /* @__PURE__ */ e("host", { shadowDom: !0, children: /* @__PURE__ */ a("div", { class: "base", part: "base", children: [
    r.label && /* @__PURE__ */ e("span", { class: "label", part: "label", children: r.label }),
    /* @__PURE__ */ e("slot", {})
  ] }) }),
  {
    props: {
      label: String,
      isPlain: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: l
  }
);
t("z-list", i);
export {
  i as ZList
};
