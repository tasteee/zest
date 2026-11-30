/*
 * Zest Declarative Shadow DOM (DSD) SSR helpers (`@tasteee/zest/ssr`).
 *
 * Pure, dependency-free, DOM-free ESM module that runs in Node.js, Deno, Bun,
 * Cloudflare Workers, Next.js, Remix, and Astro without Atomico or JSDOM.
 *
 *   - `ZEST_FOUC_CSS` / `getFoucStyleTag()` — zero-CLS + zero-FOUC `:not(:defined)` CSS.
 *   - `renderDeclarativeShadowDom(tag, attrs, children)` — renders a Zest tag with
 *     a `<template shadowrootmode="open">` shell that paints styled before JS runs.
 *   - `injectDeclarativeShadowDom(html)` — post-processes SSR HTML (e.g. from React
 *     `renderToString`, Astro, Remix, Vue, or Svelte) to inject DSD shells into every
 *     `<z-*>` tag that does not already carry one.
 *
 * When Zest's client bundle defines each element, `defineElement()` removes all
 * `[data-zest-dsd]` nodes right before Atomico renders, so live shadow DOM
 * replaces the SSR shell in place with zero duplicate nodes and zero layout shift.
 */

export type SsrAttrValueT = string | number | boolean | null | undefined
export type SsrAttrsT = Record<string, SsrAttrValueT>

export const ZEST_FOUC_CSS: string = `:is([is-hidden]):not(:defined){display:none}:is(z-dialog,z-alert-dialog,z-drawer,z-sheet,z-popover,z-tooltip,z-hover-card,z-context-menu,z-command):not(:defined){display:contents}:is(z-dialog,z-alert-dialog,z-drawer,z-sheet,z-popover,z-tooltip,z-hover-card,z-context-menu,z-command):not(:defined)>:not([slot='trigger']){display:none}:is(z-accordion,z-alert,z-box,z-breadcrumbs,z-calendar,z-callout,z-card,z-carousel,z-chassis,z-checkbox-group,z-chip-group,z-code-block,z-collapsible,z-color-panel,z-color-picker,z-combobox,z-container,z-copy-field,z-date-input,z-display,z-dropzone,z-empty-state,z-eyebrow,z-field,z-fieldset,z-filter,z-heading,z-image,z-image-cropper,z-input,z-input-otp,z-label,z-line,z-list,z-list-row,z-markdown,z-marquee,z-meter,z-nav-menu,z-number-input,z-number-range-input,z-pagination,z-progress,z-radio-group,z-range,z-scroll-area,z-section,z-select,z-separator,z-sidebar,z-skeleton,z-slider,z-sortable,z-spacer,z-stat,z-stepper,z-subheading,z-surface,z-table,z-tabs,z-tag-input,z-terminal,z-text,z-textarea,z-timeline,z-toolbar,z-tree):not(:defined){display:block;box-sizing:border-box}z-row:not(:defined){display:flex;flex-direction:row;box-sizing:border-box}z-column:not(:defined){display:flex;flex-direction:column;box-sizing:border-box}z-center:not(:defined){display:flex;align-items:center;justify-content:center;box-sizing:border-box}:is(z-grid,z-bento-grid):not(:defined){display:grid;box-sizing:border-box}z-chassis:not(:defined){display:flex;width:100%;height:100%;box-sizing:border-box}:is(z-avatar,z-avatar-stack,z-badge,z-button,z-button-group,z-checkbox,z-chip,z-color-swatch,z-inline,z-kbd,z-link,z-radio,z-rating,z-relative-time,z-spinner,z-status-dot,z-swap,z-switch,z-theme-switcher,z-toggle-button,z-toggle-button-group):not(:defined){display:inline-flex;align-items:center;vertical-align:middle;box-sizing:border-box}:is(z-button,z-toggle-button,z-input,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-copy-field):not(:defined){min-height:var(--control-height-md,2.25rem)}:is(z-button,z-toggle-button,z-input,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-copy-field)[size='xs']:not(:defined){min-height:var(--control-height-xs,1.5rem)}:is(z-button,z-toggle-button,z-input,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-copy-field)[size='sm']:not(:defined){min-height:var(--control-height-sm,2rem)}:is(z-button,z-toggle-button,z-input,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-copy-field)[size='lg']:not(:defined){min-height:var(--control-height-lg,2.75rem)}z-textarea:not(:defined){min-height:5rem}@keyframes zest-ssr-reveal{to{opacity:1}}:is(z-button,z-toggle-button,z-input,z-textarea,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-checkbox,z-radio,z-switch,z-slider,z-range,z-badge,z-chip,z-alert,z-callout,z-card,z-tabs,z-table,z-sidebar,z-nav-menu):not(:defined):not(:has(> template[shadowrootmode])){opacity:0;animation:zest-ssr-reveal 120ms ease 1.5s forwards}@media (prefers-reduced-motion:reduce){:is(z-button,z-toggle-button,z-input,z-textarea,z-select,z-combobox,z-number-input,z-number-range-input,z-date-input,z-tag-input,z-checkbox,z-radio,z-switch,z-slider,z-range,z-badge,z-chip,z-alert,z-callout,z-card,z-tabs,z-table,z-sidebar,z-nav-menu):not(:defined):not(:has(> template[shadowrootmode])){animation-duration:0ms}}`

