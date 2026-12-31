import { c as a, a as r, j as e, o, d as l } from "../chunks/define-element-Cn3i3xWi.js";
import { o as i } from "../chunks/prop-types-CXduLMJE.js";
const n = a`
	:host {
		display: inline-flex;
		align-items: center;
		--eyebrow-tone: var(--text-secondary);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([tone='secondary']) {
		--eyebrow-tone: var(--accent-secondary-text, var(--accent-secondary));
	}
	:host([tone='tertiary']) {
		--eyebrow-tone: var(--accent-tertiary);
	}

	/* Full-width lets the trailing rule stretch to the edge instead of a fixed 5rem. */
	:host([is-full-width]) {
		display: flex;
		width: 100%;
		min-width: 0;
	}

	.base {
		display: inline-flex;
		align-items: center;
		gap: var(--z-eyebrow-gap, var(--space-4));
		min-width: 0;
	}

	:host([is-full-width]) .base {
		display: flex;
		width: 100%;
	}

	.label {
		font-family: var(--font-mono);
		font-size: var(--font-metadata-size, var(--font-size-sm));
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-none);
		letter-spacing: var(--font-metadata-tracking, 0.2em);
		text-transform: var(--font-metadata-transform, uppercase);
		white-space: nowrap;
		color: var(--z-eyebrow-color, var(--eyebrow-tone));
	}

	.rule {
		min-width: 0;
		flex-shrink: 0;
		width: var(--z-eyebrow-rule-width, var(--eyebrow-rule-width, 5rem));
		height: var(--control-border-width);
		background: var(--z-eyebrow-rule-color, var(--border-default));
	}

	:host([is-full-width]) .rule {
		flex: 1 1 auto;
		width: auto;
	}
`, s = r(
  (t) => /* @__PURE__ */ e("host", { shadowDom: !0, children: /* @__PURE__ */ o("span", { class: "base", part: "base", children: [
    /* @__PURE__ */ e("span", { class: "label", part: "label", children: t.label ? t.label : /* @__PURE__ */ e("slot", {}) }),
    t.hasRule && /* @__PURE__ */ e("span", { class: "rule", part: "line", "aria-hidden": "true" })
  ] }) }),
  {
    props: {
      tone: { type: i("primary", "secondary", "tertiary"), reflect: !0 },
      label: String,
      hasRule: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: n
  }
);
l("z-eyebrow", s);
export {
  s as ZEyebrow
};
