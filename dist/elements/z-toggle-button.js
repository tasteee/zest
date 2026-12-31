import { c as h, a as f, e as m, u as p, j as o, d as y } from "../chunks/define-element-Cn3i3xWi.js";
import { i as z } from "../chunks/interaction-styles-DuizKgDH.js";
import { u as x } from "../chunks/accessible-Db6mPmsR.js";
import { u as w, r as k } from "../chunks/group-context-W2CmkHqc.js";
import { u as C } from "../chunks/use-prop-BQfR5v1d.js";
import { o as r } from "../chunks/prop-types-CXduLMJE.js";
const P = h`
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
		font-family: inherit;
		font-weight: var(--font-weight-medium);
		white-space: nowrap;
		cursor: pointer;
		line-height: var(--line-height-none);
		box-sizing: border-box;
		background: var(--z-toggle-button-bg, transparent);
		border: var(--control-border-width) solid var(--z-toggle-button-border, var(--toggle-border, transparent));
		color: var(--z-toggle-button-color, var(--tone-text, var(--text-primary)));
		border-radius: var(--z-toggle-button-radius, var(--z-button-group-control-radius, var(--radius-md)));
		height: var(--toggle-height, var(--control-height-md));
		padding-inline: var(--z-toggle-button-padding-inline, var(--toggle-padding-inline, var(--space-4)));
		min-width: var(--toggle-height, var(--control-height-md));
		font-size: var(--toggle-font-size, var(--font-size-sm));
		transition:
			opacity var(--motion-instant) var(--ease-enter),
			border-color var(--motion-instant) var(--ease-enter),
			background-color var(--motion-instant) var(--ease-enter),
			color var(--motion-instant) var(--ease-enter);
	}

	button:hover {
		background: var(--z-toggle-button-hover-bg, color-mix(in oklch, var(--tone) 10%, transparent));
		border-color: var(--z-toggle-button-hover-border, var(--z-toggle-button-border, var(--toggle-border, transparent)));
	}

	button[data-state='on'] {
		background: var(--z-toggle-button-on-bg, var(--tone));
		border-color: var(--z-toggle-button-on-border, transparent);
		color: var(--z-toggle-button-on-color, var(--tone-on-foreground, var(--on-accent)));
	}

	button:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	button:disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	/* sizes: each sets the dimension vars the base button consumes, so is-icon
	   (width: var(--toggle-height)) tracks whichever size is active. */

	button.is-xs {
		--toggle-height: var(--control-height-xs);
		--toggle-padding-inline: var(--space-2-5);
		--toggle-font-size: var(--font-size-xs);
		--toggle-icon-size: 0.75rem;
	}

	button.is-sm {
		--toggle-height: var(--control-height-sm);
		--toggle-padding-inline: var(--space-3);
		--toggle-font-size: var(--font-size-sm);
		--toggle-icon-size: var(--control-icon-size-sm, 0.875rem);
	}

	button.is-md {
		--toggle-height: var(--control-height-md);
		--toggle-padding-inline: var(--space-4);
		--toggle-font-size: var(--font-size-sm);
		--toggle-icon-size: 1rem;
	}

	button.is-lg {
		--toggle-height: var(--control-height-lg);
		--toggle-padding-inline: var(--space-5);
		--toggle-font-size: var(--font-size-md);
		--toggle-icon-size: 1.125rem;
	}

	button.is-icon {
		padding-inline: 0;
		width: var(--toggle-height, var(--control-height-md));
	}

	/* tones: each one sets --tone, the single accent every kind paints
	   with, plus the resting text color (--tone-text) and the foreground used
	   when pressed (--tone-on-foreground). Mirrors z-button's tone model. */

	button.is-neutral {
		--tone: var(--text-primary);
		--tone-text: var(--text-primary);
		--tone-on-foreground: var(--on-neutral, var(--on-accent));
	}

	button.is-primary {
		--tone: var(--accent-primary);
		--tone-text: var(--accent-primary);
		--tone-on-foreground: var(--on-accent);
	}

	button.is-secondary {
		--tone: var(--accent-secondary);
		--tone-text: var(--accent-secondary);
		--tone-on-foreground: var(--on-accent);
	}

	button.is-tertiary {
		--tone: var(--accent-tertiary);
		--tone-text: var(--accent-tertiary);
		--tone-on-foreground: var(--on-accent);
	}

	/* --on-accent is tuned for the primary fill; the other accents derive
	   their own label colour, as z-button does. */
	button.is-secondary {
		--tone-on-foreground: var(--on-secondary, oklch(from var(--tone) var(--on-tone-lightness) calc(c * var(--on-tone-chroma)) h));
	}

	button.is-tertiary {
		--tone-on-foreground: oklch(from var(--tone) var(--on-tone-lightness) calc(c * var(--on-tone-chroma)) h);
	}

	button.is-success { --tone: var(--status-success); --tone-text: var(--status-success); }
	button.is-warning { --tone: var(--status-warning); --tone-text: var(--status-warning); }
	button.is-danger { --tone: var(--status-danger); --tone-text: var(--status-danger); }

	.label {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		transform: translateY(calc(var(--space-1) / 4));
	}

	/* kinds: paint using --tone */

	button.is-ghost {
		--toggle-border: transparent;
	}

	/* off: tone-colored text + a dimmed tone border (border and text agree).
	   on: solid tone fill (inherits the base on-state) with a solid tone border. */
	button.is-outline {
		--toggle-border: color-mix(in oklch, var(--tone) 50%, transparent);
	}

	button.is-outline[data-state='on'] {
		border-color: var(--z-toggle-button-on-border, var(--tone));
	}

	::slotted(svg) {
		width: var(--toggle-icon-size, 1rem);
		height: var(--toggle-icon-size, 1rem);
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
`, B = (e) => e.size === "xs" ? "is-xs" : e.size === "sm" ? "is-sm" : e.size === "lg" ? "is-lg" : "is-md", D = (e) => e.kind === "ghost" ? "is-ghost" : "is-outline", j = (e) => e.tone === "primary" ? "is-primary" : e.tone === "secondary" ? "is-secondary" : e.tone === "tertiary" ? "is-tertiary" : e.tone === "success" ? "is-success" : e.tone === "warning" ? "is-warning" : e.tone === "danger" ? "is-danger" : "is-neutral", I = f(
  (e) => {
    const i = p(), [n, l] = C("isPressed"), c = w(), s = k(e.isDisabled, c), g = x(), d = D(e), u = j(e), v = B(e), b = [d, u, v].concat(e.isIcon ? ["is-icon"] : []).join(" "), a = () => {
      if (s) return;
      const t = !n;
      l(t), e.press({ pressed: t });
    };
    return /* @__PURE__ */ o(
      "host",
      {
        shadowDom: !0,
        onclick: (t) => {
          t.composedPath()[0] === i.current && a();
        },
        children: /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            class: b,
            part: "base control",
            "data-state": n ? "on" : "off",
            "aria-pressed": n ? "true" : "false",
            "aria-label": g,
            disabled: s,
            onclick: a,
            children: /* @__PURE__ */ o("span", { class: "label", part: "label", children: /* @__PURE__ */ o("slot", {}) })
          }
        )
      }
    );
  },
  {
    props: {
      size: { type: r("xs", "sm", "md", "lg"), reflect: !0 },
      kind: { type: r("solid", "outline", "ghost", "soft", "plain"), reflect: !0 },
      tone: { type: r("neutral", "primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      isIcon: { type: Boolean, reflect: !0 },
      isPressed: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      press: m({ bubbles: !0, composed: !0 })
    },
    styles: [P, z]
  }
);
y("z-toggle-button", I);
export {
  I as ZToggleButton
};
