// @ts-self-types="./z-textarea.d.ts"
import { c as P, a as j, e as k, f as b, k as m, o as V, j as R } from "../chunks/define-element-Cn3i3xWi.js";
import { i as I } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as T, u as E, d as G } from "../chunks/form-control-DBapV-w-.js";
import { s as H, d as L, a as N } from "../chunks/accessible-Db6mPmsR.js";
import { u as $, e as M } from "../chunks/field-link-O-QCzj4e.js";
import { u as U, a as W, r as w } from "../chunks/group-context-W2CmkHqc.js";
import { u as Z } from "../chunks/use-prop-BQfR5v1d.js";
import { u as J } from "../chunks/hooks-Bi6WwU8Q.js";
import { t as K } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { o as h } from "../chunks/prop-types-CXduLMJE.js";
const Q = P`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host {
		display: block;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.field {
		display: block;
		width: 100%;
		box-sizing: border-box;
		background: var(--z-textarea-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-textarea-border-color, var(--border-default));
		border-radius: var(--z-textarea-radius, var(--radius-md));
		color: var(--text-primary);
		font-family: inherit;
		line-height: var(--line-height-normal);
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
		--tone: var(--accent-primary);
	}

	/* sizes — same scale as z-input */
	.field.is-sm {
		padding: var(--z-textarea-padding, var(--space-2) var(--space-3));
		font-size: var(--font-size-sm);
	}
	.field.is-md {
		padding: var(--z-textarea-padding, var(--space-3) var(--space-3-5));
		font-size: var(--font-size-sm);
	}
	.field.is-lg {
		padding: var(--z-textarea-padding, var(--space-3-5) var(--space-4));
		font-size: var(--font-size-md);
	}

	:host([tone='secondary']) .field {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) .field {
		--tone: var(--accent-tertiary);
	}

	textarea {
		display: block;
		width: 100%;
		box-sizing: border-box;
		resize: vertical;
		appearance: none;
		background: transparent;
		border: none;
		outline: none;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		line-height: inherit;
		padding: 0;
		min-height: 1.6em;
	}

	textarea.is-auto-resize {
		resize: none;
		overflow: hidden;
	}

	textarea::placeholder {
		color: var(--text-secondary);
		user-select: none;
		-webkit-user-select: none;
	}

	.field.is-filled {
		background: var(--z-textarea-bg, var(--surface-subtle));
		border-color: var(--z-textarea-border-color, transparent);
	}

	.field.is-subtle {
		background: var(--z-textarea-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-textarea-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
	}

	.field.is-ghost {
		border-color: transparent;
		background: transparent;
	}

	.field:hover {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.field.is-filled:hover {
		background: var(--surface-strong);
		border-color: transparent;
	}

	.field.is-subtle:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		border-color: var(--border-default);
	}

	.field.is-focused {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
	}

	.field.is-filled.is-focused {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.field.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.field.is-ghost.is-focused,
	.field.is-ghost:active {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-invalid:not(.is-ghost) {
		border-color: var(--status-danger);
		--tone: var(--status-danger);
	}

	.field.is-ghost.is-invalid {
		--tone: var(--status-danger);
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}
`, g = (e) => {
  e.style.height = "auto", e.style.height = `${e.scrollHeight}px`;
}, X = (e) => e === "sm" || e === "xs" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", S = j(
  (e) => {
    const o = b(), [a, s] = Z("value"), O = b(a ?? ""), n = b(a ?? ""), [l, p] = J(!1), d = U(), c = W(e.size, d), { internals: i, isFormDisabled: D, isInvalid: F, isUserInvalid: u, validationMessage: A } = E({
      value: a ?? "",
      isDisabled: w(e.isDisabled, d),
      isReadOnly: e.isReadOnly,
      control: o,
      onReset: () => s(O.current),
      onRestore: (r) => {
        typeof r == "string" && s(r);
      }
    }), f = w(e.isDisabled, d, D), { accessibleName: C, descriptionText: y, errorText: x } = $({
      isRequired: e.isRequired,
      isDisabled: f,
      isReadOnly: e.isReadOnly,
      size: c,
      isInvalid: F,
      isUserInvalid: u,
      validationMessage: A
    });
    m(() => {
      const r = i == null ? void 0 : i.states;
      r && (l ? r.add("focused") : r.delete("focused"));
    }, [i, l]), m(() => {
      const r = o.current;
      r && (e.isAutoResize ? g(r) : r.style.removeProperty("height"));
    }, [a, e.isAutoResize, e.rows, c]), m(() => {
      const r = o.current;
      if (!r || !e.isAutoResize || typeof ResizeObserver > "u") return;
      let t = -1;
      const z = new ResizeObserver(([v]) => {
        !v || v.contentRect.width === t || (t = v.contentRect.width, g(r));
      });
      return z.observe(r), () => z.disconnect();
    }, [e.isAutoResize]);
    const B = ["field", X(c)].concat(e.kind && e.kind !== "outline" ? [`is-${e.kind}`] : []).concat(l ? ["is-focused"] : []).concat(u ? ["is-invalid"] : []).concat(f ? ["is-disabled"] : []).join(" "), q = e.isAutoResize ? "is-auto-resize" : "";
    return /* @__PURE__ */ V("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ R("div", { part: "base", class: B, children: /* @__PURE__ */ R(
        "textarea",
        {
          ref: o,
          part: "control",
          class: q,
          value: a ?? "",
          placeholder: e.placeholder,
          rows: e.rows || 3,
          disabled: f,
          readonly: e.isReadOnly ? !0 : void 0,
          required: e.isRequired,
          "aria-label": C,
          "aria-describedby": L(y, x),
          "aria-invalid": u ? "true" : void 0,
          onfocus: () => {
            n.current = a ?? "", p(!0);
          },
          onblur: (r) => {
            p(!1);
            const t = r.target.value;
            t !== n.current && (n.current = t, e.change({ value: t }));
          },
          onchange: (r) => r.stopPropagation(),
          oninput: (r) => {
            r.stopPropagation();
            const t = r.target.value;
            s(t), e.isAutoResize && g(r.target), e.input({ value: t });
          }
        }
      ) }),
      N(y, x)
    ] });
  },
  {
    props: {
      ...T,
      value: { type: String, reflect: !0 },
      placeholder: String,
      name: { type: String, reflect: !0 },
      rows: Number,
      kind: { type: h("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: h("sm", "md", "lg"), reflect: !0 },
      tone: { type: h("primary", "secondary", "tertiary"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isAutoResize: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: k({ bubbles: !0, composed: !0 }),
      change: k({ bubbles: !0, composed: !0 })
    },
    styles: [K, Q, I, H],
    form: !0
  }
);
M(S);
G("z-textarea", S);
export {
  S as ZTextarea
};
