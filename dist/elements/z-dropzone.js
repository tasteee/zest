// @ts-self-types="./z-dropzone.d.ts"
import { c as Z, a as G, e as b, u as _, f as j, o as p, j as s } from "../chunks/define-element-Cn3i3xWi.js";
import { c as J, u as Q, d as X } from "../chunks/form-control-DBapV-w-.js";
import { s as Y, d as ee, a as re } from "../chunks/accessible-Db6mPmsR.js";
import { u as te, e as ae } from "../chunks/field-link-O-QCzj4e.js";
import { u as oe, r as S } from "../chunks/group-context-W2CmkHqc.js";
import { u as se } from "../chunks/use-prop-BQfR5v1d.js";
import { u as ie } from "../chunks/hooks-Bi6WwU8Q.js";
import { u as ne } from "../chunks/locale-DQ_PhFLX.js";
import { a as le, l as ce } from "../chunks/prop-types-CXduLMJE.js";
const de = Z`
	:host {
		display: block;
	}
	.zone {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		padding: var(--z-dropzone-padding, var(--space-8) var(--space-6));
		text-align: center;
		border: 1.5px dashed var(--z-dropzone-border-color, var(--border-default));
		border-radius: var(--z-dropzone-radius, var(--radius-lg));
		background: var(--z-dropzone-bg, var(--surface-default));
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background var(--motion-fast) var(--ease-enter);
	}
	.zone:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
	:host([data-state='over']) .zone {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 10%, transparent);
		color: var(--text-primary);
	}
	:host([data-state='reject']) .zone,
	:host(:state(user-invalid)) .zone {
		border-color: var(--status-danger);
		background: color-mix(in oklch, var(--status-danger) 10%, transparent);
	}
	:host([is-disabled]) .zone,
	.zone.is-disabled {
		opacity: 0.5;
		pointer-events: none;
	}
	input {
		display: none;
	}
	.selected {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		padding: var(--space-3-5) var(--space-4);
		border: var(--control-border-width) solid color-mix(in oklab, var(--tone) 32%, var(--border-default));
		border-radius: var(--z-dropzone-radius, var(--radius-lg));
		background: color-mix(in oklab, var(--tone) 7%, var(--surface-default));
		color: var(--text-primary);
	}
	.selected-name {
		overflow: hidden;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		text-align: start;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.clear {
		flex: 0 0 auto;
		width: 1.875rem;
		height: 1.875rem;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		font-size: var(--font-size-xl);
		line-height: var(--line-height-none);
	}
	.clear:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-primary);
	}
	.hint {
		font-size: var(--font-size-xs);
	}
	.file-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-1-5);
		margin-top: var(--space-2);
	}
	.file-row {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-2) var(--space-2-5);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		background: var(--control-surface);
	}
	.thumb {
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius-sm);
		object-fit: cover;
		flex-shrink: 0;
		background: var(--surface-subtle);
	}
	.file-meta {
		display: flex;
		flex-direction: column;
		min-width: 0;
		flex: 1 1 auto;
		gap: 2px;
	}
	.file-name {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.file-size {
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
		font-variant-numeric: tabular-nums;
	}
	.progress-track {
		height: 3px;
		width: 100%;
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--text-primary) 10%, transparent);
		overflow: hidden;
		margin-top: 2px;
	}
	.progress-bar {
		height: 100%;
		background: var(--accent-primary);
		transition: width var(--motion-fast) var(--ease-enter);
	}
`, ue = (r) => r < 1024 ? `${r} B` : r < 1024 * 1024 ? `${(r / 1024).toFixed(1)} KB` : `${(r / (1024 * 1024)).toFixed(1)} MB`, fe = (r, o) => {
  const d = o.split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
  if (!d.length) return !0;
  const u = r.name.toLowerCase(), f = r.type.toLowerCase();
  return d.some((c) => c.startsWith(".") ? u.endsWith(c) : c.endsWith("/*") ? f.startsWith(c.slice(0, -1)) : f === c);
}, me = (r, o) => {
  if (!o.length) return null;
  if (o.length === 1 || !r) return o[0];
  const d = new FormData();
  for (const u of o) d.append(r, u);
  return d;
}, B = G(
  (r) => {
    const o = ne(), d = _(), u = j(), f = j(), [c, h] = ie(0), [y, v] = se("files"), n = Array.isArray(y) ? y : [], z = oe(), M = S(r.isDisabled, z), { isFormDisabled: U, isInvalid: A, isUserInvalid: w, validationMessage: O, markInteracted: g } = Q({
      value: me(r.name, n),
      isDisabled: M,
      control: f,
      validity: r.isRequired && n.length === 0 ? { flags: { valueMissing: !0 }, message: o("fileRequired") } : void 0,
      onReset: () => v([])
    }), i = S(r.isDisabled, z, U), { accessibleName: P, descriptionText: k, errorText: D } = te({
      isRequired: r.isRequired,
      isDisabled: i,
      isInvalid: A,
      isUserInvalid: w,
      validationMessage: O
    }), C = ee(k, D), x = (e) => {
      const t = d.current;
      e ? t.setAttribute("data-state", e) : t.removeAttribute("data-state");
    }, T = (e) => {
      let t = [...e];
      const a = r.accept || "";
      if (a) {
        const l = t.find((m) => !fe(m, a));
        if (l) return { files: [], reason: o("fileTypeNotAccepted", { name: l.name }) };
      }
      if (r.maxSize) {
        const l = t.find((m) => m.size > r.maxSize);
        if (l) return { files: [], reason: o("fileTooLarge", { name: l.name }) };
      }
      return r.isMultiple || (t = t.slice(0, 1)), r.maxFiles && t.length > r.maxFiles ? { files: [], reason: o("tooManyFiles", { max: r.maxFiles }) } : { files: t };
    }, F = (e) => {
      const { files: t, reason: a } = T(e);
      g(), a ? r.reject({ files: [...e], reason: a }) : (v(t), r.drop({ files: t }));
    }, $ = (e) => {
      e.preventDefault(), !i && (h((t) => t + 1), x("over"));
    }, q = (e) => {
      e.preventDefault();
    }, I = (e) => {
      e.preventDefault(), h((t) => {
        const a = t - 1;
        return a <= 0 && x(null), Math.max(0, a);
      });
    }, W = (e) => {
      var t, a;
      e.preventDefault(), h(0), x(null), !i && (a = (t = e.dataTransfer) == null ? void 0 : t.files) != null && a.length && F(e.dataTransfer.files);
    }, L = () => {
      var e;
      i || (e = u.current) == null || e.click();
    }, N = (e) => {
      (e.key === "Enter" || e.key === " ") && (e.preventDefault(), L());
    }, E = (e) => {
      var a;
      const t = e.target;
      (a = t.files) != null && a.length && F(t.files), t.value = "";
    }, H = (e) => {
      e.stopPropagation(), !i && (g(), v([]), r.clear());
    }, K = (e) => {
      if (i) return;
      const t = n[e];
      if (!t) return;
      g();
      const a = n.filter((l, m) => m !== e);
      v(a), r.remove({ file: t, files: a }), a.length === 0 && r.clear();
    }, V = r.progress && typeof r.progress == "object" ? r.progress : {}, R = !!r.doesShowList;
    return /* @__PURE__ */ p(
      "host",
      {
        shadowDom: { delegatesFocus: !0 },
        ondragenter: $,
        ondragover: q,
        ondragleave: I,
        ondrop: W,
        children: [
          n.length && !R ? /* @__PURE__ */ p("div", { class: "selected", part: "base selected", children: [
            /* @__PURE__ */ s("span", { class: "selected-name", part: "label", title: n.map((e) => e.name).join(", "), children: n.length === 1 ? n[0].name : o("filesSelected", { count: n.length }) }),
            /* @__PURE__ */ s("button", { class: "clear", part: "close", type: "button", disabled: i, "aria-label": o("removeSelectedFiles"), onclick: H, children: "×" })
          ] }) : /* @__PURE__ */ s(
            "div",
            {
              ref: f,
              class: i ? "zone is-disabled" : "zone",
              part: "base zone",
              role: "button",
              tabindex: i ? -1 : 0,
              "aria-disabled": i ? "true" : void 0,
              "aria-label": P || void 0,
              "aria-describedby": C,
              "aria-invalid": w ? "true" : void 0,
              onclick: L,
              onkeydown: N,
              children: /* @__PURE__ */ p("slot", { children: [
                /* @__PURE__ */ s("span", { children: o("dropFilesHere") }),
                r.accept && /* @__PURE__ */ s("span", { class: "hint", part: "description", children: r.accept })
              ] })
            }
          ),
          R && n.length > 0 && /* @__PURE__ */ s("div", { class: "file-list", role: "list", children: n.map((e, t) => {
            const a = V[e.name], l = typeof URL < "u" && typeof URL.createObjectURL == "function" && e.type.startsWith("image/") ? URL.createObjectURL(e) : null;
            return /* @__PURE__ */ p("div", { class: "file-row", part: "row", role: "listitem", children: [
              l && /* @__PURE__ */ s("img", { class: "thumb", src: l, alt: "", onload: () => URL.revokeObjectURL(l) }),
              /* @__PURE__ */ p("div", { class: "file-meta", children: [
                /* @__PURE__ */ s("span", { class: "file-name", children: e.name }),
                /* @__PURE__ */ s("span", { class: "file-size", children: ue(e.size) }),
                typeof a == "number" && /* @__PURE__ */ s("div", { class: "progress-track", role: "progressbar", "aria-valuenow": a, "aria-valuemin": 0, "aria-valuemax": 100, children: /* @__PURE__ */ s("div", { class: "progress-bar", style: { width: `${Math.max(0, Math.min(100, a))}%` } }) })
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  class: "clear",
                  part: "close",
                  type: "button",
                  disabled: i,
                  "aria-label": o("removeItem", { label: e.name }),
                  onclick: () => K(t),
                  children: "×"
                }
              )
            ] }, `${e.name}-${t}`);
          }) }),
          /* @__PURE__ */ s(
            "input",
            {
              ref: u,
              type: "file",
              disabled: i,
              accept: r.accept || void 0,
              multiple: !!r.isMultiple,
              onchange: E
            }
          ),
          re(k, D)
        ]
      }
    );
  },
  {
    form: !0,
    props: {
      name: { type: String, reflect: !0 },
      accept: { type: String, reflect: !0 },
      isMultiple: { type: Boolean, reflect: !0 },
      maxSize: { type: Number, reflect: !0 },
      maxFiles: { type: Number, reflect: !0 },
      isRequired: { type: Boolean, reflect: !0 },
      isDisabled: { type: Boolean, reflect: !0 },
      doesShowList: { type: Boolean, reflect: !0 },
      ...J,
      files: { type: ce() },
      progress: { type: le() },
      drop: b({ bubbles: !0, composed: !0 }),
      remove: b({ bubbles: !0, composed: !0 }),
      clear: b({ bubbles: !0, composed: !0 }),
      reject: b({ bubbles: !0, composed: !0 })
    },
    styles: [de, Y]
  }
);
ae(B);
X("z-dropzone", B);
export {
  B as ZDropzone
};
