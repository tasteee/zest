// @ts-self-types="./z-drawer.d.ts"
import { c as y, a as x, e as f, f as c, k as h, o as u, j as a, d as S } from "../chunks/define-element-Cn3i3xWi.js";
import { i as k } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as z } from "../chunks/use-prop-BQfR5v1d.js";
import { u as D } from "../chunks/hooks-Bi6WwU8Q.js";
import { d as M } from "../chunks/overlay-styles-YQoWHvNT.js";
import { i as P, t as j, o as C, c as E } from "../chunks/modal-BuLz-eDI.js";
const L = y`
	.trigger {
		display: inline-flex;
	}

	/* Slides up from the bottom edge and back down on exit (shared/modal.ts
	   flips data-state). A drag-dismiss releases the inline drag offset so the
	   exit continues from wherever the pointer let go. */
	.dialog {
		position: fixed;
		inset: auto 0 0 0;
		margin: 0;
		width: 100%;
		max-width: none;
		height: auto;
		max-height: var(--z-drawer-size, 90vh);
		background: var(--z-drawer-bg, var(--z-dialog-bg, var(--surface-overlay)));
		border-color: var(--z-drawer-border-color, var(--z-dialog-border-color, var(--border-default)));
		border-radius: var(--z-drawer-radius, var(--radius-xl)) var(--z-drawer-radius, var(--radius-xl)) 0 0;
		scale: 1;
		translate: 0 calc(100% * var(--motion-travel));
		transition:
			opacity var(--motion-exit-slow) var(--ease-exit),
			translate var(--motion-exit-slow) var(--ease-exit);
		touch-action: none;
	}

	.dialog[data-state='open'] {
		scale: 1;
		translate: 0 0;
		transition:
			opacity var(--motion-slow) var(--ease-enter),
			translate var(--motion-slow) var(--ease-enter);
	}

	.dialog.is-dragging {
		transition: none;
	}

	.dialog::backdrop {
		transition: opacity var(--motion-exit-slow) var(--ease-exit);
	}
	.dialog[data-state='open']::backdrop {
		transition: opacity var(--motion-slow) var(--ease-enter);
	}

	.handle-area {
		display: flex;
		justify-content: center;
		padding: var(--space-3) 0 var(--space-1);
		cursor: grab;
		touch-action: none;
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

	.body {
		flex: 1;
		padding-top: var(--space-2);
	}
`, O = x(
  (r) => {
    const o = c(), i = c(null), n = c(0), [s, l] = z("isOpen"), [p, v] = D(!1);
    h(() => {
      const e = o.current;
      e && (s ? (e.style.translate = "", C(e) && r.open()) : E(e));
    }, [s]), h(() => {
      const e = o.current;
      if (!e) return;
      const t = () => {
        s && l(!1), r.close();
      };
      return e.addEventListener("close", t), () => e.removeEventListener("close", t);
    }, [s]);
    const d = () => l(!1), m = (e) => {
      r.isStatic || e.target === o.current && d();
    }, b = (e) => {
      i.current = e.clientY, n.current = 0;
      const t = o.current;
      t && t.classList.add("is-dragging"), e.currentTarget.setPointerCapture(e.pointerId);
    }, w = (e) => {
      if (i.current == null) return;
      const t = o.current;
      t && (n.current = Math.max(0, e.clientY - i.current), t.style.translate = `0 ${n.current}px`);
    }, g = () => {
      const e = o.current;
      if (i.current == null || !e) return;
      i.current = null, e.classList.remove("is-dragging");
      const t = Math.min(160, e.offsetHeight * 0.4);
      e.style.translate = "", !r.isStatic && (n.current ?? 0) > t && d();
    };
    return /* @__PURE__ */ u("host", { shadowDom: !0, children: [
      /* @__PURE__ */ a("div", { class: "trigger", onclick: () => !r.isDisabled && l(!0), children: /* @__PURE__ */ a("slot", { name: "trigger" }) }),
      /* @__PURE__ */ u(
        "dialog",
        {
          class: "dialog",
          part: "base panel",
          ref: o,
          "aria-labelledby": r.heading ? "drawer-title" : void 0,
          "aria-describedby": r.description ? "drawer-description" : void 0,
          onclick: m,
          onkeydown: (e) => j(e, o.current),
          oncancel: (e) => P(e, d, r.isStatic),
          children: [
            /* @__PURE__ */ a(
              "div",
              {
                class: "handle-area",
                onpointerdown: b,
                onpointermove: w,
                onpointerup: g,
                onpointercancel: g,
                children: /* @__PURE__ */ a("span", { class: "handle", part: "handle", "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ u("div", { class: "body", part: "body", children: [
              r.heading && /* @__PURE__ */ a("div", { class: "header", part: "header", children: /* @__PURE__ */ a("h2", { id: "drawer-title", class: "title", part: "title", children: r.heading }) }),
              r.description && /* @__PURE__ */ a("p", { id: "drawer-description", class: "description", part: "description", children: r.description }),
              /* @__PURE__ */ a("slot", {})
            ] }),
            /* @__PURE__ */ a("div", { class: "footer", part: "footer", style: p ? "" : "display: none", children: /* @__PURE__ */ a(
              "slot",
              {
                name: "footer",
                onslotchange: (e) => v(e.target.assignedNodes().length > 0)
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
      isStatic: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      open: f({ bubbles: !0, composed: !0 }),
      close: f({ bubbles: !0, composed: !0 })
    },
    styles: [M, L, k]
  }
);
S("z-drawer", O);
export {
  O as ZDrawer
};
