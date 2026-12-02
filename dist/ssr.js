// @ts-self-types="./ssr.d.ts"
const m = ":is([is-hidden]):not(:defined){display:none}:is(z-dialog,z-alert-dialog,z-drawer,z-sheet,z-popover,z-tooltip,z-hover-card,z-context-menu,z-command):not(:defined){display:contents}:is(z-dialog,z-alert-dialog,z-drawer,z-sheet,z-popover,z-tooltip,z-hover-card,z-context-menu,z-command):not(:defined)>:not([slot='trigger']){display:none}:is(z-accordion,z-alert,z-box,z-breadcrumbs,z-calendar,z-callout,z-card,z-carousel,z-chassis,z-checkbox-group,z-chip-group,z-code-block,z-collapsible,z-color-panel,z-color-picker,z-combobox,z-container,z-copy-field,z-date-input,z-display,z-dropzone,z-empty-state,z-eyebrow,z-field,z-fieldset,z-filter,z-heading,z-image,z-image-cropper,z-input,z-input-otp,z-label,z-line,z-list,z-list-row,z-markdown,z-marquee,z-meter,z-nav-menu,z-number-input,z-number-range-input,z-pagination,z-progress,z-radio-group,z-range,z-scroll-area,z-section,z-select,z-separator,z-sidebar,z-skeleton,z-slider,z-sortable,z-spacer,z-stat,z-stepper,z-subheading,z-surface,z-table,z-tabs,z-tag-input,z-terminal,z-text,z-textarea,z-timeline,z-toolbar,z-tree):not(:defined){display:block;box-sizing:border-box}z-row:not(:defined){display:flex;flex-direction:row;box-sizing:border-box}z-column:not(:defined){display:flex;flex-direction:column;box-sizing:border-box}z-center:not(:defined){display:flex;align-items:center;justify-content:center;box-sizing:border-box}:is(z-grid,z-bento-grid):not(:defined){display:grid;box-sizing:border-box}z-chassis:not(:defined){display:flex;width:100%;height:100%;box-sizing:border-box}:is(z-avatar,z-avatar-stack,z-badge,z-button,z-button-group,z-checkbox,z-chip,z-color-swatch,z-inline,z-kbd,z-link,z-radio,z-rating,z-relative-time,z-spinner,z-status-dot,z-swap,z-switch,z-theme-switcher,z-toggle-button,z-toggle-button-group):not(:defined){display:inline-flex;align-items:center;vertical-align:middle;box-sizing:border-box}:is(z-button,z-toggle-button,z-input,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-copy-field):not(:defined){min-height:var(--control-height-md,2.25rem)}:is(z-button,z-toggle-button,z-input,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-copy-field)[size='xs']:not(:defined){min-height:var(--control-height-xs,1.5rem)}:is(z-button,z-toggle-button,z-input,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-copy-field)[size='sm']:not(:defined){min-height:var(--control-height-sm,2rem)}:is(z-button,z-toggle-button,z-input,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-copy-field)[size='lg']:not(:defined){min-height:var(--control-height-lg,2.75rem)}z-textarea:not(:defined){min-height:5rem}@keyframes zest-ssr-reveal{to{opacity:1}}:is(z-button,z-toggle-button,z-input,z-textarea,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-checkbox,z-radio,z-switch,z-slider,z-range,z-badge,z-chip,z-alert,z-callout,z-card,z-tabs,z-table,z-sidebar,z-nav-menu):not(:defined):not(:has(> template[shadowrootmode])){opacity:0;animation:zest-ssr-reveal 120ms ease 1.5s forwards}@media (prefers-reduced-motion:reduce){:is(z-button,z-toggle-button,z-input,z-textarea,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-checkbox,z-radio,z-switch,z-slider,z-range,z-badge,z-chip,z-alert,z-callout,z-card,z-tabs,z-table,z-sidebar,z-nav-menu):not(:defined):not(:has(> template[shadowrootmode])){animation-duration:0ms}}", x = () => `<style data-zest-ssr>${m}</style>`, y = () => typeof HTMLTemplateElement < "u" && "shadowRootMode" in HTMLTemplateElement.prototype, u = (e) => e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), t = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), b = [
  ":host{display:block;box-sizing:border-box}",
  ":host([is-hidden]){display:none}",
  ".f{display:flex;align-items:center;width:100%;min-height:var(--control-height-md,2.25rem);padding:0 var(--space-3,.75rem);box-sizing:border-box;border:var(--control-border-width,1px) solid var(--border-default,#2e2e36);border-radius:var(--radius-md,.375rem);background:var(--control-surface,transparent);color:var(--text-primary,#f4f4f5);font:inherit;font-size:var(--font-size-sm,.875rem)}",
  ":host([size='xs']) .f{min-height:var(--control-height-xs,1.5rem);font-size:var(--font-size-xs,.75rem)}",
  ":host([size='sm']) .f{min-height:var(--control-height-sm,2rem)}",
  ":host([size='lg']) .f{min-height:var(--control-height-lg,2.75rem);font-size:var(--font-size-base,1rem)}",
  ":host([kind='filled']) .f{background:var(--surface-subtle,#1c1c22)}",
  ":host([kind='subtle']) .f{background:var(--surface-subtle,#1c1c22);border-color:transparent}",
  ":host([kind='ghost']) .f{background:transparent;border-color:transparent}",
  ".ph{color:var(--text-muted,#71717a)}"
].join(""), g = {
  "z-button": {
    delegatesFocus: !0,
    css: ":host{display:inline-flex;vertical-align:middle}:host([is-full-width]){display:flex;width:100%}:host([is-hidden]){display:none}.b{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-2,.5rem);min-height:var(--control-height-md,2.25rem);padding:0 var(--space-3-5,.875rem);border:var(--control-border-width,1px) solid var(--border-default,#2e2e36);border-radius:var(--radius-md,.375rem);background:var(--control-surface,transparent);color:var(--text-primary,#f4f4f5);font:inherit;font-size:var(--font-size-sm,.875rem);font-weight:var(--font-weight-medium,500);white-space:nowrap;box-sizing:border-box}:host([is-full-width]) .b{width:100%}:host([size='xs']) .b{min-height:var(--control-height-xs,1.5rem);padding:0 var(--space-2,.5rem);font-size:var(--font-size-xs,.75rem)}:host([size='sm']) .b{min-height:var(--control-height-sm,2rem);padding:0 var(--space-3,.75rem)}:host([size='lg']) .b{min-height:var(--control-height-lg,2.75rem);padding:0 var(--space-4,1rem);font-size:var(--font-size-base,1rem)}:host([kind='solid']) .b{background:var(--accent-primary,#6366f1);border-color:transparent;color:var(--text-on-accent,#fff)}:host([kind='ghost']) .b,:host([kind='plain']) .b{background:transparent;border-color:transparent}",
    render: (e) => `<span class="b" data-zest-dsd><slot name="start"></slot><slot>${e.label ? t(e.label) : ""}</slot><slot name="end"></slot></span>`
  },
  "z-badge": {
    css: ":host{display:inline-flex;vertical-align:middle}:host([is-hidden]){display:none}.b{display:inline-flex;align-items:center;gap:var(--space-1,.25rem);padding:.125rem var(--space-2,.5rem);border:1px solid var(--border-default,#2e2e36);border-radius:var(--radius-full,9999px);font-size:var(--font-size-xs,.75rem);font-weight:var(--font-weight-medium,500);color:var(--text-primary,#f4f4f5);line-height:var(--leading-snug)}",
    render: (e) => `<span class="b" data-zest-dsd><slot name="start"></slot><slot>${e.label ? t(e.label) : ""}</slot><slot name="end"></slot></span>`
  },
  "z-card": {
    css: ":host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.c{display:flex;flex-direction:column;background:var(--z-card-bg,var(--card-surface,transparent));border:var(--control-border-width,1px) solid var(--z-card-border-color,var(--border-default,#2e2e36));border-radius:var(--z-card-radius,var(--radius-lg,.5rem));padding:var(--space-4,1rem);box-shadow:var(--card-shadow);box-sizing:border-box}:host([kind='filled']) .c,:host([kind='subtle']) .c{background:var(--surface-subtle,#1c1c22)}:host([kind='elevated']) .c{background:var(--surface-elevated,#18181b);box-shadow:var(--shadow-card);}",
    render: () => '<div class="c" data-zest-dsd><slot name="header"></slot><slot></slot><slot name="footer"></slot></div>'
  },
  "z-alert": {
    css: ":host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.a{display:flex;align-items:center;gap:var(--space-2-5,.625rem);padding:var(--space-2-5,.625rem) var(--space-3-5,.875rem);border:1px solid var(--border-default,#2e2e36);border-radius:var(--radius-md,.375rem);font-size:var(--font-size-sm,.875rem);color:var(--text-primary,#f4f4f5);box-sizing:border-box}.h{font-weight:var(--font-weight-semibold,600);margin-inline-end:var(--space-1,.25rem)}",
    render: (e) => `<div class="a" role="status" data-zest-dsd><slot name="icon"></slot><div>${e.heading ? `<span class="h">${t(e.heading)}</span>` : ""}<slot></slot></div><slot name="actions"></slot></div>`
  },
  "z-callout": {
    css: ":host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.c{display:flex;flex-direction:column;gap:var(--space-1,.25rem);padding:var(--space-3,.75rem) var(--space-4,1rem);border-inline-start:3px solid var(--accent-primary,#6366f1);background:var(--surface-subtle,#1c1c22);border-radius:0 var(--radius-md,.375rem) var(--radius-md,.375rem) 0;font-size:var(--font-size-sm,.875rem);color:var(--text-primary,#f4f4f5)}.h{font-weight:var(--font-weight-semibold,600)}",
    render: (e) => `<div class="c" role="note" data-zest-dsd>${e.heading ? `<div class="h">${t(e.heading)}</div>` : ""}<slot></slot></div>`
  },
  "z-field": {
    css: ":host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.f{display:flex;flex-direction:column;gap:var(--space-1-5,.375rem)}.l{font-size:var(--font-size-sm,.875rem);font-weight:var(--font-weight-medium,500);color:var(--text-primary,#f4f4f5)}.d{font-size:var(--font-size-xs,.75rem);color:var(--text-secondary,#a1a1aa)}",
    render: (e) => `<div class="f" data-zest-dsd>${e.label && !("is-label-hidden" in e) ? `<span class="l">${t(e.label)}</span>` : ""}<slot></slot>${e.description ? `<span class="d">${t(e.description)}</span>` : ""}<slot name="below"></slot></div>`
  },
  "z-input": {
    delegatesFocus: !0,
    css: b,
    render: (e) => `<div class="f" data-zest-dsd><slot name="start"></slot>${e.value ? `<span>${t(e.value)}</span>` : e.placeholder ? `<span class="ph">${t(e.placeholder)}</span>` : ""}<slot name="end"></slot></div>`
  },
  "z-select": {
    delegatesFocus: !0,
    css: b,
    render: (e) => `<div class="f" data-zest-dsd>${e.value ? `<span>${t(e.value)}</span>` : e.placeholder ? `<span class="ph">${t(e.placeholder)}</span>` : ""}</div>`
  },
  "z-combobox": {
    delegatesFocus: !0,
    css: b,
    render: (e) => `<div class="f" data-zest-dsd>${e.value ? `<span>${t(e.value)}</span>` : e.placeholder ? `<span class="ph">${t(e.placeholder)}</span>` : ""}</div>`
  },
  "z-textarea": {
    delegatesFocus: !0,
    css: ":host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.t{display:block;width:100%;min-height:5rem;padding:var(--space-2,.5rem) var(--space-3,.75rem);box-sizing:border-box;border:var(--control-border-width,1px) solid var(--border-default,#2e2e36);border-radius:var(--radius-md,.375rem);background:var(--control-surface,transparent);color:var(--text-primary,#f4f4f5);font:inherit;font-size:var(--font-size-sm,.875rem)}.ph{color:var(--text-muted,#71717a)}",
    render: (e) => `<div class="t" data-zest-dsd>${e.value ? t(e.value) : e.placeholder ? `<span class="ph">${t(e.placeholder)}</span>` : ""}</div>`
  },
  "z-row": {
    css: ":host{display:flex;flex-direction:row;box-sizing:border-box}:host([is-hidden]){display:none}.b{display:flex;flex-direction:inherit;gap:inherit;flex:1 1 auto;min-width:0}",
    render: () => '<div class="b" data-zest-dsd><slot></slot></div>'
  },
  "z-column": {
    css: ":host{display:flex;flex-direction:column;box-sizing:border-box}:host([is-hidden]){display:none}.b{display:flex;flex-direction:inherit;gap:inherit;flex:1 1 auto;min-width:0}",
    render: () => '<div class="b" data-zest-dsd><slot></slot></div>'
  },
  "z-grid": {
    css: ":host{display:grid;box-sizing:border-box}:host([is-hidden]){display:none}.b{display:contents}",
    render: () => '<div class="b" data-zest-dsd><slot></slot></div>'
  },
  "z-box": {
    css: ":host{display:block;box-sizing:border-box}:host([is-inline]){display:inline-block}:host([is-hidden]){display:none}",
    render: () => "<slot data-zest-dsd></slot>"
  },
  "z-container": {
    css: ":host{display:block;width:100%;max-width:72rem;margin-inline:auto;box-sizing:border-box}:host([is-hidden]){display:none}",
    render: () => "<slot data-zest-dsd></slot>"
  },
  "z-section": {
    css: ":host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}",
    render: () => "<slot data-zest-dsd></slot>"
  },
  "z-surface": {
    css: ":host{display:block;background:var(--surface-default,#121216);border:var(--control-border-width,1px) solid var(--border-default,#2e2e36);border-radius:var(--radius-lg,.5rem);box-sizing:border-box}:host([is-hidden]){display:none}",
    render: () => "<slot data-zest-dsd></slot>"
  },
  "z-text": {
    css: ":host{display:block;color:var(--text-primary,#f4f4f5);font-size:var(--font-size-base,1rem);line-height:var(--leading-normal)}:host([is-hidden]){display:none}",
    render: () => "<slot data-zest-dsd></slot>"
  },
  "z-heading": {
    css: ":host{display:block;color:var(--text-strong,#fff);font-size:var(--font-size-xl,1.25rem);font-weight:var(--font-weight-semibold,600);line-height:var(--leading-tight)}:host([is-hidden]){display:none}",
    render: () => "<slot data-zest-dsd></slot>"
  },
  "z-subheading": {
    css: ":host{display:block;color:var(--text-secondary,#a1a1aa);font-size:var(--font-size-base,1rem);line-height:var(--leading-snug)}:host([is-hidden]){display:none}",
    render: () => "<slot data-zest-dsd></slot>"
  },
  "z-separator": {
    css: ":host{display:block;width:100%;margin:var(--space-3,.75rem) 0}.s{height:1px;background:var(--border-default,#2e2e36)}",
    render: () => '<div class="s" role="separator" data-zest-dsd></div>'
  },
  "z-skeleton": {
    css: ":host{display:block}.s{min-height:1rem;border-radius:var(--radius-md,.375rem);background:var(--surface-subtle,#1c1c22)}",
    render: () => '<div class="s" aria-hidden="true" data-zest-dsd></div>'
  },
  "z-chassis": {
    css: ":host{display:flex;width:100%;height:100%;box-sizing:border-box;gap:var(--space-3,.75rem);padding:var(--space-1-5,.375rem);background:var(--surface-default,#121216);border:1px solid var(--border-default,#2e2e36);border-radius:var(--radius-xl,.75rem)}.r{flex:0 0 var(--z-chassis-rail-width,14rem);display:flex;flex-direction:column;gap:var(--space-2,.5rem)}.s{flex:1 1 auto;min-width:0;background:var(--surface-page,#09090b);border:1px solid var(--border-default,#2e2e36);border-radius:var(--radius-lg,.5rem);overflow:auto}",
    render: () => '<div class="r" data-zest-dsd><slot name="sidebar-header"></slot><slot name="sidebar"></slot><slot name="sidebar-footer"></slot></div><div class="s" data-zest-dsd><slot></slot></div>'
  }
}, f = /* @__PURE__ */ new Set([
  "z-dialog",
  "z-alert-dialog",
  "z-drawer",
  "z-sheet",
  "z-popover",
  "z-tooltip",
  "z-hover-card",
  "z-context-menu",
  "z-command"
]), h = (e, r) => {
  const o = g[e];
  return o ? `<template shadowrootmode="open"${o.delegatesFocus ? " shadowrootdelegatesfocus" : ""}><style data-zest-dsd>${o.css}</style>${o.render(r)}</template>` : f.has(e) ? '<template shadowrootmode="open"><style data-zest-dsd>:host{display:contents}</style><slot name="trigger" data-zest-dsd></slot></template>' : '<template shadowrootmode="open"><style data-zest-dsd>:host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}</style><slot data-zest-dsd></slot></template>';
}, v = (e) => {
  const r = {}, o = /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let s;
  for (; (s = o.exec(e)) !== null; )
    r[s[1].toLowerCase()] = s[2] ?? s[3] ?? s[4] ?? "";
  return r;
}, w = (e, r = {}, o = "") => {
  const s = e.toLowerCase(), n = {}, a = [];
  for (const [p, i] of Object.entries(r)) {
    if (i === !1 || i === null || i === void 0) continue;
    const d = p.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
    if (i === !0)
      n[d] = "", a.push(d);
    else {
      const l = String(i);
      n[d] = l, a.push(`${d}="${u(l)}"`);
    }
  }
  const c = a.length ? ` ${a.join(" ")}` : "", z = h(s, n);
  return `<${s}${c}>${z}${o}</${s}>`;
}, k = (e) => {
  const r = /(<(script|style|textarea|pre|code)\b[^>]*>[\s\S]*?<\/\2>)|(<(z-[a-z0-9-]+)((?:\s+[^<>]*?)?)\s*>)/gi;
  return e.replace(r, (o, s, n, a, c, z, p, i) => {
    if (s) return s;
    const d = i.slice(p + o.length);
    if (/^\s*<template\s+[^>]*shadowrootmode=/i.test(d)) return a;
    const l = v(z ?? "");
    return a + h(String(c).toLowerCase(), l);
  });
};
export {
  m as ZEST_FOUC_CSS,
  x as getFoucStyleTag,
  k as injectDeclarativeShadowDom,
  w as renderDeclarativeShadowDom,
  y as supportsDeclarativeShadowDom
};
