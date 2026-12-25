import { c as Z, a as q, e as a, u as J, f as z, k as K, o as w, j as i } from "../chunks/define-element-Cn3i3xWi.js";
import { u as n } from "../chunks/use-prop-BQfR5v1d.js";
import { c as Q, u as W, d as X } from "../chunks/form-control-DBapV-w-.js";
import { s as Y, d as _, a as E } from "../chunks/accessible-Db6mPmsR.js";
import { u as ee, e as re } from "../chunks/field-link-O-QCzj4e.js";
import { u as oe, a as te, r as k } from "../chunks/group-context-W2CmkHqc.js";
import { i as ae } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as se } from "../chunks/locale-DQ_PhFLX.js";
import { o as P, l as d } from "../chunks/prop-types-CXduLMJE.js";
import { o as ie } from "../chunks/overlay-BLgwMxw8.js";
import { r as le, a as ce } from "../chunks/z-color-panel-p0q9B8FN.js";
import "./z-popover.js";
import "./z-color-swatch.js";
const ne = Z`
	:host {
		display: inline-flex;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	z-popover {
		--z-overlay-padding: var(--space-3);
		--z-overlay-max-width: none;
	}

	.color-picker-trigger {
		display: inline-flex;
		align-items: center;
		height: var(--control-height-md);
		max-width: 100%;
		padding-inline: var(--space-2-5) var(--space-3-5);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--z-color-picker-radius, var(--radius-md));
		background: var(--z-color-picker-bg, var(--control-surface));
		cursor: pointer;
		transition: border-color var(--motion-fast) var(--ease-enter);
	}

	.color-picker-trigger z-color-swatch {
		--z-color-swatch-size: var(--z-color-picker-swatch-size, 1.25rem);
	}

	.color-picker-trigger.is-xs {
		height: var(--control-height-xs);
		padding-inline: var(--space-1-5) var(--space-2);
		border-radius: var(--z-color-picker-radius, var(--radius-sm));
		font-size: var(--font-size-xs);
	}

	.color-picker-trigger.is-xs z-color-swatch {
		--z-color-swatch-size: var(--z-color-picker-swatch-size, 0.875rem);
	}

	.color-picker-trigger.is-sm {
		height: var(--control-height-sm);
		padding-inline: var(--space-2) var(--space-3);
		font-size: var(--font-size-sm);
	}

	.color-picker-trigger.is-sm z-color-swatch {
		--z-color-swatch-size: var(--z-color-picker-swatch-size, 1rem);
	}

	.color-picker-trigger.is-lg {
		height: var(--control-height-lg);
		padding-inline: var(--space-3) var(--space-4);
		font-size: var(--font-size-md);
	}

	.color-picker-trigger.is-lg z-color-swatch {
		--z-color-swatch-size: var(--z-color-picker-swatch-size, 1.5rem);
	}

	.color-picker-trigger:hover {
		border-color: var(--border-strong);
	}

	.color-picker-trigger.isOpen {
		border-color: var(--tone);
	}

	.color-picker-trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.color-picker-trigger:disabled {
		opacity: var(--control-disabled-opacity);
		cursor: not-allowed;
	}

	/* The value text is monospace, so a fixed width in characters
	   keeps the trigger still while the color moves. The widths are
	   the longest string each format can print, with alpha. */
	.color-picker-trigger z-color-swatch::part(value) {
		width: 28ch;
	}
	.color-picker-trigger[data-format='hex'] z-color-swatch::part(value) {
		width: 9ch;
	}
	.color-picker-trigger[data-format='rgb'] z-color-swatch::part(value),
	.color-picker-trigger[data-format='hsl'] z-color-swatch::part(value),
	.color-picker-trigger[data-format='hsb'] z-color-swatch::part(value),
	.color-picker-trigger[data-format='hwb'] z-color-swatch::part(value) {
		width: 24ch;
	}

	.color-picker-panel {
		width: var(--z-color-picker-panel-width, 16rem);
	}
`, x = q(
  (r) => {
    const C = se(), F = J(), [h, t] = n("value"), [O, B] = n("format"), [p, D] = n("isOpen"), H = z(h), g = z(), A = le(r.formats), l = ce(h, O, A), o = l.text, c = oe(), u = te(r.size, c), { isFormDisabled: L, isInvalid: R, isUserInvalid: m, validationMessage: S } = W({
      value: o,
      isDisabled: k(r.isDisabled, c),
      control: g,
      onReset: () => t(H.current),
      onRestore: (e) => {
        typeof e == "string" && e !== "" && t(e);
      }
    }), s = k(r.isDisabled, c, L), { accessibleName: f, descriptionText: v, errorText: b } = ee({
      isDisabled: s,
      isInvalid: R,
      isUserInvalid: m,
      validationMessage: S
    }), T = Array.isArray(r.presets) ? r.presets : r.swatches;
    K(() => {
      F.current.style.setProperty("--z-color-value", o);
    }, [o]);
    const j = (e) => {
      e instanceof CustomEvent && (e.stopPropagation(), t(e.detail.value), r.input(e.detail));
    }, I = (e) => {
      e.stopPropagation(), t(e.detail.value), r.change(e.detail);
    }, V = (e) => {
      e.stopPropagation(), B(e.detail.format), t(e.detail.value), r.formatchange(e.detail);
    }, $ = (e) => {
      e instanceof CustomEvent && (e.stopPropagation(), r.copy(e.detail));
    }, G = (e) => {
      e.stopPropagation(), D(e.detail.open), r.toggle(e.detail);
    }, M = f ? `${f}, ${o}` : void 0, N = ["color-picker-trigger", u !== "md" ? `is-${u}` : "", p ? "isOpen" : ""].filter(Boolean).join(" "), U = r.placement || "bottom-start";
    return /* @__PURE__ */ w("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ w(
        "z-popover",
        {
          part: "base",
          placement: U,
          offset: r.offset ?? 6,
          "aria-label": C("chooseColor"),
          isOpen: !!p,
          isDisabled: s,
          tone: r.tone,
          ontoggle: G,
          children: [
            /* @__PURE__ */ i("slot", { name: "trigger", slot: "trigger", children: /* @__PURE__ */ i(
              "button",
              {
                ref: g,
                type: "button",
                class: N,
                part: "trigger",
                "data-format": l.format,
                disabled: s,
                "aria-label": M,
                "aria-describedby": _(v, b),
                "aria-invalid": m ? "true" : void 0,
                children: /* @__PURE__ */ i("z-color-swatch", { value: o })
              }
            ) }),
            /* @__PURE__ */ i(
              "z-color-panel",
              {
                class: "color-picker-panel",
                part: "panel",
                value: o,
                format: l.format,
                formats: r.formats,
                swatches: T,
                tone: r.tone,
                hasAlpha: r.hasAlpha,
                hasEyedropper: r.hasEyedropper,
                isChannelsHidden: r.isChannelsHidden,
                isCopyHidden: r.isCopyHidden,
                isDisabled: s,
                oninput: j,
                onchange: I,
                onformatchange: V,
                oncopy: $
              }
            )
          ]
        }
      ),
      E(v, b)
    ] });
  },
  {
    props: {
      ...ie,
      ...Q,
      value: { type: String, reflect: !0 },
      format: { type: P("hex", "rgb", "hsl", "hsb", "hwb", "oklch", "oklab", "lch", "lab", "p3"), reflect: !0 },
      formats: { type: d() },
      swatches: { type: d() },
      presets: { type: d() },
      name: { type: String, reflect: !0 },
      hasAlpha: { type: Boolean, reflect: !0 },
      hasEyedropper: { type: Boolean, reflect: !0 },
      isChannelsHidden: { type: Boolean, reflect: !0 },
      isCopyHidden: { type: Boolean, reflect: !0 },
      isOpen: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      size: { type: P("xs", "sm", "md", "lg"), reflect: !0 },
      input: a({ bubbles: !0, composed: !0 }),
      change: a({ bubbles: !0, composed: !0 }),
      formatchange: a({ bubbles: !0, composed: !0 }),
      copy: a({ bubbles: !0, composed: !0 }),
      toggle: a({ bubbles: !0, composed: !0 })
    },
    styles: [ne, ae, Y],
    form: !0
  }
);
re(x);
X("z-color-picker", x);
export {
  x as ZColorPicker
};
