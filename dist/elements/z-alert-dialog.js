import { c as m, a as u, e as r, o as a, j as i, d as b } from "../chunks/define-element-Cn3i3xWi.js";
import { i as f } from "../chunks/interaction-styles-DuizKgDH.js";
import { d as h } from "../chunks/overlay-styles-YQoWHvNT.js";
import { u as v } from "../chunks/modal--Ci0elsi.js";
import { o as d } from "../chunks/prop-types-CXduLMJE.js";
import { u as z } from "../chunks/locale-DQ_PhFLX.js";
import "./z-button.js";
const y = m`
	.trigger {
		display: inline-flex;
	}

	.dialog {
		width: min(var(--z-alert-dialog-width, var(--z-dialog-width, 26rem)), calc(100vw - 2rem));
		background: var(--z-alert-dialog-bg, var(--z-dialog-bg, var(--surface-overlay)));
		border-color: var(--z-alert-dialog-border-color, var(--z-dialog-border-color, var(--border-default)));
		border-radius: var(--z-alert-dialog-radius, var(--z-dialog-radius, var(--radius-lg)));
	}

	.footer {
		padding-top: var(--space-3);
		border-top: var(--control-border-width) solid var(--border-default);
	}

	:host([size='sm']) .dialog { --z-alert-dialog-width: 22rem; }
	:host([size='md']) .dialog { --z-alert-dialog-width: 26rem; }
	:host([size='lg']) .dialog { --z-alert-dialog-width: 36rem; }
	:host([size='xl']) .dialog { --z-alert-dialog-width: 48rem; }
	:host([size='full']) .dialog { width: calc(100vw - 2rem); max-width: calc(100vw - 2rem); }
`, w = u(
  (e) => {
    const o = z(), { dialogRef: s, setIsOpen: l, handlers: n } = v(e, () => t(!1)), t = (g) => {
      e.isLoading || (g ? (e.confirm(), e.isLoading || l(!1)) : (l(!1), e.cancel()));
    }, c = e.tone || "primary";
    return /* @__PURE__ */ a("host", { shadowDom: !0, children: [
      /* @__PURE__ */ i("div", { class: "trigger", onclick: () => l(!0), children: /* @__PURE__ */ i("slot", { name: "trigger" }) }),
      /* @__PURE__ */ a(
        "dialog",
        {
          class: "dialog",
          part: "base panel",
          ref: s,
          role: "alertdialog",
          "aria-labelledby": e.heading ? "alert-dialog-title" : void 0,
          "aria-describedby": e.description ? "alert-dialog-description" : void 0,
          ...n,
          children: [
            /* @__PURE__ */ a("div", { class: "body", part: "body", children: [
              e.heading && /* @__PURE__ */ i("h2", { id: "alert-dialog-title", class: "title", part: "title", children: e.heading }),
              e.description && /* @__PURE__ */ i("p", { id: "alert-dialog-description", class: "description", part: "description", children: e.description }),
              /* @__PURE__ */ i("slot", {})
            ] }),
            /* @__PURE__ */ a("div", { class: "footer", part: "footer", children: [
              /* @__PURE__ */ i("z-button", { kind: "outline", tone: "primary", "is-disabled": e.isLoading, onclick: () => t(!1), children: e.cancelLabel || o("cancel") }),
              /* @__PURE__ */ i("z-button", { kind: "solid", tone: c, "is-loading": e.isLoading, "is-disabled": e.isLoading, onclick: () => t(!0), children: e.confirmLabel || o("confirm") })
            ] })
          ]
        }
      )
    ] });
  },
  {
    props: {
      isOpen: { type: Boolean, reflect: !0 },
      isStatic: { type: Boolean, reflect: !0 },
      isLoading: { type: Boolean, reflect: !0 },
      size: { type: d("sm", "md", "lg", "xl", "full"), reflect: !0 },
      heading: String,
      description: String,
      confirmLabel: String,
      cancelLabel: String,
      tone: { type: d("primary", "secondary", "tertiary", "danger"), reflect: !0 },
      open: r({ bubbles: !0, composed: !0 }),
      close: r({ bubbles: !0, composed: !0 }),
      confirm: r({ bubbles: !0, composed: !0 }),
      cancel: r({ bubbles: !0, composed: !0 })
    },
    styles: [h, y, f]
  }
);
b("z-alert-dialog", w);
export {
  w as ZAlertDialog
};
