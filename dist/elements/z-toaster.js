// @ts-self-types="./z-toaster.d.ts"
import { c as V, a as $, u as I, k as N, j as c, o as h, d as P } from "../chunks/define-element-Cn3i3xWi.js";
import { i as U } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as B } from "../chunks/locale-DQ_PhFLX.js";
import { u as C } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as F } from "../chunks/prop-types-CXduLMJE.js";
const R = 4e3, _ = 200, S = (e) => e > 0 && Number.isFinite(e);
let s = [], q = 0, f = !1;
const y = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Set(), m = [], u = () => k.forEach((e) => e()), H = (e, t) => {
  const n = { remaining: t, startedAt: Date.now() };
  f || (n.handle = setTimeout(() => d(e), t)), y.set(e, n);
}, D = (e) => {
  var t;
  clearTimeout((t = y.get(e)) == null ? void 0 : t.handle), y.delete(e);
}, Z = () => {
  typeof document > "u" || m.length || document.querySelector("z-toaster") || document.body.append(document.createElement("z-toaster"));
}, b = (e) => {
  const t = typeof e == "string" ? { id: e, title: e } : e, n = t.id ?? `toast-${++q}`, r = t.duration === 0 ? 1 / 0 : t.duration ?? R, i = s.find((p) => p.id === n);
  clearTimeout(x.get(n)), x.delete(n), D(n);
  const l = {
    id: n,
    title: t.title,
    description: t.description,
    tone: t.tone ?? "neutral",
    duration: r,
    action: t.action,
    version: ((i == null ? void 0 : i.version) ?? 0) + 1,
    state: "open"
  };
  return s = i ? s.map((p) => p.id === n ? l : p) : [...s, l], S(r) && H(n, r), Z(), u(), Object.assign(() => d(n), { id: n });
}, d = (e) => {
  const t = typeof e == "string" ? e : e.id, n = s.find((r) => r.id === t);
  !n || n.state === "closing" || (D(t), s = s.map((r) => r.id === t ? { ...r, state: "closing" } : r), u(), x.set(
    t,
    setTimeout(() => {
      x.delete(t), s = s.filter((r) => r.id !== t), u();
    }, _)
  ));
}, G = () => {
  s.forEach((e) => d(e.id));
}, T = (e) => {
  e !== f && (f = e, y.forEach((t, n) => {
    e ? (clearTimeout(t.handle), t.remaining = Math.max(0, t.remaining - (Date.now() - t.startedAt))) : (t.startedAt = Date.now(), t.handle = setTimeout(() => d(n), t.remaining));
  }), u());
};
typeof document < "u" && document.addEventListener("visibilitychange", () => T(document.visibilityState === "hidden"));
const w = (e) => typeof e == "string" ? { title: e } : e, J = (e, t) => {
  const n = w(t.loading), r = b({ ...n, duration: 1 / 0 });
  return e.then(
    (i) => {
      const l = typeof t.success == "function" ? t.success(i) : t.success;
      return b({ tone: "success", ...w(l), id: r.id }), i;
    },
    (i) => {
      const l = typeof t.error == "function" ? t.error(i) : t.error;
      throw b({ tone: "danger", ...w(l), id: r.id }), i;
    }
  );
}, nt = {
  show: b,
  hide: d,
  clear: G,
  promise: J,
  /** current toasts, oldest first (read-only snapshot) */
  get toasts() {
    return s;
  }
}, K = V`
	:host {
		position: fixed;
		z-index: var(--layer-toast);
		display: flex;
		flex-direction: column;
		width: min(var(--z-toast-width, 22rem), calc(100vw - 2rem));
		pointer-events: none;
	}

	.base {
		display: flex;
		flex-direction: column;
		width: 100%;
	}

	:host(:not([position])),
	:host([position='bottom-end']) {
		bottom: 1.25rem;
		inset-inline-end: 1.25rem;
	}
	:host([position='bottom-start']) {
		bottom: 1.25rem;
		inset-inline-start: 1.25rem;
	}
	:host([position='bottom-center']) {
		bottom: 1.25rem;
		left: 50%; /* physical: centred either way */
		transform: translateX(-50%);
	}
	:host([position='top-end']) {
		top: 1.25rem;
		inset-inline-end: 1.25rem;
	}
	:host([position='top-start']) {
		top: 1.25rem;
		inset-inline-start: 1.25rem;
	}
	:host([position='top-center']) {
		top: 1.25rem;
		left: 50%; /* physical: centred either way */
		transform: translateX(-50%);
	}

	/* Each toast sits in a collapsible row: on exit the row's height folds to
	   zero (grid 1fr → 0fr) while the toast fades and shrinks, so the rest of
	   the stack glides into place instead of jumping. */
	.item {
		display: grid;
		grid-template-rows: 1fr;
		padding-top: var(--space-2-5);
		transition:
			grid-template-rows var(--motion-exit-base) var(--ease-move),
			padding var(--motion-exit-base) var(--ease-move);
	}

	:host([position^='top']) .item {
		padding-top: 0;
		padding-bottom: var(--space-2-5);
	}

	.item.is-closing {
		overflow: hidden;
		grid-template-rows: 0fr;
		padding-top: 0;
		padding-bottom: 0;
		transition-delay: 60ms;
	}

	.toast {
		--travel: calc(var(--motion-distance-md) * var(--motion-travel));
		min-height: 0;
		pointer-events: auto;
		display: flex;
		align-items: flex-start;
		gap: var(--space-2-5);
		box-sizing: border-box;
		padding: var(--z-toast-padding, var(--space-3) var(--space-3) var(--space-3) var(--space-3-5));
		color: var(--text-primary);
		background: var(--z-toast-bg, var(--surface-overlay));
		border: var(--control-border-width) solid var(--z-toast-border-color, var(--border-default));
		border-inline-start: 2px solid var(--toast-accent, var(--border-default));
		border-radius: var(--z-toast-radius, var(--radius-md));
		box-shadow: var(--shadow-overlay);
		overflow: hidden;
		animation: toast-in var(--motion-base) var(--ease-enter);
		transition:
			opacity var(--motion-exit-base) var(--ease-exit),
			scale var(--motion-exit-base) var(--ease-exit);
	}

	:host([position^='top']) .toast {
		--travel: calc(var(--motion-distance-md) * -1 * var(--motion-travel));
	}

	.is-closing .toast {
		opacity: 0;
		scale: var(--motion-scale-from);
	}

	/* a toned toast washes a faint tint of its tone in from the accent edge.
	   Mixed in oklab, not oklch: oklch interpolates hue, so a purple or red
	   blended toward the greenish neutral surface would drift to teal or olive. */
	.toast:not(.is-neutral) {
		background: linear-gradient(
			100deg,
			color-mix(in oklab, var(--toast-accent) 16%, var(--surface-overlay)) 0%,
			color-mix(in oklab, var(--toast-accent) 6%, var(--surface-overlay)) 45%,
			var(--surface-overlay) 85%
		);
	}

	.toast.is-info {
		--toast-accent: var(--accent-secondary);
	}
	.toast.is-success {
		--toast-accent: var(--status-success);
	}
	.toast.is-warning {
		--toast-accent: var(--status-warning);
	}
	.toast.is-danger {
		--toast-accent: var(--status-danger);
	}

	@keyframes toast-in {
		from {
			opacity: 0;
			translate: 0 var(--travel);
			scale: var(--motion-scale-from);
		}
	}

	.content {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
		padding-top: var(--space-1);
	}

	.title {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		color: var(--text-primary);
		line-height: var(--line-height-snug);
	}

	.description {
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
		line-height: var(--line-height-normal);
	}

	.action-btn {
		align-self: flex-start;
		margin-top: var(--space-1-5);
		padding: var(--space-1) var(--space-2);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-primary);
		font: inherit;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		cursor: pointer;
	}

	.action-btn:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.action-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	/* close button, ringed by the remaining-time indicator on timed toasts */
	.close {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 1.75rem;
		flex-shrink: 0;
		padding: 0;
		background: transparent;
		border: 0;
		border-radius: var(--radius-full);
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.close:hover {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.close:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.close .x {
		width: 0.875rem;
		height: 0.875rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		fill: none;
	}

	.ring {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		rotate: -90deg;
		fill: none;
		pointer-events: none;
	}

	.ring circle {
		stroke-width: 1.5;
	}

	.ring .track {
		stroke: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	/* pathLength=100: the arc drains from full to nothing over the duration */
	.ring .remaining {
		stroke: color-mix(in oklch, var(--toast-accent, var(--text-secondary)) 85%, transparent);
		stroke-dasharray: 100;
		stroke-linecap: round;
		animation: toast-countdown linear forwards;
	}

	:host([data-paused]) .ring .remaining {
		animation-play-state: paused;
	}

	@keyframes toast-countdown {
		to {
			stroke-dashoffset: 100;
		}
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
`, Q = $(
  (e) => {
    const t = B(), n = I(), [r, i] = C({ toasts: [], isPaused: f });
    N(() => {
      const o = n.current, a = () => i({ toasts: m[m.length - 1] === o ? s : [], isPaused: f });
      return m.push(o), k.add(a), u(), () => {
        m.splice(m.indexOf(o), 1), k.delete(a), u();
      };
    }, []);
    const l = () => T(!0), p = (o) => {
      const a = o.relatedTarget;
      a && o.currentTarget.contains(a) || T(document.visibilityState === "hidden");
    }, z = typeof e.maxVisible == "number" && e.maxVisible > 0 ? e.maxVisible : 0, j = z > 0 ? r.toasts.slice(-z) : r.toasts, O = (o, a) => {
      var L;
      if (o.pointerType !== "touch" && o.button !== 0) return;
      const g = o.currentTarget;
      if ((L = o.target) != null && L.closest("button")) return;
      const X = o.clientX;
      let v = 0;
      const E = (A) => {
        v = A.clientX - X, Math.abs(v) > 6 && (g.style.translate = `${v}px 0`, g.style.opacity = String(Math.max(0.25, 1 - Math.abs(v) / 180)));
      }, M = () => {
        window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", M), Math.abs(v) >= 60 ? d(a) : (g.style.translate = "", g.style.opacity = "");
      };
      window.addEventListener("pointermove", E), window.addEventListener("pointerup", M);
    };
    return /* @__PURE__ */ c(
      "host",
      {
        shadowDom: !0,
        role: "region",
        "aria-label": t("notifications"),
        "data-paused": r.isPaused ? "" : null,
        onpointerenter: l,
        onpointerleave: p,
        onfocusin: l,
        onfocusout: p,
        children: /* @__PURE__ */ c("div", { class: "base", part: "base", children: j.map((o) => /* @__PURE__ */ c("div", { class: o.state === "closing" ? "item is-closing" : "item", children: /* @__PURE__ */ h(
          "div",
          {
            part: "panel",
            class: `toast is-${o.tone}`,
            role: o.tone === "danger" ? "alert" : "status",
            "aria-live": o.tone === "danger" ? "assertive" : "polite",
            onpointerdown: (a) => O(a, o.id),
            children: [
              /* @__PURE__ */ h("div", { class: "content", part: "body", children: [
                o.title && /* @__PURE__ */ c("span", { class: "title", part: "title", children: o.title }),
                o.description && /* @__PURE__ */ c("span", { class: "description", part: "description", children: o.description }),
                o.action && /* @__PURE__ */ c(
                  "button",
                  {
                    type: "button",
                    class: "action-btn",
                    onclick: () => {
                      var a;
                      (a = o.action) == null || a.onClick(), d(o.id);
                    },
                    children: o.action.label
                  }
                )
              ] }),
              /* @__PURE__ */ h("button", { type: "button", class: "close", part: "close", "aria-label": t("dismissNotification"), onclick: () => d(o.id), children: [
                S(o.duration) && [
                  // keyed by version so an update in place restarts the countdown
                  /* @__PURE__ */ h("svg", { class: "ring", viewBox: "0 0 28 28", "aria-hidden": "true", children: [
                    /* @__PURE__ */ c("circle", { class: "track", cx: "14", cy: "14", r: "13" }),
                    /* @__PURE__ */ c(
                      "circle",
                      {
                        class: "remaining",
                        cx: "14",
                        cy: "14",
                        r: "13",
                        pathLength: "100",
                        style: { animationDuration: `${o.duration}ms` }
                      }
                    )
                  ] }, `ring-${o.version}`)
                ],
                /* @__PURE__ */ h("svg", { class: "x", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ c("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
                  /* @__PURE__ */ c("line", { x1: "18", y1: "6", x2: "6", y2: "18" })
                ] })
              ] })
            ]
          }
        ) }, o.id)) })
      }
    );
  },
  {
    props: {
      position: { type: F("top-start", "top-center", "top-end", "bottom-start", "bottom-center", "bottom-end"), reflect: !0 },
      maxVisible: { type: Number, reflect: !0 }
    },
    styles: [K, U]
  }
);
P("z-toaster", Q);
export {
  Q as ZToaster,
  nt as toaster
};