export const getFoucStyleTag = (): string => `<style data-zest-ssr>${ZEST_FOUC_CSS}</style>`

export const supportsDeclarativeShadowDom = (): boolean =>
	typeof HTMLTemplateElement !== 'undefined' && 'shadowRootMode' in HTMLTemplateElement.prototype

const escapeAttr = (value: string): string =>
	value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const escapeHtml = (value: string): string =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

type DsdSpecT = {
	delegatesFocus?: boolean
	css: string
	render: (attrs: Record<string, string>) => string
}

const CONTROL_HEIGHT_CSS = [
	':host{display:block;box-sizing:border-box}',
	':host([is-hidden]){display:none}',
	'.f{display:flex;align-items:center;width:100%;min-height:var(--control-height-md,2.25rem);padding:0 var(--space-3,.75rem);box-sizing:border-box;border:var(--control-border-width,1px) solid var(--border-default,#2e2e36);border-radius:var(--radius-md,.375rem);background:var(--control-surface,transparent);color:var(--text-primary,#f4f4f5);font:inherit;font-size:var(--font-size-sm,.875rem)}',
	":host([size='xs']) .f{min-height:var(--control-height-xs,1.5rem);font-size:var(--font-size-xs,.75rem)}",
	":host([size='sm']) .f{min-height:var(--control-height-sm,2rem)}",
	":host([size='lg']) .f{min-height:var(--control-height-lg,2.75rem);font-size:var(--font-size-base,1rem)}",
	":host([kind='filled']) .f{background:var(--surface-subtle,#1c1c22)}",
	":host([kind='subtle']) .f{background:var(--surface-subtle,#1c1c22);border-color:transparent}",
	":host([kind='ghost']) .f{background:transparent;border-color:transparent}",
	'.ph{color:var(--text-muted,#71717a)}'
].join('')

