// @ts-self-types="./z-combobox.d.ts"
import { c as de, a as ue, e as F, u as ve, f as q, k as C, o as D, j as s } from "../chunks/define-element-Cn3i3xWi.js";
import { h as Z, s as fe, a as pe, b as be, c as he } from "../chunks/overlay-BLgwMxw8.js";
import { i as me } from "../chunks/interaction-styles-DuizKgDH.js";
import { c as ge, u as ye, d as xe } from "../chunks/form-control-DBapV-w-.js";
import { s as ke, d as we, a as ze } from "../chunks/accessible-Db6mPmsR.js";
import { u as De, e as Ce } from "../chunks/field-link-O-QCzj4e.js";
import { u as Le, a as Oe, r as J } from "../chunks/group-context-W2CmkHqc.js";
import { u as W } from "../chunks/use-prop-BQfR5v1d.js";
import { u as B } from "../chunks/hooks-Bi6WwU8Q.js";
import { t as Be } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { o as S, l as X } from "../chunks/prop-types-CXduLMJE.js";
import { u as Se } from "../chunks/locale-DQ_PhFLX.js";
import { c as je, m as Ve, O as Ie, s as Pe } from "../chunks/option-context-CwG0xsA4.js";
const Re = de`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host {
		display: inline-flex;
		position: relative;
		width: 100%;
		min-width: 0;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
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
`, Fe = (t) => t === "xs" ? "is-xs" : t === "sm" ? "is-sm" : t === "lg" ? "is-lg" : "is-md", Y = ue(
  (t) => {
    const h = Se(), y = ve(), L = q(), A = q(), [d, m] = W("value"), [M, O] = W("values"), k = !!t.isMultiple, u = k ? Array.isArray(M) ? M : d ? d.split(",").map((e) => e.trim()).filter(Boolean) : [] : d != null && d !== "" ? [d] : [], _ = q(d), [a, v] = B(!1), [b, f] = B(""), [l, x] = B(-1), [ee, E] = B(0), j = Le(), $ = Oe(t.size, j);
    C(() => {
      const e = y.current, r = new MutationObserver(() => E((o) => o + 1));
      return r.observe(e, {
        childList: !0,
        subtree: !0,
        characterData: !0,
        attributes: !0,
        attributeFilter: ["value", "label", "description", "keywords", "is-disabled", "is-hidden"]
      }), () => r.disconnect();
    }, []);
    const T = Array.isArray(t.options) ? t.options : [], V = je(y.current), w = V.length > 0 && T.length === 0, z = w ? V.map((e) => ({ value: e.value, label: e.label, isDisabled: e.isDisabled })) : T, U = z.find((e) => e.value === d), Q = u.length > 0, { isFormDisabled: re, isInvalid: te, isUserInvalid: I, validationMessage: oe } = ye({
      value: d ?? "",
      isDisabled: J(t.isDisabled, j),
      control: L,
      validity: t.isRequired && !Q ? { flags: { valueMissing: !0 }, message: h("selectAnItemInTheList") } : { flags: {} },
      onReset: () => {
        m(_.current), f("");
      },
      onRestore: (e) => {
        typeof e == "string" && m(e);
      }
    }), i = J(t.isDisabled, j, re), { accessibleName: H, descriptionText: K, errorText: G } = De({
      isRequired: t.isRequired,
      isDisabled: i,
      size: $,
      isInvalid: te,
      isUserInvalid: I,
      validationMessage: oe
    }), N = t.filter === "none", n = b && !N ? w ? V.filter((e) => Ve(e.label, b, e.description, e.keywords)).map((e) => ({ value: e.value, label: e.label, isDisabled: e.isDisabled })) : z.filter((e) => e.label.toLowerCase().includes(b.toLowerCase())) : z, p = b.trim(), P = !!(t.canCreate && p && !z.some((e) => e.label.toLowerCase() === p.toLowerCase() || e.value.toLowerCase() === p.toLowerCase()));
    C(() => {
      if (!a) return;
      const e = (r) => {
        r.composedPath().includes(y.current) || (v(!1), f(""));
      };
      return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
    }, [a]), C(() => {
      const e = A.current;
      if (!e) return;
      if (!a) {
        Z(e);
        return;
      }
      fe(e);
      const r = pe(y.current, e, () => {
        e.style.width = `${y.current.getBoundingClientRect().width}px`, be(e, he(y.current, e, { placement: "bottom-start", offset: 6, padding: 8 }));
      });
      return () => {
        r(), Z(e);
      };
    }, [a, b]);
    const R = (e) => {
      if (!(i || e.isDisabled)) {
        if (k) {
          const o = u.includes(e.value) ? u.filter((c) => c !== e.value) : [...u, e.value];
          O(o), m(o.join(",")), t.change({ value: o.join(","), values: o }), f("");
          return;
        }
        e.value !== d && (m(e.value), t.change({ value: e.value, values: [e.value] })), v(!1), f("");
      }
    }, ae = () => {
      if (!(!P || i)) {
        if (t.create({ value: p }), k) {
          const e = u.includes(p) ? u : [...u, p];
          O(e), m(e.join(",")), t.change({ value: e.join(","), values: e });
        } else
          m(p), t.change({ value: p, values: [p] }), v(!1);
        f("");
      }
    }, ie = (e) => {
      var r;
      e.stopPropagation(), !i && (m(""), k && O([]), f(""), t.change({ value: "", values: [] }), (r = L.current) == null || r.focus());
    };
    Ie.useProvider({
      inList: w,
      selectedValuesKey: Pe(u),
      activeValue: a && n[l] ? n[l].value : void 0,
      query: b,
      isFiltering: !N,
      isDisabled: i,
      selectOption: (e) => {
        const r = n.find((o) => o.value === e) ?? z.find((o) => o.value === e);
        r && R(r);
      },
      highlightOption: (e) => {
        const r = n.findIndex((o) => o.value === e);
        r >= 0 && x(r);
      }
    });
    const g = n.flatMap((e, r) => e.isDisabled ? [] : [r]);
    C(() => {
      i && (v(!1), f(""));
    }, [i]), C(() => {
      var e, r;
      a && (!n[l] || n[l].isDisabled ? x(g[0] ?? -1) : w || (r = (e = y.current.shadowRoot) == null ? void 0 : e.querySelector(`#option-${l}`)) == null || r.scrollIntoView({ block: "nearest" }));
    }, [a, l, b, t.options, ee]);
    const ne = (e) => {
      if (!i) {
        if (e.key === "Escape" || e.key === "Tab") {
          e.key === "Escape" && a && (e.preventDefault(), e.stopPropagation()), v(!1), f("");
          return;
        }
        if (e.key === "Enter" && a) {
          e.preventDefault(), n[l] && R(n[l]);
          return;
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          if (e.preventDefault(), !a) {
            v(!0), x((e.key === "ArrowUp" ? g.at(-1) : g[0]) ?? -1);
            return;
          }
          const r = g.indexOf(l);
          x(g[(r + (e.key === "ArrowDown" ? 1 : -1) + g.length) % g.length] ?? -1);
        }
      }
    }, se = ["field", Fe($)].concat(t.kind && t.kind !== "outline" ? [`is-${t.kind}`] : []).concat(a ? ["is-open"] : []).concat(I ? ["is-invalid"] : []).concat(i ? ["is-disabled"] : []).join(" "), le = k || a ? b : U ? U.label : "";
    return /* @__PURE__ */ D("host", { shadowDom: { delegatesFocus: !0 }, children: [
      /* @__PURE__ */ D("div", { part: "base", class: se, children: [
        k && u.length > 0 && /* @__PURE__ */ s("span", { class: "chips", children: u.map((e) => {
          const r = z.find((c) => c.value === e), o = (r == null ? void 0 : r.label) ?? e;
          return /* @__PURE__ */ D("span", { class: "chip", children: [
            /* @__PURE__ */ s("span", { children: o }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                tabindex: -1,
                class: "chip-remove",
                "aria-label": h("removeItem", { label: o }),
                onmousedown: (c) => c.preventDefault(),
                onclick: () => {
                  const c = u.filter((ce) => ce !== e);
                  O(c), m(c.join(",")), t.change({ value: c.join(","), values: c });
                },
                children: "×"
              }
            )
          ] }, e);
        }) }),
        /* @__PURE__ */ s(
          "input",
          {
            ref: L,
            part: "control",
            type: "text",
            value: le,
            placeholder: t.placeholder || h("searchPlaceholder"),
            disabled: i,
            role: "combobox",
            "aria-required": t.isRequired ? "true" : void 0,
            "aria-label": H,
            "aria-describedby": we(K, G),
            "aria-invalid": I ? "true" : void 0,
            "aria-expanded": a ? "true" : "false",
            "aria-autocomplete": "list",
            "aria-controls": "combobox-options",
            "aria-activedescendant": a && l >= 0 && !w ? `option-${l}` : void 0,
            onblur: () => {
              v(!1), f("");
            },
            onfocus: () => {
              i || (v(!0), x(g[0] ?? -1));
            },
            oninput: (e) => {
              const r = e.target.value;
              f(r), x(-1), v(!0), t.search({ query: r });
            },
            onkeydown: ne
          }
        ),
        t.canClear && Q && !i && /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            part: "close",
            class: "clear-btn",
            "aria-label": h("clearInput"),
            onmousedown: (e) => e.preventDefault(),
            onclick: ie,
            children: /* @__PURE__ */ D("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
              /* @__PURE__ */ s("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
              /* @__PURE__ */ s("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
            ] })
          }
        ),
        /* @__PURE__ */ s(
          "svg",
          {
            part: "icon",
            class: "chevron",
            viewBox: "0 0 24 24",
            onmousedown: (e) => e.preventDefault(),
            onclick: () => {
              var e;
              i || (v(!a), (e = L.current) == null || e.focus());
            },
            children: /* @__PURE__ */ s("polyline", { points: "6 9 12 15 18 9" })
          }
        )
      ] }),
      /* @__PURE__ */ D(
        "div",
        {
          ref: A,
          part: "panel",
          popover: "manual",
          id: "combobox-options",
          class: "panel",
          role: n.length > 0 ? "listbox" : void 0,
          "aria-label": n.length > 0 ? H || h("options") : void 0,
          children: [
            /* @__PURE__ */ s("slot", { onslotchange: () => E((e) => e + 1) }),
            t.isLoading && /* @__PURE__ */ D("div", { class: "empty", role: "status", children: [
              h("loading"),
              "…"
            ] }),
            !t.isLoading && n.length === 0 && !P && /* @__PURE__ */ s("div", { class: "empty", role: "status", children: h("noMatches") }),
            !w && !t.isLoading && n.map((e, r) => {
              const o = ["option"].concat(r === l ? ["is-active"] : []).concat(e.value === d ? ["is-selected"] : []).concat(e.isDisabled ? ["is-disabled"] : []).join(" ");
              return /* @__PURE__ */ s(
                "div",
                {
                  part: "option",
                  class: o,
                  role: "option",
                  id: `option-${r}`,
                  "aria-disabled": e.isDisabled ? "true" : void 0,
                  "aria-selected": e.value === d ? "true" : "false",
                  onmouseenter: () => !e.isDisabled && x(r),
                  onmousedown: (c) => c.preventDefault(),
                  onclick: () => R(e),
                  children: e.label
                },
                e.value
              );
            }),
            !t.isLoading && P && /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                class: "create-opt",
                onmousedown: (e) => e.preventDefault(),
                onclick: ae,
                children: h("createOption", { value: p })
              }
            )
          ]
        }
      ),
      ze(K, G)
    ] });
  },
  {
    props: {
      ...ge,
      value: { type: String, reflect: !0 },
      values: { type: X() },
      name: { type: String, reflect: !0 },
      placeholder: String,
      options: { type: X() },
      filter: { type: S("contains", "none"), reflect: !0 },
      kind: { type: S("outline", "filled", "subtle", "ghost"), reflect: !0 },
      size: { type: S("xs", "sm", "md", "lg"), reflect: !0 },
      tone: { type: S("primary", "secondary", "tertiary"), reflect: !0 },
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
    styles: [Be, Re, me, ke],
    form: !0
  }
);
Ce(Y);
xe("z-combobox", Y);
export {
  Y as ZCombobox
};
