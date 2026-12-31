import { c as F, a as H, e as T, j as r, o as v, d as M } from "../chunks/define-element-Cn3i3xWi.js";
import { u as w, a as x } from "../chunks/hooks-Bi6WwU8Q.js";
import { h as N, s as O } from "../chunks/highlight-CEuHB6Bv.js";
import { t as A } from "../chunks/scrollbar-styles-BNo6_BrM.js";
import { c as D } from "../chunks/clipboard-x9gcxjll.js";
import { o as R, l as E } from "../chunks/prop-types-CXduLMJE.js";
import { u as J } from "../chunks/locale-DQ_PhFLX.js";
const P = F`
	:host {
		display: block;
		--tone: var(--accent-primary-text, var(--accent-primary));
		width: 100%;
		min-width: 0;
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	.block {
		border: var(--control-border-width) solid var(--z-code-block-border-color, var(--border-default));
		border-radius: var(--z-code-block-radius, var(--radius-md));
		background: var(--z-code-block-bg, var(--surface-page));
		overflow: hidden;
		font-family: var(--font-mono);
	}

	:host([is-flush]) .block {
		border: 0;
		border-radius: 0;
		background: transparent;
	}

	.tabs {
		display: flex;
		align-items: center;
		gap: var(--space-1);
		min-width: 0;
		overflow-x: auto;
		scrollbar-width: none;
	}

	.file-tab {
		position: relative;
		padding: var(--space-1-5) var(--space-2-5);
		background: transparent;
		border: 0;
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
		white-space: nowrap;
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.file-tab:hover {
		color: var(--text-primary);
	}

	.file-tab.is-active {
		color: var(--text-primary);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
	}

	.file-tab:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		padding: var(--space-2) var(--space-3) var(--space-2) var(--space-3-5);
		border-bottom: var(--control-border-width) solid var(--z-code-block-border-color, var(--border-default));
		background: var(--z-code-block-header-bg, var(--surface-default));
	}

	.meta {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		min-width: 0;
	}

	.filename {
		font-size: var(--font-size-xs);
		color: var(--text-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.lang {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--tone);
	}

	.copy {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		flex-shrink: 0;
		padding: var(--space-1) var(--space-2);
		background: transparent;
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
		font-family: inherit;
		font-size: var(--font-size-xs);
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter);
	}

	.copy:hover {
		color: var(--text-primary);
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.copy:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.copy.is-copied {
		color: var(--status-success);
		border-color: color-mix(in oklch, var(--status-success) 50%, transparent);
	}

	.copy svg {
		width: 0.875rem;
		height: 0.875rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.scroll {
		overflow: auto;
	}
	/* Firefox only: Chromium uses the arrow-less ::-webkit-scrollbar below; giving
	   it scrollbar-width would swap in the OS bar (arrows on Windows). */
	@supports not selector(::-webkit-scrollbar) {
		.scroll {
			scrollbar-width: thin;
			scrollbar-color: var(--border-default) transparent;
		}
	}
	.scroll::-webkit-scrollbar {
		height: 8px;
		width: 8px;
	}
	.scroll::-webkit-scrollbar-thumb {
		background: var(--border-default);
		border-radius: var(--radius-full);
	}
	.scroll::-webkit-scrollbar-button {
		display: none;
		width: 0;
		height: 0;
	}

	pre {
		margin: 0;
		padding: var(--z-code-block-padding, var(--space-3-5) var(--space-4));
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
		color: var(--text-primary);
		tab-size: 2;
		/* Code stays selectable even though the page default is user-select:none,
		   people need to copy snippets. The line-number gutter re-opts out
		   below so dragging a selection doesn't pick up the numbers. */
		user-select: text;
		-webkit-user-select: text;
	}

	/* ::selection doesn't cross shadow boundaries, so restate the page-wide
	   selection style (ink.css) here for code rendered inside this shadow root.
	   Shares the --selection-* tokens, so code and prose highlight identically. */
	pre ::selection {
		background: var(--surface-selection);
		color: var(--text-selection);
	}
	pre ::-moz-selection {
		background: var(--surface-selection);
		color: var(--text-selection);
	}

	.rows {
		display: table;
		min-width: 100%;
	}

	.line {
		display: table-row;
	}

	.gutter,
	.text {
		display: table-cell;
		white-space: pre;
	}

	.gutter {
		padding-inline-end: var(--space-4);
		text-align: end;
		color: var(--text-secondary);
		user-select: none;
		opacity: 0.6;
	}

	/*
	 * Annotation. These are table-rows, so a background has to be painted on
	 * the cells rather than the row — a table-row's background sits behind its
	 * cells and is invisible wherever a cell paints its own.
	 *
	 * The marker column is the existing gutter: with added-lines set it
	 * carries +/- instead of the line number, because a diff reader wants the
	 * sign more than the count.
	 */
	.line.is-added .gutter,
	.line.is-added .text {
		background: color-mix(in oklch, var(--status-success) 12%, transparent);
	}

	.line.is-added .gutter {
		color: var(--status-success);
		opacity: 1;
	}

	.line.is-removed .gutter,
	.line.is-removed .text {
		background: color-mix(in oklch, var(--status-danger) 12%, transparent);
	}

	.line.is-removed .gutter {
		color: var(--status-danger);
		opacity: 1;
	}

	/* Focus dims everything else rather than hiding it, so the surrounding
	   code still gives the excerpt somewhere to sit. */
	.line.is-dimmed {
		opacity: 0.35;
		transition: opacity var(--motion-fast) var(--ease-enter);
	}

	.block:hover .line.is-dimmed {
		opacity: 1;
	}

	/*
	 * highlight.js token classes mapped onto the zest --syntax-* palette.
	 * Ordering matters: highlight.js nests JSX content inside .hljs-tag (e.g.
	 * "hljs-tag hljs-attr"), so structural classes (.hljs-tag) are declared
	 * BEFORE content classes, equal-specificity ties go to the later rule, so
	 * the nested attr/name/string colors win over the dim tag brackets.
	 */
	.hljs-comment,
	.hljs-quote {
		color: var(--syntax-comment);
		font-style: italic;
	}
	/* JSX/HTML angle-bracket structure: <, >, /, =, kept dim. */
	.hljs-tag,
	.hljs-operator,
	.hljs-punctuation {
		color: var(--syntax-operator);
	}
	.hljs-keyword,
	.hljs-selector-tag,
	.hljs-meta,
	.hljs-meta-keyword,
	.hljs-doctag {
		color: var(--syntax-keyword);
	}
	.hljs-string,
	.hljs-meta .hljs-string,
	.hljs-addition {
		color: var(--syntax-string);
	}
	.hljs-number {
		color: var(--syntax-number);
	}
	.hljs-literal,
	.hljs-symbol,
	.hljs-bullet,
	.hljs-deletion {
		color: var(--syntax-constant);
	}
	.hljs-built_in,
	.hljs-type,
	.hljs-title.class_,
	.hljs-class .hljs-title,
	.hljs-selector-class {
		color: var(--syntax-class);
	}
	.hljs-attr,
	.hljs-attribute,
	.hljs-property,
	.hljs-selector-attr,
	.hljs-selector-pseudo {
		color: var(--syntax-property);
	}
	.hljs-variable,
	.hljs-template-variable,
	.hljs-params {
		color: var(--syntax-variable);
	}
	.hljs-title,
	.hljs-title.function_,
	.hljs-section,
	.hljs-selector-id {
		color: var(--syntax-function);
	}
	/* Tag/component name (declared after .hljs-tag so it wins in JSX). */
	.hljs-name {
		color: var(--syntax-tag);
	}
	.hljs-regexp {
		color: var(--syntax-regex);
	}
	.hljs-emphasis {
		font-style: italic;
	}
	.hljs-strong {
		font-weight: var(--font-weight-bold);
	}

	.rows {
		line-height: var(--line-height-relaxed) !important;
		letter-spacing: 0.35px !important;
		font-family: var(--font-mono);
	}
`, X = (e) => {
  var t, s;
  return (s = (t = e.match(/\.([a-z0-9]+)$/i)) == null ? void 0 : t[1]) == null ? void 0 : s.toLowerCase();
}, _ = (e, t, s) => {
  const i = e.replace(/\n$/, "");
  return s ? [{ value: i, className: "" }] : N(i, t);
}, f = (e) => {
  const t = /* @__PURE__ */ new Set();
  if (!e) return t;
  for (const s of e.split(",")) {
    const i = s.trim();
    if (!i) continue;
    const d = i.split("-"), h = Number(d[0]), o = d.length > 1 ? Number(d[1]) : h;
    if (Number.isFinite(h) && Number.isFinite(o))
      for (let l = Math.min(h, o); l <= Math.max(h, o); l += 1)
        t.add(l);
  }
  return t;
}, q = (e, t) => {
  const s = ["line"];
  return t.added.has(e) && s.push("is-added"), t.removed.has(e) && s.push("is-removed"), t.focused.size > 0 && !t.focused.has(e) && s.push("is-dimmed"), s.join(" ");
}, G = (e, t) => t.added.has(e) ? "+" : t.removed.has(e) ? "-" : String(e), U = H(
  (e) => {
    const t = J(), [s, i] = w(!1), [d, h] = w(0), o = Array.isArray(e.files) ? e.files : [], n = o.length ? o[Math.min(d, o.length - 1)] : void 0, l = n ? n.code : e.code ?? "", g = n ? n.language || X(n.name) : e.language, p = x(
      () => _(l, g, !!e.isPlain),
      [l, g, e.isPlain]
    ), k = x(() => O(p), [p]), c = {
      added: f(e.addedLines),
      removed: f(e.removedLines),
      focused: f(e.focusLines)
    }, j = c.added.size > 0 || c.removed.size > 0 || c.focused.size > 0, z = !!e.hasLineNumbers || j, b = c.added.size > 0 || c.removed.size > 0, y = (a, u) => a.className ? /* @__PURE__ */ r("span", { class: a.className, children: a.value }, u) : a.value, L = async () => {
      (await D(l)).isCopied && (i(!0), e.copy(), setTimeout(() => i(!1), 1600));
    }, S = !e.isHeaderHidden && (o.length > 0 || e.filename || e.language || !e.isCopyHidden);
    return /* @__PURE__ */ r("host", { shadowDom: !0, children: /* @__PURE__ */ v("div", { class: "block", part: "base", children: [
      S && /* @__PURE__ */ v("div", { class: "head", part: "header", children: [
        o.length > 0 ? /* @__PURE__ */ r("div", { class: "tabs", role: "tablist", "aria-label": t("files"), children: o.map((a, u) => /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": a === n ? "true" : "false",
            class: a === n ? "file-tab is-active" : "file-tab",
            onclick: () => h(u),
            children: a.name
          },
          a.name
        )) }) : /* @__PURE__ */ v("div", { class: "meta", children: [
          e.language && /* @__PURE__ */ r("span", { class: "lang", children: e.language }),
          e.filename && /* @__PURE__ */ r("span", { class: "filename", children: e.filename })
        ] }),
        !e.isCopyHidden && /* @__PURE__ */ v("button", { type: "button", class: s ? "copy is-copied" : "copy", part: "control", onclick: L, children: [
          s ? /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", children: /* @__PURE__ */ r("polyline", { points: "4 12 10 18 20 6" }) }) : /* @__PURE__ */ v("svg", { viewBox: "0 0 24 24", children: [
            /* @__PURE__ */ r("rect", { x: "9", y: "9", width: "11", height: "11", rx: "2" }),
            /* @__PURE__ */ r("path", { d: "M5 15V5a2 2 0 0 1 2-2h10" })
          ] }),
          t(s ? "copied" : "copy")
        ] })
      ] }),
      /* @__PURE__ */ r("div", { class: "scroll", part: "body", children: /* @__PURE__ */ r("pre", { children: z ? /* @__PURE__ */ r("div", { class: "rows", children: k.map((a, u) => {
        const m = u + 1, B = b ? G(m, c) : String(m), C = !!e.hasLineNumbers || b;
        return /* @__PURE__ */ v("div", { class: q(m, c), children: [
          C && /* @__PURE__ */ r("span", { class: "gutter", children: B }),
          /* @__PURE__ */ r("span", { class: "text", children: a.length ? a.map(y) : " " })
        ] }, u);
      }) }) : /* @__PURE__ */ r("code", { children: p.map(y) }) }) })
    ] }) });
  },
  {
    props: {
      code: String,
      files: { type: E() },
      language: String,
      filename: String,
      hasLineNumbers: { type: Boolean, reflect: !0 },
      isCopyHidden: { type: Boolean, reflect: !0 },
      isFlush: { type: Boolean, reflect: !0 },
      isHeaderHidden: { type: Boolean, reflect: !0 },
      isPlain: { type: Boolean, reflect: !0 },
      addedLines: { type: String, reflect: !0 },
      removedLines: { type: String, reflect: !0 },
      focusLines: { type: String, reflect: !0 },
      tone: { type: R("primary", "secondary", "tertiary"), reflect: !0 },
      isHidden: { type: Boolean, reflect: !0 },
      copy: T({ bubbles: !0, composed: !0 })
    },
    styles: [A, P]
  }
);
M("z-code-block", U);
export {
  U as ZCodeBlock
};
