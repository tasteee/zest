import { c as g, a as v, e as s, o, j as t, d as f } from "../chunks/define-element-Cn3i3xWi.js";
import { i as b } from "../chunks/interaction-styles-DuizKgDH.js";
import { u } from "../chunks/hooks-Bi6WwU8Q.js";
import { d as p } from "../chunks/overlay-styles-YQoWHvNT.js";
import { u as y } from "../chunks/modal--Ci0elsi.js";
import { o as a } from "../chunks/prop-types-CXduLMJE.js";
import { u as z } from "../chunks/locale-DQ_PhFLX.js";
const x = g`
	.trigger {
		display: inline-flex;
	}

	/* Slides in from its edge and retraces the same path on exit, so dismissing
	   by X, backdrop, or Esc all read as the sheet going back where it came
	   from. Hidden state = offset by its own size; shared/modal.ts flips
	   data-state. Timings come from the motion scale (slow in, slow-exit out). */
	.dialog {
		background: var(--z-sheet-bg, var(--surface-overlay));
		border-color: var(--z-sheet-border-color, var(--border-default));
		--sheet-from: calc(100% * var(--motion-travel)) 0;
		position: fixed;
		margin: 0;
		max-width: none;
		max-height: none;
		border-radius: 0;
		width: min(var(--z-sheet-size, 22rem), 100vw);
		height: 100%;
		inset: 0 0 0 auto;
		scale: 1;
		translate: var(--sheet-from);
		transition:
			opacity var(--motion-exit-slow) var(--ease-exit),
			translate var(--motion-exit-slow) var(--ease-exit);
	}

	.dialog[data-state='open'] {
		scale: 1;
		translate: 0 0;
		transition:
			opacity var(--motion-slow) var(--ease-enter),
			translate var(--motion-slow) var(--ease-enter);
	}

	.dialog::backdrop {
		transition: opacity var(--motion-exit-slow) var(--ease-exit);
	}
	.dialog[data-state='open']::backdrop {
		transition: opacity var(--motion-slow) var(--ease-enter);
	}

	:host([side='left']) .dialog {
		--sheet-from: calc(-100% * var(--motion-travel)) 0;
		inset: 0 auto 0 0;
	}

	:host([side='top']) .dialog {
		--sheet-from: 0 calc(-100% * var(--motion-travel));
		inset: 0 0 auto 0;
		width: 100%;
		height: auto;
		max-height: 85vh;
	}

	:host([side='bottom']) .dialog {
		--sheet-from: 0 calc(100% * var(--motion-travel));
		inset: auto 0 0 0;
		width: 100%;
		height: auto;
		max-height: 85vh;
	}

	.body {
		flex: 1;
	}

	.header {
		position: sticky;
		inset-block-start: 0;
		z-index: 1;
		background: var(--z-sheet-bg, var(--z-dialog-bg, var(--surface-overlay)));
	}

	.footer {
		position: sticky;
		inset-block-end: 0;
		z-index: 1;
		background: var(--z-sheet-bg, var(--z-dialog-bg, var(--surface-overlay)));
		border-top: var(--control-border-width) solid var(--border-default);
	}

	:host([size='sm']) { --z-sheet-size: 20rem; }
	:host([size='md']) { --z-sheet-size: 26rem; }
	:host([size='lg']) { --z-sheet-size: 36rem; }
	:host([size='xl']) { --z-sheet-size: 48rem; }
	:host([size='full']) { --z-sheet-size: 100vw; }
`, w = v(
  (e) => {
    const i = z(), { dialogRef: r, setIsOpen: l, close: n, handlers: d } = y(e), [c, h] = u(!1);
    return /* @__PURE__ */ o("host", { shadowDom: !0, children: [
      /* @__PURE__ */ t("div", { class: "trigger", onclick: () => !e.isDisabled && l(!0), children: /* @__PURE__ */ t("slot", { name: "trigger" }) }),
      /* @__PURE__ */ o(
        "dialog",
        {
          class: "dialog",
          part: "base panel",
          ref: r,
          "aria-labelledby": e.heading ? "sheet-title" : void 0,
          "aria-describedby": e.description ? "sheet-description" : void 0,
          ...d,
          children: [
            /* @__PURE__ */ o("div", { class: "body", part: "body", children: [
              (e.heading || !e.isCloseHidden) && /* @__PURE__ */ o("div", { class: "header", part: "header", children: [
                e.heading ? /* @__PURE__ */ t("h2", { id: "sheet-title", class: "title", part: "title", children: e.heading }) : /* @__PURE__ */ t("span", {}),
                !e.isCloseHidden && /* @__PURE__ */ t("button", { type: "button", class: "close", part: "close", "aria-label": i("close"), onclick: n, children: /* @__PURE__ */ o("svg", { viewBox: "0 0 24 24", children: [
                  /* @__PURE__ */ t("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                  /* @__PURE__ */ t("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
                ] }) })
              ] }),
              e.description && /* @__PURE__ */ t("p", { id: "sheet-description", class: "description", part: "description", children: e.description }),
              /* @__PURE__ */ t("slot", {})
            ] }),
            /* @__PURE__ */ t("div", { class: "footer", part: "footer", style: c ? "" : "display: none", children: /* @__PURE__ */ t(
              "slot",
              {
                name: "footer",
                onslotchange: (m) => h(m.target.assignedNodes().length > 0)
              }
            ) })
          ]
        }
      )
    ] });
  },
  {
    props: {
      isOpen: { type: Boolean, reflect: !0 },
      side: { type: a("right", "left", "top", "bottom"), reflect: !0 },
      size: { type: a("sm", "md", "lg", "xl", "full"), reflect: !0 },
      heading: String,
      description: String,
      isCloseHidden: { type: Boolean, reflect: !0 },
      isStatic: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      open: s({ bubbles: !0, composed: !0 }),
      close: s({ bubbles: !0, composed: !0 })
    },
    styles: [p, x, b]
  }
);
f("z-sheet", w);
export {
  w as ZSheet
};
