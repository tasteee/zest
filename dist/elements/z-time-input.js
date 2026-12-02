// @ts-self-types="./z-time-input.d.ts"
import { c as J, a as Q, e as q, u as X, f as O, k as R, o as D, j as l } from "../chunks/define-element-Cn3i3xWi.js";
import { i as Y } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as _, u as ee, d as re } from "../chunks/form-control-DBapV-w-.js";
import { s as te, d as oe, a as ie } from "../chunks/accessible-Db6mPmsR.js";
import { u as ne, e as ae } from "../chunks/field-link-O-QCzj4e.js";
import { u as se, a as le, r as I } from "../chunks/group-context-W2CmkHqc.js";
import { f as ce } from "../chunks/overlay-styles-YQoWHvNT.js";
import { h as L, s as ue, a as de, b as me, c as fe } from "../chunks/overlay-BLgwMxw8.js";
import { t as pe } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { o as g } from "../chunks/prop-types-CXduLMJE.js";
import { u as ve } from "../chunks/locale-DQ_PhFLX.js";
import { f as s, b as be, p as c, m as S, a as ge } from "../chunks/time-utils-Aq7zKoG9.js";
import { u as he } from "../chunks/use-prop-BQfR5v1d.js";
import { u as T } from "../chunks/hooks-Bi6WwU8Q.js";
const ye = J`
	:host {
		display: inline-block;
		width: fit-content;
		max-width: 100%;
		--tone: var(--accent-primary);
	}
	:host([is-full-width]) { display: block; width: 100%; }
	:host([is-hidden]) { display: none; }
	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }

	.row {
		display: flex;
		align-items: stretch;
		box-sizing: border-box;
		width: 100%;
		background: var(--z-time-input-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-time-input-border-color, var(--border-default));
		border-radius: var(--z-time-input-radius, var(--radius-md));
		color: var(--text-primary);
		overflow: hidden;
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}
	.row.is-xs { height: var(--control-height-xs); border-radius: var(--z-time-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.row.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.row.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.row.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.row.is-filled { background: var(--z-time-input-bg, var(--surface-subtle)); border-color: var(--z-time-input-border-color, transparent); }
	.row.is-subtle { background: var(--z-time-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-time-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.row.is-ghost { border-color: transparent; background: transparent; }
	.row:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.row:focus-within, .row.is-open { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); }
	.row:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }
	.row.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.row.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }

	input {
		flex: 1 1 0;
		min-width: 7ch;
		box-sizing: border-box;
		padding-block: 0;
		padding-inline: var(--space-3);
		background: transparent;
		border: 0;
		outline: none;
		color: inherit;
		font: inherit;
		font-variant-numeric: tabular-nums;
	}
	input::placeholder { color: var(--text-secondary); }

	.trigger {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding-inline: var(--space-2-5);
		border: 0;
		border-inline-start: var(--control-border-width) solid var(--border-default);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
	}
	.trigger:hover { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 5%, transparent); }
	.trigger:focus-visible { outline: 2px solid var(--border-focus); outline-offset: -2px; }
	.trigger svg { width: 1rem; height: 1rem; stroke: currentColor; stroke-width: var(--icon-stroke-width); stroke-linecap: round; stroke-linejoin: round; fill: none; }

	.panel {
		min-width: 9rem;
		max-height: 15rem;
		overflow-y: auto;
		padding: var(--space-1-5);
	}
	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}
	.slot-opt {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-1-5) var(--space-2-5);
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-primary);
		font: inherit;
		font-size: var(--font-size-sm);
		font-variant-numeric: tabular-nums;
		text-align: start;
		cursor: pointer;
	}
	.slot-opt:hover { background: color-mix(in oklch, var(--tone) 12%, transparent); color: var(--tone); }
	.slot-opt.is-selected { background: color-mix(in oklch, var(--tone) 16%, transparent); color: var(--tone); font-weight: var(--font-weight-semibold); }
`, xe = (r) => r === "xs" ? "is-xs" : r === "sm" ? "is-sm" : r === "lg" ? "is-lg" : "is-md", P = Q(
  (r) => {
    const a = ve(), h = X(), y = O(), F = O(), [o, u] = he("value"), x = O(o ?? ""), i = r.hourFormat === "12" ? "12" : "24", w = typeof r.step == "number" && r.step > 0 ? r.step : 15, [d, v] = T(o ? s(o, i) : ""), [B, A] = T(!1), [n, b] = T(!1), k = se(), E = le(r.size, k);
    R(() => {
      B || v(o ? s(o, i) : "");
    }, [o, i, B]);
    const U = () => {
      if (r.isReadOnly) return { flags: {} };
      if (!o)
        return d.trim() ? { flags: { badInput: !0 }, message: a("enterATime") } : r.isRequired ? { flags: { valueMissing: !0 }, message: a("enterATime") } : { flags: {} };
      const e = c(o);
      if (e === null) return { flags: { badInput: !0 }, message: a("enterATime") };
      const t = c(r.min), p = c(r.max);
      return t !== null && e < t ? { flags: { rangeUnderflow: !0 }, message: a("timeOnOrAfter", { min: s(r.min, i) }) } : p !== null && e > p ? { flags: { rangeOverflow: !0 }, message: a("timeOnOrBefore", { max: s(r.max, i) }) } : { flags: {} };
    }, { isFormDisabled: V, isInvalid: H, isUserInvalid: z, validationMessage: N } = ee({
      value: o ?? "",
      isDisabled: I(r.isDisabled, k),
      control: y,
      validity: U(),
      onReset: () => {
        u(x.current), v(x.current ? s(x.current, i) : "");
      },
      onRestore: (e) => {
        typeof e == "string" && u(e);
      }
    }), m = I(r.isDisabled, k, V), { accessibleName: j, descriptionText: C, errorText: M } = ne({
      isRequired: r.isRequired,
      isDisabled: m,
      isReadOnly: r.isReadOnly,
      size: E,
      isInvalid: H,
      isUserInvalid: z,
      validationMessage: N
    });
    R(() => {
      if (!n) return;
      const e = (t) => {
        t.composedPath().includes(h.current) || b(!1);
      };
      return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
    }, [n]), R(() => {
      const e = F.current;
      if (!e) return;
      if (!n) {
        L(e);
        return;
      }
      ue(e);
      const t = de(h.current, e, () => {
        me(e, fe(h.current, e, { placement: "bottom-start", offset: 6, padding: 8 }));
      });
      return () => {
        t(), L(e);
      };
    }, [n]);
    const f = (e, t = !0) => {
      u(e), v(e ? s(e, i) : ""), r.input({ value: e }), t && r.change({ value: e });
    }, G = (e) => {
      if (v(e), !e.trim()) {
        u(""), r.input({ value: "" });
        return;
      }
      const t = c(e);
      if (t !== null) {
        const p = S(t);
        u(p), r.input({ value: p });
      }
    }, K = () => {
      if (A(!1), !d.trim()) {
        o && f("", !0);
        return;
      }
      const e = c(d);
      if (e !== null) {
        const t = S(e);
        f(t, !0);
      }
    }, W = (e) => {
      if (!(m || r.isReadOnly)) {
        if (e.key === "Escape" && n) {
          e.preventDefault(), b(!1);
          return;
        }
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          const t = ge(o, e.key === "ArrowUp" ? w : -w, r.min, r.max);
          f(t, !0);
          return;
        }
        if (e.key === "Enter") {
          const t = c(d);
          t !== null && f(S(t), !0);
        }
      }
    }, Z = be(w, r.min, r.max), $ = ["row", xe(E)].concat(r.kind && r.kind !== "outline" ? [`is-${r.kind}`] : []).concat(n ? ["is-open"] : []).concat(z ? ["is-invalid"] : []).concat(m ? ["is-disabled"] : []).join(" ");
    return /* @__PURE__ */ D("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ D("div", { part: "base", class: $, children: [
        /* @__PURE__ */ l(
          "input",
          {
            ref: y,
            part: "control",
            type: "text",
            inputmode: "numeric",
            value: d,
            placeholder: r.placeholder || (i === "12" ? "09:00 AM" : "09:00"),
            disabled: m,
            readonly: r.isReadOnly,
            "aria-label": j,
            "aria-required": r.isRequired ? "true" : void 0,
            "aria-invalid": z ? "true" : void 0,
            "aria-describedby": oe(C, M),
            onfocus: () => A(!0),
            onblur: K,
            oninput: (e) => G(e.target.value),
            onkeydown: W
          }
        ),
        /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            part: "trigger",
            class: "trigger",
            disabled: m || r.isReadOnly,
            "aria-label": a("options"),
            "aria-expanded": n ? "true" : "false",
            onclick: () => b(!n),
            children: /* @__PURE__ */ D("svg", { part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ l("circle", { cx: "12", cy: "12", r: "9" }),
              /* @__PURE__ */ l("polyline", { points: "12 7 12 12 15.5 14" })
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ l("div", { ref: F, part: "panel", class: "surface panel", popover: "manual", role: "listbox", "aria-label": j || a("options"), children: Z.map((e) => /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          part: "option",
          role: "option",
          "aria-selected": o === e ? "true" : "false",
          class: o === e ? "slot-opt is-selected" : "slot-opt",
          onclick: () => {
            var t;
            f(e, !0), b(!1), (t = y.current) == null || t.focus();
          },
          children: s(e, i)
        },
        e
      )) }),
      ie(C, M)
    ] });
  },
  {
    props: {
      ..._,
      value: { type: String, reflect: !0 },
      name: { type: String, reflect: !0 },
      min: { type: String, reflect: !0 },
      max: { type: String, reflect: !0 },
      step: { type: Number, reflect: !0 },
      hourFormat: { type: g("12", "24"), reflect: !0 },
      placeholder: String,
      size: { type: g("xs", "sm", "md", "lg"), reflect: !0 },
      kind: { type: g("outline", "filled", "subtle", "ghost"), reflect: !0 },
      tone: { type: g("primary", "secondary", "tertiary"), reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: q({ bubbles: !0, composed: !0 }),
      change: q({ bubbles: !0, composed: !0 })
    },
    styles: [pe, ce, ye, Y, te],
    form: !0
  }
);
ae(P);
re("z-time-input", P);
export {
  P as ZTimeInput
};
