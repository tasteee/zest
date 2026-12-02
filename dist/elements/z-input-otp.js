// @ts-self-types="./z-input-otp.d.ts"
import { c as M, a as G, e as C, u as K, f as D, o as U, j as w } from "../chunks/define-element-Cn3i3xWi.js";
import { c as W, u as Z, d as _ } from "../chunks/form-control-DBapV-w-.js";
import { s as J, d as Q, a as X } from "../chunks/accessible-Db6mPmsR.js";
import { u as Y, e as $ } from "../chunks/field-link-O-QCzj4e.js";
import { u as ee, a as te, r as R } from "../chunks/group-context-W2CmkHqc.js";
import { u as re } from "../chunks/locale-DQ_PhFLX.js";
import { u as oe } from "../chunks/use-prop-BQfR5v1d.js";
import { o as x } from "../chunks/prop-types-CXduLMJE.js";
const se = M`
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

	.cells {
		display: inline-flex;
		gap: var(--z-input-otp-gap, var(--space-2));
	}

	.cell {
		--otp-size: var(--z-input-otp-size, 2.75rem);
		width: var(--otp-size);
		height: calc(var(--otp-size) + var(--space-2));
		text-align: center;
		background: var(--z-input-otp-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-input-otp-border-color, var(--border-default));
		border-radius: var(--z-input-otp-radius, var(--radius-md));
		color: var(--text-primary);
		font-family: var(--font-mono);
		font-size: var(--font-size-2xl);
		font-weight: var(--font-weight-semibold);
		caret-color: var(--tone);
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
		appearance: none;
		outline: none;
		box-sizing: border-box;
	}

	.cell.is-sm {
		--otp-size: var(--z-input-otp-size, 2.25rem);
		font-size: var(--font-size-xl);
	}
	.cell.is-lg {
		--otp-size: var(--z-input-otp-size, 3.25rem);
		font-size: var(--font-size-3xl);
	}

	.cell:hover {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.cell.is-filled {
		color: var(--tone);
		/* oklab: mix --tone against the hue-carrying --border-default without hue drift (Rule 24). */
		border-color: color-mix(in oklab, var(--tone) 45%, var(--border-default));
	}

	.cell:focus {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 6%, transparent);
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.cell.is-invalid {
		border-color: var(--status-danger);
		color: var(--status-danger);
	}

	.cell:disabled {
		opacity: 0.5;
		pointer-events: none;
	}
`, ae = (r) => r === "sm" || r === "xs" ? "is-sm" : r === "lg" ? "is-lg" : "", B = G(
  (r) => {
    const F = K(), p = re(), [n, u] = oe("value"), S = D(n ?? ""), v = D(), d = ee(), m = te(r.size, d), s = r.length || 6, i = (n || "").slice(0, s).split(""), A = i.length === s && i.every((e) => e !== ""), { isFormDisabled: N, isInvalid: T, isUserInvalid: c, validationMessage: j } = Z({
      value: n ?? "",
      isDisabled: R(r.isDisabled, d),
      control: v,
      validity: r.isRequired && !A ? { flags: { valueMissing: !0 }, message: p("enterTheCode", { length: s }) } : { flags: {} },
      onReset: () => u(S.current),
      onRestore: (e) => {
        typeof e == "string" && u(e);
      }
    }), b = R(r.isDisabled, d, N), { accessibleName: q, descriptionText: g, errorText: h } = Y({
      isRequired: r.isRequired,
      isDisabled: b,
      size: m,
      isInvalid: T,
      isUserInvalid: c,
      validationMessage: j
    }), I = ae(m), l = (e) => {
      const t = F.current.shadowRoot, o = t == null ? void 0 : t.querySelectorAll(".cell")[e];
      o == null || o.focus(), o == null || o.select();
    }, O = (e, t) => {
      const o = (n || "").padEnd(s, " ").slice(0, s).split("");
      return o[e] = t || " ", o.join("").trimEnd();
    }, P = (e) => e.length === s && !e.includes(" "), y = (e) => {
      u(e), r.change({ value: e }), P(e) && r.complete({ value: e });
    }, f = (e, t) => {
      y(O(e, t));
    }, L = (e) => (t) => {
      const a = t.target.value.slice(-1);
      if (r.isNumeric && a && !/[0-9]/.test(a)) {
        t.target.value = i[e] || "";
        return;
      }
      f(e, a), a && e < s - 1 && l(e + 1);
    }, V = (e) => (t) => {
      t.key === "Backspace" ? !i[e] && e > 0 ? (l(e - 1), f(e - 1, ""), t.preventDefault()) : f(e, "") : t.key === "ArrowLeft" && e > 0 ? l(e - 1) : t.key === "ArrowRight" && e < s - 1 && l(e + 1);
    }, E = (e) => {
      var k;
      e.preventDefault();
      const t = ((k = e.clipboardData) == null ? void 0 : k.getData("text")) || "", a = (r.isNumeric ? t.replace(/[^0-9]/g, "") : t.replace(/\s/g, "")).slice(0, s);
      if (!(a.length > 0)) return;
      y(a);
      const H = a.length === s;
      l(H ? s - 1 : a.length);
    };
    return /* @__PURE__ */ U("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ w(
        "div",
        {
          class: "cells",
          part: "base",
          role: "group",
          "aria-label": q || "One-time code",
          "aria-describedby": Q(g, h),
          "aria-invalid": c ? "true" : void 0,
          onpaste: E,
          children: Array.from({ length: s }).map((e, t) => {
            const o = i[t] && i[t] !== " " ? i[t] : "", a = ["cell", I].filter(Boolean).concat(o ? ["is-filled"] : []).concat(c ? ["is-invalid"] : []).join(" ");
            return /* @__PURE__ */ w(
              "input",
              {
                class: a,
                part: "cell",
                type: "text",
                inputmode: r.isNumeric ? "numeric" : "text",
                maxlength: 1,
                value: o,
                ref: t === 0 ? v : void 0,
                disabled: b,
                "aria-invalid": c ? "true" : void 0,
                "aria-label": p("digitOf", { index: t + 1, length: s }),
                oninput: L(t),
                onkeydown: V(t),
                onfocus: (z) => z.target.select()
              },
              t
            );
          })
        }
      ),
      X(g, h)
    ] });
  },
  {
    props: {
      ...W,
      value: { type: String, reflect: !0 },
      length: { type: Number, reflect: !0 },
      size: { type: x("sm", "md", "lg"), reflect: !0 },
      tone: { type: x("primary", "secondary", "tertiary"), reflect: !0 },
      isNumeric: { type: Boolean, reflect: !0 },
      name: { type: String, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: C({ bubbles: !0, composed: !0 }),
      complete: C({ bubbles: !0, composed: !0 })
    },
    styles: [se, J],
    form: !0
  }
);
$(B);
_("z-input-otp", B);
export {
  B as ZInputOtp
};
