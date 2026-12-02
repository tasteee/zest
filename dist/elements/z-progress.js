// @ts-self-types="./z-progress.d.ts"
import { c, a as m, j as t, d as u } from "../chunks/define-element-Cn3i3xWi.js";
import { i as d } from "../chunks/interaction-styles-DuizKgDH.js";
import { o as i } from "../chunks/prop-types-CXduLMJE.js";
const h = c`
  :host {
    display: block;
    width: 100%;
    --tone: var(--accent-primary);
  }

  :host([tone="tertiary"]) {
    --tone: var(--accent-tertiary);
  }

  :host([tone="success"]) {
    --tone: var(--status-success);
  }
  :host([tone="danger"]) {
    --tone: var(--status-danger);
  }

  :host([is-hidden]) {
    display: none;
  }

  .track {
    position: relative;
    width: 100%;
    height: var(--z-progress-height, var(--bar-height, 0.5rem));
    background: var(--z-progress-track, color-mix(in oklch, var(--border-default) 70%, transparent));
    border-radius: var(--z-progress-radius, var(--radius-full));
    overflow: hidden;
  }

  :host([size="sm"]) .track {
    --bar-height: 0.3125rem;
  }
  :host([size="lg"]) .track {
    --bar-height: 0.75rem;
  }

	.bar {
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		border-radius: var(--z-progress-radius, var(--radius-full));
		background: var(--z-progress-fill, var(--tone));
		transition: width var(--motion-slow) var(--ease-enter);
	}

  .track.is-indeterminate .bar {
    width: 35% !important;
    animation: z-progress-sweep 1.2s ease-in-out infinite;
  }

  @keyframes z-progress-sweep {
    0% {
      left: -35%;
    }
    100% {
      left: 100%;
    }
  }
`, v = m(
  (e) => {
    const o = typeof e.max == "number" && Number.isFinite(e.max) && e.max > 0, a = typeof e.value == "number" && Number.isFinite(e.value), n = a ? e.value : 0, r = o ? e.max : 100, s = a ? Math.max(0, Math.min(n, r)) : 0, l = r > 0 ? s / r * 100 : 0;
    return /* @__PURE__ */ t(
      "host",
      {
        shadowDom: !0,
        role: "progressbar",
        "aria-valuemin": "0",
        "aria-valuemax": String(r),
        "aria-valuenow": e.isIndeterminate ? void 0 : String(s),
        children: /* @__PURE__ */ t("div", { class: e.isIndeterminate ? "track is-indeterminate" : "track", part: "base track", children: /* @__PURE__ */ t("div", { class: "bar", part: "bar", style: { width: String(l) + "%" } }) })
      }
    );
  },
  {
    props: {
      value: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      tone: { type: i("primary", "tertiary", "success", "danger"), reflect: !0 },
      size: { type: i("sm", "md", "lg"), reflect: !0 },
      isIndeterminate: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [h, d]
  }
);
u("z-progress", v);
export {
  v as ZProgress
};
