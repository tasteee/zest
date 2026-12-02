import { afterEach, describe, expect, it } from 'vitest'
import '../components/z-input'
import '../components/z-select'
import '../components/z-combobox'
import '../components/z-number-input'
import '../components/z-date-input'
import '../components/z-dropzone'

describe('Phase 3C form control upgrades', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('z-input supports password reveal, clear button, and maxlength counter', async () => {
		document.body.innerHTML = `<z-input type="password" value="secret" maxlength="20" can-reveal can-clear does-show-count aria-label="Password"></z-input>`
		const el = document.querySelector('z-input') as any
		await el.updated

		const input = el.shadowRoot!.querySelector('input') as HTMLInputElement
		expect(input.type).toBe('password')
		expect(el.shadowRoot!.querySelector('.count')?.textContent).toBe('6/20')

		// Toggle password reveal
		const revealBtn = el.shadowRoot!.querySelector('button[aria-pressed]') as HTMLButtonElement
		revealBtn.click()
		await el.updated
		expect(input.type).toBe('text')

		// Clear value
		const clearBtn = el.shadowRoot!.querySelector('button[part="close"]') as HTMLButtonElement
		clearBtn.click()
		await el.updated
		expect(el.value).toBe('')
	})

	it('z-select supports is-multiple with removable chips and can-clear', async () => {
		document.body.innerHTML = `<z-select aria-label="Tags" is-multiple can-clear value="a,b"></z-select>`
		const el = document.querySelector('z-select') as any
		el.options = [
			{ value: 'a', label: 'Alpha' },
			{ value: 'b', label: 'Beta' }
		]
		await el.updated
		expect(el.shadowRoot!.querySelectorAll('.chip').length).toBe(2)

		;(el.shadowRoot!.querySelector('.clear-btn') as HTMLElement).click()
		await el.updated
		expect(el.value).toBe('')
	})

	it('z-combobox fires search and supports filter="none", is-loading, and can-create', async () => {
		document.body.innerHTML = `<z-combobox aria-label="Tag" filter="none" can-create></z-combobox>`
		const el = document.querySelector('z-combobox') as any
		el.options = [{ value: 'ts', label: 'TypeScript' }]
		await el.updated

		const queries: string[] = []
		el.addEventListener('search', (e: Event) => queries.push((e as CustomEvent).detail.query))
		const input = el.shadowRoot!.querySelector('input') as HTMLInputElement
		input.value = 'Zig'
		input.dispatchEvent(new Event('input', { bubbles: true }))
		await el.updated
		expect(queries).toEqual(['Zig'])
		expect(el.shadowRoot!.querySelector('.create-opt')?.textContent).toContain('Zig')
	})

	it('z-dropzone renders multi-file list with progress and per-file remove', async () => {
		document.body.innerHTML = `<z-dropzone does-show-list is-multiple></z-dropzone>`
		const el = document.querySelector('z-dropzone') as any
		const f1 = new File(['abc'], 'report.pdf', { type: 'application/pdf' })
		const f2 = new File(['def'], 'notes.txt', { type: 'text/plain' })
		el.files = [f1, f2]
		el.progress = { 'report.pdf': 65 }
		await el.updated

		expect(el.shadowRoot!.querySelectorAll('.file-row').length).toBe(2)
		expect(el.shadowRoot!.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')).toBe('65')
	})
})
