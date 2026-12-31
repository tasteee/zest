import { c as p, a as m, e as z, u as f, f as y, k as x, j as g, d as k } from "../chunks/define-element-Cn3i3xWi.js";
import { u as w, r as B, d as l } from "../chunks/group-context-W2CmkHqc.js";
import { T as j, h as C } from "../chunks/group-channels-Dlk-rcxR.js";
import { t as D, r as G } from "../chunks/toggle-schema-Bfv9wC6t.js";
const I = p`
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
		background: var(--z-toggle-button-bg, var(--toggle-bg, transparent));
		border: var(--control-border-width) solid var(--z-toggle-button-border, var(--toggle-border, transparent));
		color: var(--z-toggle-button-color, var(--toggle-color, var(--text-primary)));
		height: var(--z-toggle-button-height, var(--control-height-md));
		padding-inline: var(--z-toggle-button-padding-inline, var(--toggle-padding-inline, 1rem));
		min-width: var(--z-toggle-button-min-width, 2.5rem);
		font-size: var(--z-toggle-button-font-size, 0.875rem);
		transition:
			opacity var(--motion-instant) var(--ease-enter),
			border-color var(--motion-instant) var(--ease-enter),
			background-color var(--motion-instant) var(--ease-enter),
			color var(--motion-instant) var(--ease-enter);
	}

	button:hover {
		background: var(--z-toggle-button-hover-bg, var(--toggle-hover-bg, color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 8%, transparent)));
		border-color: var(--z-toggle-button-hover-border, var(--z-toggle-button-border, var(--toggle-border, transparent)));
	}

	button[data-state='on'] {
		background: var(--z-toggle-button-on-bg, var(--toggle-on-bg, var(--z-toggle-button-accent, var(--accent-primary))));
		color: var(--z-toggle-button-on-color, var(--toggle-on-color, var(--z-toggle-button-accent-foreground, var(--on-accent))));
		border-color: var(--z-toggle-button-on-border, var(--toggle-on-border, transparent));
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
		--toggle-padding-inline: 0.625rem;
		--z-toggle-button-min-width: var(--control-height-xs);
		--z-toggle-button-font-size: var(--font-size-xs);
		--z-toggle-button-icon-size: 0.75rem;
	}

	button.is-sm {
		--z-toggle-button-height: var(--control-height-sm);
		--toggle-padding-inline: 0.75rem;
		--z-toggle-button-min-width: var(--control-height-sm);
		--z-toggle-button-font-size: var(--font-size-sm);
		--z-toggle-button-icon-size: 0.875rem;
	}

	button.is-lg {
		--z-toggle-button-height: var(--control-height-lg);
		--toggle-padding-inline: 1.25rem;
		--z-toggle-button-min-width: var(--control-height-lg);
		--z-toggle-button-font-size: var(--font-size-md);
		--z-toggle-button-icon-size: 1.125rem;
	}

	button.is-icon {
		padding-inline: 0;
		width: var(--z-toggle-button-height, var(--control-height-md));
	}

	button.is-secondary {
		--toggle-color: var(--accent-secondary);
		--z-toggle-button-accent: var(--accent-secondary);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-tertiary {
		--toggle-color: var(--accent-tertiary);
		--z-toggle-button-accent: var(--accent-tertiary);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-primary {
		--toggle-color: var(--text-primary);
		--z-toggle-button-accent: var(--accent-primary);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-success {
		--toggle-color: var(--status-success);
		--z-toggle-button-accent: var(--status-success);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-warning {
		--toggle-color: var(--status-warning);
		--z-toggle-button-accent: var(--status-warning);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-danger {
		--toggle-color: var(--status-danger);
		--z-toggle-button-accent: var(--status-danger);
		--z-toggle-button-accent-foreground: var(--on-accent);
	}

	button.is-ghost {
		--toggle-border: transparent;
		--toggle-hover-bg: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 10%, transparent);
		--toggle-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--toggle-on-color: var(--z-toggle-button-accent-foreground, var(--on-neutral, var(--on-accent)));
		--toggle-on-border: transparent;
	}

	/* off: tone-colored text (--toggle-color) + a dimmed tone border so the two
	   agree. on: solid tone fill with dark on-foreground text and a solid border. */
	button.is-outline {
		--toggle-border: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 50%, transparent);
		--toggle-hover-bg: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 10%, transparent);
		--toggle-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--toggle-on-color: var(--z-toggle-button-accent-foreground, var(--on-neutral, var(--on-accent)));
		--toggle-on-border: var(--z-toggle-button-accent, var(--text-primary));
	}

	/* solid: the resting state carries its own fill so the segment reads as
	   an object even before it is pressed. on keeps the same accent fill as
	   every other kind, just without a border change to announce it. */
	button.is-solid {
		--toggle-border: transparent;
		--toggle-bg: color-mix(in oklab, var(--z-toggle-button-accent, var(--text-primary)) 12%, var(--z-toggle-button-surface, transparent));
		--toggle-hover-bg: color-mix(in oklab, var(--z-toggle-button-accent, var(--text-primary)) 20%, var(--z-toggle-button-surface, transparent));
		--toggle-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--toggle-on-color: var(--z-toggle-button-accent-foreground, var(--on-neutral, var(--on-accent)));
		--toggle-on-border: transparent;
	}

	button.is-soft {
		--toggle-border: transparent;
		--toggle-bg: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 15%, transparent);
		--toggle-color: var(--z-toggle-button-accent, var(--text-primary));
		--toggle-hover-bg: color-mix(in oklch, var(--z-toggle-button-accent, var(--text-primary)) 24%, transparent);
		--toggle-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--toggle-on-color: var(--z-toggle-button-accent-foreground, var(--on-neutral, var(--on-accent)));
		--toggle-on-border: transparent;
	}

	/* plain: text only at rest, an underline is the only affordance until it
	   is pressed. Matches z-button's plain treatment. */
	button.is-plain {
		--toggle-border: transparent;
		--toggle-hover-bg: transparent;
		--toggle-on-bg: var(--z-toggle-button-accent, var(--text-primary));
		--toggle-on-color: var(--z-toggle-button-accent-foreground, var(--on-neutral, var(--on-accent)));
		--toggle-on-border: transparent;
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
`, v = Symbol.for("zest/toggle-group-item/pressed"), d = m(
  (t) => {
    const r = f(), n = y(null), o = w(), i = j.useConsumer(), s = B(t.isDisabled, o), c = t.value ?? r.current.getAttribute("value") ?? "", e = !!(i.inGroup && c && C(i.valuesKey, c));
    r.current[v] = e, x(() => {
      var b;
      const u = r.current;
      if (!n.current && typeof u.attachInternals == "function")
        try {
          n.current = u.attachInternals();
        } catch {
        }
      const a = (b = n.current) == null ? void 0 : b.states;
      a && (e ? a.add("pressed") : a.delete("pressed"));
    }, [e]);
    const h = G({
      tone: l(t.tone, o.tone, void 0),
      size: l(t.size, o.size, void 0),
      kind: l(t.kind, o.kind, void 0),
      isIcon: t.isIcon
    });
    return /* @__PURE__ */ g("host", { shadowDom: { delegatesFocus: !0 }, children: /* @__PURE__ */ g(
      "button",
      {
        type: "button",
        class: h,
        part: "base control",
        "data-state": e ? "on" : "off",
        "aria-pressed": e ? "true" : "false",
        disabled: s,
        onclick: () => {
          s || t.press({ pressed: !e, value: t.value });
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
      press: z({ bubbles: !0, composed: !0 })
    },
    styles: I
  }
);
Object.defineProperty(d.prototype, "isPressed", {
  get() {
    return !!this[v];
  },
  configurable: !0
});
k("z-toggle-button-group-item", d);
export {
  d as ZToggleButtonGroupItem
};
