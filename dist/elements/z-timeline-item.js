// @ts-self-types="./z-timeline-item.d.ts"
import { c as y, a as b, j as e, o as a, d as x } from "../chunks/define-element-Cn3i3xWi.js";
import { i as w } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as z, d as k } from "../chunks/group-context-W2CmkHqc.js";
import { u as r } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as T } from "../chunks/prop-types-CXduLMJE.js";
const S = y`
	:host {
		--rail: var(--z-timeline-rail, 1.5rem);
		display: block;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.item {
		--tone: var(--text-tertiary);
		--item-gap: var(--space-6);
		display: grid;
		grid-template-columns: var(--rail) minmax(0, 1fr);
		column-gap: var(--space-3);
	}

	.item.is-sm {
		--item-gap: var(--space-4);
	}

	.item.is-primary { --tone: var(--accent-primary); }
	.item.is-secondary { --tone: var(--accent-secondary); }
	.item.is-tertiary { --tone: var(--accent-tertiary); }
	.item.is-success { --tone: var(--status-success); }
	.item.is-warning { --tone: var(--status-warning); }
	.item.is-danger { --tone: var(--status-danger); }

	.rail {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	/* The marker box is one heading line tall, so the dot centres on it. */
	.marker {
		display: flex;
		align-items: center;
		justify-content: center;
		height: calc(var(--font-size-sm) * 1.4);
		flex-shrink: 0;
	}

	.dot {
		width: 0.5625rem;
		height: 0.5625rem;
		box-sizing: border-box;
		border-radius: var(--radius-full);
		background: var(--tone);
	}

	:host([is-pending]) .dot {
		border: 1.5px solid var(--tone);
		background: var(--surface-page);
	}

	.badge {
		display: none;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		width: var(--rail);
		height: var(--rail);
		margin-block: calc((var(--rail) - var(--font-size-sm) * 1.4) / -2);
		border: var(--control-border-width) solid color-mix(in oklab, var(--tone) 40%, var(--border-default));
		border-radius: var(--radius-full);
		background: var(--surface-default);
		color: var(--tone);
	}

	.item.has-icon .badge {
		display: inline-flex;
	}

	.item.has-icon .dot {
		display: none;
	}

	.badge ::slotted(svg) {
		width: 0.75rem;
		height: 0.75rem;
	}

	.line {
		flex: 1 1 auto;
		width: var(--control-border-width);
		min-height: var(--space-3);
		margin-top: var(--space-1-5);
		display: var(--z-timeline-line, block);
		background: var(--z-timeline-line-color, var(--border-default));
	}

	.item.has-icon .line {
		margin-top: calc((var(--rail) - var(--font-size-sm) * 1.4) / 2 + var(--space-1-5));
	}

	:host([is-pending]) .line {
		background: none;
		border-inline-start: var(--control-border-width) dashed var(--z-timeline-line-color, var(--border-strong));
		width: 0;
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		min-width: 0;
		padding-bottom: var(--z-timeline-gap, var(--item-gap));
	}

	.header {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: var(--space-1) var(--space-2);
		min-width: 0;
	}

	.heading {
		color: var(--text-primary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-snug);
		min-width: 0;
	}

	:host([is-pending]) .heading {
		color: var(--text-secondary);
	}

	.time {
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-variant-numeric: tabular-nums;
		line-height: var(--line-height-snug);
		white-space: nowrap;
	}

	.description {
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-snug);
	}

	.description[hidden],
	.time[hidden],
	.body[hidden] {
		display: none;
	}

	.body {
		margin-top: var(--space-1-5);
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}
`, j = (i) => i.nodeType === Node.TEXT_NODE ? (i.textContent ?? "").trim().length > 0 : !0, s = (i) => i.target.assignedNodes().some(j), B = b(
  (i) => {
    const n = z(), [d, l] = r(!1), [c, m] = r(!1), [h, g] = r(!1), o = k(i.tone, n.tone, void 0), p = n.size === "sm" ? "sm" : "md", v = !!i.time || c, f = !!i.description, u = ["item"].concat(d ? ["has-icon"] : []).concat(p === "sm" ? ["is-sm"] : []).concat(o ? [`is-${o}`] : []).join(" ");
    return /* @__PURE__ */ e("host", { shadowDom: !0, role: "listitem", children: /* @__PURE__ */ a("div", { class: u, part: "base", children: [
      /* @__PURE__ */ a("div", { class: "rail", part: "rail", "aria-hidden": "true", children: [
        /* @__PURE__ */ a("span", { class: "marker", part: "marker", children: [
          /* @__PURE__ */ e("span", { class: "dot" }),
          /* @__PURE__ */ e("span", { class: "badge", children: /* @__PURE__ */ e("slot", { name: "icon", onslotchange: (t) => l(s(t)) }) })
        ] }),
        /* @__PURE__ */ e("span", { class: "line", part: "line" })
      ] }),
      /* @__PURE__ */ a("div", { class: "content", children: [
        /* @__PURE__ */ a("div", { class: "header", part: "header", children: [
          /* @__PURE__ */ e("span", { class: "heading", part: "heading", children: /* @__PURE__ */ e("slot", { name: "heading", children: i.heading }) }),
          /* @__PURE__ */ e("span", { class: "time", hidden: !v, children: /* @__PURE__ */ e("slot", { name: "time", onslotchange: (t) => m(s(t)), children: i.time }) })
        ] }),
        /* @__PURE__ */ e("div", { class: "description", part: "description", hidden: !f, children: i.description }),
        /* @__PURE__ */ e("div", { class: "body", part: "body", hidden: !h, children: /* @__PURE__ */ e("slot", { onslotchange: (t) => g(s(t)) }) })
      ] })
    ] }) });
  },
  {
    props: {
      heading: String,
      description: String,
      time: String,
      tone: { type: T("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      isPending: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [S, w]
  }
);
x("z-timeline-item", B);
export {
  B as ZTimelineItem
};
