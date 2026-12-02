// @ts-self-types="./z-date-input.d.ts"
import { c as st, a as it, e as Pe, u as lt, f as v, k as re, o as N, j as p } from "../chunks/define-element-Cn3i3xWi.js";
import { i as dt } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as ct, u as ut, d as ft } from "../chunks/form-control-DBapV-w-.js";
import { s as pt, d as mt, a as bt } from "../chunks/accessible-Db6mPmsR.js";
import { u as gt, e as vt } from "../chunks/field-link-O-QCzj4e.js";
import { u as ht, a as yt, r as Te } from "../chunks/group-context-W2CmkHqc.js";
import { f as xt } from "../chunks/overlay-styles-YQoWHvNT.js";
import { h as Ue, s as wt, a as kt, b as Dt, c as Rt } from "../chunks/overlay-BLgwMxw8.js";
import { u as St } from "../chunks/use-prop-BQfR5v1d.js";
import { u as $ } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as ne } from "../chunks/prop-types-CXduLMJE.js";
import { u as zt } from "../chunks/locale-DQ_PhFLX.js";
import { r as Bt, n as U, f as h, p as H, i as ae, g as oe, a as se, t as Ae, b as Me, c as qe, m as Ft, d as Ct, e as Ot, h as ie, j as It } from "../chunks/z-calendar-C_3MDR30.js";
const Pt = st`
	:host { display: inline-block; width: fit-content; max-width: 100%; --tone: var(--accent-primary); }
	:host([is-full-width]) { display: block; width: 100%; }
	:host([is-hidden]) { display: none; }
	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }

	.row { display: flex; align-items: stretch; box-sizing: border-box; width: 100%; background: var(--z-date-input-bg, var(--control-surface)); border: var(--control-border-width) solid var(--z-date-input-border-color, var(--border-default)); border-radius: var(--z-date-input-radius, var(--radius-md)); color: var(--text-primary); overflow: hidden; transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter); }
	.row.is-xs { height: var(--control-height-xs); border-radius: var(--z-date-input-radius, var(--radius-sm)); font-size: var(--font-size-xs); }
	.row.is-sm { height: var(--control-height-sm); font-size: var(--font-size-sm); }
	.row.is-md { height: var(--control-height-md); font-size: var(--font-size-sm); }
	.row.is-lg { height: var(--control-height-lg); font-size: var(--font-size-md); }
	.row.is-filled { background: var(--z-date-input-bg, var(--surface-subtle)); border-color: var(--z-date-input-border-color, transparent); }
	.row.is-subtle { background: var(--z-date-input-bg, color-mix(in oklch, var(--text-primary) 5%, transparent)); border-color: var(--z-date-input-border-color, color-mix(in oklch, var(--border-default) 60%, transparent)); }
	.row.is-ghost { border-color: transparent; background: transparent; }
	.row:hover { border-color: color-mix(in oklch, var(--text-primary) 30%, transparent); }
	.row.is-filled:hover { background: var(--surface-strong); border-color: transparent; }
	.row.is-subtle:hover { background: color-mix(in oklch, var(--text-primary) 8%, transparent); border-color: var(--border-default); }
	.row:focus-within, .row.is-open { border-color: var(--tone); background: color-mix(in oklch, var(--tone) 5%, transparent); }
	.row.is-filled:focus-within, .row.is-filled.is-open { border-color: var(--tone); background: var(--surface-default); }
	.row.is-ghost:hover { border-color: transparent; background: color-mix(in oklch, var(--tone) 10%, transparent); }
	.row.is-ghost:focus-within, .row.is-ghost.is-open { border-color: transparent; background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.row:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }
	.row.is-invalid:not(.is-ghost) { border-color: var(--status-danger); --tone: var(--status-danger); }
	.row.is-ghost.is-invalid { --tone: var(--status-danger); background: color-mix(in oklch, var(--tone) 18%, transparent); }
	.row.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }

	input { flex: 1 1 0; min-width: 0; box-sizing: border-box; padding-block: 0; padding-inline: var(--space-3); background: transparent; border: 0; outline: none; color: inherit; font: inherit; font-variant-numeric: tabular-nums; text-align: start; }
	.row.is-range input { padding-inline: var(--space-2); text-align: center; }
	input::placeholder { color: var(--text-secondary); user-select: none; -webkit-user-select: none; }
	.separator { display: flex; align-items: center; padding-inline: var(--space-1); color: var(--text-secondary); user-select: none; -webkit-user-select: none; }

	.calendar-button { display: grid; place-items: center; flex: 0 0 auto; width: 2.25rem; padding: 0; background: transparent; border: 0; border-inline-start: 1px solid var(--border-default); color: var(--text-secondary); cursor: pointer; transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter); }
	.calendar-button:hover:not(:disabled) { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 6%, transparent); }
	.calendar-button:active:not(:disabled), .calendar-button.is-open { color: var(--tone); background: color-mix(in oklch, var(--tone) 12%, transparent); }
	.calendar-button:focus-visible { position: relative; z-index: 1; outline: 2px solid var(--border-focus); outline-offset: -2px; }
	.calendar-button:disabled { cursor: not-allowed; opacity: 0.35; }
	.row.is-xs:not(.is-range) input { padding-inline: var(--space-2-5); }
	.row.is-xs .calendar-button { width: var(--control-height-xs); }
	.row.is-xs .calendar-button svg { width: 1rem; height: 1rem; }
	.calendar-button svg { width: 1.125rem; height: 1.125rem; fill: none; stroke: currentColor; stroke-width: var(--icon-stroke-width); stroke-linecap: round; stroke-linejoin: round; }

	.surface { width: fit-content; max-width: none; padding: var(--space-3); border-radius: var(--radius-lg); }
	.surface.has-presets:popover-open { display: flex; gap: var(--space-3); align-items: stretch; }
	.presets { display: flex; flex-direction: column; gap: var(--space-1); padding-inline-end: var(--space-2-5); border-inline-end: var(--control-border-width) solid var(--border-default); min-width: 7.5rem; }
	.preset-btn { padding: var(--space-1-5) var(--space-2); border: 0; border-radius: var(--radius-sm); background: transparent; color: var(--text-primary); font: inherit; font-size: var(--font-size-xs); text-align: start; cursor: pointer; white-space: nowrap; }
	.preset-btn:hover { background: color-mix(in oklch, var(--tone) 12%, transparent); color: var(--tone); }
	.preset-btn:focus-visible { outline: 2px solid var(--border-focus); outline-offset: -2px; }
`, le = (r) => r.filter(Boolean).join(" "), de = (r, l) => l ? Ae(r) : r[0], ce = (r, l) => l ? Ct(r) : [Ot(r), null], G = (r, l, d, B) => {
  if (!B) return [l, null];
  const y = d[0], m = d[1];
  return r === "start" ? l !== null && m !== null && l > m ? [m, m] : [l, m] : l !== null && y !== null && l < y ? [y, y] : [y, l];
}, Ee = it(
  (r) => {
    const l = lt(), d = zt(), B = ht(), y = yt(r.size, B), m = v(), w = v(), F = v(), ue = v(), M = v(), q = v([null, null]), k = v("start"), fe = St("value"), Le = fe[0], A = fe[1], a = !!r.isRange, s = Bt(r.format), b = U(r.min), g = U(r.max), D = ce(Le, a), R = D[0], S = D[1], Z = v(null);
    Z.current === null && (Z.current = D);
    const pe = $(h(R, s)), E = pe[0], J = pe[1], me = $(h(S, s)), L = me[0], Q = me[1], be = $(null), j = be[0], ge = be[1], ve = $(!1), z = ve[0], V = ve[1], c = v(D);
    c.current = D;
    const je = () => {
      if (!a) return R ?? "";
      const e = new FormData(), t = l.current.getAttribute("name") ?? "";
      return R !== null && e.append(t, R), S !== null && e.append(t, S), e;
    }, Ve = (e) => {
      if (!a) {
        typeof e == "string" && A(U(e));
        return;
      }
      if (!(e instanceof FormData)) return;
      const n = l.current.getAttribute("name") ?? "", o = e.getAll(n);
      A(Ae([U(o[0]), U(o[1])]));
    }, C = H(E, s), O = H(L, s), We = E !== "" && C === null, Ke = a && L !== "" && O === null;
    C !== null && ae(C, b, g), O !== null && ae(O, b, g);
    const Ne = a && !!r.isRequired && S === null, $e = () => {
      var u;
      if (We || Ke) return { flags: { badInput: !0 }, message: d("enterADate", { format: s }) };
      const t = [C, O].filter(Boolean).sort()[0] ?? null, n = [C, O].filter(Boolean).sort().reverse()[0] ?? null;
      return t !== null && b !== null && t < b ? { flags: { rangeUnderflow: !0 }, message: d("dateOnOrAfter", { min: h(b, s) }) } : n !== null && g !== null && n > g ? { flags: { rangeOverflow: !0 }, message: d("dateOnOrBefore", { max: h(g, s) }) } : Ne ? { flags: { valueMissing: !0 }, message: (u = F.current) == null ? void 0 : u.validationMessage } : { flags: {} };
    }, I = ut({
      value: je(),
      isDisabled: Te(r.isDisabled, B),
      isReadOnly: r.isReadOnly,
      control: w,
      validity: $e(),
      submitsOnEnter: !0,
      onReset: () => {
        const e = Z.current;
        A(de(e, a));
      },
      onRestore: Ve
    }), P = Te(r.isDisabled, B, I.isFormDisabled), He = !!r.isReadOnly, W = P || He, { accessibleName: X, descriptionText: he, errorText: ye } = gt({
      isRequired: r.isRequired,
      isDisabled: P,
      isReadOnly: r.isReadOnly,
      size: y,
      isInvalid: I.isInvalid,
      isUserInvalid: I.isUserInvalid,
      validationMessage: I.validationMessage
    });
    re(() => {
      j !== "start" && J(h(R, s));
    }, [R, j, s]), re(() => {
      j !== "end" && Q(h(S, s));
    }, [S, j, s]);
    const T = (e) => {
      Me(e, q.current) || (q.current = e, r.change(qe(e, a)));
    }, x = (e) => {
      Me(e, c.current) || (c.current = e, A(de(e, a)), r.input(qe(e, a)));
    }, Y = (e) => e === "start" ? 0 : 1, xe = (e, t) => {
      e === "start" && J(t), e === "end" && Q(t);
    }, we = (e, t) => {
      t.stopPropagation();
      const n = t.target, o = String(t.inputType ?? "").startsWith("delete"), i = Ft(n.value, s, { isDeleting: o });
      if (i !== n.value && (n.value = i), xe(e, i), i === "") {
        x(G(e, null, c.current, a));
        return;
      }
      const K = H(i, s);
      K === null || ae(K, b, g) || x(G(e, K, c.current, a));
    }, ke = (e, t) => {
      k.current = e, q.current = c.current, ge(e), t.target.select();
    }, De = (e) => {
      const t = e === "start" ? E : L, n = t === "", o = H(t, s);
      if (!n && o === null) return;
      const u = n ? null : ie(o, b, g), f = G(e, u, c.current, a);
      x(f), T(f);
    }, Re = (e) => {
      De(e), ge(null);
    }, Se = (e, t) => {
      const n = c.current[Y(e)], o = n ?? ie(oe(), b, g), i = n === null ? o : ie(se(n, t), b, g), u = G(e, i, c.current, a);
      x(u), T(u), xe(e, h(u[Y(e)], s));
    }, ze = (e, t) => {
      const n = !!r.hasCalendar && !W;
      if (t.altKey && t.key === "ArrowDown" && n) {
        t.preventDefault(), Be(e);
        return;
      }
      W || (t.key === "Enter" && De(e), t.key === "ArrowUp" && (t.preventDefault(), Se(e, 1)), t.key === "ArrowDown" && (t.preventDefault(), Se(e, -1)));
    }, Be = (e) => {
      k.current = e, q.current = c.current, V(!0);
    }, _ = (e) => {
      if (V(!1), T(c.current), !e) return;
      const t = k.current === "end" ? F.current : w.current;
      t == null || t.focus();
    }, Ge = () => {
      if (!W) {
        if (z) {
          _(!0);
          return;
        }
        Be(k.current);
      }
    }, ee = (e) => {
      J(h(e[0], s)), Q(h(e[1], s));
    }, Ze = (e) => {
      var n;
      e.stopPropagation();
      const t = ce((n = e.detail) == null ? void 0 : n.value, a);
      x(t), ee(t);
    }, Je = (e) => {
      var o;
      e.stopPropagation();
      const t = ce((o = e.detail) == null ? void 0 : o.value, a);
      x(t), ee(t), T(t), V(!1);
      const n = k.current === "end" ? F.current : w.current;
      n == null || n.focus();
    }, Qe = (e) => {
      const t = c.current, n = Y(k.current), o = t[n] ?? t[0] ?? t[1] ?? oe();
      e.month = It(o);
    };
    re(() => {
      const e = ue.current;
      if (!e) return;
      if (!z) {
        Ue(e);
        return;
      }
      wt(e), M.current && Qe(M.current);
      const t = requestAnimationFrame(() => {
        var f;
        return (f = M.current) == null ? void 0 : f.focus();
      }), n = () => Dt(e, Rt(m.current, e, { placement: "bottom-start", offset: 8 })), o = kt(m.current, e, n), i = (f) => {
        f.composedPath().includes(l.current) || _(!1);
      }, u = (f) => {
        f.key === "Escape" && (f.preventDefault(), _(!0));
      };
      return document.addEventListener("pointerdown", i), document.addEventListener("keydown", u), () => {
        cancelAnimationFrame(t), o(), document.removeEventListener("pointerdown", i), document.removeEventListener("keydown", u), Ue(e);
      };
    }, [z]);
    const te = I.isUserInvalid, Xe = le(["row", `is-${y}`, a && "is-range", te && "is-invalid", P && "is-disabled", z && "is-open"]), Ye = le(["calendar-button", z && "is-open"]), Fe = mt(he, ye), _e = (a ? r.startPlaceholder : r.placeholder) || s, et = r.endPlaceholder || s, tt = a ? d("startDate") : X, rt = d("endDate"), Ce = s.length + 1, Oe = !!r.hasCalendar, nt = de(D, a), Ie = X || d("calendar"), at = a ? "group" : void 0, ot = a ? X : void 0;
    return /* @__PURE__ */ N("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ N("div", { ref: m, part: "base", class: le([Xe, r.kind && r.kind !== "outline" ? `is-${r.kind}` : !1]), role: at, "aria-label": ot, "aria-describedby": a ? Fe : void 0, children: [
        /* @__PURE__ */ p(
          "input",
          {
            ref: w,
            part: "control",
            type: "text",
            inputmode: "numeric",
            autocomplete: "off",
            size: Ce,
            value: E,
            placeholder: _e,
            disabled: P,
            readonly: r.isReadOnly ? !0 : void 0,
            required: r.isRequired,
            "aria-label": tt,
            "aria-describedby": a ? void 0 : Fe,
            "aria-invalid": te ? "true" : void 0,
            oninput: (e) => we("start", e),
            onfocus: (e) => ke("start", e),
            onblur: () => Re("start"),
            onkeydown: (e) => ze("start", e)
          }
        ),
        a && /* @__PURE__ */ p("span", { part: "separator", class: "separator", "aria-hidden": "true", children: d("rangeSeparator") }),
        a && /* @__PURE__ */ p(
          "input",
          {
            ref: F,
            part: "control",
            type: "text",
            inputmode: "numeric",
            autocomplete: "off",
            size: Ce,
            value: L,
            placeholder: et,
            disabled: P,
            readonly: r.isReadOnly ? !0 : void 0,
            required: r.isRequired,
            "aria-label": rt,
            "aria-invalid": te ? "true" : void 0,
            oninput: (e) => we("end", e),
            onfocus: (e) => ke("end", e),
            onblur: () => Re("end"),
            onkeydown: (e) => ze("end", e)
          }
        ),
        Oe && /* @__PURE__ */ p(
          "button",
          {
            part: "trigger",
            class: Ye,
            type: "button",
            disabled: W,
            "aria-label": d("openCalendar"),
            "aria-haspopup": "dialog",
            "aria-expanded": z ? "true" : "false",
            onclick: Ge,
            children: /* @__PURE__ */ N("svg", { part: "icon", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ p("rect", { x: "3", y: "4.5", width: "18", height: "16.5", rx: "3" }),
              /* @__PURE__ */ p("line", { x1: "3", y1: "10", x2: "21", y2: "10" }),
              /* @__PURE__ */ p("line", { x1: "8", y1: "2.5", x2: "8", y2: "6.5" }),
              /* @__PURE__ */ p("line", { x1: "16", y1: "2.5", x2: "16", y2: "6.5" })
            ] })
          }
        )
      ] }),
      Oe && /* @__PURE__ */ N("div", { ref: ue, part: "panel", class: a && r.hasPresets ? "surface has-presets" : "surface", popover: "manual", role: "dialog", "aria-label": Ie, children: [
        a && r.hasPresets && /* @__PURE__ */ p("div", { class: "presets", children: (() => {
          const e = oe(), t = `${e.slice(0, 8)}01`;
          return [
            { label: d("today"), range: [e, e] },
            { label: d("last7Days"), range: [se(e, -6), e] },
            { label: d("last30Days"), range: [se(e, -29), e] },
            { label: d("thisMonth"), range: [t, e] }
          ].map((o) => /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              class: "preset-btn",
              onclick: () => {
                var i;
                x(o.range), ee(o.range), T(o.range), V(!1), (i = w.current) == null || i.focus();
              },
              children: o.label
            },
            o.label
          ));
        })() }),
        /* @__PURE__ */ p(
          "z-calendar",
          {
            ref: M,
            isBorderless: !0,
            isRange: a,
            value: nt ?? void 0,
            min: r.min,
            max: r.max,
            tone: r.tone,
            locale: r.locale,
            firstDayOfWeek: r.firstDayOfWeek,
            "aria-label": Ie,
            oninput: Ze,
            onchange: Je
          }
        )
      ] }),
      bt(he, ye)
    ] });
  },
  {
    props: {
      ...ct,
      value: { type: String, reflect: !0 },
      format: { type: String, reflect: !0 },
      min: { type: String, reflect: !0 },
      max: { type: String, reflect: !0 },
      firstDayOfWeek: { type: Number, reflect: !0 },
      locale: String,
      name: { type: String, reflect: !0 },
      placeholder: String,
      startPlaceholder: String,
      endPlaceholder: String,
      kind: { type: ne("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: ne("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: ne("primary", "secondary", "tertiary"), reflect: !0 },
      isRange: { type: Boolean, reflect: !0 },
      hasCalendar: { type: Boolean, reflect: !0 },
      hasPresets: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isFullWidth: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: Pe({ bubbles: !0, composed: !0 }),
      change: Pe({ bubbles: !0, composed: !0 })
    },
    styles: [xt, Pt, dt, pt],
    form: !0
  }
);
vt(Ee);
ft("z-date-input", Ee);
export {
  Ee as ZDateInput
};
