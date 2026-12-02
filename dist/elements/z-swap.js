// @ts-self-types="./z-swap.d.ts"
import { c as l, a as f, e as p, j as a, o, d } from "../chunks/define-element-Cn3i3xWi.js";
import { u as h } from "../chunks/accessible-Db6mPmsR.js";
import { u as v } from "../chunks/use-prop-BQfR5v1d.js";
import { o as u } from "../chunks/prop-types-CXduLMJE.js";
const b = l`
	:host {
		display: inline-flex;
	}

	:host([is-hidden]) {
		display: none;
	}

	label {
		position: relative;
		display: inline-flex;
		align-items: center;
		cursor: pointer;
		user-select: none;
		-webkit-user-select: none;
	}

	label.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	input {
		position: absolute;
		width: 0;
		height: 0;
		opacity: 0;
		margin: 0;
	}

	.face {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		transition:
			opacity var(--z-swap-duration, var(--swap-duration, var(--motion-base))) ease,
			transform var(--z-swap-duration, var(--swap-duration, var(--motion-base))) ease,
			filter var(--z-swap-duration, var(--swap-duration, var(--motion-base))) ease;
	}

	/* ── stack: both faces overlap in one cell, only one shown at a time ──────── */
	.swap.is-stack {
		display: inline-grid;
		place-items: center;
	}
	.swap.is-stack .face {
		grid-area: 1 / 1;
	}

	/* ── beside: faces sit next to each other, each keeping its own space ─────── */
	.swap.is-beside {
		display: inline-flex;
		align-items: center;
		gap: var(--z-swap-gap, var(--swap-gap, var(--space-2)));
	}

	/* ── fade (default) ──────────────────────────────────────────────────────── */
	.on {
		opacity: 0;
	}
	.off {
		opacity: 1;
	}
	.is-active .on {
		opacity: 1;
	}
	.is-active .off {
		opacity: 0;
	}

	/* ── ghost: inactive face lingers as a faint grey silhouette (beside only) ── */
	.swap.is-beside.has-ghost .off {
		opacity: 1;
		filter: none;
	}
	.swap.is-beside.has-ghost .on {
		opacity: var(--z-swap-ghost-opacity, var(--swap-ghost-opacity, 0.4));
		filter: grayscale(1);
	}
	.swap.is-beside.has-ghost.is-active .off {
		opacity: var(--z-swap-ghost-opacity, var(--swap-ghost-opacity, 0.4));
		filter: grayscale(1);
	}
	.swap.is-beside.has-ghost.is-active .on {
		opacity: 1;
		filter: none;
	}

	/* ── rotate ──────────────────────────────────────────────────────────────── */
	.is-rotate .on {
		transform: rotate(-45deg);
	}
	.is-rotate .off {
		transform: rotate(0deg);
	}
	.is-rotate.is-active .on {
		transform: rotate(0deg);
	}
	.is-rotate.is-active .off {
		transform: rotate(45deg);
	}

	/* ── flip (3D) ───────────────────────────────────────────────────────────── */
	.is-flip {
		transform-style: preserve-3d;
		perspective: 1000px;
	}
	.is-flip .face {
		backface-visibility: hidden;
		transition: transform var(--z-swap-duration, var(--swap-duration, var(--motion-base))) ease;
	}
	.is-flip .on {
		transform: rotateY(180deg);
		opacity: 1;
	}
	.is-flip .off {
		transform: rotateY(0deg);
		opacity: 1;
	}
	.is-flip.is-active .on {
		transform: rotateY(360deg);
	}
	.is-flip.is-active .off {
		transform: rotateY(180deg);
	}

	input:focus-visible + .swap {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	::slotted(svg) {
		width: 1.25rem;
		height: 1.25rem;
	}
`, g = (e) => e.hasGhost || e.kind === "beside" ? "is-beside" : "is-stack", y = (e) => e.effect === "rotate" ? "is-rotate" : e.effect === "flip" ? "is-flip" : "is-fade", m = f(
  (e) => {
    const t = h(), [s, r] = v("isActive"), n = ["label"].concat(e.isDisabled ? ["is-disabled"] : []).join(" "), c = ["swap", g(e), y(e)].concat(e.hasGhost ? ["has-ghost"] : []).concat(s ? ["is-active"] : []).join(" ");
    return /* @__PURE__ */ a("host", { shadowDom: !0, children: /* @__PURE__ */ o("label", { class: n, part: "base", title: t, children: [
      /* @__PURE__ */ a(
        "input",
        {
          type: "checkbox",
          checked: s,
          disabled: e.isDisabled,
          "aria-label": t,
          onchange: () => {
            const i = !s;
            r(i), e.change({ active: i });
          }
        }
      ),
      /* @__PURE__ */ o("span", { class: c, part: "control", "aria-hidden": "true", children: [
        /* @__PURE__ */ a("span", { class: "face off", children: /* @__PURE__ */ a("slot", { name: "off" }) }),
        /* @__PURE__ */ a("span", { class: "face on", children: /* @__PURE__ */ a("slot", { name: "on" }) })
      ] })
    ] }) });
  },
  {
    props: {
      kind: { type: u("stack", "beside"), reflect: !0 },
      effect: { type: String, reflect: !0 },
      hasGhost: { type: Boolean, reflect: !0 },
      isActive: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: p({ bubbles: !0, composed: !0 })
    },
    styles: b
  }
);
d("z-swap", m);
export {
  m as ZSwap
};
