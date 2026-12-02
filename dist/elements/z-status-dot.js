// @ts-self-types="./z-status-dot.d.ts"
import { c as e, a, j as s, o as r, d as o } from "../chunks/define-element-Cn3i3xWi.js";
import { o as l } from "../chunks/prop-types-CXduLMJE.js";
const i = e`
	:host {
		display: inline-flex;
		align-items: center;
		vertical-align: middle;
		--dot: 0.5rem;
		--color: var(--text-secondary);
	}
	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: inline-flex;
		align-items: center;
		gap: var(--z-status-dot-gap, var(--space-1));
	}

	:host([size='md']) {
		--dot: 0.625rem;
	}
	:host([size='lg']) {
		--dot: 0.75rem;
	}

	:host([status='online']) {
		--color: var(--status-success);
	}
	:host([status='away']) {
		--color: var(--status-warning);
	}
	:host([status='dnd']),
	:host([status='busy']) {
		--color: var(--status-danger);
	}
	:host([status='offline']) {
		--color: var(--text-secondary);
	}

	.dot {
		width: var(--z-status-dot-size, var(--dot));
		height: var(--z-status-dot-size, var(--dot));
		border-radius: var(--radius-full);
		background: var(--z-status-dot-color, var(--color));
		position: relative;
		flex-shrink: 0;
	}

	:host([does-pulse]) .dot::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: var(--radius-full);
		background: var(--z-status-dot-color, var(--color));
		animation: ping 1.6s var(--ease-enter) infinite;
	}

	@keyframes ping {
		0% {
			opacity: 0.6;
			transform: scale(1);
		}
		100% {
			opacity: 0;
			transform: scale(2.4);
		}
	}

	.label {
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
		line-height: var(--line-height-none);
	}
`, n = a(
  (t) => /* @__PURE__ */ s("host", { shadowDom: !0, role: "status", "aria-label": t.status || "status", children: /* @__PURE__ */ r("span", { class: "base", part: "base", children: [
    /* @__PURE__ */ s("span", { class: "dot", part: "dot", "aria-hidden": "true" }),
    t.label && /* @__PURE__ */ s("span", { class: "label", part: "label", children: t.label })
  ] }) }),
  {
    props: {
      status: { type: String, reflect: !0 },
      size: { type: l("md", "lg"), reflect: !0 },
      doesPulse: { type: Boolean, reflect: !0 },
      label: { type: String, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: i
  }
);
o("z-status-dot", n);
export {
  n as ZStatusDot
};
