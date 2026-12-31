import { c as S, a as B, e as m, u as C, f as v, k as D, o as l, j as e, d as O } from "../chunks/define-element-Cn3i3xWi.js";
import { i as j } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as L } from "../chunks/accessible-Db6mPmsR.js";
import { u as M } from "../chunks/hooks-Bi6WwU8Q.js";
import { d as P } from "../chunks/overlay-styles-YQoWHvNT.js";
import { u as N } from "../chunks/modal--Ci0elsi.js";
import { u as E } from "../chunks/locale-DQ_PhFLX.js";
import { o as p } from "../chunks/prop-types-CXduLMJE.js";
import { u as F } from "../chunks/responsive-BYfA2Wky.js";
const I = S`
	.trigger {
		display: inline-flex;
	}

	.dialog[data-layout='drawer'] {
		position: fixed;
		inset: auto 0 0 0;
		margin: 0;
		width: 100%;
		max-width: none;
		height: auto;
		max-height: var(--z-drawer-size, 90vh);
		max-height: var(--z-drawer-size, 90dvh);
		border-radius: var(--z-dialog-radius, var(--radius-xl)) var(--z-dialog-radius, var(--radius-xl)) 0 0;
		scale: 1;
		translate: 0 calc(100% * var(--motion-travel));
		transition:
			opacity var(--motion-exit-slow) var(--ease-exit),
			translate var(--motion-exit-slow) var(--ease-exit);
		touch-action: none;
	}

	.dialog[data-layout='drawer'][data-state='open'] {
		scale: 1;
		translate: 0 0;
		transition:
			opacity var(--motion-slow) var(--ease-enter),
			translate var(--motion-slow) var(--ease-enter);
	}

	.dialog[data-layout='drawer'].is-dragging {
		transition: none;
	}

	.dialog[data-layout='drawer']::backdrop {
		transition: opacity var(--motion-exit-slow) var(--ease-exit);
	}

	.dialog[data-layout='drawer'][data-state='open']::backdrop {
		transition: opacity var(--motion-slow) var(--ease-enter);
	}

	.handle-area {
		display: flex;
		justify-content: center;
		padding: var(--space-3) 0 var(--space-1);
		cursor: grab;
		touch-action: none;
	}

	.handle-area[hidden] {
		display: none;
	}

	.handle-area:active {
		cursor: grabbing;
	}

	.handle {
		width: 2.5rem;
		height: 0.3125rem;
		border-radius: var(--radius-full);
		background: var(--border-default);
	}

	.dialog[data-layout='drawer'] .body {
		flex: 1;
		padding-top: var(--space-2);
	}

	.dialog[data-layout='drawer']:not(.has-footer) .body {
		padding-bottom: max(var(--space-6), env(safe-area-inset-bottom, 0px));
	}

	.dialog[data-layout='drawer'] .footer {
		padding-bottom: max(var(--space-6), env(safe-area-inset-bottom, 0px));
	}

	:host([size='sm']) .dialog:not([data-layout='drawer']) { --z-dialog-width: 22rem; }
	:host([size='md']) .dialog:not([data-layout='drawer']) { --z-dialog-width: 30rem; }
	:host([size='lg']) .dialog:not([data-layout='drawer']) { --z-dialog-width: 42rem; }
	:host([size='xl']) .dialog:not([data-layout='drawer']) { --z-dialog-width: 56rem; }
	:host([size='full']) .dialog:not([data-layout='drawer']) {
		width: calc(100vw - 2rem);
		max-width: calc(100vw - 2rem);
		max-height: calc(100dvh - 2rem);
	}

	.header {
		position: sticky;
		inset-block-start: 0;
		z-index: 1;
		background: var(--z-dialog-bg, var(--surface-overlay));
	}

	.footer {
		position: sticky;
		inset-block-end: 0;
		z-index: 1;
		background: var(--z-dialog-bg, var(--surface-overlay));
		border-top: var(--control-border-width) solid var(--border-default);
	}
`, R = B(
  (a) => {
    const f = E(), y = C(), { dialogRef: r, setIsOpen: b, close: d, handlers: w } = N(a), i = v(null), s = v(0), [c, x] = M(!1), n = F(y, a.drawerBelow, "viewport");
    D(() => {
      (!n || !a.isOpen) && r.current && (r.current.style.translate = "", r.current.classList.remove("is-dragging"), i.current = null, s.current = 0);
    }, [n, a.isOpen]);
    const z = L(), k = (t) => {
      var g, h;
      if (!n) return;
      i.current = t.clientY, s.current = 0;
      const o = r.current;
      o && o.classList.add("is-dragging"), (h = (g = t.currentTarget).setPointerCapture) == null || h.call(g, t.pointerId);
    }, H = (t) => {
      if (i.current == null) return;
      const o = r.current;
      o && (s.current = Math.max(0, t.clientY - i.current), o.style.translate = `0 ${s.current}px`);
    }, u = () => {
      const t = r.current;
      if (i.current == null || !t) return;
      i.current = null, t.classList.remove("is-dragging");
      const o = Math.min(160, t.offsetHeight * 0.4);
      t.style.translate = "", !a.isStatic && (s.current ?? 0) > o && d();
    };
    return /* @__PURE__ */ l("host", { shadowDom: !0, "data-drawer": n ? "" : null, children: [
      /* @__PURE__ */ e("div", { class: "trigger", onclick: () => !a.isDisabled && b(!0), children: /* @__PURE__ */ e("slot", { name: "trigger" }) }),
      /* @__PURE__ */ l(
        "dialog",
        {
          class: c ? "dialog has-footer" : "dialog",
          part: "base panel",
          "data-layout": n ? "drawer" : "dialog",
          ref: r,
          ...w,
          "aria-labelledby": a.heading ? "dialog-title" : void 0,
          "aria-label": a.heading ? void 0 : z,
          "aria-describedby": a.description ? "dialog-description" : void 0,
          children: [
            /* @__PURE__ */ e(
              "div",
              {
                class: "handle-area",
                hidden: !n,
                onpointerdown: k,
                onpointermove: H,
                onpointerup: u,
                onpointercancel: u,
                children: /* @__PURE__ */ e("span", { class: "handle", part: "handle", "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ l("div", { class: "body", part: "body", children: [
              (a.heading || !a.isCloseHidden) && /* @__PURE__ */ l("div", { class: "header", part: "header", children: [
                a.heading ? /* @__PURE__ */ e("h2", { id: "dialog-title", class: "title", part: "title", children: a.heading }) : /* @__PURE__ */ e("span", {}),
                !a.isCloseHidden && /* @__PURE__ */ e("button", { type: "button", class: "close", part: "close", "aria-label": f("close"), onclick: d, children: /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", children: [
                  /* @__PURE__ */ e("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                  /* @__PURE__ */ e("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
                ] }) })
              ] }),
              a.description && /* @__PURE__ */ e("p", { id: "dialog-description", class: "description", part: "description", children: a.description }),
              /* @__PURE__ */ e("slot", {})
            ] }),
            /* @__PURE__ */ e("div", { class: "footer", part: "footer", style: c ? "" : "display: none", children: /* @__PURE__ */ e(
              "slot",
              {
                name: "footer",
                onslotchange: (t) => x(t.target.assignedNodes().length > 0)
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
      heading: String,
      description: String,
      size: { type: p("sm", "md", "lg", "xl", "full"), reflect: !0 },
      drawerBelow: { type: p("small", "medium", "large", "extra-large"), reflect: !0 },
      isCloseHidden: { type: Boolean, reflect: !0 },
      isStatic: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      open: m({ bubbles: !0, composed: !0 }),
      close: m({ bubbles: !0, composed: !0 })
    },
    styles: [P, I, j]
  }
);
O("z-dialog", R);
export {
  R as ZDialog
};
