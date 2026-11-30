import { afterEach, describe, expect, it } from 'vitest'
import '../components/z-toaster'
import { toaster } from '../components/z-toaster'
import '../components/z-tooltip'
import '../components/z-dialog'
import '../components/z-sheet'
import '../components/z-alert-dialog'

describe('Phase 3C overlay upgrades (z-toaster, z-tooltip, z-dialog, z-sheet, z-alert-dialog)', () => {
	afterEach(() => {
		toaster.clear()
		document.body.innerHTML = ''
	})

	it('toaster supports action buttons, maxVisible cap, and toaster.promise()', async () => {
		document.body.innerHTML = `<z-toaster max-visible="2"></z-toaster>`
		const el = document.querySelector('z-toaster') as any
		await el.updated

		let clicked = false
		toaster.show({ title: 'One', duration: Infinity })
		toaster.show({ title: 'Two', duration: Infinity })
		toaster.show({ title: 'Three', duration: Infinity, action: { label: 'Undo', onClick: () => { clicked = true } } })
		await el.updated

		expect(el.shadowRoot!.querySelectorAll('.toast').length).toBe(2)
		const actionBtn = el.shadowRoot!.querySelector('.action-btn') as HTMLButtonElement
		expect(actionBtn?.textContent).toBe('Undo')
		actionBtn.click()
		expect(clicked).toBe(true)

		const res = await toaster.promise(Promise.resolve('ok'), {
			loading: 'Saving…',
			success: (v) => `Saved ${v}`,
			error: 'Failed'
		})
		expect(res).toBe('ok')
		expect(toaster.toasts.some((t) => t.title === 'Saved ok' && t.tone === 'success')).toBe(true)
	})

	it('z-tooltip supports rich content slot and z-dialog/z-sheet/z-alert-dialog support size & is-loading', async () => {
		document.body.innerHTML = `
			<z-tooltip>
				<button>Save</button>
				<span slot="content">Save <kbd>⌘S</kbd></span>
			</z-tooltip>
			<z-dialog size="lg" heading="Large"></z-dialog>
			<z-sheet size="xl" heading="Wide"></z-sheet>
			<z-alert-dialog size="sm" is-loading heading="Delete"></z-alert-dialog>
		`
		const tooltip = document.querySelector('z-tooltip') as any
		const dialog = document.querySelector('z-dialog') as any
		const sheet = document.querySelector('z-sheet') as any
		const alert = document.querySelector('z-alert-dialog') as any
		await Promise.all([tooltip.updated, dialog.updated, sheet.updated, alert.updated])

		expect(tooltip.shadowRoot!.querySelector('slot[name="content"]')).not.toBeNull()
		expect(dialog.size).toBe('lg')
		expect(sheet.size).toBe('xl')
		expect(alert.isLoading).toBe(true)
	})
})
