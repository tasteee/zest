import { c as fe, a as pe, e as F, u as be, f as q, k as z, o as C, j as l } from "../chunks/define-element-Cn3i3xWi.js";
import { h as Y, s as he, a as me, b as ge, c as ye } from "../chunks/overlay-BLgwMxw8.js";
import { i as xe } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as ke, u as we, d as De } from "../chunks/form-control-B5PNRvZk.js";
import { s as ze, d as Ce, a as Le } from "../chunks/accessible-Db6mPmsR.js";
import { u as Oe, e as Be } from "../chunks/field-link-O-QCzj4e.js";
import { u as Se, a as je, r as _ } from "../chunks/group-context-W2CmkHqc.js";
import { u as ee } from "../chunks/use-prop-BQfR5v1d.js";
import { u as S } from "../chunks/hooks-Bi6WwU8Q.js";
import { t as Ve } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { o as j, l as re } from "../chunks/prop-types-CXduLMJE.js";
import { u as Ie } from "../chunks/locale-DQ_PhFLX.js";
import { c as Ae, m as Pe, O as Re, s as Fe } from "../chunks/option-context-CwG0xsA4.js";
const qe = fe`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host {
		display: inline-flex;
		position: relative;
		width: 100%;
		min-width: 0;
		--tone: var(--accent-primary-text, var(--accent-primary));
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-inline]) {
		width: auto;
	}

	:host([is-hidden]) {
		display: none;
	}

	.field {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		width: 100%;
		box-sizing: border-box;
		background: var(--z-combobox-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-combobox-border-color, var(--border-default));
		border-radius: var(--z-combobox-radius, var(--radius-md));
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}

	/* matches z-input's scale — a combobox is a text field first, and the two
	   sit side by side in forms often enough that they must share a baseline. */
	.field.is-xs {
		height: var(--control-height-xs);
		padding-inline: var(--space-2-5);
		border-radius: var(--z-combobox-radius, var(--radius-sm));
	}
	.field.is-sm {
		height: var(--control-height-sm);
		padding-inline: var(--space-3);
	}
	.field.is-md {
		height: var(--control-height-md);
		padding-inline: var(--space-3-5);
	}
	.field.is-lg {
		height: var(--control-height-lg);
		padding-inline: var(--space-4);
	}

	.field.is-xs input {
		font-size: var(--font-size-xs);
	}
	.field.is-sm input {
		font-size: var(--font-size-sm);
	}
	.field.is-lg input {
		font-size: var(--font-size-md);
	}

	.field.is-filled {
		background: var(--z-combobox-bg, var(--surface-subtle));
		border-color: var(--z-combobox-border-color, transparent);
	}

	.field.is-subtle {
		background: var(--z-combobox-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-combobox-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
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

	.field.is-open {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
	}

	.field.is-filled.is-open {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.field.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.field.is-ghost.is-open,
	.field.is-ghost:active {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-invalid:not(.is-ghost) {
		border-color: var(--status-danger);
	}

	.field.is-ghost.is-invalid {
		background: color-mix(in oklch, var(--status-danger) 18%, transparent);
	}

	.field.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	input {
		flex: 1 1 auto;
		min-width: 0;
		appearance: none;
		background: transparent;
		border: none;
		outline: none;
		color: var(--text-primary);
		font-family: inherit;
		font-size: inherit;
	}

	input::placeholder {
		color: var(--text-secondary);
		user-select: none;
		-webkit-user-select: none;
	}

	.chevron {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--text-secondary);
		transition: transform var(--motion-fast) var(--ease-enter);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		cursor: pointer;
	}

	.field.is-open .chevron {
		transform: rotate(180deg);
		color: var(--tone);
	}

	.panel {
		position: fixed;
		margin: 0;
		box-sizing: border-box;
		/* physical: shared/overlay.ts positions the panel from measured rects */
		top: 0;
		left: 0; /* physical */
		right: auto; /* physical */
		bottom: auto;
		z-index: var(--layer-menu);
		background: var(--surface-overlay);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-overlay);
		padding: var(--space-1-5);
		max-height: var(--z-combobox-max-height, 16rem);
		overflow-y: auto;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.option {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-sm);
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		cursor: pointer;
		user-select: none;
		white-space: nowrap;
	}

	.option.is-active {
		background: color-mix(in oklch, var(--tone) 14%, transparent);
		color: var(--tone);
	}

	.option.is-selected {
		color: var(--tone);
		font-weight: var(--font-weight-semibold);
	}

	.option.is-disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.empty {
		padding: var(--space-2-5);
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
		text-align: center;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1);
		flex: 1 1 auto;
		min-width: 0;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		padding: 0 var(--space-1-5);
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
		color: var(--tone);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-normal);
	}

	.chip-remove {
		border: 0;
		padding: 0;
		background: transparent;
		color: inherit;
		cursor: pointer;
		font-size: 0.875em;
		line-height: var(--line-height-none);
	}

	.clear-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.25rem;
		height: 1.25rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
	}
	.clear-btn:hover { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 8%, transparent); }
	.clear-btn svg { width: 0.875rem; height: 0.875rem; stroke: currentColor; stroke-width: var(--icon-stroke-width); stroke-linecap: round; stroke-linejoin: round; fill: none; }

	.create-opt {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-2-5);
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--tone);
		font: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-align: start;
		cursor: pointer;
		width: 100%;
	}
	.create-opt:hover { background: color-mix(in oklch, var(--tone) 12%, transparent); }
`, Ee = (t) => t === "xs" ? "is-xs" : t === "sm" ? "is-sm" : t === "lg" ? "is-lg" : "is-md", te = pe(
  (t) => {
    var X;
    const m = Ie(), x = be(), L = q(), E = q(), [u, g] = ee("value"), [M, O] = ee("values"), k = !!t.isMultiple, c = k ? Array.isArray(M) ? M : u ? u.split(",").map((e) => e.trim()).filter(Boolean) : [] : u != null && u !== "" ? [u] : [], oe = q(u), [a, p] = S(!1), [b, v] = S(""), [n, w] = S(-1), [$, T] = S(0), V = Se(), U = je(t.size, V);
    z(() => {
      const e = x.current, r = new MutationObserver(() => T((o) => o + 1));
      return r.observe(e, {
        childList: !0,
        subtree: !0,
        characterData: !0,
        attributes: !0,
        attributeFilter: ["value", "label", "description", "keywords", "is-disabled", "is-hidden"]
      }), () => r.disconnect();
    }, []);
    const Q = Array.isArray(t.options) ? t.options : [], B = Ae(x.current), y = B.length > 0 && Q.length === 0, D = y ? B.map((e) => ({ value: e.value, label: e.label, isDisabled: e.isDisabled })) : Q, H = D.find((e) => e.value === u), K = c.length > 0, { isFormDisabled: ae, isInvalid: ie, isUserInvalid: I, validationMessage: ne } = we({
      value: u ?? "",
      isDisabled: _(t.isDisabled, V),
      control: L,
      validity: t.isRequired && !K ? { flags: { valueMissing: !0 }, message: m("selectAnItemInTheList") } : { flags: {} },
      onReset: () => {
        g(oe.current), v("");
      },
      onRestore: (e) => {
        typeof e == "string" && g(e);
      }
    }), s = _(t.isDisabled, V, ae), { accessibleName: G, descriptionText: N, errorText: Z } = Oe({
      isRequired: t.isRequired,
      isDisabled: s,
      size: U,
      isInvalid: ie,
      isUserInvalid: I,
      validationMessage: ne
    }), J = t.filter === "none", i = b && !J ? y ? B.filter((e) => Pe(e.label, b, e.description, e.keywords)).map((e) => ({ value: e.value, label: e.label, isDisabled: e.isDisabled })) : D.filter((e) => e.label.toLowerCase().includes(b.toLowerCase())) : D, f = b.trim(), A = !!(t.canCreate && f && !D.some((e) => e.label.toLowerCase() === f.toLowerCase() || e.value.toLowerCase() === f.toLowerCase()));
    z(() => {
      if (!a) return;
      const e = (r) => {
        r.composedPath().includes(x.current) || (p(!1), v(""));
      };
      return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
    }, [a]), z(() => {
      const e = E.current;
      if (!e) return;
      if (!a) {
        Y(e);
        return;
      }
      he(e);
      const r = me(x.current, e, () => {
        e.style.width = `${x.current.getBoundingClientRect().width}px`, ge(e, ye(x.current, e, { placement: "bottom-start", offset: 6, padding: 8 }));
      });
      return () => {
        r(), Y(e);
      };
    }, [a, b]);
    const P = (e) => {
      if (!(s || e.isDisabled)) {
        if (k) {
          const o = c.includes(e.value) ? c.filter((d) => d !== e.value) : [...c, e.value];
          O(o), g(o.join(",")), t.change({ value: o.join(","), values: o }), v("");
          return;
        }
        e.value !== u && (g(e.value), t.change({ value: e.value, values: [e.value] })), p(!1), v("");
      }
    }, se = () => {
      if (!(!A || s)) {
        if (t.create({ value: f }), k) {
          const e = c.includes(f) ? c : [...c, f];
          O(e), g(e.join(",")), t.change({ value: e.join(","), values: e });
        } else
          g(f), t.change({ value: f, values: [f] }), p(!1);
        v("");
      }
    }, le = (e) => {
      var r;
      e.stopPropagation(), !s && (g(""), k && O([]), v(""), t.change({ value: "", values: [] }), (r = L.current) == null || r.focus());
    };
    Re.useProvider({
      inList: y,
      selectedValuesKey: Fe(c),
      activeValue: a && i[n] ? i[n].value : void 0,
      query: b,
      isFiltering: !J,
      isDisabled: s,
      selectOption: (e) => {
        const r = i.find((o) => o.value === e) ?? D.find((o) => o.value === e);
        r && P(r);
      },
      highlightOption: (e) => {
        const r = i.findIndex((o) => o.value === e);
        r >= 0 && w(r);
      }
    });
    const h = i.flatMap((e, r) => e.isDisabled ? [] : [r]), R = (e = h[0]) => {
      if (s || a) return;
      const r = h.find((o) => c.includes(i[o].value));
      p(!0), w(r ?? e ?? -1);
    }, W = a ? (X = i[n]) == null ? void 0 : X.value : void 0;
    z(() => {
      var r;
      const e = L.current;
      !e || !y || !("ariaActiveDescendantElement" in e) || (e.ariaActiveDescendantElement = ((r = B.find((o) => o.value === W)) == null ? void 0 : r.el) ?? null);
    }, [y, W, $]), z(() => {
      s && (p(!1), v(""));
    }, [s]), z(() => {
      var e, r;
      a && (!i[n] || i[n].isDisabled ? w(h[0] ?? -1) : y || (r = (e = x.current.shadowRoot) == null ? void 0 : e.querySelector(`#option-${n}`)) == null || r.scrollIntoView({ block: "nearest" }));
    }, [a, n, b, t.options, $]);
    const ce = (e) => {
      if (!s) {
        if (e.key === "Escape" || e.key === "Tab") {
          e.key === "Escape" && a && (e.preventDefault(), e.stopPropagation()), p(!1), v("");
          return;
        }
        if (e.key === "Enter" && a) {
          e.preventDefault(), i[n] && P(i[n]);
          return;
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          if (e.preventDefault(), !a) {
            R(e.key === "ArrowUp" ? h.at(-1) : h[0]);
            return;
          }
          const r = h.indexOf(n);
          w(h[(r + (e.key === "ArrowDown" ? 1 : -1) + h.length) % h.length] ?? -1);
        }
      }
    }, de = ["field", Ee(U)].concat(t.kind && t.kind !== "outline" ? [`is-${t.kind}`] : []).concat(a ? ["is-open"] : []).concat(I ? ["is-invalid"] : []).concat(s ? ["is-disabled"] : []).join(" "), ue = k || a ? b : H ? H.label : "";
    return /* @__PURE__ */ C("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ C("div", { part: "base", class: de, children: [
        k && c.length > 0 && /* @__PURE__ */ l("span", { class: "chips", children: c.map((e) => {
          const r = D.find((d) => d.value === e), o = (r == null ? void 0 : r.label) ?? e;
          return /* @__PURE__ */ C("span", { class: "chip", children: [
            /* @__PURE__ */ l("span", { children: o }),
            /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                tabindex: -1,
                class: "chip-remove",
                "aria-label": m("removeItem", { label: o }),
                onmousedown: (d) => d.preventDefault(),
                onclick: () => {
                  const d = c.filter((ve) => ve !== e);
                  O(d), g(d.join(",")), t.change({ value: d.join(","), values: d });
                },
                children: "×"
              }
            )
          ] }, e);
        }) }),
        /* @__PURE__ */ l(
          "input",
          {
            ref: L,
            part: "control",
            type: "text",
            value: ue,
            placeholder: t.placeholder || m("searchPlaceholder"),
            disabled: s,
            role: "combobox",
            "aria-required": t.isRequired ? "true" : void 0,
            "aria-label": G,
            "aria-describedby": Ce(N, Z),
            "aria-invalid": I ? "true" : void 0,
            "aria-expanded": a ? "true" : "false",
            "aria-autocomplete": "list",
            "aria-controls": "combobox-options",
            "aria-activedescendant": a && n >= 0 && !y ? `option-${n}` : void 0,
            onblur: () => {
              p(!1), v("");
            },
            onfocus: () => R(),
            onclick: () => R(),
            oninput: (e) => {
              const r = e.target.value;
              v(r), w(-1), p(!0), t.search({ query: r });
            },
            onkeydown: ce
          }
        ),
        t.canClear && K && !s && /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            part: "close",
            class: "clear-btn",
            "aria-label": m("clearInput"),
            onmousedown: (e) => e.preventDefault(),
            onclick: le,
            children: /* @__PURE__ */ C("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ l("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
              /* @__PURE__ */ l("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
            ] })
          }
        ),
        /* @__PURE__ */ l(
          "svg",
          {
            part: "icon",
            class: "chevron",
            viewBox: "0 0 24 24",
            onmousedown: (e) => e.preventDefault(),
            onclick: () => {
              var e;
              s || (p(!a), (e = L.current) == null || e.focus());
            },
            children: /* @__PURE__ */ l("polyline", { points: "6 9 12 15 18 9" })
          }
        )
      ] }),
      /* @__PURE__ */ C(
        "div",
        {
          ref: E,
          part: "panel",
          popover: "manual",
          id: "combobox-options",
          class: "panel",
          role: i.length > 0 ? "listbox" : void 0,
          "aria-label": i.length > 0 ? G || m("options") : void 0,
          children: [
            /* @__PURE__ */ l("slot", { onslotchange: () => T((e) => e + 1) }),
            t.isLoading && /* @__PURE__ */ C("div", { class: "empty", role: "status", children: [
              m("loading"),
              "…"
            ] }),
            !t.isLoading && i.length === 0 && !A && /* @__PURE__ */ l("div", { class: "empty", role: "status", children: m("noMatches") }),
            !y && !t.isLoading && i.map((e, r) => {
              const o = ["option"].concat(r === n ? ["is-active"] : []).concat(e.value === u ? ["is-selected"] : []).concat(e.isDisabled ? ["is-disabled"] : []).join(" ");
              return /* @__PURE__ */ l(
                "div",
                {
                  part: "option",
                  class: o,
                  role: "option",
                  id: `option-${r}`,
                  "aria-disabled": e.isDisabled ? "true" : void 0,
                  "aria-selected": e.value === u ? "true" : "false",
                  onmouseenter: () => !e.isDisabled && w(r),
                  onmousedown: (d) => d.preventDefault(),
                  onclick: () => P(e),
                  children: e.label
                },
                e.value
              );
            }),
            !t.isLoading && A && /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                class: "create-opt",
                onmousedown: (e) => e.preventDefault(),
                onclick: se,
                children: m("createOption", { value: f })
              }
            )
          ]
        }
      ),
      Le(N, Z)
    ] });
  },
  {
    props: {
      ...ke,
      value: { type: String, reflect: !0 },
      values: { type: re() },
      name: { type: String, reflect: !0 },
      placeholder: String,
      options: { type: re() },
      filter: { type: j("contains", "none"), reflect: !0 },
      kind: { type: j("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: j("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: j("primary", "secondary", "tertiary"), reflect: !0 },
      isMultiple: { type: Boolean, reflect: !0 },
      canClear: { type: Boolean, reflect: !0 },
      canCreate: { type: Boolean, reflect: !0 },
      isLoading: { type: Boolean, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isInline: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      change: F({ bubbles: !0, composed: !0 }),
      search: F({ bubbles: !0, composed: !0 }),
      create: F({ bubbles: !0, composed: !0 })
    },
    styles: [Ve, qe, xe, ze],
    form: !0
  }
);
Be(te);
De("z-combobox", te);
export {
  te as ZCombobox
};
