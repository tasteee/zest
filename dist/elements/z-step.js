// @ts-self-types="./z-step.d.ts"
import { c as O, a as L, e as V, u as N, o as c, j as t, d as P } from "../chunks/define-element-Cn3i3xWi.js";
import { i as R } from "../chunks/interaction-styles-DuizKgDH.js";
import { s as A } from "../chunks/accessible-Db6mPmsR.js";
import { u as H, r as $, d as G } from "../chunks/group-context-W2CmkHqc.js";
import { S as I } from "../chunks/group-channels-Dlk-rcxR.js";
import { u as M } from "../chunks/locale-DQ_PhFLX.js";
const Z = O`
	:host {
		display: flex;
		flex: 1 1 auto;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.step {
		--tone: var(--accent-primary);
		--_step-marker: var(--z-step-marker, 1.75rem);
		--_step-line: var(--z-step-line, var(--border-default));
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--space-3);
		width: 100%;
		min-width: 0;
	}

	.step.is-primary { --tone: var(--accent-primary); }
	.step.is-secondary { --tone: var(--accent-secondary); }
	.step.is-tertiary { --tone: var(--accent-tertiary); }
	.step.is-success { --tone: var(--status-success); }

	.step.is-sm {
		--_step-marker: var(--z-step-marker, 1.375rem);
	}

	.step.is-disabled {
		opacity: var(--control-disabled-opacity);
	}

	.hit {
		all: unset;
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-width: 0;
		border-radius: var(--radius-md);
	}

	button.hit {
		position: relative;
		cursor: pointer;
	}
	@media (pointer: coarse) {
		button.hit::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
	button.hit:hover .label {
		color: var(--text-strong);
	}
	button.hit:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 2px;
	}

	.marker {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		box-sizing: border-box;
		width: var(--_step-marker);
		height: var(--_step-marker);
		border: var(--control-border-width) solid var(--border-strong);
		border-radius: var(--radius-full);
		background: transparent;
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		font-variant-numeric: tabular-nums;
		line-height: var(--line-height-none);
		transition:
			background-color var(--motion-base) var(--ease-enter),
			border-color var(--motion-base) var(--ease-enter),
			color var(--motion-base) var(--ease-enter);
	}

	.step.is-sm .marker {
		font-size: var(--font-size-2xs);
	}

	.step.is-current .marker {
		border: 1.5px solid var(--tone);
		background: color-mix(in oklch, var(--tone) 14%, transparent);
		color: color-mix(in oklab, var(--tone) 70%, var(--text-strong));
	}

	.step.is-complete .marker {
		border-color: var(--tone);
		background: var(--tone);
		color: var(--on-accent);
	}

	.step.is-error .marker {
		border: 1.5px solid var(--status-danger);
		background: color-mix(in oklch, var(--status-danger) 14%, transparent);
		color: var(--status-danger);
	}

	.marker svg {
		width: 55%;
		height: 55%;
		fill: none;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.marker ::slotted(svg) {
		width: 55%;
		height: 55%;
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
		min-width: 0;
	}

	.label {
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-tight);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.step.is-current .label,
	.step.is-complete .label {
		color: var(--text-primary);
	}

	.step.is-current .label {
		font-weight: var(--font-weight-semibold);
	}

	.step.is-error .label {
		color: var(--status-danger);
	}

	.description {
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		line-height: var(--line-height-snug);
	}

	.description[hidden] {
		display: none;
	}

	.step:not(.is-vertical) .description {
		white-space: nowrap;
	}

	/* Horizontal: a line fills the space to the next step. */
	.connector {
		flex: 1 1 auto;
		min-width: var(--space-4);
		height: var(--control-border-width);
		background: var(--_step-line);
		transition: background-color var(--motion-base) var(--ease-enter);
	}

	/* The line is progress, not status: an errored step still hands on
	   in the stepper's accent. */
	.step.is-complete .connector {
		background: var(--tone);
	}

	.step.is-last .connector {
		display: none;
	}

	.body {
		display: none;
	}

	/* Vertical: marker column on the start side, the line drops from it. */
	.step.is-vertical {
		display: grid;
		grid-template-columns: var(--_step-marker) minmax(0, 1fr);
		column-gap: var(--space-3);
		align-items: start;
	}

	.step.is-vertical .hit {
		grid-column: 1 / -1;
		grid-row: 1;
		align-items: flex-start;
	}

	.step.is-vertical .text {
		padding-top: calc((var(--_step-marker) - 1.2em) / 2);
	}

	.step.is-vertical .label {
		white-space: normal;
	}

	/* The line runs from under this marker to the bottom of the step,
	   so it meets the next marker whatever the step holds. */
	.step.is-vertical .connector {
		position: absolute;
		inset-inline-start: calc(var(--_step-marker) / 2 - var(--control-border-width) / 2);
		top: calc(var(--_step-marker) + var(--space-1-5));
		bottom: var(--space-1-5);
		width: var(--control-border-width);
		height: auto;
		min-width: 0;
	}

	.step.is-vertical .body {
		display: block;
		grid-column: 2;
		grid-row: 2;
		min-width: 0;
		padding-top: var(--space-2);
		padding-bottom: var(--space-6);
	}

	.step.is-vertical.is-last .body {
		padding-bottom: 0;
	}
`, n = Symbol.for("zest/step/derived"), q = () => /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ t("polyline", { points: "5 12.5 10 17.5 19 7" }) }), F = (e, s, r) => s ? r("stepError") : e === "complete" ? r("stepComplete") : e === "current" ? r("stepCurrent") : "", J = (e) => {
  const s = e.parentElement;
  if (!s) return { position: 0, isLast: !0 };
  const r = [...s.children].filter((o) => o.localName === "z-step"), i = r.indexOf(e);
  return i < 0 ? { position: 0, isLast: !0 } : { position: i, isLast: i === r.length - 1 };
}, y = L(
  (e) => {
    const s = M(), r = N(), i = H(), o = I.useConsumer(), { position: p, isLast: m } = J(r.current), d = p + 1, a = o.inGroup ? p < o.current ? "complete" : p === o.current ? "current" : "upcoming" : "upcoming", h = a === "complete", w = a === "current", l = !!e.isError, v = $(e.isDisabled, i), b = o.isVertical, u = o.isNavigable && h && !v, g = i.size === "sm" ? "sm" : "md", z = G(void 0, i.tone, "primary");
    r.current[n] = {
      state: a,
      index: d,
      isLast: m,
      isVertical: b,
      isNavigable: u,
      size: g
    };
    const S = !!e.description || !!e.isOptional, C = e.description || s("stepOptional"), _ = F(a, l, s), T = e.isOptional ? s("stepOptional") : "", f = [_, T].filter(Boolean).join(", "), E = h && !l, B = l ? "!" : String(d), j = () => {
      u && e.select({ index: d });
    }, D = ["step", `is-${z}`, `is-${a}`].concat(g === "sm" ? ["is-sm"] : []).concat(m ? ["is-last"] : []).concat(b ? ["is-vertical"] : []).concat(l ? ["is-error"] : []).concat(v ? ["is-disabled"] : []).join(" "), x = /* @__PURE__ */ t("span", { class: "marker", part: "marker", "aria-hidden": "true", children: /* @__PURE__ */ t("slot", { name: "icon", children: E ? /* @__PURE__ */ t(q, {}) : B }) }), k = /* @__PURE__ */ c("span", { class: "text", children: [
      /* @__PURE__ */ t("span", { class: "label", part: "label", children: e.label }),
      /* @__PURE__ */ t("span", { class: "description", part: "description", hidden: !S, children: C }),
      f && /* @__PURE__ */ t("span", { class: "sr-only", children: `, ${f}` })
    ] });
    return /* @__PURE__ */ t("host", { shadowDom: !0, role: "listitem", "aria-current": w ? "step" : void 0, children: /* @__PURE__ */ c("div", { class: D, part: "base", children: [
      u ? /* @__PURE__ */ c("button", { class: "hit", type: "button", onclick: j, children: [
        x,
        k
      ] }) : /* @__PURE__ */ c("span", { class: "hit", children: [
        x,
        k
      ] }),
      /* @__PURE__ */ t("span", { class: "connector", part: "line", "aria-hidden": "true" }),
      /* @__PURE__ */ t("div", { class: "body", part: "body", children: /* @__PURE__ */ t("slot", {}) })
    ] }) });
  },
  {
    props: {
      label: String,
      description: String,
      isError: { type: Boolean, reflect: !0 },
      isOptional: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      select: V({ bubbles: !0, composed: !0 })
    },
    styles: [Z, R, A]
  }
);
Object.defineProperties(y.prototype, {
  state: { get() {
    var e;
    return ((e = this[n]) == null ? void 0 : e.state) ?? "upcoming";
  }, configurable: !0 },
  index: { get() {
    var e;
    return ((e = this[n]) == null ? void 0 : e.index) ?? 1;
  }, configurable: !0 },
  isLast: { get() {
    var e;
    return ((e = this[n]) == null ? void 0 : e.isLast) ?? !0;
  }, configurable: !0 },
  isVertical: { get() {
    var e;
    return ((e = this[n]) == null ? void 0 : e.isVertical) ?? !1;
  }, configurable: !0 },
  isNavigable: { get() {
    var e;
    return ((e = this[n]) == null ? void 0 : e.isNavigable) ?? !1;
  }, configurable: !0 },
  size: { get() {
    var e;
    return ((e = this[n]) == null ? void 0 : e.size) ?? "md";
  }, configurable: !0 }
});
P("z-step", y);
export {
  y as ZStep
};
