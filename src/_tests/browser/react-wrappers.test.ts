import { createElement, type ComponentType, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import manifest from '../../../custom-elements.json'
// CI type-checks before dist/ is built, so these imports may have no types to find.
// @ts-ignore
import * as generated from '../../../dist/react.js'

/*
 * The generated wrappers in dist/react.js, driven by React itself.
 *
 * An element can be registered before or after React renders it, and each order
 * has its own trap:
 *   - After: a prop set on an element that isn't registered yet becomes an own
 *     property. It hides the real setter for good, so the element never sees it.
 *   - Before: React 19 assigns any prop the element already has as a property,
 *     so a number turned into text is rejected by the element's type check.
 *
 * Nothing here may import an element at the top of the file. The first group
 * needs them unregistered; the registry can't be reset within a page.
 */

type ManifestElementT = { name: string; tagName: string; attributes?: { fieldName: string; type?: { text?: string } }[] }

const wrappers = generated as Record<string, ComponentType<Record<string, unknown>>>

let root: Root | undefined
let errors: unknown[] = []

afterEach(() => {
	root?.unmount()
	root = undefined
	errors = []
	document.body.replaceChildren()
})

const frame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)))

const render = async (element: ReactElement) => {
	if (!root) {
		const host = document.body.appendChild(document.createElement('div'))
		root = createRoot(host, { onUncaughtError: (error) => errors.push(error) })
	}
	root.render(element)
	await frame()
}

const messages = () => errors.map((error) => (error as Error).message)

const upgraded = async <T extends Element>(tag: string): Promise<T> => {
	await customElements.whenDefined(tag)
	const element = document.querySelector<T & { updated?: Promise<unknown> }>(tag)!
	await frame()
	await element.updated
	return element
}

describe('React wrappers rendered before their element is registered', () => {
	it('delivers string props once the element loads', async () => {
		expect(customElements.get('z-alert')).toBeUndefined()
		await render(createElement(wrappers.ZAlert, { heading: 'Saved', tone: 'success' }))

		const alert = await upgraded<HTMLElement & { heading: string }>('z-alert')
		expect(alert.shadowRoot!.textContent).toContain('Saved')
		expect(Object.hasOwn(alert, 'heading')).toBe(false)
		expect(messages()).toEqual([])
	})

	it('delivers array props, which have no attribute to fall back on', async () => {
		expect(customElements.get('z-tabs')).toBeUndefined()
		const tabs = [
			{ value: 'one', label: 'First' },
			{ value: 'two', label: 'Second' }
		]
		await render(createElement(wrappers.ZTabs, { value: 'two', tabs }))

		const element = await upgraded('z-tabs')
		expect(element.shadowRoot!.querySelectorAll('[role="tab"]')).toHaveLength(2)
		expect(element.shadowRoot!.querySelector('[aria-selected="true"]')!.textContent).toContain('Second')
		expect(messages()).toEqual([])
	})

	it('keeps later updates flowing, including a boolean switched back off', async () => {
		expect(customElements.get('z-button')).toBeUndefined()
		await render(createElement(wrappers.ZButton, { isDisabled: true, label: 'Send' }))
		const button = await upgraded<HTMLElement & { isDisabled: boolean }>('z-button')
		const control = () => button.shadowRoot!.querySelector('button')!
		expect(control().disabled).toBe(true)

		await render(createElement(wrappers.ZButton, { isDisabled: false, label: 'Sent' }))
		await frame()
		expect(control().disabled).toBe(false)
		expect(control().textContent).toContain('Sent')
	})

	it('uses the newest props when they change while the element loads', async () => {
		expect(customElements.get('z-badge')).toBeUndefined()
		void render(createElement(wrappers.ZBadge, { label: 'Old' }))
		await render(createElement(wrappers.ZBadge, { label: 'New' }))

		const badge = await upgraded('z-badge')
		expect(badge.shadowRoot!.textContent).toContain('New')
	})
})

describe('React wrappers rendered after their element is registered', () => {
	it('passes a one-word number prop as a number', async () => {
		// @ts-ignore
		await import('../../../dist/elements/z-textarea.js')
		await render(createElement(wrappers.ZTextarea, { rows: 5 }))

		expect(messages()).toEqual([])
		const textarea = await upgraded<HTMLElement & { rows: number }>('z-textarea')
		expect(textarea.rows).toBe(5)
		expect(textarea.shadowRoot!.querySelector('textarea')!.rows).toBe(5)

		await render(createElement(wrappers.ZTextarea, { rows: 2 }))
		expect(messages()).toEqual([])
		expect(textarea.rows).toBe(2)
	})

	it('accepts every number prop on every public element', async () => {
		// @ts-ignore
		await import('../../../dist/zest.js')
		const declarations = manifest.modules.flatMap((module) => module.declarations ?? []) as unknown as ManifestElementT[]
		const failures: string[] = []
		let checked = 0

		for (const { name, tagName, attributes = [] } of declarations) {
			for (const { fieldName, type } of attributes) {
				if (!wrappers[name] || type?.text?.trim() !== 'number') continue
				errors = []
				await render(createElement(wrappers[name], { key: `${tagName}.${fieldName}`, [fieldName]: 2 }))
				const value = (document.querySelector(tagName) as unknown as Record<string, unknown> | null)?.[fieldName]
				if (errors.length > 0 || typeof value !== 'number') failures.push(`${tagName}.${fieldName}: ${messages()[0] ?? typeof value}`)
				checked++
			}
		}

		expect(failures).toEqual([])
		expect(checked).toBeGreaterThan(60)
	})
})
