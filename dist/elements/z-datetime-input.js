// @ts-self-types="./z-datetime-input.d.ts"
import { c as X, a as ee, e as A, u as te, f as D, k as O, o as f, j as i } from "../chunks/define-element-Cn3i3xWi.js";
import { i as re } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as ae, u as ie, d as oe } from "../chunks/form-control-DBapV-w-.js";
import { s as ne, d as se, a as le } from "../chunks/accessible-Db6mPmsR.js";
import { u as de, e as ce } from "../chunks/field-link-O-QCzj4e.js";
import { u as ue, a as me, r as V } from "../chunks/group-context-W2CmkHqc.js";
import { f as fe } from "../chunks/overlay-styles-YQoWHvNT.js";
import { h as H, s as pe, a as ve, b as be, c as ge } from "../chunks/overlay-BLgwMxw8.js";
import { t as he } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { o as p } from "../chunks/prop-types-CXduLMJE.js";
import { u as ye } from "../chunks/locale-DQ_PhFLX.js";
import { n as R } from "../chunks/z-calendar-C_3MDR30.js";
import { s as u, f as S, b as xe, p as F, m as we } from "../chunks/time-utils-Aq7zKoG9.js";
import { u as ke } from "../chunks/use-prop-BQfR5v1d.js";
import { u as T } from "../chunks/hooks-Bi6WwU8Q.js";
const ze = X`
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
		background: var(--z-datetime-input-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-datetime-input-border-color, var(--border-default));
		border-radius: var(--z-datetime-input-radius, var(--radius-md));
		color: var(--text-primary);
		overflow: hidden;
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}
	.row.is-xs { height: var(--control-height-xs); border-radius: var(--z-datetime-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.row.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.row.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.row.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.row.is-filled { background: var(--z-datetime-input-bg, var(--surface-subtle)); border-color: var(--z-datetime-input-border-color, transparent); }
	.row.is-subtle { background: var(--z-datetime-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-datetime-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.row.is-ghost { border-color: transparent; background: transparent; }
	.row:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.row:focus-within, .row.is-open { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); }
	.row:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }
	.row.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.row.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }

	input {
		box-sizing: border-box;
		padding-block: 0;
		padding-inline: var(--space-2-5);
		background: transparent;
		border: 0;
		outline: none;
		color: inherit;
		font: inherit;
		font-variant-numeric: tabular-nums;
	}
	input.date-part { width: 12ch; flex: 1 1 11ch; }
	input.time-part { width: 9ch; flex: 0 1 9ch; border-inline-start: var(--control-border-width) solid var(--border-default); }
	input::placeholder { color: var(--text-secondary); }

	.tz {
		display: inline-flex;
		align-items: center;
		padding-inline: var(--space-2);
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
		border-inline-start: var(--control-border-width) solid var(--border-default);
		user-select: none;
	}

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
		padding: var(--space-2-5);
	}
	.panel:popover-open {
		display: flex;
		gap: var(--space-3);
		align-items: stretch;
	}
	.time-list {
		display: flex;
		flex-direction: column;
		gap: 1px;
		max-height: 17rem;
		overflow-y: auto;
		padding-inline-start: var(--space-2);
		border-inline-start: var(--control-border-width) solid var(--border-default);
		min-width: 6.5rem;
	}
	.slot-opt {
		padding: var(--space-1) var(--space-2);
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-primary);
		font: inherit;
		font-size: var(--font-size-xs);
		font-variant-numeric: tabular-nums;
		text-align: start;
		cursor: pointer;
	}
	.slot-opt:hover { background: color-mix(in oklch, var(--tone) 12%, transparent); color: var(--tone); }
	.slot-opt.is-selected { background: color-mix(in oklch, var(--tone) 16%, transparent); color: var(--tone); font-weight: var(--font-weight-semibold); }
`, De = "YYYY-MM-DD", Oe = (e) => e === "xs" ? "is-xs" : e === "sm" ? "is-sm" : e === "lg" ? "is-lg" : "is-md", U = ee(
  (e) => {
    const n = ye(), v = te(), C = D(), I = D(), [o, b] = ke("value"), $ = D(o ?? ""), d = e.hourFormat === "12" ? "12" : "24", N = typeof e.step == "number" && e.step > 0 ? e.step : 30, a = u(o), [g, M] = T(a.date), [h, B] = T(a.time ? S(a.time, d) : ""), [s, y] = T(!1), x = ue(), Y = me(e.size, x);
    O(() => {
      const t = u(o);
      M(t.date), B(t.time ? S(t.time, d) : "");
    }, [o, d]);
    const G = () => {
      if (e.isReadOnly) return { flags: {} };
      if (!o)
        return e.isRequired ? { flags: { valueMissing: !0 }, message: n("enterADate", { format: "YYYY-MM-DD" }) } : { flags: {} };
      const { date: t, time: r } = u(o);
      return !R(t) || F(r) === null ? { flags: { badInput: !0 }, message: n("invalidValue") } : e.min && o < e.min ? { flags: { rangeUnderflow: !0 }, message: n("dateOnOrAfter", { min: e.min }) } : e.max && o > e.max ? { flags: { rangeOverflow: !0 }, message: n("dateOnOrBefore", { max: e.max }) } : { flags: {} };
    }, { isFormDisabled: W, isInvalid: Z, isUserInvalid: w, validationMessage: _ } = ie({
      value: o ?? "",
      isDisabled: V(e.isDisabled, x),
      control: C,
      validity: G(),
      onReset: () => b($.current),
      onRestore: (t) => {
        typeof t == "string" && b(t);
      }
    }), c = V(e.isDisabled, x, W), { accessibleName: J, descriptionText: E, errorText: L } = de({
      isRequired: e.isRequired,
      isDisabled: c,
      isReadOnly: e.isReadOnly,
      size: Y,
      isInvalid: Z,
      isUserInvalid: w,
      validationMessage: _
    });
    O(() => {
      if (!s) return;
      const t = (r) => {
        r.composedPath().includes(v.current) || y(!1);
      };
      return document.addEventListener("pointerdown", t), () => document.removeEventListener("pointerdown", t);
    }, [s]), O(() => {
      const t = I.current;
      if (!t) return;
      if (!s) {
        H(t);
        return;
      }
      pe(t);
      const r = ve(v.current, t, () => {
        be(t, ge(v.current, t, { placement: "bottom-start", offset: 6, padding: 8 }));
      });
      return () => {
        r(), H(t);
      };
    }, [s]);
    const l = (t, r, m = !0) => {
      const k = R(t) || "", P = F(r), z = P !== null ? we(P) : "", j = k && z ? `${k}T${z}` : "";
      b(j);
      const q = { value: j, date: k, time: z, timezone: e.timezone || void 0 };
      e.input(q), m && e.change(q);
    }, K = xe(N), Q = ["row", Oe(Y)].concat(e.kind && e.kind !== "outline" ? [`is-${e.kind}`] : []).concat(s ? ["is-open"] : []).concat(w ? ["is-invalid"] : []).concat(c ? ["is-disabled"] : []).join(" ");
    return /* @__PURE__ */ f("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ f("div", { part: "base", class: Q, children: [
        /* @__PURE__ */ i(
          "input",
          {
            ref: C,
            part: "control",
            class: "date-part",
            type: "text",
            value: g,
            placeholder: De,
            disabled: c,
            readonly: e.isReadOnly,
            "aria-label": J,
            "aria-required": e.isRequired ? "true" : void 0,
            "aria-invalid": w ? "true" : void 0,
            "aria-describedby": se(E, L),
            oninput: (t) => {
              const r = t.target.value;
              M(r), R(r) && l(r, a.time || "09:00", !1);
            },
            onblur: () => l(g, h || a.time || "09:00", !0)
          }
        ),
        /* @__PURE__ */ i(
          "input",
          {
            class: "time-part",
            type: "text",
            value: h,
            placeholder: d === "12" ? "09:00 AM" : "09:00",
            disabled: c,
            readonly: e.isReadOnly,
            "aria-label": n("options"),
            oninput: (t) => {
              const r = t.target.value;
              B(r), F(r) !== null && a.date && l(a.date, r, !1);
            },
            onblur: () => l(g || a.date, h, !0)
          }
        ),
        e.timezone && /* @__PURE__ */ i("span", { class: "tz", children: e.timezone }),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            part: "trigger",
            class: "trigger",
            disabled: c || e.isReadOnly,
            "aria-label": n("openCalendar"),
            "aria-expanded": s ? "true" : "false",
            onclick: () => y(!s),
            children: /* @__PURE__ */ f("svg", { part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ i("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }),
              /* @__PURE__ */ i("line", { x1: "3", y1: "10", x2: "21", y2: "10" }),
              /* @__PURE__ */ i("line", { x1: "8", y1: "3", x2: "8", y2: "7" }),
              /* @__PURE__ */ i("line", { x1: "16", y1: "3", x2: "16", y2: "7" })
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ f("div", { ref: I, part: "panel", class: "surface panel", popover: "manual", children: [
        /* @__PURE__ */ i(
          "z-calendar",
          {
            value: a.date,
            min: e.min ? u(e.min).date : void 0,
            max: e.max ? u(e.max).date : void 0,
            onchange: (t) => {
              var m;
              const r = (m = t.detail) == null ? void 0 : m.value;
              r && l(r, a.time || "09:00", !0);
            }
          }
        ),
        /* @__PURE__ */ i("div", { class: "time-list", role: "listbox", "aria-label": n("options"), children: K.map((t) => /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            part: "option",
            role: "option",
            "aria-selected": a.time === t ? "true" : "false",
            class: a.time === t ? "slot-opt is-selected" : "slot-opt",
            onclick: () => {
              const r = a.date || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
              l(r, t, !0), y(!1);
            },
            children: S(t, d)
          },
          t
        )) })
      ] }),
      le(E, L)
    ] });
  },
  {
    props: {
      ...ae,
      value: { type: String, reflect: !0 },
      name: { type: String, reflect: !0 },
      min: { type: String, reflect: !0 },
      max: { type: String, reflect: !0 },
      step: { type: Number, reflect: !0 },
      hourFormat: { type: p("12", "24"), reflect: !0 },
      timezone: { type: String, reflect: !0 },
      size: { type: p("xs", "sm", "md", "lg"), reflect: !0 },
      kind: { type: p("outline", "filled", "subtle", "ghost"), reflect: !0 },
      tone: { type: p("primary", "secondary", "tertiary"), reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: A({ bubbles: !0, composed: !0 }),
      change: A({ bubbles: !0, composed: !0 })
    },
    styles: [he, fe, ze, re, ne],
    form: !0
  }
);
ce(U);
oe("z-datetime-input", U);
export {
  U as ZDatetimeInput
};
