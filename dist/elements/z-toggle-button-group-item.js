// @ts-self-types="./z-toggle-button-group-item.d.ts"
import { c as h, a as p, e as m, u as f, f as y, k as x, j as g, d as k } from "../chunks/define-element-Cn3i3xWi.js";
import { u as w, r as B, d as i } from "../chunks/group-context-W2CmkHqc.js";
import { T as j, h as C } from "../chunks/group-channels-Dlk-rcxR.js";
import { t as D, r as G } from "../chunks/toggle-schema-Bfv9wC6t.js";
const I = h`
	:host {
		display: inline-flex;
		user-select: none;
		-webkit-user-select: none;
	}

	:host([is-hidden]) {
		display: none;
	}

	button {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		width: 100%;
		font-family: inherit;
		font-weight: var(--font-weight-medium);
		white-space: nowrap;
		border-radius: var(--z-toggle-button-radius, var(--radius-md));
		cursor: pointer;
		line-height: var(--line-height-none);
		box-sizing: border-box;
		background: var(--z-toggle-button-bg, transparent);
		border: var(--control-border-width) solid var(--z-toggle-button-border, transparent);
		color: var(--z-toggle-button-color, var(--text-primary));
		height: var(--z-toggle-button-height, var(--control-height-md));
		padding-inline: var(--z-toggle-button-padding-inline, 1rem);
		min-width: var(--z-toggle-button-min-width, 2.5rem);
		font-size: var(--z-toggle-button-font-size, 0.875rem);
		transition:
			opacity var(--motion-instant) var(--ease-enter),
			border-color var(--motion-instant) var(--ease-enter),
			background-color var(--motion-instant) var(--ease-enter),
			color var(--motion-instant) var(--ease-enter);
	}

	button:hover {
		background: var(--z-toggle-button-hover-bg, color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 8%, transparent));
		border-color: var(--z-toggle-button-hover-border, var(--z-toggle-button-border, transparent));
	}

	button[data-state='on'] {
		background: var(--z-toggle-button-on-bg, var(--z-toggle-button-accent, var(--accent-primary)));
		color: var(--z-toggle-button-on-color, var(--z-toggle-button-accent-foreground, var(--on-accent)));
		border-color: var(--z-toggle-button-on-border, transparent);
	}

	button:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	button:disabled {
		opacity: 0.5;
		pointer-events: none;
	}

	button.is-xs {
		--z-toggle-button-height: var(--control-height-xs);
		--z-toggle-button-padding-inline: 0.625rem;
		--z-toggle-button-min-width: var(--control-height-xs);
		--z-toggle-button-font-size: var(--font-size-xs);
		--z-toggle-button-icon-size: 0.75rem;
	}

	button.is-sm {
		--z-toggle-button-height: var(--control-height-sm);
		--z-toggle-button-padding-inline: 0.75rem;
		--z-toggle-button-min-width: var(--control-height-sm);
		--z-toggle-button-font-size: var(--font-size-sm);
		--z-toggle-button-icon-size: 0.875rem;
	}

	button.is-lg {
		--z-toggle-button-height: var(--control-height-lg);
		--z-toggle-button-padding-inline: 1.25rem;
		--z-toggle-button-min-width: var(--control-height-lg);
		--z-toggle-button-font-size: var(--font-size-md);
		--z-toggle-button-icon-size: 1.125rem;
	}

	button.is-icon {
		padding-inline: 0;
		width: var(--z-toggle-button-height, var(--control-height-md));
	}

	button.is-secondary {
		--z-toggle-button-color: var(--accent-secondary);
		--z-toggle-button-accent: var(--accent-secondary);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-tertiary {
		--z-toggle-button-color: var(--accent-tertiary);
		--z-toggle-button-accent: var(--accent-tertiary);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-primary {
		--z-toggle-button-color: var(--text-primary);
		--z-toggle-button-accent: var(--accent-primary);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-success {
		--z-toggle-button-color: var(--status-success);
		--z-toggle-button-accent: var(--status-success);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-warning {
		--z-toggle-button-color: var(--status-warning);
		--z-toggle-button-accent: var(--status-warning);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-danger {
		--z-toggle-button-color: var(--status-danger);
		--z-toggle-button-accent: var(--status-danger);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-ghost {
		--z-toggle-button-border: transparent;
		--z-toggle-button-hover-bg: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 10%, transparent);
		--z-toggle-button-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--z-toggle-button-on-color: var(--z-toggle-button-accent-foreground, var(--on-accent));
		--z-toggle-button-on-border: transparent;
	}

	/* off: tone-colored text (--z-toggle-button-color) + a dimmed tone border so the two
	   agree. on: solid tone fill with dark on-foreground text and a solid border. */
	button.is-outline {
		--z-toggle-button-border: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 50%, transparent);
		--z-toggle-button-hover-bg: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 10%, transparent);
		--z-toggle-button-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--z-toggle-button-on-color: var(--z-toggle-button-accent-foreground, var(--on-accent));
		--z-toggle-button-on-border: var(--z-toggle-button-accent, var(--text-primary));
	}

	/* solid: the resting state carries its own fill so the segment reads as
	   an object even before it is pressed. on keeps the same accent fill as
	   every other kind, just without a border change to announce it. */
	button.is-solid {
		--z-toggle-button-border: transparent;
		--z-toggle-button-bg: color-mix(in oklab, var(--z-toggle-button-accent, var(--text-primary)) 12%, var(--z-toggle-button-surface, transparent));
		--z-toggle-button-hover-bg: color-mix(in oklab, var(--z-toggle-button-accent, var(--text-primary)) 20%, var(--z-toggle-button-surface, transparent));
		--z-toggle-button-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--z-toggle-button-on-color: var(--z-toggle-button-accent-foreground, var(--on-accent));
		--z-toggle-button-on-border: transparent;
	}

	button.is-soft {
		--z-toggle-button-border: transparent;
		--z-toggle-button-bg: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 15%, transparent);
		color: var(--z-toggle-button-accent, var(--text-primary));
		--z-toggle-button-hover-bg: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 24%, transparent);
		--z-toggle-button-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--z-toggle-button-on-color: var(--z-toggle-button-accent-foreground, var(--on-accent));
		--z-toggle-button-on-border: transparent;
	}

	/* plain: text only at rest, an underline is the only affordance until it
	   is pressed. Matches z-button's plain treatment. */
	button.is-plain {
		--z-toggle-button-border: transparent;
		--z-toggle-button-hover-bg: transparent;
		--z-toggle-button-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--z-toggle-button-on-color: var(--z-toggle-button-accent-foreground, var(--on-accent));
		--z-toggle-button-on-border: transparent;
	}

	button.is-plain:hover {
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}

	::slotted(svg) {
		width: var(--z-toggle-button-icon-size, 1rem);
		height: var(--z-toggle-button-icon-size, 1rem);
		flex-shrink: 0;
		pointer-events: none;
	}

	@media (pointer: coarse) {
		button.is-xs::after,
		button.is-sm::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
`, d = Symbol.for("zest/toggle-group-item/pressed"), v = p(
  (t) => {
    const n = f(), r = y(null), e = w(), s = j.useConsumer(), l = B(t.isDisabled, e), c = t.value ?? n.current.getAttribute("value") ?? "", o = !!(s.inGroup && c && C(s.valuesKey, c));
    n.current[d] = o, x(() => {
      var b;
      const u = n.current;
      if (!r.current && typeof u.attachInternals == "function")
        try {
          r.current = u.attachInternals();
        } catch {
        }
      const a = (b = r.current) == null ? void 0 : b.states;
      a && (o ? a.add("pressed") : a.delete("pressed"));
    }, [o]);
    const z = G({
      tone: i(t.tone, e.tone, void 0),
      size: i(t.size, e.size, void 0),
      kind: i(t.kind, e.kind, void 0),
      isIcon: t.isIcon
    });
    return /* @__PURE__ */ g("host", { shadowDom: { delegatesFocus: !0 }, children: /* @__PURE__ */ g(
      "button",
      {
        type: "button",
        class: z,
        part: "base control",
        "data-state": o ? "on" : "off",
        "aria-pressed": o ? "true" : "false",
        disabled: l,
        onclick: () => {
          l || t.press({ pressed: !o, value: t.value });
        },
        children: /* @__PURE__ */ g("slot", {})
      }
    ) });
  },
  {
    props: {
      ...D,
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      value: String,
      press: m({ bubbles: !0, composed: !0 })
    },
    styles: I
  }
);
Object.defineProperty(v.prototype, "isPressed", {
  get() {
    return !!this[d];
  },
  configurable: !0
});
k("z-toggle-button-group-item", v);
export {
  v as ZToggleButtonGroupItem
};
