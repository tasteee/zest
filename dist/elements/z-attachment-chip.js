// @ts-self-types="./z-attachment-chip.d.ts"
import { c as u, a as h, e as c, j as t, o, d as v } from "../chunks/define-element-Cn3i3xWi.js";
import { o as m } from "../chunks/prop-types-CXduLMJE.js";
import { u as b } from "../chunks/locale-DQ_PhFLX.js";
import { r as f, f as g, a as p } from "../chunks/file-meta-dL7UtRYo.js";
const y = u`
	:host {
		display: inline-block;
		vertical-align: top;
		font-family: var(--font-sans);
	}
	:host([is-hidden]) {
		display: none;
	}
	:host([is-disabled]) {
		opacity: 0.55;
		pointer-events: none;
	}
	.base {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		max-width: 16rem;
		box-sizing: border-box;
		border: var(--control-border-width, 1px) solid var(--z-attachment-chip-border, var(--border-default));
		border-radius: var(--z-attachment-chip-radius, var(--radius-md));
		background: var(--z-attachment-chip-bg, var(--surface-default));
		padding: var(--space-1-5) var(--space-2);
		overflow: hidden;
	}
	:host([status='error']) .base {
		border-color: var(--status-danger);
		background: color-mix(in oklab, var(--status-danger) 6%, var(--surface-default));
	}
	.icon {
		flex: 0 0 auto;
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--text-primary) 7%, transparent);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: var(--text-secondary);
		overflow: hidden;
	}
	:host([status='error']) .icon {
		background: color-mix(in oklch, var(--status-danger) 14%, transparent);
		color: var(--status-danger);
	}
	.icon img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.icon svg {
		width: 1.05rem;
		height: 1.05rem;
		stroke: currentColor;
		fill: none;
		stroke-width: var(--icon-stroke-width, 2);
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.meta {
		min-width: 0;
		flex: 1;
	}
	.title {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: var(--leading-snug);
	}
	.description {
		font-size: var(--font-size-2xs);
		color: var(--text-secondary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: var(--leading-snug);
	}
	:host([status='error']) .description {
		color: var(--status-danger);
	}
	.action-btn {
		position: relative;
		flex: 0 0 auto;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.25rem;
		height: 1.25rem;
		border: none;
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-secondary);
		cursor: pointer;
		padding: 0;
		transition:
			background var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}
	@media (pointer: coarse) {
		.action-btn::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
	.action-btn:hover {
		background: color-mix(in oklch, var(--text-primary) 14%, transparent);
		color: var(--text-primary);
	}
	.action-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset, 0px);
	}
	.action-btn svg {
		width: 0.7rem;
		height: 0.7rem;
		stroke: currentColor;
		stroke-width: 2.25;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
	.progress {
		position: absolute;
		inset-inline-start: 0;
		inset-block-end: 0;
		height: 2px;
		background: var(--accent-primary);
		transition: width var(--motion-base) var(--ease-enter);
	}
`, x = h(
  (e) => {
    const i = b(), d = f(e.type, e.name), a = g(e.fileSize), r = e.progress != null ? Math.max(0, Math.min(100, Number(e.progress))) : void 0, n = e.status === "error", s = e.status === "uploading" || r != null && r < 100 && !n, l = n ? e.errorMessage || a : s && r != null ? `${a ? `${a} · ` : ""}${Math.round(r)}%` : a;
    return /* @__PURE__ */ t("host", { shadowDom: !0, children: /* @__PURE__ */ o("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ t("span", { class: "icon", part: "icon", "aria-hidden": e.thumbnail ? void 0 : "true", children: e.thumbnail ? /* @__PURE__ */ t("img", { src: e.thumbnail, alt: e.name || "" }) : /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", children: p(d) }) }),
      /* @__PURE__ */ o("div", { class: "meta", children: [
        /* @__PURE__ */ t("div", { class: "title", part: "title", title: e.name || "", children: e.name }),
        l && /* @__PURE__ */ t("div", { class: "description", part: "description", children: l })
      ] }),
      n && !e.isReadonly && /* @__PURE__ */ t(
        "button",
        {
          class: "action-btn",
          type: "button",
          disabled: e.isDisabled,
          "aria-label": i("retryUpload"),
          onclick: () => e.retry({ value: e.value, name: e.name }),
          children: /* @__PURE__ */ o("svg", { viewBox: "0 0 24 24", children: [
            /* @__PURE__ */ t("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }),
            /* @__PURE__ */ t("path", { d: "M21 3v6h-6" })
          ] })
        }
      ),
      !e.isReadonly && /* @__PURE__ */ t(
        "button",
        {
          class: "action-btn",
          part: "close",
          type: "button",
          disabled: e.isDisabled,
          "aria-label": i("removeFile", { name: e.name || i("files") }),
          onclick: () => e.remove({ value: e.value, name: e.name }),
          children: /* @__PURE__ */ t("svg", { viewBox: "0 0 12 12", children: /* @__PURE__ */ t("path", { d: "M3 3l6 6M9 3l-6 6" }) })
        }
      ),
      s && r != null && /* @__PURE__ */ t("span", { class: "progress", part: "progress", style: { width: `${r}%` } })
    ] }) });
  },
  {
    props: {
      name: { type: String, reflect: !0 },
      fileSize: { type: String, reflect: !0 },
      type: { type: String, reflect: !0 },
      thumbnail: { type: String, reflect: !0 },
      value: { type: String, reflect: !0 },
      status: { type: m("ready", "uploading", "error"), reflect: !0, value: () => "ready" },
      progress: { type: Number, reflect: !0 },
      errorMessage: { type: String, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadonly: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      remove: c({ bubbles: !0, composed: !0 }),
      retry: c({ bubbles: !0, composed: !0 })
    },
    styles: y
  }
);
v("z-attachment-chip", x);
export {
  x as ZAttachmentChip
};
