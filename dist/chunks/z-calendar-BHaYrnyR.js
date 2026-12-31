import { c as rt, a as at, e as X, u as st, f as ue, k as ee, j as c, o as $, d as ot } from "./define-element-Cn3i3xWi.js";
import { i as it } from "./interaction-styles-DuizKgDH.js";
import { u as lt } from "./accessible-Db6mPmsR.js";
import { u as he } from "./use-prop-BQfR5v1d.js";
import { u as fe } from "./hooks-Bi6WwU8Q.js";
import { o as ct } from "./prop-types-CXduLMJE.js";
import { u as dt } from "./locale-DQ_PhFLX.js";
const ut = "YYYY-MM-DD", ht = /^(\d{4})-(\d{2})-(\d{2})$/, F = (e, t) => String(e).padStart(t, "0"), A = (e, t, r) => {
  const s = /* @__PURE__ */ new Date(0);
  return s.setFullYear(e, t, r), s.setHours(0, 0, 0, 0), s;
}, pe = (e, t, r) => {
  const s = A(e, t, r), o = s.getFullYear() === e, l = s.getMonth() === t, i = s.getDate() === r;
  return o && l && i;
}, w = (e) => {
  if (typeof e != "string") return null;
  const t = ht.exec(e.trim());
  if (!t) return null;
  const r = Number(t[1]), s = Number(t[2]) - 1, o = Number(t[3]);
  return pe(r, s, o) ? A(r, s, o) : null;
}, z = (e) => {
  const t = F(e.getFullYear(), 4), r = F(e.getMonth() + 1, 2), s = F(e.getDate(), 2);
  return `${t}-${r}-${s}`;
}, L = (e) => {
  const t = w(e);
  return t ? z(t) : null;
}, ft = () => z(/* @__PURE__ */ new Date()), v = (e, t) => {
  const r = w(e) ?? /* @__PURE__ */ new Date();
  return r.setDate(r.getDate() + t), z(r);
}, S = (e, t) => {
  const r = w(e) ?? /* @__PURE__ */ new Date(), s = r.getDate(), o = A(r.getFullYear(), r.getMonth() + t, 1), l = A(o.getFullYear(), o.getMonth() + 1, 0).getDate(), i = Math.min(s, l);
  return z(A(o.getFullYear(), o.getMonth(), i));
}, C = (e, t) => S(e, t * 12), p = (e) => e.slice(0, 7), U = (e) => `${e}-01`, gt = (e) => typeof e == "string" && /^\d{4}-\d{2}$/.test(e) && w(`${e}-01`) !== null, ge = (e, t, r) => t && e < t ? t : r && e > r ? r : e, me = (e, t, r) => {
  const s = !!t && e < t, o = !!r && e > r;
  return s || o;
}, mt = (e, t) => {
  const r = w(U(e)) ?? /* @__PURE__ */ new Date(), s = (r.getDay() - t + 7) % 7, o = z(r), l = [];
  for (const i of Array.from({ length: 42 }, (M, y) => y))
    l.push(v(o, i - s));
  return l;
}, pt = (e) => {
  const r = typeof e == "string" ? e.split("/") : Array.isArray(e) ? e : [], s = L(r[0]), o = L(r[1]);
  return [s, o];
}, yt = (e) => Array.isArray(e) ? L(e[0]) : L(e), ye = (e) => e[0] === null && e[1] === null ? null : `${e[0] ?? ""}/${e[1] ?? ""}`, bt = (e, t) => t ? { value: ye(e), start: e[0], end: e[1] } : { value: e[0], start: e[0], end: e[0] }, It = (e, t) => e[0] === t[0] && e[1] === t[1], ne = /YYYY|MM|DD/g, vt = (e) => {
  if (typeof e != "string") return !1;
  const t = e.match(ne) ?? [], r = t.length === 3, s = new Set(t).size === 3;
  return r && s;
}, Ot = (e) => vt(e) ? e : ut, be = (e) => {
  const t = [];
  let r = 0;
  for (const o of e.matchAll(ne)) {
    const l = o.index ?? 0;
    l > r && t.push({ kind: "literal", text: e.slice(r, l) }), t.push({ kind: "token", token: o[0] }), r = l + o[0].length;
  }
  return r < e.length && t.push({ kind: "literal", text: e.slice(r) }), t;
}, Pt = (e, t) => {
  const r = w(e);
  if (!r) return "";
  const s = {
    YYYY: F(r.getFullYear(), 4),
    MM: F(r.getMonth() + 1, 2),
    DD: F(r.getDate(), 2)
  };
  return t.replace(ne, (o) => s[o]);
}, Nt = (e, t) => {
  const r = be(t), s = {};
  let o = 0;
  for (const i of r) {
    if (i.kind === "literal") {
      if (!e.startsWith(i.text, o)) return null;
      o += i.text.length;
      continue;
    }
    const y = i.token.length, f = e.slice(o, o + y);
    if (!new RegExp(`^\\d{${y}}$`).test(f)) return null;
    s[i.token] = Number(f), o += y;
  }
  return o !== e.length || !pe(s.YYYY, s.MM - 1, s.DD) ? null : z(A(s.YYYY, s.MM - 1, s.DD));
}, wt = (e, t) => e === "MM" ? Number(t) > 1 : e === "DD" ? Number(t) > 3 : !1, Rt = (e, t, r) => {
  const s = be(t), o = s.filter((u) => u.kind === "token"), l = o.map(() => "");
  let i = 0;
  const M = (u) => l[u].length === o[u].token.length;
  for (const u of e) {
    if (!(i < o.length)) break;
    if (/\d/.test(u)) {
      const q = l[i].length === 0;
      l[i] += u, q && wt(o[i].token, u) && (l[i] = `0${u}`), M(i) && (i += 1);
      continue;
    }
    l[i].length > 0 && o[i].token !== "YYYY" && (l[i] = l[i].padStart(o[i].token.length, "0"), i += 1);
  }
  let y = "", f = 0;
  for (const u of s) {
    if (u.kind === "literal") {
      const D = f > 0 && M(f - 1);
      (f < o.length && l[f].length > 0 || D && !r.isDeleting) && (y += u.text);
      continue;
    }
    y += l[f], f += 1;
  }
  return y;
}, Dt = rt`
	:host {
		display: inline-block;
		width: fit-content;
		max-width: 100%;
		--tone: var(--accent-primary);
		--day-size: var(--z-calendar-cell-size, 2.25rem);
		--calendar-padding: var(--z-calendar-padding, var(--space-3));
		--calendar-width: 17.875rem;
	}
	:host([tone='secondary']) { --tone: var(--accent-secondary); }
	:host([tone='tertiary']) { --tone: var(--accent-tertiary); }
	:host([is-hidden]) { display: none; }

	.calendar {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		width: var(--calendar-width);
		padding: var(--calendar-padding);
		background: var(--z-calendar-bg, var(--surface-default));
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--z-calendar-radius, var(--radius-lg));
		color: var(--text-primary);
		font-size: var(--font-size-sm);
		user-select: none;
		-webkit-user-select: none;
	}
	:host([is-borderless]) { --calendar-padding: 0rem; --calendar-width: calc(17.875rem - 2px - var(--space-3) * 2); }
	:host([is-borderless]) .calendar {
		background: transparent;
		border: 0;
		border-radius: 0;
	}
	.calendar.is-disabled { opacity: var(--control-disabled-opacity); pointer-events: none; }

	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
	}
	.stepper {
		display: inline-flex;
		align-items: center;
		gap: var(--space-0-5);
		min-width: 0;
	}
	.title {
		padding-inline: var(--space-1);
		font-weight: var(--font-weight-semibold);
		font-size: var(--font-size-md);
		line-height: var(--line-height-tight);
		letter-spacing: -0.01em;
		white-space: nowrap;
	}
	.title { box-sizing: border-box; text-align: center; }
	.title.is-month { min-inline-size: 5.5rem; }
	.title.is-year { min-inline-size: 3rem; }
	.title.is-year { color: var(--text-secondary); font-variant-numeric: tabular-nums; }

	.arrow {
		display: grid;
		place-items: center;
		flex: 0 0 auto;
		width: 1.5rem;
		height: 1.5rem;
		padding: 0;
		background: transparent;
		border: 0;
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}
	.arrow:hover:not(:disabled) { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 8%, transparent); }
	.arrow:active:not(:disabled) { background: color-mix(in oklch, var(--tone) 14%, transparent); }
	.arrow:focus-visible { outline: 2px solid var(--border-focus); outline-offset: -2px; }
	.arrow:disabled { cursor: not-allowed; opacity: 0.35; }
	.arrow svg { width: 1rem; height: 1rem; fill: none; stroke: currentColor; stroke-width: var(--icon-stroke-width); stroke-linecap: round; stroke-linejoin: round; }
	:host(:dir(rtl)) .arrow svg { scale: -1 1; }

	.grid { display: flex; flex-direction: column; }
	.week { display: grid; grid-template-columns: repeat(7, 1fr); }
	.weekday {
		display: grid;
		place-items: center;
		height: 1.75rem;
		color: var(--text-secondary);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-medium);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.cell { position: relative; display: grid; height: var(--day-size); }
	.cell::before {
		content: '';
		position: absolute;
		inset-block: 0;
		inset-inline: 0;
		background: color-mix(in oklch, var(--tone) 14%, transparent);
		opacity: 0;
	}
	.cell.is-in-range::before,
	.cell.is-range-start::before,
	.cell.is-range-end::before { opacity: 1; }
	.cell.is-range-start::before { inset-inline-start: 50%; }
	.cell.is-range-end::before { inset-inline-end: 50%; }
	.cell.is-in-range:first-child::before { border-start-start-radius: var(--radius-md); border-end-start-radius: var(--radius-md); }
	.cell.is-in-range:last-child::before { border-start-end-radius: var(--radius-md); border-end-end-radius: var(--radius-md); }
	.cell.is-preview::before { background: color-mix(in oklch, var(--tone) 8%, transparent); }

	.day {
		position: relative;
		display: grid;
		place-items: center;
		width: 100%;
		height: 100%;
		padding: 0;
		background: transparent;
		border: 0;
		border-radius: var(--radius-md);
		color: var(--text-primary);
		font: inherit;
		font-variant-numeric: tabular-nums;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}
	.day:hover:not(.is-selected):not(.is-disabled) { background: color-mix(in oklch, var(--text-primary) 8%, transparent); }
	.day:focus-visible { outline: 2px solid var(--border-focus); outline-offset: 1px; z-index: 1; }
	.day.is-outside { color: var(--text-secondary); }
	.day.is-today::after {
		content: '';
		position: absolute;
		inset-block-end: 0.3125rem;
		inset-inline-start: 50%;
		width: 0.25rem;
		height: 0.25rem;
		margin-inline-start: -0.125rem;
		border-radius: var(--radius-full);
		background: var(--tone);
	}
	.day.is-selected { background: var(--tone); color: var(--on-accent); font-weight: var(--font-weight-semibold); }
	.day.is-selected.is-today::after { background: var(--on-accent); }
	.day.is-disabled { opacity: 0.35; cursor: not-allowed; }
	.day.is-selected.is-outside { color: var(--on-accent); }
	:host([tone='secondary']) .day.is-selected { color: var(--on-secondary, oklch(from var(--tone) var(--on-tone-lightness) calc(c * var(--on-tone-chroma)) h)); }
	:host([tone='tertiary']) .day.is-selected { color: oklch(from var(--tone) var(--on-tone-lightness) calc(c * var(--on-tone-chroma)) h); }
`, kt = (e) => {
  const t = Number(e);
  return Number.isInteger(t) && t >= 0 && t <= 6 ? t : 0;
}, xt = (e, t) => {
  var s;
  if (typeof t == "string" && t) return t;
  const r = (s = e.closest("[lang]")) == null ? void 0 : s.getAttribute("lang");
  if (r) return r;
}, te = (e) => e.filter(Boolean).join(" "), St = (e, t, r) => e ? t ? { low: e, high: t, isPreview: !1 } : r ? r < e ? { low: r, high: e, isPreview: !0 } : { low: e, high: r, isPreview: !0 } : null : null, Mt = at(
  (e) => {
    const t = st(), r = dt(), s = ue(), o = ue(!1), l = he("value"), i = he("month"), M = l[0], y = l[1], f = i[0], u = i[1], I = fe(null), D = I[0], O = I[1], G = fe(null), q = G[0], P = G[1], N = !!e.isRange, re = !!e.isDisabled, ve = !!e.isReadOnly, T = L(e.min), B = L(e.max), ae = kt(e.firstDayOfWeek), R = xt(t.current, e.locale), E = ft(), se = yt(M), oe = N ? pt(M) : [se, se], g = oe[0], Z = oe[1], j = N && g !== null && Z === null, we = ge(g ?? E, T, B), x = gt(f) ? f : p(we), b = U(x), V = mt(x, ae), De = new Intl.DateTimeFormat(R, { month: "long" }), ke = new Intl.DateTimeFormat(R, { year: "numeric" }), xe = new Intl.DateTimeFormat(R, { weekday: "short" }), Se = new Intl.DateTimeFormat(R, { weekday: "long" }), Me = new Intl.DateTimeFormat(R, { weekday: "long", year: "numeric", month: "long", day: "numeric" }), ie = w(b), Ye = De.format(ie), Te = ke.format(ie), Be = V.slice(0, 7).map((n) => {
      const a = w(n);
      return { iso: n, short: xe.format(a), long: Se.format(a) };
    }), Fe = D !== null && V.includes(D), Ae = g !== null && V.includes(g), Le = V.includes(E), ze = b, Ie = Le && p(E) === x ? E : ze, Oe = Ae && p(g) === x ? g : Ie, W = Fe ? D : Oe, m = St(g, Z, j ? q : null), le = m !== null && m.low !== m.high, Pe = (n) => {
      const a = w(n), d = p(n) !== x, h = me(n, T, B), Y = n === g || n === Z, de = n === E, Je = m !== null && n === m.low, Qe = m !== null && n === m.high, Xe = m !== null && n > m.low && n < m.high, et = m !== null && m.isPreview, tt = te([
        "cell",
        Xe && "is-in-range",
        le && Je && "is-range-start",
        le && Qe && "is-range-end",
        et && "is-preview"
      ]), nt = te([
        "day",
        d && "is-outside",
        de && "is-today",
        Y && "is-selected",
        h && "is-disabled"
      ]);
      return {
        iso: n,
        label: Me.format(a),
        dayNumber: a.getDate(),
        cellClass: tt,
        dayClass: nt,
        isDisabled: h,
        isSelected: Y,
        isToday: de,
        isTabbable: n === W
      };
    }, Ne = Array.from({ length: 6 }, (n, a) => V.slice(a * 7, a * 7 + 7).map(Pe)), K = (n) => {
      const a = U(p(n)), d = v(S(a, 1), -1), h = T !== null && d < T, k = B !== null && a > B;
      return !h && !k;
    }, Re = K(S(b, -1)), Ee = K(S(b, 1)), Ve = K(C(b, -1)), $e = K(C(b, 1)), J = (n) => {
      n !== x && (u(n), e.monthchange({ month: n }));
    }, Ce = (n) => {
      const a = p(n), d = U(a);
      J(a);
      const h = Number((D ?? W ?? b).slice(8, 10)), k = v(d, h - 1), Y = p(k) === a ? k : v(S(d, 1), -1);
      O(Y);
    }, H = (n, a) => {
      const d = a === "month" ? S(b, n) : C(b, n);
      Ce(d);
    }, Q = (n, a) => {
      const d = N ? ye(n) : n[0], h = bt(n, N);
      y(d), e.input(h), a && e.change(h);
    }, Ge = (n) => {
      if (!(!re && !ve && !me(n, T, B))) return;
      if (O(n), P(null), p(n) !== x && J(p(n)), !N) {
        Q([n, null], !0);
        return;
      }
      if (!j) {
        Q([n, null], !1);
        return;
      }
      const h = g, _ = n < h ? [n, h] : [h, n];
      Q(_, !0);
    }, je = (n) => {
      const a = s.current;
      return a ? a.querySelector(`[data-iso="${n}"]`) : null;
    };
    ee(() => {
      if (!o.current) return;
      const n = D ?? W, a = n ? je(n) : null;
      a && (o.current = !1, a.focus());
    });
    const We = (n) => {
      const a = ge(n, T, B);
      o.current = !0, O(a), p(a) !== x && J(p(a)), j && P(a);
    }, Ke = () => getComputedStyle(t.current).direction === "rtl" ? -1 : 1, He = (n) => {
      const a = D ?? W ?? b, d = Ke(), k = (w(a).getDay() - ae + 7) % 7, Y = {
        ArrowLeft: v(a, -1 * d),
        ArrowRight: v(a, d),
        ArrowUp: v(a, -7),
        ArrowDown: v(a, 7),
        Home: v(a, -k),
        End: v(a, 6 - k),
        PageUp: n.shiftKey ? C(a, -1) : S(a, -1),
        PageDown: n.shiftKey ? C(a, 1) : S(a, 1)
      }[n.key];
      Y && (n.preventDefault(), We(Y));
    }, _e = () => P(null), Ue = (n) => {
      j && P(n);
    };
    ee(() => {
      const n = t.current;
      n.focus = () => {
        var d;
        const a = (d = s.current) == null ? void 0 : d.querySelector('.day[tabindex="0"]');
        a == null || a.focus();
      };
    }, []), ee(() => {
      g && u(p(g));
    }, [g]);
    const qe = lt() || r("calendar"), Ze = te(["calendar", re && "is-disabled"]), ce = "z-calendar-title";
    return /* @__PURE__ */ c("host", { shadowDom: { delegatesFocus: !0 }, children: /* @__PURE__ */ $("div", { class: Ze, part: "base", role: "group", "aria-label": qe, children: [
      /* @__PURE__ */ $("div", { class: "header", part: "header", children: [
        /* @__PURE__ */ $("div", { class: "stepper", children: [
          /* @__PURE__ */ c("button", { class: "arrow", type: "button", "aria-label": r("previousMonth"), disabled: !Re, onclick: () => H(-1, "month"), children: /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c("polyline", { points: "15 18 9 12 15 6" }) }) }),
          /* @__PURE__ */ c("span", { class: "title is-month", part: "title", id: ce, "aria-live": "polite", children: Ye }),
          /* @__PURE__ */ c("button", { class: "arrow", type: "button", "aria-label": r("nextMonth"), disabled: !Ee, onclick: () => H(1, "month"), children: /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c("polyline", { points: "9 18 15 12 9 6" }) }) })
        ] }),
        /* @__PURE__ */ $("div", { class: "stepper", children: [
          /* @__PURE__ */ c("button", { class: "arrow", type: "button", "aria-label": r("previousYear"), disabled: !Ve, onclick: () => H(-1, "year"), children: /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c("polyline", { points: "15 18 9 12 15 6" }) }) }),
          /* @__PURE__ */ c("span", { class: "title is-year", part: "title", "aria-live": "polite", children: Te }),
          /* @__PURE__ */ c("button", { class: "arrow", type: "button", "aria-label": r("nextYear"), disabled: !$e, onclick: () => H(1, "year"), children: /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ c("polyline", { points: "9 18 15 12 9 6" }) }) })
        ] })
      ] }),
      /* @__PURE__ */ $("div", { ref: s, class: "grid", part: "body", role: "grid", "aria-labelledby": ce, onkeydown: He, onpointerleave: _e, children: [
        /* @__PURE__ */ c("div", { class: "week", part: "row", role: "row", children: Be.map((n) => /* @__PURE__ */ c("span", { class: "weekday", role: "columnheader", "aria-label": n.long, children: n.short }, n.iso)) }),
        Ne.map((n) => /* @__PURE__ */ c("div", { class: "week", part: "row", role: "row", children: n.map((a) => /* @__PURE__ */ c("div", { class: a.cellClass, part: "cell", role: "gridcell", "aria-selected": a.isSelected ? "true" : "false", children: /* @__PURE__ */ c(
          "button",
          {
            class: a.dayClass,
            part: "day",
            type: "button",
            "data-iso": a.iso,
            tabindex: a.isTabbable ? 0 : -1,
            "aria-label": a.label,
            "aria-current": a.isToday ? "date" : void 0,
            "aria-disabled": a.isDisabled ? "true" : void 0,
            onclick: () => Ge(a.iso),
            onpointerenter: () => Ue(a.iso),
            children: a.dayNumber
          }
        ) }, a.iso)) }, n[0].iso))
      ] })
    ] }) });
  },
  {
    props: {
      value: { type: String, reflect: !0 },
      month: { type: String, reflect: !0 },
      min: { type: String, reflect: !0 },
      max: { type: String, reflect: !0 },
      firstDayOfWeek: { type: Number, reflect: !0 },
      locale: String,
      tone: { type: ct("primary", "secondary", "tertiary"), reflect: !0 },
      isRange: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isReadOnly: { type: Boolean, reflect: !0 },
      isBorderless: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      input: X({ bubbles: !0, composed: !0 }),
      change: X({ bubbles: !0, composed: !0 }),
      monthchange: X({ bubbles: !0, composed: !0 })
    },
    styles: [Dt, it]
  }
);
ot("z-calendar", Mt);
export {
  Mt as Z,
  v as a,
  It as b,
  bt as c,
  pt as d,
  yt as e,
  Pt as f,
  ft as g,
  ge as h,
  me as i,
  p as j,
  Rt as m,
  L as n,
  Nt as p,
  Ot as r,
  ye as t
};
