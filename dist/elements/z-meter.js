// @ts-self-types="./z-meter.d.ts"
import { c as E, a as H, j as i, o as f, d as P } from "../chunks/define-element-Cn3i3xWi.js";
import { i as V } from "../chunks/interaction-styles-DuizKgDH.js";
import { o as b } from "../chunks/prop-types-CXduLMJE.js";
const A = E`
	:host {
		display: block;
		width: 100%;
		--tone: var(--accent-primary);
	}

	:host([is-hidden]) {
		display: none;
	}

	.meter {
		--_meter-height: 0.5rem;
	}

	:host([size='sm']) .meter { --_meter-height: 0.3125rem; }
	:host([size='lg']) .meter { --_meter-height: 0.75rem; }

	.meter.is-primary { --tone: var(--accent-primary); }
	.meter.is-secondary { --tone: var(--accent-secondary); }
	.meter.is-tertiary { --tone: var(--accent-tertiary); }
	.meter.is-success { --tone: var(--status-success); }
	.meter.is-warning { --tone: var(--status-warning); }
	.meter.is-danger { --tone: var(--status-danger); }

	.header {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		margin-bottom: var(--space-2);
	}

	.header[hidden] {
		display: none;
	}

	.label {
		min-width: 0;
		color: var(--text-primary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-tight);
	}

	.value {
		margin-inline-start: auto;
		padding: var(--space-0-5) var(--space-2);
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
		color: color-mix(in oklab, var(--tone) 70%, var(--text-primary));
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		font-variant-numeric: tabular-nums;
		line-height: var(--line-height-snug);
		white-space: nowrap;
		transition:
			color var(--motion-base) var(--ease-enter),
			background-color var(--motion-base) var(--ease-enter);
	}

	.track {
		position: relative;
		display: flex;
		gap: var(--z-meter-gap, 3px);
		width: 100%;
		height: var(--z-meter-height, var(--_meter-height));
	}

	.cell {
		position: relative;
		flex: 1 1 0;
		overflow: hidden;
		border-radius: var(--z-meter-radius, var(--radius-full));
		background: var(--z-meter-track, color-mix(in oklch, var(--border-default) 70%, transparent));
	}

	.track.is-segmented .cell {
		border-radius: var(--z-meter-radius, var(--radius-xs));
	}

	.bar {
		position: absolute;
		inset-block: 0;
		inset-inline-start: 0;
		border-radius: inherit;
		background: var(--z-meter-fill, var(--tone));
		transition:
			width var(--motion-slow) var(--ease-enter),
			background-color var(--motion-base) var(--ease-enter);
	}
`, a = (e) => typeof e == "number" && Number.isFinite(e), s = (e, t, n) => Math.min(n, Math.max(t, e)), y = (e, t, n) => e < t ? 0 : e > n ? 2 : 1, O = ["success", "warning", "danger"], I = H(
  (e) => {
    const t = a(e.min) ? e.min : 0, n = a(e.max) ? e.max : 100, r = n > t ? n : t + 1, o = s(a(e.value) ? e.value : t, t, r), u = a(e.low), d = a(e.high), x = u || d, c = s(u ? e.low : t, t, r), h = s(d ? e.high : r, c, r), w = (t + r) / 2, p = s(a(e.optimum) ? e.optimum : w, t, r), k = y(o, c, h), z = y(p, c, h), S = Math.abs(k - z), N = x ? O[S] : "primary", _ = e.tone ?? N, C = (o - t) / (r - t), m = Math.max(1, Math.round(a(e.segments) ? e.segments : 1)), M = m > 1, B = Array.from({ length: m }, (l, g) => g), $ = (l) => `${s(C * m - l, 0, 1) * 100}%`, F = e.valuePrefix ?? "", R = e.valueSuffix ?? "", v = `${F}${o}${R}`, T = !!e.label || !!e.doesShowValue, j = `meter is-${_}`, D = M ? "track is-segmented" : "track";
    return /* @__PURE__ */ i(
      "host",
      {
        shadowDom: !0,
        role: "meter",
        "aria-label": e.label || void 0,
        "aria-valuemin": String(t),
        "aria-valuemax": String(r),
        "aria-valuenow": String(o),
        "aria-valuetext": v,
        children: /* @__PURE__ */ f("div", { class: j, part: "base", children: [
          /* @__PURE__ */ f("div", { class: "header", part: "header", hidden: !T, "aria-hidden": "true", children: [
            e.label && /* @__PURE__ */ i("span", { class: "label", part: "label", children: e.label }),
            e.doesShowValue && /* @__PURE__ */ i("span", { class: "value", children: v })
          ] }),
          /* @__PURE__ */ i("div", { class: D, part: "track", children: B.map((l) => /* @__PURE__ */ i("span", { class: "cell", part: "cell", children: /* @__PURE__ */ i("span", { class: "bar", part: "bar", style: { width: $(l) } }) })) })
        ] })
      }
    );
  },
  {
    props: {
      value: { type: Number, reflect: !0 },
      min: { type: Number, reflect: !0 },
      max: { type: Number, reflect: !0 },
      low: { type: Number, reflect: !0 },
      high: { type: Number, reflect: !0 },
      optimum: { type: Number, reflect: !0 },
      segments: { type: Number, reflect: !0 },
      label: String,
      valuePrefix: String,
      valueSuffix: String,
      size: { type: b("sm", "md", "lg"), reflect: !0 },
      tone: { type: b("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      doesShowValue: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [A, V]
  }
);
P("z-meter", I);
export {
  I as ZMeter
};
