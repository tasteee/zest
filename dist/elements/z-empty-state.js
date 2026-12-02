// @ts-self-types="./z-empty-state.d.ts"
import { c as d, a as l, j as e, o as h, d as p } from "../chunks/define-element-Cn3i3xWi.js";
import { u as s } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as g } from "../chunks/prop-types-CXduLMJE.js";
const m = d`
	:host {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: var(--z-empty-state-gap, var(--space-3));
		padding: var(--z-empty-state-padding, var(--space-12) var(--space-6));
		--tone: var(--text-secondary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}
	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}
	:host([tone='primary']) {
		--tone: var(--text-secondary);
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

	:host([is-bordered]) {
		border: var(--control-border-width) dashed var(--z-empty-state-border-color, var(--border-default));
		border-radius: var(--z-empty-state-radius, var(--radius-lg));
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		text-align: inherit;
		gap: inherit;
		width: 100%;
	}

	.icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 3rem;
		height: 3rem;
		margin-bottom: var(--space-1);
		border-radius: var(--radius-lg);
		color: var(--tone);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
	}

	.icon.is-empty {
		display: none;
	}

	::slotted([slot='icon']) {
		width: 1.5rem;
		height: 1.5rem;
	}

	.heading {
		margin: 0;
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-semibold);
		color: var(--text-primary);
		line-height: var(--line-height-snug);
	}

	.description {
		margin: 0;
		max-width: 42ch;
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}

	.actions {
		display: flex;
		gap: var(--space-2-5);
		margin-top: var(--space-4);
	}

	.actions.is-empty {
		display: none;
	}
`, n = (t) => t.target.assignedNodes().length > 0, y = l(
  (t) => {
    const [r, i] = s(!1), [o, c] = s(!1);
    return /* @__PURE__ */ e("host", { shadowDom: !0, children: /* @__PURE__ */ h("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ e("span", { class: r ? "icon" : "icon is-empty", children: /* @__PURE__ */ e("slot", { name: "icon", onslotchange: (a) => i(n(a)) }) }),
      t.heading && /* @__PURE__ */ e("p", { class: "heading", part: "title", children: t.heading }),
      t.description && /* @__PURE__ */ e("p", { class: "description", part: "description", children: t.description }),
      /* @__PURE__ */ e("div", { class: o ? "actions" : "actions is-empty", children: /* @__PURE__ */ e("slot", { onslotchange: (a) => c(n(a)) }) })
    ] }) });
  },
  {
    props: {
      heading: String,
      description: String,
      tone: { type: g("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      isBordered: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: m
  }
);
p("z-empty-state", y);
export {
  y as ZEmptyState
};