const DSD_SPECS: Record<string, DsdSpecT> = {
	'z-button': {
		delegatesFocus: true,
		css: `:host{display:inline-flex;vertical-align:middle}:host([is-full-width]){display:flex;width:100%}:host([is-hidden]){display:none}.b{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-2,.5rem);min-height:var(--control-height-md,2.25rem);padding:0 var(--space-3-5,.875rem);border:var(--control-border-width,1px) solid var(--border-default,#2e2e36);border-radius:var(--radius-md,.375rem);background:var(--control-surface,transparent);color:var(--text-primary,#f4f4f5);font:inherit;font-size:var(--font-size-sm,.875rem);font-weight:var(--font-weight-medium,500);white-space:nowrap;box-sizing:border-box}:host([is-full-width]) .b{width:100%}:host([size='xs']) .b{min-height:var(--control-height-xs,1.5rem);padding:0 var(--space-2,.5rem);font-size:var(--font-size-xs,.75rem)}:host([size='sm']) .b{min-height:var(--control-height-sm,2rem);padding:0 var(--space-3,.75rem)}:host([size='lg']) .b{min-height:var(--control-height-lg,2.75rem);padding:0 var(--space-4,1rem);font-size:var(--font-size-base,1rem)}:host([kind='solid']) .b{background:var(--accent-primary,#6366f1);border-color:transparent;color:var(--text-on-accent,#fff)}:host([kind='ghost']) .b,:host([kind='plain']) .b{background:transparent;border-color:transparent}`,
		render: (attrs) =>
			`<span class="b" data-zest-dsd><slot name="start"></slot><slot>${attrs.label ? escapeHtml(attrs.label) : ''}</slot><slot name="end"></slot></span>`
	},
	'z-badge': {
		css: `:host{display:inline-flex;vertical-align:middle}:host([is-hidden]){display:none}.b{display:inline-flex;align-items:center;gap:var(--space-1,.25rem);padding:.125rem var(--space-2,.5rem);border:1px solid var(--border-default,#2e2e36);border-radius:var(--radius-full,9999px);font-size:var(--font-size-xs,.75rem);font-weight:var(--font-weight-medium,500);color:var(--text-primary,#f4f4f5);line-height:var(--leading-snug)}`,
		render: (attrs) =>
			`<span class="b" data-zest-dsd><slot name="start"></slot><slot>${attrs.label ? escapeHtml(attrs.label) : ''}</slot><slot name="end"></slot></span>`
	},
	'z-card': {
		css: `:host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.c{display:flex;flex-direction:column;background:var(--z-card-bg,var(--card-surface,transparent));border:var(--control-border-width,1px) solid var(--z-card-border-color,var(--border-default,#2e2e36));border-radius:var(--z-card-radius,var(--radius-lg,.5rem));padding:var(--space-4,1rem);box-shadow:var(--card-shadow);box-sizing:border-box}:host([kind='filled']) .c,:host([kind='subtle']) .c{background:var(--surface-subtle,#1c1c22)}:host([kind='elevated']) .c{background:var(--surface-elevated,#18181b);box-shadow:var(--shadow-card);}`,
		render: () => `<div class="c" data-zest-dsd><slot name="header"></slot><slot></slot><slot name="footer"></slot></div>`
	},
	'z-alert': {
		css: `:host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.a{display:flex;align-items:center;gap:var(--space-2-5,.625rem);padding:var(--space-2-5,.625rem) var(--space-3-5,.875rem);border:1px solid var(--border-default,#2e2e36);border-radius:var(--radius-md,.375rem);font-size:var(--font-size-sm,.875rem);color:var(--text-primary,#f4f4f5);box-sizing:border-box}.h{font-weight:var(--font-weight-semibold,600);margin-inline-end:var(--space-1,.25rem)}`,
		render: (attrs) =>
			`<div class="a" role="status" data-zest-dsd><slot name="icon"></slot><div>${attrs.heading ? `<span class="h">${escapeHtml(attrs.heading)}</span>` : ''}<slot></slot></div><slot name="actions"></slot></div>`
	},
	'z-callout': {
		css: `:host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.c{display:flex;flex-direction:column;gap:var(--space-1,.25rem);padding:var(--space-3,.75rem) var(--space-4,1rem);border-inline-start:3px solid var(--accent-primary,#6366f1);background:var(--surface-subtle,#1c1c22);border-radius:0 var(--radius-md,.375rem) var(--radius-md,.375rem) 0;font-size:var(--font-size-sm,.875rem);color:var(--text-primary,#f4f4f5)}.h{font-weight:var(--font-weight-semibold,600)}`,
		render: (attrs) =>
			`<div class="c" role="note" data-zest-dsd>${attrs.heading ? `<div class="h">${escapeHtml(attrs.heading)}</div>` : ''}<slot></slot></div>`
	},
	'z-field': {
		css: `:host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.f{display:flex;flex-direction:column;gap:var(--space-1-5,.375rem)}.l{font-size:var(--font-size-sm,.875rem);font-weight:var(--font-weight-medium,500);color:var(--text-primary,#f4f4f5)}.d{font-size:var(--font-size-xs,.75rem);color:var(--text-secondary,#a1a1aa)}`,
		render: (attrs) =>
			`<div class="f" data-zest-dsd>${attrs.label && !('is-label-hidden' in attrs) ? `<span class="l">${escapeHtml(attrs.label)}</span>` : ''}<slot></slot>${attrs.description ? `<span class="d">${escapeHtml(attrs.description)}</span>` : ''}<slot name="below"></slot></div>`
	},
	'z-input': {
		delegatesFocus: true,
		css: CONTROL_HEIGHT_CSS,
		render: (attrs) =>
			`<div class="f" data-zest-dsd><slot name="start"></slot>${attrs.value ? `<span>${escapeHtml(attrs.value)}</span>` : attrs.placeholder ? `<span class="ph">${escapeHtml(attrs.placeholder)}</span>` : ''}<slot name="end"></slot></div>`
	},
	'z-select': {
		delegatesFocus: true,
		css: CONTROL_HEIGHT_CSS,
		render: (attrs) =>
			`<div class="f" data-zest-dsd>${attrs.value ? `<span>${escapeHtml(attrs.value)}</span>` : attrs.placeholder ? `<span class="ph">${escapeHtml(attrs.placeholder)}</span>` : ''}</div>`
	},
	'z-combobox': {
		delegatesFocus: true,
		css: CONTROL_HEIGHT_CSS,
		render: (attrs) =>
			`<div class="f" data-zest-dsd>${attrs.value ? `<span>${escapeHtml(attrs.value)}</span>` : attrs.placeholder ? `<span class="ph">${escapeHtml(attrs.placeholder)}</span>` : ''}</div>`
	},
	'z-textarea': {
		delegatesFocus: true,
		css: `:host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}.t{display:block;width:100%;min-height:5rem;padding:var(--space-2,.5rem) var(--space-3,.75rem);box-sizing:border-box;border:var(--control-border-width,1px) solid var(--border-default,#2e2e36);border-radius:var(--radius-md,.375rem);background:var(--control-surface,transparent);color:var(--text-primary,#f4f4f5);font:inherit;font-size:var(--font-size-sm,.875rem)}.ph{color:var(--text-muted,#71717a)}`,
		render: (attrs) =>
			`<div class="t" data-zest-dsd>${attrs.value ? escapeHtml(attrs.value) : attrs.placeholder ? `<span class="ph">${escapeHtml(attrs.placeholder)}</span>` : ''}</div>`
	},
	'z-row': {
		css: `:host{display:flex;flex-direction:row;box-sizing:border-box}:host([is-hidden]){display:none}.b{display:flex;flex-direction:inherit;gap:inherit;flex:1 1 auto;min-width:0}`,
		render: () => `<div class="b" data-zest-dsd><slot></slot></div>`
	},
	'z-column': {
		css: `:host{display:flex;flex-direction:column;box-sizing:border-box}:host([is-hidden]){display:none}.b{display:flex;flex-direction:inherit;gap:inherit;flex:1 1 auto;min-width:0}`,
		render: () => `<div class="b" data-zest-dsd><slot></slot></div>`
	},
	'z-grid': {
		css: `:host{display:grid;box-sizing:border-box}:host([is-hidden]){display:none}.b{display:contents}`,
		render: () => `<div class="b" data-zest-dsd><slot></slot></div>`
	},
	'z-box': {
		css: `:host{display:block;box-sizing:border-box}:host([is-inline]){display:inline-block}:host([is-hidden]){display:none}`,
		render: () => `<slot data-zest-dsd></slot>`
	},
	'z-container': {
		css: `:host{display:block;width:100%;max-width:72rem;margin-inline:auto;box-sizing:border-box}:host([is-hidden]){display:none}`,
		render: () => `<slot data-zest-dsd></slot>`
	},
	'z-section': {
		css: `:host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}`,
		render: () => `<slot data-zest-dsd></slot>`
	},
	'z-surface': {
		css: `:host{display:block;background:var(--surface-default,#121216);border:var(--control-border-width,1px) solid var(--border-default,#2e2e36);border-radius:var(--radius-lg,.5rem);box-sizing:border-box}:host([is-hidden]){display:none}`,
		render: () => `<slot data-zest-dsd></slot>`
	},
	'z-text': {
		css: `:host{display:block;color:var(--text-primary,#f4f4f5);font-size:var(--font-size-base,1rem);line-height:var(--leading-normal)}:host([is-hidden]){display:none}`,
		render: () => `<slot data-zest-dsd></slot>`
	},
	'z-heading': {
		css: `:host{display:block;color:var(--text-strong,#fff);font-size:var(--font-size-xl,1.25rem);font-weight:var(--font-weight-semibold,600);line-height:var(--leading-tight)}:host([is-hidden]){display:none}`,
		render: () => `<slot data-zest-dsd></slot>`
	},
	'z-subheading': {
		css: `:host{display:block;color:var(--text-secondary,#a1a1aa);font-size:var(--font-size-base,1rem);line-height:var(--leading-snug)}:host([is-hidden]){display:none}`,
		render: () => `<slot data-zest-dsd></slot>`
	},
	'z-separator': {
		css: `:host{display:block;width:100%;margin:var(--space-3,.75rem) 0}.s{height:1px;background:var(--border-default,#2e2e36)}`,
		render: () => `<div class="s" role="separator" data-zest-dsd></div>`
	},
	'z-skeleton': {
		css: `:host{display:block}.s{min-height:1rem;border-radius:var(--radius-md,.375rem);background:var(--surface-subtle,#1c1c22)}`,
		render: () => `<div class="s" aria-hidden="true" data-zest-dsd></div>`
	},
	'z-chassis': {
		css: `:host{display:flex;width:100%;height:100%;box-sizing:border-box;gap:var(--space-3,.75rem);padding:var(--space-1-5,.375rem);background:var(--surface-default,#121216);border:1px solid var(--border-default,#2e2e36);border-radius:var(--radius-xl,.75rem)}.r{flex:0 0 var(--z-chassis-rail-width,14rem);display:flex;flex-direction:column;gap:var(--space-2,.5rem)}.s{flex:1 1 auto;min-width:0;background:var(--surface-page,#09090b);border:1px solid var(--border-default,#2e2e36);border-radius:var(--radius-lg,.5rem);overflow:auto}`,
		render: () =>
			`<div class="r" data-zest-dsd><slot name="sidebar-header"></slot><slot name="sidebar"></slot><slot name="sidebar-footer"></slot></div><div class="s" data-zest-dsd><slot></slot></div>`
	}
}

