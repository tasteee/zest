// @ts-self-types="./z-avatar.d.ts"
import { c as n, a as o, k as l, o as c, j as t, d } from "../chunks/define-element-Cn3i3xWi.js";
import { u } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as r } from "../chunks/prop-types-CXduLMJE.js";
const v = n`
	:host {
		display: inline-flex;
		vertical-align: middle;
		position: relative;
		--size: 2.5rem;
		--tone: var(--text-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}
	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}
	:host([tone='primary']) {
		--tone: var(--text-tertiary);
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

	:host([size='xs']) {
		--size: 1.5rem;
	}
	:host([size='sm']) {
		--size: 2rem;
	}
	:host([size='lg']) {
		--size: 3.25rem;
	}
	:host([size='xl']) {
		--size: 4rem;
	}

	.avatar {
		width: var(--z-avatar-size, var(--size));
		height: var(--z-avatar-size, var(--size));
		border-radius: var(--z-avatar-radius, var(--radius-full));
		overflow: hidden;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		border: var(--control-border-width) solid var(--z-avatar-border-color, color-mix(in oklch, var(--text-primary) 14%, transparent));
		/* oklab: mixing a chromatic tone with the hue-carrying --surface-default without hue drift (Rule 24). */
		background: var(--z-avatar-bg, color-mix(in oklab, var(--tone) 22%, var(--surface-default)));
		/* Toward the theme's own text color, so the initials read in light and dark. */
		color: var(--z-avatar-color, color-mix(in oklab, var(--tone) 55%, var(--text-primary)));
		font-family: inherit;
		font-weight: var(--font-weight-semibold);
		font-size: calc(var(--z-avatar-size, var(--size)) * 0.4);
		line-height: var(--line-height-none);
		user-select: none;
	}

	:host([is-square]) .avatar {
		border-radius: var(--z-avatar-radius, var(--radius-md));
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.status {
		position: absolute;
		inset-inline-end: 0;
		bottom: 0;
		width: calc(var(--z-avatar-size, var(--size)) * 0.28);
		height: calc(var(--z-avatar-size, var(--size)) * 0.28);
		border-radius: var(--radius-full);
		border: 2px solid var(--surface-page);
		box-sizing: border-box;
	}
	.status.is-online {
		background: var(--status-success);
	}
	.status.is-busy {
		background: var(--status-danger);
	}
	.status.is-away {
		background: var(--status-warning);
	}
	.status.is-offline {
		background: var(--text-tertiary);
	}
`, h = (a) => {
  if (a.initials) return a.initials.slice(0, 2).toUpperCase();
  if (!a.name) return "?";
  const e = String(a.name).trim().split(/\s+/);
  return e.length === 1 ? e[0].slice(0, 2).toUpperCase() : (e[0][0] + e[e.length - 1][0]).toUpperCase();
}, m = o(
  (a) => {
    const [e, s] = u(!1);
    l(() => {
      s(!1);
    }, [a.src]);
    const i = a.src && !e;
    return /* @__PURE__ */ c("host", { shadowDom: !0, children: [
      /* @__PURE__ */ t("span", { class: "avatar", part: "base", role: a.name ? "img" : void 0, "aria-label": a.name, children: i ? /* @__PURE__ */ t("img", { part: "image", src: a.src, alt: a.name || "", onerror: () => s(!0) }) : /* @__PURE__ */ t("span", { part: "label", "aria-hidden": "true", children: h(a) }) }),
      a.status && /* @__PURE__ */ t("span", { class: `status is-${a.status}`, part: "dot", "aria-hidden": "true" })
    ] });
  },
  {
    props: {
      src: String,
      name: String,
      initials: String,
      status: { type: r("online", "busy", "away", "offline"), reflect: !0 },
      size: { type: r("xs", "sm", "md", "lg", "xl"), reflect: !0 },
      tone: { type: r("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      isSquare: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: v
  }
);
d("z-avatar", m);
export {
  m as ZAvatar
};
