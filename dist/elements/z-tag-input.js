// @ts-self-types="./z-tag-input.d.ts"
import { c as we, a as Se, e as D, f as m, k as Re, o as T, j as s } from "../chunks/define-element-Cn3i3xWi.js";
import { i as Be } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as Ce, u as Ie, d as Te } from "../chunks/form-control-DBapV-w-.js";
import { s as Ae, d as Fe, a as Le } from "../chunks/accessible-Db6mPmsR.js";
import { u as Oe, e as Ke } from "../chunks/field-link-O-QCzj4e.js";
import { u as Pe, a as qe, r as J } from "../chunks/group-context-W2CmkHqc.js";
import { h as Q } from "../chunks/slot-BEZITgh8.js";
import { u as Me } from "../chunks/use-prop-BQfR5v1d.js";
import { u as A } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as F, l as W } from "../chunks/prop-types-CXduLMJE.js";
import { u as $e } from "../chunks/locale-DQ_PhFLX.js";
import { c as je, a as Ne, R as Ue } from "../chunks/chip-styles-MKacKBOz.js";
const Ve = we`
	:host {
		display: inline-flex;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.field {
		--tone: var(--accent-primary);
		--control-height: var(--control-height-md);
		--z-chip-height: 1.75rem;
		--z-chip-padding: var(--space-2-5);
		--z-chip-font-size: var(--font-size-sm);
		--field-pad: calc((var(--control-height) - var(--z-chip-height)) / 2 - 1px);
		--field-inset: var(--space-3);

		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1-5);
		width: 100%;
		min-width: 0;
		min-height: var(--control-height);
		box-sizing: border-box;
		padding: var(--field-pad);
		border: var(--control-border-width) solid var(--z-tag-input-border-color, var(--border-default));
		border-radius: var(--z-tag-input-radius, var(--radius-md));
		background: var(--z-tag-input-bg, var(--control-surface));
		color: var(--text-primary);
		font-family: inherit;
		font-size: var(--font-size-sm);
		cursor: text;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	:host([tone='secondary']) .field { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) .field { --tone: var(--accent-tertiary); }

	.field.is-xs {
		--control-height: var(--control-height-xs);
		--z-chip-height: calc(var(--control-height) - 4px);
		--z-chip-padding: var(--space-1-5);
		--z-chip-font-size: var(--font-size-xs);
		--field-inset: var(--space-2);
		border-radius: var(--z-tag-input-radius, var(--radius-sm));
		font-size: var(--font-size-xs);
	}
	.field.is-sm {
		--control-height: var(--control-height-sm);
		--z-chip-height: 1.375rem;
		--z-chip-padding: var(--space-2);
		--z-chip-font-size: var(--font-size-xs);
		--field-inset: var(--space-2-5);
		font-size: var(--font-size-sm);
	}
	.field.is-lg {
		--control-height: var(--control-height-lg);
		--z-chip-height: 2.125rem;
		--z-chip-padding: var(--space-3);
		--z-chip-font-size: var(--font-size-sm);
		--field-inset: var(--space-3-5);
		font-size: var(--font-size-md);
	}

	.field.is-filled {
		background: var(--z-tag-input-bg, var(--surface-subtle));
		border-color: var(--z-tag-input-border-color, transparent);
	}

	.field.is-subtle {
		background: var(--z-tag-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-tag-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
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

	.field:focus-within {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
		outline: 1px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset, -1px);
	}

	.field.is-filled:focus-within {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.field.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.field.is-ghost:focus-within {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-invalid:not(.is-ghost) {
		--tone: var(--status-danger);
		border-color: var(--status-danger);
	}

	.field.is-ghost.is-invalid {
		--tone: var(--status-danger);
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	.adornment {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		max-height: 100%;
		overflow: hidden;
		flex-shrink: 0;
		color: var(--text-secondary);
		cursor: default;
	}
	.adornment[hidden] {
		display: none;
	}
	.adornment.is-start {
		padding-inline-start: calc(var(--field-inset) - var(--field-pad));
	}
	.adornment.is-end {
		margin-inline-start: auto;
		padding-inline-end: calc(var(--field-inset) - var(--field-pad));
	}

	.tags {
		display: contents;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.chip {
		--chip-rest-bg: var(--surface-subtle);
		--chip-rest-border: transparent;
	}
	.chip.is-toned {
		--chip-rest-bg: color-mix(in oklch, var(--tone) 14%, transparent);
		color: color-mix(in oklab, var(--tone) 70%, var(--text-strong));
	}
	.chip:has(.remove:focus-visible) {
		outline: 2px solid var(--border-focus);
		outline-offset: 0;
	}
	.remove:focus-visible {
		outline: none;
	}

	input {
		flex: 1 1 4rem;
		min-width: 4rem;
		height: var(--z-chip-height);
		padding: 0 var(--space-1);
		appearance: none;
		background: transparent;
		border: none;
		outline: none;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		line-height: var(--line-height-none);
	}

	/* Lines the text up with z-input's inline padding when no chips or start
	   adornment precede the input. */
	input.is-leading {
		padding-inline-start: calc(var(--field-inset) - var(--field-pad));
	}

	input::placeholder {
		color: var(--text-secondary);
	}

	input::-webkit-calendar-picker-indicator {
		display: none !important;
	}

	::slotted(svg) {
		width: 1.125em;
		height: 1.125em;
	}
`, He = (t) => t === "xs" ? "is-xs" : t === "sm" ? "is-sm" : t === "lg" ? "is-lg" : "is-md", Ee = (t, l) => {
  if (l.length === 0) return null;
  const c = new FormData();
  for (const g of l) c.append(t, g);
  return c;
}, Ge = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), X = (t, l) => {
  const o = l ? `|${Ge(l)}` : "", c = new RegExp(`\\n${o}`);
  return t.split(c).map((d) => d.trim()).filter(Boolean);
}, Ze = (t) => t.selectionStart !== t.selectionEnd ? !1 : t.selectionStart === 0, Y = Se(
  (t) => {
    const l = $e(), o = m(), c = m(), g = m(), k = m(), [d, w] = Me("value"), [L, S] = A(""), [O, ee] = A(!1), [te, re] = A(!1), ne = Array.isArray(d) ? d : [], ae = m(ne), R = Pe(), K = qe(t.size, R), u = Array.isArray(d) ? d : [], b = m(u);
    b.current = u;
    const y = u.length, x = y > 0, f = t.delimiter ?? ",", P = typeof t.max == "number", se = P && y >= t.max, q = t.name ?? "", h = Ie({
      value: Ee(q, u),
      isDisabled: J(t.isDisabled, R),
      isReadOnly: t.isReadOnly,
      control: o,
      onReset: () => {
        S(""), w(ae.current);
      },
      onRestore: (e) => {
        e instanceof FormData && w(e.getAll(q).map(String));
      }
    }), p = J(t.isDisabled, R, h.isFormDisabled), B = !p && !t.isReadOnly, { accessibleName: ie, descriptionText: M, errorText: $ } = Oe({
      isRequired: t.isRequired,
      isDisabled: p,
      isReadOnly: t.isReadOnly,
      size: K,
      isInvalid: h.isInvalid,
      isUserInvalid: h.isUserInvalid,
      validationMessage: h.validationMessage
    }), j = (e) => {
      b.current = e, w(e), t.change({ value: e });
    }, N = (e) => {
      const r = [...b.current], n = [];
      for (const a of e) {
        if (P && r.length >= t.max) break;
        r.includes(a) && !t.canDuplicate || (r.push(a), n.push(a));
      }
      if (!(n.length > 0)) return 0;
      j(r);
      for (const a of n) t.add({ value: a });
      return n.length;
    }, U = () => {
      var e;
      return ((e = o.current) == null ? void 0 : e.value) ?? L;
    }, oe = () => {
      const e = o.current;
      e && (e.value = ""), S("");
    }, V = () => {
      const e = X(U(), f);
      return e.length > 0 ? (N(e), oe(), !0) : !1;
    }, H = (e) => {
      const r = b.current, n = r[e], i = r.filter((a, v) => v !== e);
      j(i), t.remove({ value: n, index: e });
    }, le = () => {
      const e = c.current;
      return e ? [...e.querySelectorAll(".remove")] : [];
    }, z = (e) => {
      var i;
      const n = le()[e];
      if (n) {
        n.focus();
        return;
      }
      (i = o.current) == null || i.focus();
    }, C = () => {
      var e;
      return (e = o.current) == null ? void 0 : e.focus();
    }, ce = (e) => {
      const r = e.currentTarget;
      if (e.isComposing) return;
      const i = e.key === "Enter", a = !!f && e.key === f, v = U().trim().length > 0;
      if (i && !v) {
        e.preventDefault(), h.requestSubmit();
        return;
      }
      if (i || a) {
        e.preventDefault(), V();
        return;
      }
      (e.key === "Backspace" || e.key === "ArrowLeft") && x && Ze(r) && B && (e.preventDefault(), z(y - 1));
    }, de = (e, r) => {
      if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault(), H(r);
        const a = Math.max(0, r - 1);
        if (y - 1 > 0) {
          requestAnimationFrame(() => z(a));
          return;
        }
        C();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault(), z(Math.max(0, r - 1));
        return;
      }
      (e.key === "ArrowRight" || e.key === "Escape") && (e.preventDefault(), z(r + 1));
    }, ue = (e, r) => {
      e.stopPropagation(), H(r), C();
    }, fe = (e) => {
      e.stopPropagation();
      const r = e.target.value;
      S(r), t.input({ value: r });
    }, he = (e) => {
      var a;
      const r = ((a = e.clipboardData) == null ? void 0 : a.getData("text")) ?? "";
      (f && r.includes(f) || r.includes(`
`)) && (e.preventDefault(), N(X(r, f)));
    }, pe = () => {
      B && !t.isDraftKeptOnBlur && V();
    }, me = (e) => {
      e.target === c.current && (e.preventDefault(), C());
    }, I = () => {
      const e = Q(g.current), r = Q(k.current);
      ee((n) => n === e ? n : e), re((n) => n === r ? n : r);
    };
    Re(I, []);
    const E = h.isUserInvalid, ge = ["field", He(K)].concat(t.kind && t.kind !== "outline" ? [`is-${t.kind}`] : []).concat(E ? ["is-invalid"] : []).concat(p ? ["is-disabled"] : []).join(" "), ve = !x && !O ? "is-leading" : "", be = x ? void 0 : t.placeholder, G = (Array.isArray(t.suggestions) ? t.suggestions : []).filter((e) => !u.includes(e)), Z = G.length > 0, _ = Ne(t.tone), ye = ["chip", _, _ ? "is-toned" : ""].filter(Boolean).join(" "), xe = !!t.isRequired && !x, ze = !!t.isReadOnly || se;
    return /* @__PURE__ */ T("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ T("div", { ref: c, class: ge, part: "base", onpointerdown: me, children: [
        /* @__PURE__ */ s("span", { class: "adornment is-start", hidden: !O, inert: p || void 0, children: /* @__PURE__ */ s("slot", { ref: g, name: "start", onslotchange: I }) }),
        /* @__PURE__ */ s("ul", { class: "tags", role: "list", children: u.map((e, r) => /* @__PURE__ */ T("li", { part: "chip", class: ye, children: [
          /* @__PURE__ */ s("span", { part: "label", class: "label", children: e }),
          B && /* @__PURE__ */ s(
            "button",
            {
              part: "close",
              class: "remove",
              type: "button",
              tabindex: "-1",
              "aria-label": l("removeItem", { label: e }),
              onclick: (n) => ue(n, r),
              onkeydown: (n) => de(n, r),
              children: /* @__PURE__ */ s(Ue, {})
            }
          )
        ] }, `${e}-${r}`)) }),
        /* @__PURE__ */ s(
          "input",
          {
            ref: o,
            part: "control",
            class: ve,
            type: "text",
            value: L,
            placeholder: be,
            disabled: p,
            readonly: ze ? !0 : void 0,
            required: xe,
            enterkeyhint: "enter",
            autocomplete: "off",
            list: Z ? "suggestions" : void 0,
            "aria-label": ie,
            "aria-describedby": Fe(M, $),
            "aria-invalid": E ? "true" : void 0,
            onkeydown: ce,
            oninput: fe,
            onchange: (e) => e.stopPropagation(),
            onpaste: he,
            onblur: pe
          }
        ),
        Z && /* @__PURE__ */ s("datalist", { id: "suggestions", children: G.map((e) => /* @__PURE__ */ s("option", { value: e })) }),
        /* @__PURE__ */ s("span", { class: "adornment is-end", hidden: !te, inert: p || void 0, children: /* @__PURE__ */ s("slot", { ref: k, name: "end", onslotchange: I }) })
      ] }),
      Le(M, $)
    ] });
  },
  {
    props: {
      ...Ce,
      value: { type: W() },
      suggestions: { type: W() },
      name: { type: String, reflect: !0 },
      placeholder: String,
      delimiter: String,
      max: { type: Number, reflect: !0 },
      kind: { type: F("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: F("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: F("primary", "secondary", "tertiary", "success", "warning", "danger"), reflect: !0 },
      canDuplicate: { type: Boolean, reflect: !0 },
      isDraftKeptOnBlur: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: D({ bubbles: !0, composed: !0 }),
      change: D({ bubbles: !0, composed: !0 }),
      add: D({ bubbles: !0, composed: !0 }),
      remove: D({ bubbles: !0, composed: !0 })
    },
    styles: [je, Ve, Be, Ae],
    form: !0
  }
);
Ke(Y);
Te("z-tag-input", Y);
export {
  Y as ZTagInput
};
