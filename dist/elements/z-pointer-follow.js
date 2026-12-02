// @ts-self-types="./z-pointer-follow.d.ts"
import { c as v, a as u, u as y, k as m, o as l, j as n, d as h } from "../chunks/define-element-Cn3i3xWi.js";
import { u as c } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as x } from "../chunks/prop-types-CXduLMJE.js";
const b = v`
	:host {
		display: inline-block;
		position: relative;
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

	:host([is-hidden]) {
		display: none;
	}

	:host(:not([is-fixed])) {
		cursor: none;
	}

	:host([is-fixed]) {
		display: block;
		position: fixed;
		inset: 0;
		pointer-events: none;
		z-index: var(--layer-toast);
	}

	.pointer {
		position: absolute;
		top: 0;
		left: 0;
		display: flex;
		align-items: center;
		gap: var(--space-1-5);
		pointer-events: none;
		opacity: 0;
		will-change: transform;
		transition: opacity var(--motion-fast) var(--ease-enter);
	}

	.pointer.is-visible {
		opacity: 1;
	}

	.dot {
		width: var(--z-pointer-follow-size, 0.85rem);
		height: var(--z-pointer-follow-size, 0.85rem);
		border-radius: var(--radius-full);
		background: var(--z-pointer-follow-color, var(--tone));
		box-shadow: 0 0 0 3px color-mix(in oklch, var(--z-pointer-follow-color, var(--tone)) 25%, transparent);
	}

	.tag {
		font-family: var(--font-sans);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		color: var(--on-accent);
		background: var(--z-pointer-follow-color, var(--tone));
		padding: var(--space-0-5) var(--space-2);
		border-radius: var(--z-pointer-follow-radius, var(--radius-sm));
		white-space: nowrap;
		transform: translateY(-0.1rem);
	}

	@media (prefers-reduced-motion: reduce) {
		.pointer {
			transition: none;
		}
	}
`, w = u(
  (e) => {
    const d = y(), [s, i] = c({ x: 0, y: 0 }), [p, t] = c(!1);
    m(() => {
      if (!e.isFixed) return;
      const o = (a) => {
        i({ x: a.clientX, y: a.clientY }), t(!0);
      };
      window.addEventListener("pointermove", o);
      const r = document.body.style.cursor;
      return document.body.style.cursor = "none", () => {
        window.removeEventListener("pointermove", o), document.body.style.cursor = r, t(!1);
      };
    }, [e.isFixed]);
    const f = (o) => {
      const r = d.current.getBoundingClientRect();
      i({ x: o.clientX - r.left, y: o.clientY - r.top }), t(!0);
    };
    return /* @__PURE__ */ l(
      "host",
      {
        shadowDom: !0,
        onpointermove: e.isFixed ? void 0 : f,
        onpointerleave: e.isFixed ? void 0 : () => t(!1),
        children: [
          !e.isFixed && /* @__PURE__ */ n("slot", {}),
          /* @__PURE__ */ l("div", { class: p ? "pointer is-visible" : "pointer", part: "base", style: { transform: `translate(${s.x}px, ${s.y}px)` }, children: [
            /* @__PURE__ */ n("span", { class: "dot", part: "dot", "aria-hidden": "true" }),
            e.label && /* @__PURE__ */ n("span", { class: "tag", part: "label", children: e.label })
          ] })
        ]
      }
    );
  },
  {
    props: {
      label: String,
      tone: { type: x("primary", "secondary", "tertiary"), reflect: !0 },
      isFixed: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: b
  }
);
h("z-pointer-follow", w);
export {
  w as ZPointerFollow
};