const OVERLAY_TAGS = new Set([
	'z-dialog',
	'z-alert-dialog',
	'z-drawer',
	'z-sheet',
	'z-popover',
	'z-tooltip',
	'z-hover-card',
	'z-context-menu',
	'z-command'
])

const buildDsdTemplate = (tagName: string, attrs: Record<string, string>): string => {
	const spec = DSD_SPECS[tagName]
	if (spec) {
		const focusAttr = spec.delegatesFocus ? ' shadowrootdelegatesfocus' : ''
		return `<template shadowrootmode="open"${focusAttr}><style data-zest-dsd>${spec.css}</style>${spec.render(attrs)}</template>`
	}
	if (OVERLAY_TAGS.has(tagName)) {
		return `<template shadowrootmode="open"><style data-zest-dsd>:host{display:contents}</style><slot name="trigger" data-zest-dsd></slot></template>`
	}
	return `<template shadowrootmode="open"><style data-zest-dsd>:host{display:block;box-sizing:border-box}:host([is-hidden]){display:none}</style><slot data-zest-dsd></slot></template>`
}

const parseHtmlAttributes = (rawAttrText: string): Record<string, string> => {
	const attrs: Record<string, string> = {}
	const attrRe = /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
	let match: RegExpExecArray | null
	while ((match = attrRe.exec(rawAttrText)) !== null) {
		attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? ''
	}
	return attrs
}

