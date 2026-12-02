// @ts-self-types="./z-fieldset.d.ts"
import { c as I, a as _, u as M, f as l, k as h, j as i, o as c, d as V } from "../chunks/define-element-Cn3i3xWi.js";
import { i as G } from "../chunks/interaction-styles-DuizKgDH.js";
import { i as K, a as P } from "../chunks/field-link-O-QCzj4e.js";
import { e as Q } from "../chunks/group-context-W2CmkHqc.js";
import { u } from "../chunks/hooks-Bi6WwU8Q.js";
import { o as S } from "../chunks/prop-types-CXduLMJE.js";
const U = I`
	:host {
		display: block;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.fieldset {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		min-width: 0;
	}

	.fieldset.is-outline {
		padding: var(--z-fieldset-padding, var(--space-5));
		border: var(--control-border-width) solid var(--z-fieldset-border-color, var(--border-default));
		border-radius: var(--z-fieldset-radius, var(--radius-lg));
	}

	.fieldset.is-soft {
		padding: var(--z-fieldset-padding, var(--space-5));
		background: var(--surface-default);
		border: var(--control-border-width) solid transparent;
		border-radius: var(--z-fieldset-radius, var(--radius-lg));
	}

	.header {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		min-width: 0;
	}

	.header[hidden],
	.description[hidden] {
		display: none;
	}

	.legend-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		min-width: 0;
	}

	.legend {
		color: var(--text-primary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-tight);
		min-width: 0;
	}

	:host([size='lg']) .legend {
		font-size: var(--font-size-md);
	}

	.required {
		color: var(--status-danger);
	}

	.actions {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		flex-shrink: 0;
	}

	.description {
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-snug);
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: var(--z-fieldset-gap, var(--space-4));
		min-width: 0;
	}

	:host([is-horizontal]) .content {
		flex-direction: row;
		flex-wrap: wrap;
		align-items: flex-start;
	}

	:host([is-horizontal]) .content ::slotted(*) {
		flex: 1 1 12rem;
	}

	:host([is-legend-hidden]) .header {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		padding: 0;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
		border: 0;
	}
`, Z = "button, input, select, textarea", J = "input[required], select[required], textarea[required]", W = (e) => [...e.querySelectorAll(Z)], X = (e) => {
  for (const n of e.querySelectorAll("*"))
    if (K(n) && P(n).isRequired || n.matches(J)) return !0;
  return !1;
}, z = (e) => e ? e.assignedNodes({ flatten: !0 }).map((a) => a.textContent ?? "").join(" ").trim() : "", Y = (e) => e === "outline" ? "is-outline" : e === "soft" ? "is-soft" : "is-plain", $ = _(
  (e) => {
    const n = M(), o = l(), a = l(), p = l(), d = l(/* @__PURE__ */ new Set()), [C, g] = u(""), [N, v] = u(!1), [q, b] = u(!1), [D, R] = u(!1), r = Q({ isDisabled: !!e.isDisabled }).isDisabled, m = () => {
      for (const t of W(n.current))
        d.current.has(t) || t.disabled || (t.disabled = !0, d.current.add(t));
    }, A = () => {
      for (const t of d.current) t.disabled = !1;
      d.current.clear();
    }, x = () => {
      if (r) {
        m();
        return;
      }
      A();
    }, f = () => {
      const t = X(n.current);
      R((s) => s === t ? s : t);
    };
    h(x, [r]), h(() => {
      if (f(), !(typeof MutationObserver < "u")) return;
      const s = new MutationObserver(() => {
        r && m(), f();
      });
      return s.observe(n.current, {
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ["is-required", "required"]
      }), () => s.disconnect();
    }, [r]), h(() => {
      var t, s;
      g(z(o.current)), v((((t = a.current) == null ? void 0 : t.assignedNodes().length) ?? 0) > 0), b((((s = p.current) == null ? void 0 : s.assignedNodes().length) ?? 0) > 0);
    }, []);
    const E = () => g(z(o.current)), L = (t) => {
      const s = t.target;
      v(s.assignedNodes().length > 0);
    }, B = (t) => {
      const s = t.target;
      b(s.assignedNodes().length > 0);
    }, O = () => {
      x(), f();
    }, y = e.legend || C, H = !!y, w = !!e.description || N, T = H || w || q, j = n.current.hasAttribute("aria-labelledby") ? void 0 : y || void 0, k = e.description || void 0, F = ["fieldset", Y(e.kind)].join(" ");
    return /* @__PURE__ */ i(
      "host",
      {
        shadowDom: !0,
        role: "group",
        "aria-label": j,
        "aria-description": k,
        "aria-disabled": r ? "true" : void 0,
        children: /* @__PURE__ */ c("div", { class: F, part: "base fieldset", children: [
          /* @__PURE__ */ c("div", { class: "header", part: "header", hidden: !T, children: [
            /* @__PURE__ */ c("div", { class: "legend-row", children: [
              /* @__PURE__ */ c("span", { class: "legend", part: "legend", children: [
                /* @__PURE__ */ i("slot", { ref: o, name: "legend", onslotchange: E, children: e.legend }),
                D && /* @__PURE__ */ i("span", { class: "required", "aria-hidden": "true", children: " *" })
              ] }),
              /* @__PURE__ */ i("span", { class: "actions", children: /* @__PURE__ */ i("slot", { ref: p, name: "actions", onslotchange: B }) })
            ] }),
            /* @__PURE__ */ i("div", { class: "description", part: "description", hidden: !w, children: /* @__PURE__ */ i("slot", { ref: a, name: "description", onslotchange: L, children: e.description }) })
          ] }),
          /* @__PURE__ */ i("div", { class: "content", part: "body content", children: /* @__PURE__ */ i("slot", { onslotchange: O }) })
        ] })
      }
    );
  },
  {
    props: {
      legend: String,
      description: String,
      kind: { type: S("plain", "outline", "soft"), reflect: !0 },
      size: { type: S("md", "lg"), reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      isHorizontal: { type: Boolean, reflect: !0 },
      isLegendHidden: { type: Boolean, reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 }
    },
    styles: [U, G]
  }
);
V("z-fieldset", $);
export {
  $ as ZFieldset
};
