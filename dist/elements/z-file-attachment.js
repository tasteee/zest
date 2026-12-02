// @ts-self-types="./z-file-attachment.d.ts"
import { c as h, a as m, e as c, j as t, o as i, d as v } from "../chunks/define-element-Cn3i3xWi.js";
import { o as d } from "../chunks/prop-types-CXduLMJE.js";
import { u as f } from "../chunks/locale-DQ_PhFLX.js";
import { r as b, f as g, a as p } from "../chunks/file-meta-dL7UtRYo.js";
const y = h`
	:host {
		display: block;
		font-family: var(--font-sans);
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-width: 12rem;
		max-width: 100%;
		box-sizing: border-box;
		border-radius: var(--z-file-attachment-radius, var(--radius-md));
		border: var(--control-border-width, 1px) solid var(--z-file-attachment-border, var(--border-default));
		background: var(--z-file-attachment-bg, var(--surface-default));
		padding: var(--space-2-5) var(--space-3);
		overflow: hidden;
		transition: border-color var(--motion-fast) var(--ease-enter);
	}
	:host([kind='filled']) .base {
		background: var(--z-file-attachment-bg, var(--surface-subtle));
		border-color: transparent;
	}
	:host([kind='subtle']) .base {
		background: var(--z-file-attachment-bg, color-mix(in oklch, var(--text-primary) 4%, transparent));
		border-color: transparent;
	}
	:host([status='error']) .base {
		border-color: var(--status-danger);
		background: color-mix(in oklab, var(--status-danger) 6%, var(--surface-default));
	}
	.icon {
		flex: 0 0 auto;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--accent-primary) 12%, transparent);
		color: var(--accent-primary);
		display: inline-flex;
		align-items: center;
		justify-content: center;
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
		width: 1.25rem;
		height: 1.25rem;
		stroke: currentColor;
		fill: none;
		stroke-width: var(--icon-stroke-width, 2);
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.meta {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.title {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: var(--leading-snug);
	}
	.description {
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: var(--leading-snug);
	}
	:host([status='error']) .description {
		color: var(--status-danger);
	}
	.actions {
		flex: 0 0 auto;
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
	}
	.action-btn {
		position: relative;
		flex: 0 0 auto;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius-sm);
		border: none;
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		text-decoration: none;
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
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-primary);
	}
	.action-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset, 0px);
	}
	.action-btn svg {
		width: 1rem;
		height: 1rem;
		stroke: currentColor;
		fill: none;
		stroke-width: var(--icon-stroke-width, 2);
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.progress {
		position: absolute;
		inset-inline-start: 0;
		inset-block-end: 0;
		height: 2px;
		background: var(--accent-primary);
		transition: width var(--motion-base) var(--ease-enter);
	}
`, x = m(
  (e) => {
    const a = f(), u = b(e.type, e.name), n = g(e.fileSize), r = e.progress != null ? Math.max(0, Math.min(100, Number(e.progress))) : void 0, o = e.status === "error", s = e.status === "uploading" || r != null && r < 100 && !o, l = o ? e.errorMessage || n : s && r != null ? `${n ? `${n} · ` : ""}${Math.round(r)}%` : n;
    return /* @__PURE__ */ t("host", { shadowDom: !0, children: /* @__PURE__ */ i("div", { class: "base", part: "base", children: [
      /* @__PURE__ */ t("span", { class: "icon", part: "icon", "aria-hidden": e.thumbnail ? void 0 : "true", children: e.thumbnail ? /* @__PURE__ */ t("img", { src: e.thumbnail, alt: e.name || "" }) : /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", children: p(u) }) }),
      /* @__PURE__ */ i("div", { class: "meta", children: [
        /* @__PURE__ */ t("div", { class: "title", part: "title", title: e.name || "", children: e.name }),
        l && /* @__PURE__ */ t("div", { class: "description", part: "description", children: l })
      ] }),
      /* @__PURE__ */ i("div", { class: "actions", part: "actions", children: [
        /* @__PURE__ */ t("slot", { name: "actions" }),
        o && /* @__PURE__ */ t(
          "button",
          {
            class: "action-btn",
            type: "button",
            "aria-label": a("retryUpload"),
            onclick: () => e.retry({ name: e.name, value: e.value }),
            children: /* @__PURE__ */ i("svg", { viewBox: "0 0 24 24", children: [
              /* @__PURE__ */ t("path", { d: "M21 12a9 9 0 1 1-2.64-6.36" }),
              /* @__PURE__ */ t("path", { d: "M21 3v6h-6" })
            ] })
          }
        ),
        e.href && !o && !s && /* @__PURE__ */ t(
          "a",
          {
            class: "action-btn",
            href: e.href,
            download: e.name || "",
            "aria-label": a("downloadFile", { name: e.name || a("files") }),
            children: /* @__PURE__ */ i("svg", { viewBox: "0 0 24 24", children: [
              /* @__PURE__ */ t("path", { d: "M12 4v12M6 12l6 6 6-6" }),
              /* @__PURE__ */ t("path", { d: "M4 20h16" })
            ] })
          }
        ),
        e.isRemovable && /* @__PURE__ */ t(
          "button",
          {
            class: "action-btn",
            part: "close",
            type: "button",
            "aria-label": a("removeFile", { name: e.name || a("files") }),
            onclick: () => e.remove({ name: e.name, value: e.value }),
            children: /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ t("path", { d: "M6 6l12 12M18 6l-12 12" }) })
          }
        )
      ] }),
      s && r != null && /* @__PURE__ */ t("span", { class: "progress", part: "progress", style: { width: `${r}%` } })
    ] }) });
  },
  {
    props: {
      name: { type: String, reflect: !0 },
      fileSize: { type: String, reflect: !0 },
      type: { type: String, reflect: !0 },
      href: { type: String, reflect: !0 },
      thumbnail: { type: String, reflect: !0 },
      value: { type: String, reflect: !0 },
      kind: { type: d("outline", "filled", "subtle"), reflect: !0, value: () => "outline" },
      status: { type: d("ready", "uploading", "error"), reflect: !0, value: () => "ready" },
      progress: { type: Number, reflect: !0 },
      errorMessage: { type: String, reflect: !0 },
      isRemovable: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      remove: c({ bubbles: !0, composed: !0 }),
      retry: c({ bubbles: !0, composed: !0 })
    },
    styles: y
  }
);
v("z-file-attachment", x);
export {
  x as ZFileAttachment
};