/**
 * Renders a Zest custom element with a Declarative Shadow DOM template so the
 * browser paints styled structure immediately on SSR before JavaScript runs.
 */
export const renderDeclarativeShadowDom = (
	tagName: string,
	attrs: SsrAttrsT = {},
	childrenHtml = ''
): string => {
	const normalizedTag = tagName.toLowerCase()
	const normalizedAttrs: Record<string, string> = {}
	const serializedAttrs: string[] = []

	for (const [key, value] of Object.entries(attrs)) {
		if (value === false || value === null || value === undefined) continue
		const attrName = key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
		if (value === true) {
			normalizedAttrs[attrName] = ''
			serializedAttrs.push(attrName)
		} else {
			const str = String(value)
			normalizedAttrs[attrName] = str
			serializedAttrs.push(`${attrName}="${escapeAttr(str)}"`)
		}
	}

	const attrSuffix = serializedAttrs.length ? ` ${serializedAttrs.join(' ')}` : ''
	const dsd = buildDsdTemplate(normalizedTag, normalizedAttrs)
	return `<${normalizedTag}${attrSuffix}>${dsd}${childrenHtml}</${normalizedTag}>`
}

/**
 * Post-processes an SSR HTML string (from React `renderToString`, Astro, Remix,
 * Next.js, Vue, or Svelte) and injects Declarative Shadow DOM templates into
 * every `<z-*>` element that does not already contain one.
 */
export const injectDeclarativeShadowDom = (html: string): string => {
	// Skip raw-text containers so code blocks / scripts / styles are untouched.
	const tokenRe =
		/(<(script|style|textarea|pre|code)\b[^>]*>[\s\S]*?<\/\2>)|(<(z-[a-z0-9-]+)((?:\s+[^<>]*?)?)\s*>)/gi

	return html.replace(tokenRe, (full, rawBlock, _rawTag, openTag, tagName, attrText, offset: number, source: string) => {
		if (rawBlock) return rawBlock
		const after = source.slice(offset + full.length)
		if (/^\s*<template\s+[^>]*shadowrootmode=/i.test(after)) return openTag
		const attrs = parseHtmlAttributes(attrText ?? '')
		return openTag + buildDsdTemplate(String(tagName).toLowerCase(), attrs)
	})
}
