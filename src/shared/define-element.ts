/**
 * Registers a custom element once.
 *
 * A page can legitimately load Zest through more than one module graph while
 * developing or composing docs. The platform throws when the same name is
 * defined twice, so every component goes through this idempotent boundary.
 * The registry guard also avoids touching the platform when it is unavailable.
 *
 * When a host was server-rendered with Declarative Shadow DOM
 * (`<template shadowrootmode="open">`), its pre-rendered `[data-zest-dsd]`
 * nodes are stripped right before Atomico mounts so the live shadow tree
 * replaces the SSR shell in place without duplicating DOM nodes.
 */
const DSD_CLEANUP_INSTALLED = Symbol('zest.dsdCleanup')

type DsdPrototypeT = HTMLElement & {
	connectedCallback?: () => void
	[DSD_CLEANUP_INSTALLED]?: boolean
}

const installDsdHydrationHook = (constructor: CustomElementConstructor): void => {
	const proto = constructor.prototype as DsdPrototypeT | undefined
	if (!proto || proto[DSD_CLEANUP_INSTALLED]) return
	proto[DSD_CLEANUP_INSTALLED] = true
	const originalConnected = proto.connectedCallback
	proto.connectedCallback = function (this: HTMLElement) {
		const root = this.shadowRoot
		if (root) {
			const placeholders = root.querySelectorAll('[data-zest-dsd]')
			for (let i = 0; i < placeholders.length; i += 1) {
				placeholders[i].remove()
			}
		}
		if (typeof originalConnected === 'function') {
			return originalConnected.call(this)
		}
	}
}

export const defineElement = (name: string, constructor: CustomElementConstructor): void => {
	if (typeof customElements === 'undefined') return
	if (customElements.get(name)) return
	installDsdHydrationHook(constructor)
	customElements.define(name, constructor)
}
