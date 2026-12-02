// @ts-self-types="./z-sheet.d.ts"
import { c as u, a as b, e as d, f as p, k as c, o as i, j as o, d as y } from "../chunks/define-element-Cn3i3xWi.js";
import { i as z } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as x } from "../chunks/use-prop-BQfR5v1d.js";
import { u as w } from "../chunks/hooks-Bi6WwU8Q.js";
import { d as k } from "../chunks/overlay-styles-YQoWHvNT.js";
import { i as S, t as C, o as B, c as E } from "../chunks/modal-BuLz-eDI.js";
import { o as h } from "../chunks/prop-types-CXduLMJE.js";
import { u as H } from "../chunks/locale-DQ_PhFLX.js";
const O = u`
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
`, D = b(
  (t) => {
    const m = H(), s = p(), [a, r] = x("isOpen"), [f, g] = w(!1);
    c(() => {
      const e = s.current;
      e && (a ? B(e) && t.open() : E(e));
    }, [a]), c(() => {
      const e = s.current;
      if (!e) return;
      const l = () => {
        a && r(!1), t.close();
      };
      return e.addEventListener("close", l), () => e.removeEventListener("close", l);
    }, [a]);
    const n = () => r(!1), v = (e) => {
      t.isStatic || e.target === s.current && n();
    };
    return /* @__PURE__ */ i("host", { shadowDom: !0, children: [
      /* @__PURE__ */ o("div", { class: "trigger", onclick: () => !t.isDisabled && r(!0), children: /* @__PURE__ */ o("slot", { name: "trigger" }) }),
      /* @__PURE__ */ i(
        "dialog",
        {
          class: "dialog",
          part: "base panel",
          ref: s,
          "aria-labelledby": t.heading ? "sheet-title" : void 0,
          "aria-describedby": t.description ? "sheet-description" : void 0,
          onclick: v,
          onkeydown: (e) => C(e, s.current),
          oncancel: (e) => S(e, n, t.isStatic),
          children: [
            /* @__PURE__ */ i("div", { class: "body", part: "body", children: [
              (t.heading || !t.isCloseHidden) && /* @__PURE__ */ i("div", { class: "header", part: "header", children: [
                t.heading ? /* @__PURE__ */ o("h2", { id: "sheet-title", class: "title", part: "title", children: t.heading }) : /* @__PURE__ */ o("span", {}),
                !t.isCloseHidden && /* @__PURE__ */ o("button", { type: "button", class: "close", part: "close", "aria-label": m("close"), onclick: n, children: /* @__PURE__ */ i("svg", { viewBox: "0 0 24 24", children: [
                  /* @__PURE__ */ o("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                  /* @__PURE__ */ o("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
                ] }) })
              ] }),
              t.description && /* @__PURE__ */ o("p", { id: "sheet-description", class: "description", part: "description", children: t.description }),
              /* @__PURE__ */ o("slot", {})
            ] }),
            /* @__PURE__ */ o("div", { class: "footer", part: "footer", style: f ? "" : "display: none", children: /* @__PURE__ */ o(
              "slot",
              {
                name: "footer",
                onslotchange: (e) => g(e.target.assignedNodes().length > 0)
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
      side: { type: h("right", "left", "top", "bottom"), reflect: !0 },
      size: { type: h("sm", "md", "lg", "xl", "full"), reflect: !0 },
      heading: String,
      description: String,
      isCloseHidden: { type: Boolean, reflect: !0 },
      isStatic: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      open: d({ bubbles: !0, composed: !0 }),
      close: d({ bubbles: !0, composed: !0 })
    },
    styles: [k, O, z]
  }
);
y("z-sheet", D);
export {
  D as ZSheet
};
