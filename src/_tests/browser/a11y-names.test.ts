import { describe, expect, it, vi } from 'vitest'
import { page } from 'vitest/browser'
import type { FormControlHostT } from '../../shared/form-control'
import { innerOf, mount, settle } from './form-helpers'
import { expectNoA11yViolations } from './a11y-helpers'

/*
 * V2 naming, description, and validity contracts (Rules 3-11, 17, 18), checked
 * the way a screen reader sees them in real Chromium. `page.getByRole` resolves
 * names through the accessibility tree, across shadow roots.
 */

const controls: Array<{ tag: string; role: string; inner: string; hasVisibleLabel?: boolean }> = [
	{ tag: 'z-input', role: 'textbox', inner: 'input' },
	{ tag: 'z-textarea', role: 'textbox', inner: 'textarea' },
	{ tag: 'z-number-input', role: 'spinbutton', inner: 'input' },
	{ tag: 'z-checkbox', role: 'checkbox', inner: 'input', hasVisibleLabel: true },
	{ tag: 'z-switch', role: 'switch', inner: 'input', hasVisibleLabel: true },
	{ tag: 'z-select', role: 'combobox', inner: 'button.trigger' },
	{ tag: 'z-combobox', role: 'combobox', inner: 'input' }
]

const describedText = (host: HTMLElement, inner: string): string => {
	const control = innerOf(host, inner)
	const ids = (control.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean)
	return ids.map((id) => host.shadowRoot!.getElementById(id)?.textContent?.trim() ?? '').join(' ')
}

describe.each(controls)('<$tag> accessible name', ({ tag, role, inner, hasVisibleLabel }) => {
	it('comes from aria-labelledby on the host first', async () => {
		const wrapper = await mount(`<span id="heading">Shipping address</span><${tag} aria-label="Ignored" aria-labelledby="heading"></${tag}>`)
		await expect.element(page.getByRole(role, { name: 'Shipping address' })).toBeInTheDocument()
		expect(innerOf(wrapper.querySelector(tag)!, inner).getAttribute('aria-label')).toBe('Shipping address')
	})

	it('then from aria-label on the host', async () => {
		await mount(`<${tag} aria-label="Search"></${tag}>`)
		await expect.element(page.getByRole(role, { name: 'Search' })).toBeInTheDocument()
	})

	if (hasVisibleLabel) {
		it('renders its intrinsic label visibly and uses it as the accessible name', async () => {
			await mount(`<${tag} label="Receive updates"></${tag}>`)
			await expect.element(page.getByRole(role, { name: 'Receive updates' })).toBeInTheDocument()
		})
	}

	it('comes from a surrounding z-field via the field-link contract', async () => {
		await mount(`<z-field label="Email address"><${tag}></${tag}></z-field>`)
		await expect.element(page.getByRole(role, { name: 'Email address' })).toBeInTheDocument()
	})

	it('lets the z-field label win and warns when the control also has a differing aria-label', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
		await mount(`<z-field label="Email address"><${tag} aria-label="Other"></${tag}></z-field>`)
		await expect.element(page.getByRole(role, { name: 'Email address' })).toBeInTheDocument()
		expect(warn).toHaveBeenCalled()
		warn.mockRestore()
	})

	it('and falls back to a <label for> pointing at the host', async () => {
		await mount(`<label for="the-${tag}">Postcode</label><${tag} id="the-${tag}"></${tag}>`)
		await expect.element(page.getByRole(role, { name: 'Postcode' })).toBeInTheDocument()
	})

	it('follows a host aria-label that changes after mount', async () => {
		const wrapper = await mount(`<${tag} aria-label="Before"></${tag}>`)
		const host = wrapper.querySelector<HTMLElement>(tag)!
		host.setAttribute('aria-label', 'After')
		await settle(wrapper)
		await expect.element(page.getByRole(role, { name: 'After' })).toBeInTheDocument()
	})
})

