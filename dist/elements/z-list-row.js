// @ts-self-types="./z-list-row.d.ts"
import { c as s, a as e, j as t, d as i } from "../chunks/define-element-Cn3i3xWi.js";
const o = s`
	:host {
		display: block;
		width: 100%;
		box-sizing: border-box;
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: flex;
		width: 100%;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--z-list-row-gap, var(--space-1) var(--space-3-5));
		padding: var(--z-list-row-padding, var(--space-3) var(--space-4));
		box-sizing: border-box;
	}

	slot {
		display: contents;
	}

	:host([is-clickable]) .base {
		cursor: pointer;
		transition: background-color var(--motion-fast) var(--ease-enter);
	}
	:host([is-clickable]:hover) .base {
		background: var(--z-list-row-hover-bg, color-mix(in oklch, var(--text-primary) 6%, transparent));
	}

	/* The second child grows to fill the row by default. */
	::slotted(:nth-child(2)) {
		flex: 1;
		min-width: 0;
	}

	::slotted(:first-child:last-child) {
		flex: 1;
		min-width: 0;
	}

	/* Opt an additional child into growing. */
	::slotted(.is-grow) {
		flex: 1;
		min-width: 0;
	}

	/* Drop a child onto its own full-width line beneath the rest. */
	::slotted(.is-wrap) {
		flex-basis: 100%;
		min-width: 0;
	}

	::slotted(svg),
	::slotted(img) {
		flex-shrink: 0;
	}
`, a = e(
  () => /* @__PURE__ */ t("host", { shadowDom: !0, children: /* @__PURE__ */ t("div", { class: "base", part: "base", children: /* @__PURE__ */ t("slot", {}) }) }),
  {
    props: {
      isClickable: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: o
  }
);
i("z-list-row", a);
export {
  a as ZListRow
};
