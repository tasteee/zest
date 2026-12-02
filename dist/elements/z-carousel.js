// @ts-self-types="./z-carousel.d.ts"
import { c as g, a as y, e as x, f as w, k, j as r, o as f, F as L, d as j } from "../chunks/define-element-Cn3i3xWi.js";
import { u as v } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as z } from "../chunks/prop-types-CXduLMJE.js";
import { u as S } from "../chunks/locale-DQ_PhFLX.js";
const B = g`
	:host {
		display: block;
		position: relative;
		width: 100%;
		min-width: 0;
		--tone: var(--accent-primary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		position: relative;
		width: 100%;
		min-width: 0;
	}

	.viewport {
		overflow: hidden;
		border-radius: var(--z-carousel-radius, var(--radius-lg));
		width: 100%;
		min-width: 0;
	}

	.track {
		display: flex;
		gap: var(--z-carousel-gap, 0px);
		width: 100%;
		min-width: 0;
		transition: transform var(--motion-slow) var(--ease-enter);
	}

	::slotted(*) {
		flex: 0 0 100%;
		width: 100%;
		max-width: 100%;
		min-width: 0;
		box-sizing: border-box;
	}

	.btn {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 2;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--surface-page) 70%, transparent);
		backdrop-filter: blur(8px);
		border: var(--control-border-width) solid var(--border-default);
		color: var(--text-primary);
		cursor: pointer;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter),
			opacity var(--motion-fast) var(--ease-enter);
	}

	.btn:hover {
		border-color: var(--tone);
	}

	.btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.btn:disabled {
		opacity: 0.35;
		cursor: default;
		pointer-events: none;
	}

	.btn.prev {
		left: 0.75rem;
	}
	.btn.next {
		right: 0.75rem;
	}

	.btn svg {
		width: 1.125rem;
		height: 1.125rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.dots {
		display: flex;
		justify-content: center;
		gap: var(--space-2);
		margin-top: var(--space-4);
	}

	.dot {
		width: 0.5rem;
		height: 0.5rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-full);
		background: var(--border-default);
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			width var(--motion-fast) var(--ease-enter);
	}

	.dot:hover {
		background: var(--border-strong);
	}

	.dot.is-active {
		background: var(--tone);
		width: 1.25rem;
	}

	.dot:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
`, E = y(
  (o) => {
    const i = S(), [p, c] = v(0), [t, b] = v(0), s = w(!1), n = t > 0 ? Math.min(p, t - 1) : 0, l = (a) => {
      if (t === 0) return;
      let e = a;
      o.doesLoop ? e = (a + t) % t : e = Math.max(0, Math.min(a, t - 1)), c(e), o.change({ index: e });
    }, d = typeof o.autoplay == "number" ? o.autoplay : 0;
    k(() => {
      if (d <= 0 || t <= 1) return;
      const a = setInterval(() => {
        s.current || c((e) => {
          const u = o.doesLoop ? (e + 1) % t : e + 1 >= t ? 0 : e + 1;
          return o.change({ index: u }), u;
        });
      }, d);
      return () => clearInterval(a);
    }, [d, t, o.doesLoop]);
    const h = !o.doesLoop && n === 0, m = !o.doesLoop && n >= t - 1;
    return /* @__PURE__ */ r(
      "host",
      {
        shadowDom: !0,
        onpointerenter: () => s.current = !0,
        onpointerleave: () => s.current = !1,
        onfocusin: () => s.current = !0,
        onfocusout: () => s.current = !1,
        children: /* @__PURE__ */ f("div", { class: "base", part: "base", children: [
          /* @__PURE__ */ r("div", { class: "viewport", part: "viewport", children: /* @__PURE__ */ r("div", { class: "track", style: { transform: `translateX(calc(-${n} * (100% + var(--z-carousel-gap, 0px))))` }, children: /* @__PURE__ */ r("slot", { onslotchange: (a) => b(a.target.assignedElements().length) }) }) }),
          t > 1 && /* @__PURE__ */ f(L, { children: [
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                class: "btn prev",
                part: "control",
                "aria-label": i("previousSlide"),
                disabled: h,
                onclick: () => l(n - 1),
                children: /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ r("polyline", { points: "15 18 9 12 15 6" }) })
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                class: "btn next",
                part: "control",
                "aria-label": i("nextSlide"),
                disabled: m,
                onclick: () => l(n + 1),
                children: /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ r("polyline", { points: "9 18 15 12 9 6" }) })
              }
            ),
            /* @__PURE__ */ r("div", { class: "dots", children: Array.from({ length: t }).map((a, e) => /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                class: e === n ? "dot is-active" : "dot",
                part: "dot",
                "aria-label": i("goToSlide", { index: e + 1 }),
                "aria-current": e === n ? "true" : "false",
                onclick: () => l(e)
              },
              e
            )) })
          ] })
        ] })
      }
    );
  },
  {
    props: {
      autoplay: { type: Number },
      doesLoop: { type: Boolean, reflect: !0 },
      tone: { type: z("primary", "secondary", "tertiary"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: x({ bubbles: !0, composed: !0 })
    },
    styles: B
  }
);
j("z-carousel", E);
export {
  E as ZCarousel
};
