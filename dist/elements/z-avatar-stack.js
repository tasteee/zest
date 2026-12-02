// @ts-self-types="./z-avatar-stack.d.ts"
import { c as f, a as h, f as z, j as n, o as l, d as u } from "../chunks/define-element-Cn3i3xWi.js";
import { u as p } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as g } from "../chunks/prop-types-CXduLMJE.js";
const x = f`
	:host {
		display: inline-flex;
		align-items: center;
		--size: 2.5rem;
		--overlap: 0.7rem;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([size='xs']) {
		--size: 1.5rem;
		--overlap: 0.45rem;
	}
	:host([size='sm']) {
		--size: 2rem;
		--overlap: 0.55rem;
	}
	:host([size='lg']) {
		--size: 3.25rem;
		--overlap: 0.9rem;
	}
	:host([size='xl']) {
		--size: 4rem;
		--overlap: 1.1rem;
	}

	.base {
		display: inline-flex;
		align-items: center;
	}

	::slotted(z-avatar) {
		outline: 3px solid var(--z-avatar-stack-ring, var(--surface-page));
		border-radius: var(--radius-full);
		margin-inline-start: calc(-1 * var(--z-avatar-stack-overlap, var(--overlap)));
		transition: transform var(--motion-base) var(--ease-enter);
	}

	::slotted(z-avatar:first-child) {
		margin-inline-start: 0;
	}

	::slotted(z-avatar:hover) {
		transform: translateY(-0.15rem);
	}

	.overflow {
		box-sizing: border-box;
		width: var(--z-avatar-stack-size, var(--size));
		height: var(--z-avatar-stack-size, var(--size));
		border-radius: var(--radius-full);
		margin-inline-start: calc(-1 * var(--z-avatar-stack-overlap, var(--overlap)));
		outline: 3px solid var(--z-avatar-stack-ring, var(--surface-page));
		background: var(--border-default);
		color: var(--text-secondary);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-family: inherit;
		font-weight: var(--font-weight-semibold);
		font-size: calc(var(--z-avatar-stack-size, var(--size)) * 0.34);
		line-height: var(--line-height-none);
		user-select: none;
	}
`, b = h(
  (a) => {
    const r = z(), [t, c] = p(0), e = a.max || 0, v = () => {
      const o = r.current;
      if (!o) return;
      const i = o.assignedElements();
      c(i.length), i.forEach((m, d) => {
        m.style.display = e > 0 && d >= e ? "none" : "";
      });
    }, s = a.total ? Math.max(0, a.total - Math.min(e || t, t)) : e > 0 ? Math.max(0, t - e) : 0;
    return /* @__PURE__ */ n("host", { shadowDom: !0, children: /* @__PURE__ */ l("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ n("slot", { ref: r, onslotchange: v }),
      s > 0 && /* @__PURE__ */ l("span", { class: "overflow", part: "label", children: [
        "+",
        s
      ] })
    ] }) });
  },
  {
    props: {
      max: Number,
      total: Number,
      size: { type: g("xs", "sm", "md", "lg", "xl"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: x
  }
);
u("z-avatar-stack", b);
export {
  b as ZAvatarStack
};