describe.each(controls)('<$tag> accessible description and D3 validity', ({ tag, inner }) => {
	it('takes the z-field description through aria-describedby inside its own shadow root', async () => {
		const wrapper = await mount(`<z-field label="Name" description="As it appears on your card"><${tag}></${tag}></z-field>`)
		const host = wrapper.querySelector<HTMLElement>(tag)!
		expect(describedText(host, inner)).toBe('As it appears on your card')
		await expectNoA11yViolations(wrapper)
	})

	it('shows the control validationMessage in z-field once user-invalid, flags aria-invalid, and clears both when valid', async () => {
		const wrapper = await mount(`<z-field label="Name" description="Help"><${tag}></${tag}></z-field>`)
		const field = wrapper.querySelector<HTMLElement>('z-field')!
		const host = wrapper.querySelector<HTMLElement & FormControlHostT>(tag)!

		host.setCustomValidity('Name is required')
		await settle(wrapper)
		// Invalid, but not user-invalid yet.
		expect(host.validity.customError).toBe(true)
		expect(host.isUserInvalid).toBe(false)
		expect(innerOf(host, inner).getAttribute('aria-invalid')).toBeNull()
		expect(field.shadowRoot!.querySelector<HTMLElement>('.error')?.hidden).toBe(true)

		// Reporting validity marks it user-invalid: z-field displays the control's validationMessage.
		expect(host.reportValidity()).toBe(false)
		await settle(wrapper)
		expect(host.isUserInvalid).toBe(true)
		expect(field.shadowRoot!.querySelector<HTMLElement>('.error')?.textContent).toBe('Name is required')
		expect(describedText(host, inner)).toContain('Name is required')
		expect(innerOf(host, inner).getAttribute('aria-invalid')).toBe('true')
		await expectNoA11yViolations(wrapper)

		host.setCustomValidity('')
		await settle(wrapper)
		expect(host.isUserInvalid).toBe(false)
		expect(describedText(host, inner)).toBe('Help')
		expect(innerOf(host, inner).getAttribute('aria-invalid')).toBeNull()
		expect(field.shadowRoot!.querySelector<HTMLElement>('.error')?.hidden).toBe(true)
	})
})

describe('<z-radio-group> naming and description', () => {
	it('is a named radiogroup whose description is linked through aria-describedby inside its shadow root', async () => {
		const wrapper = await mount(`<z-field label="Plan" description="Change any time"><z-radio-group><z-radio value="a">A</z-radio></z-radio-group></z-field>`)
		const group = wrapper.querySelector<HTMLElement>('z-radio-group')!
		await expect.element(page.getByRole('radiogroup', { name: 'Plan' })).toBeInTheDocument()
		expect(describedText(group, '[role="radiogroup"]')).toBe('Change any time')
		await expectNoA11yViolations(wrapper)
	})
})

describe('<z-tooltip> description', () => {
	it('forwards its content as aria-description on the trigger, and releases it when the content goes', async () => {
		const wrapper = await mount(`<z-tooltip content="Saves your draft"><z-button>Save</z-button></z-tooltip>`)
		const tooltip = wrapper.querySelector<HTMLElement & { content?: string }>('z-tooltip')!
		const button = wrapper.querySelector<HTMLElement>('z-button')!
		expect(button.getAttribute('aria-description')).toBe('Saves your draft')

		tooltip.content = ''
		await settle(wrapper)
		expect(button.getAttribute('aria-description')).toBeNull()
	})

	it('leaves an aria-description the trigger already had', async () => {
		const wrapper = await mount(`<z-tooltip content="Tooltip text"><z-button aria-description="Theirs">Save</z-button></z-tooltip>`)
		expect(wrapper.querySelector('z-button')!.getAttribute('aria-description')).toBe('Theirs')
	})
})

describe('icon-only buttons', () => {
	it.each(['z-button', 'z-toggle-button'])('<%s> takes its name from aria-label on the host', async (tag) => {
		const wrapper = await mount(`<${tag} aria-label="Align left"><svg width="12" height="12" aria-hidden="true"></svg></${tag}>`)
		await expect.element(page.getByRole('button', { name: 'Align left' })).toBeInTheDocument()
		await expectNoA11yViolations(wrapper)
	})

	it('<z-button> keeps its visible text as its name when the host has no aria-label', async () => {
		await mount('<z-button>Save draft</z-button>')
		await expect.element(page.getByRole('button', { name: 'Save draft' })).toBeInTheDocument()
	})
})
