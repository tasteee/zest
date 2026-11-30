import { afterEach, describe, expect, it } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { mount, settle } from './form-helpers'
import { expectNoA11yViolations } from './a11y-helpers'

const waitFrames = async (count = 4) => {
	for (let i = 0; i < count; i += 1) {
		await new Promise((resolve) => requestAnimationFrame(resolve))
	}
}

const adoptedCssText = (el: HTMLElement): string => {
	const root = el.shadowRoot
	if (!root) return ''
	const sheets = root.adoptedStyleSheets ?? []
	const fromAdopted = sheets
		.map((sheet) => [...sheet.cssRules].map((rule) => rule.cssText).join('\n'))
		.join('\n')
	const fromStyleTags = [...root.querySelectorAll('style')].map((s) => s.textContent ?? '').join('\n')
	return `${fromAdopted}\n${fromStyleTags}`
}

describe('Phase 2C — Responsive overlays, toolbar overflow & coarse-pointer targets', () => {
	afterEach(async () => {
		await page.viewport(1280, 800)
	})

	it('z-dialog adapts into a bottom drawer below drawer-below and restores centered dialog on wide viewport', async () => {
		await page.viewport(480, 800)
		const wrapper = await mount(`
			<z-dialog heading="Export data" description="Pick a format." drawer-below="medium">
				<z-button slot="trigger">Open</z-button>
				<p>Body content</p>
				<z-button slot="footer">Confirm</z-button>
			</z-dialog>
		`)
		await waitFrames(4)

		const host = wrapper.querySelector<HTMLElement & { isOpen?: boolean }>('z-dialog')!
		host.isOpen = true
		await settle(wrapper)
		await waitFrames(4)

		const dialog = host.shadowRoot!.querySelector<HTMLDialogElement>('dialog')!
		const handleArea = host.shadowRoot!.querySelector<HTMLElement>('.handle-area')!
		expect(host.hasAttribute('data-drawer')).toBe(true)
		expect(dialog.dataset.layout).toBe('drawer')
		expect(handleArea.hidden).toBe(false)

		const drawerRect = dialog.getBoundingClientRect()
		expect(Math.round(drawerRect.width)).toBe(480)
		expect(Math.round(drawerRect.bottom)).toBe(800)
		await expectNoA11yViolations(wrapper)

		// Resizing above breakpoint returns to centered dialog without mutating is-open
		await page.viewport(1280, 800)
		await waitFrames(5)
		expect(host.isOpen).toBe(true)
		expect(host.hasAttribute('data-drawer')).toBe(false)
		expect(dialog.dataset.layout).toBe('dialog')
		expect(handleArea.hidden).toBe(true)

		host.isOpen = false
		await settle(wrapper)
		wrapper.remove()
	})

	it('z-toolbar overflow="menu" collapses overflowing items without mutating public props and executes actions via menu', async () => {
		const wrapper = await mount(`
			<div id="bar-wrap" style="width: 220px;">
				<z-toolbar overflow="menu" aria-label="Editor">
					<z-button id="b-bold" kind="ghost" size="sm">Bold</z-button>
					<z-button id="b-italic" kind="ghost" size="sm">Italic</z-button>
					<z-toggle-button id="b-underline" kind="ghost" size="sm">Underline</z-toggle-button>
					<z-separator is-vertical></z-separator>
					<z-button id="b-link" kind="ghost" size="sm">Link</z-button>
					<z-button id="b-code" kind="ghost" size="sm">Code</z-button>
				</z-toolbar>
			</div>
		`)
		await waitFrames(5)

		const wrap = wrapper.querySelector<HTMLDivElement>('#bar-wrap')!
		const toolbar = wrapper.querySelector<HTMLElement>('z-toolbar')!
		const codeBtn = wrapper.querySelector<HTMLElement>('#b-code')!
		const underlineBtn = wrapper.querySelector<HTMLElement & { isPressed?: boolean }>('#b-underline')!

		// Overflowed items are hidden via internal data-z-overflow, never mutating consumer `is-hidden` (Rule 1)
		expect(codeBtn.hasAttribute('data-z-overflow')).toBe(true)
		expect(codeBtn.hasAttribute('is-hidden')).toBe(false)

		const trigger = toolbar.shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!
		expect(trigger).toBeTruthy()
		expect(trigger.closest('.overflow')?.hasAttribute('hidden')).toBe(false)
		expect(trigger.getAttribute('aria-haspopup')).toBe('menu')

		let codeClicks = 0
		codeBtn.addEventListener('click', () => {
			codeClicks += 1
		})

		trigger.click()
		await waitFrames(4)
		expect(trigger.getAttribute('aria-expanded')).toBe('true')

		const panel = toolbar.shadowRoot!.querySelector<HTMLElement>('[part="panel"]')!
		const options = [...panel.querySelectorAll<HTMLButtonElement>('[part="option"]')]
		const codeOption = options.find((btn) => btn.textContent?.includes('Code'))!
		expect(codeOption).toBeTruthy()
		expect(codeOption.getAttribute('role')).toBe('menuitem')

		// If underline overflowed, test Space toggling menuitemcheckbox without closing
		const underlineOption = options.find((btn) => btn.textContent?.includes('Underline'))
		if (underlineOption) {
			expect(underlineOption.getAttribute('role')).toBe('menuitemcheckbox')
			underlineOption.focus()
			await userEvent.keyboard(' ')
			await waitFrames(3)
			expect(underlineBtn.hasAttribute('is-pressed')).toBe(true)
			expect(trigger.getAttribute('aria-expanded')).toBe('true')
		}

		// Click Code in overflow menu -> invokes original button handler and closes menu
		codeOption.click()
		await waitFrames(4)
		expect(codeClicks).toBe(1)
		expect(trigger.getAttribute('aria-expanded')).toBe('false')

		// Widening container restores all controls inline and hides the trigger
		wrap.style.width = '720px'
		await waitFrames(5)
		expect(codeBtn.hasAttribute('data-z-overflow')).toBe(false)
		expect(trigger.closest('.overflow')?.hasAttribute('hidden')).toBe(true)

		wrapper.remove()
	})

	it('coarse-pointer touch target expansion rules exist on compact buttons, close buttons, checkboxes, switches, and steppers', async () => {
		const wrapper = await mount(`
			<z-button id="btn-xs" size="xs">XS</z-button>
			<z-toggle-button id="tbtn-sm" size="sm">SM</z-toggle-button>
			<z-checkbox id="cb" label="Agree"></z-checkbox>
			<z-switch id="sw" label="Notify"></z-switch>
			<z-radio id="rd" label="Choice"></z-radio>
			<z-number-input id="ni" size="sm" has-stepper-buttons value="5" aria-label="Qty"></z-number-input>
			<z-alert id="al" is-dismissable>Heads up</z-alert>
			<z-stepper current="1">
				<z-step id="st" label="First"></z-step>
				<z-step label="Second"></z-step>
			</z-stepper>
		`)
		await waitFrames(4)

		for (const id of ['btn-xs', 'tbtn-sm', 'cb', 'sw', 'rd', 'ni', 'al', 'st']) {
			const el = wrapper.querySelector<HTMLElement>(`#${id}`)!
			const cssText = adoptedCssText(el)
			expect(cssText, `${id} should define @media (pointer: coarse)`).toMatch(/pointer:\s*coarse/)
			expect(cssText, `${id} should expand hit area by -6px`).toMatch(/-6px/)
		}

		// Desktop visual height of xs button stays compact (--control-height-xs = 1.75rem / 28px) without visual bloat
		const xsButton = wrapper.querySelector<HTMLElement>('#btn-xs')!.shadowRoot!.querySelector('button')!
		expect(Math.round(xsButton.getBoundingClientRect().height)).toBeLessThanOrEqual(28)

		wrapper.remove()
	})
})

describe('Phase 3A — Composable z-table v2 / z-data-grid', () => {
	it('declarative mode aligns subgrid columns, supports slotted cells, in-place sorting with aria-sort, selection, expansion, column visibility, sticky header, and loading skeletons', async () => {
		const wrapper = await mount(`
			<z-table id="tbl" caption="Team directory" selection-mode="multiple" is-expandable is-sticky-header style="--z-table-max-height: 260px;">
				<z-table-head>
					<z-table-row>
						<z-table-cell is-header column="name" is-sortable>Name</z-table-cell>
						<z-table-cell is-header column="role" is-sortable>Role</z-table-cell>
						<z-table-cell is-header column="status">Status</z-table-cell>
						<z-table-cell is-header column="score" align="end" is-sortable sort-type="number">Score</z-table-cell>
					</z-table-row>
				</z-table-head>
				<z-table-row row-id="b">
					<z-table-cell column="name"><z-badge tone="primary">Beta</z-badge> <span>Beta</span></z-table-cell>
					<z-table-cell column="role">Designer</z-table-cell>
					<z-table-cell column="status"><z-badge tone="warning">Pending</z-badge></z-table-cell>
					<z-table-cell column="score" align="end" sort-value="50">50 pts</z-table-cell>
					<div slot="detail">Beta detail notes</div>
				</z-table-row>
				<z-table-row row-id="a">
					<z-table-cell column="name"><z-badge tone="success">Alpha</z-badge> <span>Alpha</span></z-table-cell>
					<z-table-cell column="role">Engineer</z-table-cell>
					<z-table-cell column="status"><z-badge tone="success">Active</z-badge></z-table-cell>
					<z-table-cell column="score" align="end" sort-value="120">120 pts</z-table-cell>
					<div slot="detail">Alpha detail notes</div>
				</z-table-row>
				<z-table-row row-id="c">
					<z-table-cell column="name"><z-badge tone="secondary">Gamma</z-badge> <span>Gamma</span></z-table-cell>
					<z-table-cell column="role">Architect</z-table-cell>
					<z-table-cell column="status"><z-badge tone="success">Active</z-badge></z-table-cell>
					<z-table-cell column="score" align="end" sort-value="9">9 pts</z-table-cell>
					<div slot="detail">Gamma detail notes</div>
				</z-table-row>
			</z-table>
		`)
		await waitFrames(5)

		const table = wrapper.querySelector<
			HTMLElement & {
				selectedRows?: string[]
				expandedRows?: string[]
				hiddenColumns?: string[]
				isLoading?: boolean
				loadingRows?: number
			}
		>('#tbl')!
		const head = table.querySelector<HTMLElement>('z-table-head')!
		const rowA = table.querySelector<HTMLElement>('z-table-row[row-id="a"]')!

		// Sticky header applies position: sticky on <z-table-head>
		expect(getComputedStyle(head).position).toBe('sticky')

		// Subgrid column alignment: header cell and body cell share identical left/width
		const nameHeader = head.querySelector<HTMLElement>('z-table-cell[column="name"]')!
		const nameCellA = rowA.querySelector<HTMLElement>('z-table-cell[column="name"]')!
		expect(Math.abs(nameHeader.getBoundingClientRect().left - nameCellA.getBoundingClientRect().left)).toBeLessThanOrEqual(1)
		expect(Math.abs(nameHeader.getBoundingClientRect().width - nameCellA.getBoundingClientRect().width)).toBeLessThanOrEqual(1)

		// Sorting: numeric sort using sort-value reorders existing row DOM nodes IN PLACE
		const scoreHeader = head.querySelector<HTMLElement>('z-table-cell[column="score"]')!
		const roleHeader = head.querySelector<HTMLElement>('z-table-cell[column="role"]')!
		const sortEvents: Array<{ column: string; direction: string }> = []
		table.addEventListener('sort', (e) => sortEvents.push((e as CustomEvent).detail))

		const scoreBtn = scoreHeader.shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!
		scoreBtn.click()
		await waitFrames(4)

		expect(scoreHeader.getAttribute('aria-sort')).toBe('ascending')
		expect(roleHeader.hasAttribute('aria-sort')).toBe(false)
		expect(sortEvents).toEqual([{ column: 'score', direction: 'ascending' }])
		const orderedAsc = [...table.querySelectorAll('z-table-row[row-id]')].map((r) => r.getAttribute('row-id'))
		expect(orderedAsc).toEqual(['c', 'b', 'a']) // 9, 50, 120
		// Original DOM node identity preserved!
		expect(table.querySelector('z-table-row[row-id="a"]')).toBe(rowA)

		// Toggle descending
		scoreBtn.click()
		await waitFrames(4)
		expect(scoreHeader.getAttribute('aria-sort')).toBe('descending')
		const orderedDesc = [...table.querySelectorAll('z-table-row[row-id]')].map((r) => r.getAttribute('row-id'))
		expect(orderedDesc).toEqual(['a', 'b', 'c']) // 120, 50, 9

		// Selection: single row -> header indeterminate -> select all -> clear all
		const selectionEvents: string[][] = []
		table.addEventListener('selectionchange', (e) => selectionEvents.push((e as CustomEvent).detail.selected))

		const rowACheckbox = rowA.shadowRoot!.querySelector<HTMLInputElement>('[part="control"]')!
		rowACheckbox.click()
		await waitFrames(3)
		expect(rowA.getAttribute('aria-selected')).toBe('true')
		expect(selectionEvents.at(-1)).toEqual(['a'])

		const headerRow = head.querySelector<HTMLElement>('z-table-row')!
		const selectAll = headerRow.shadowRoot!.querySelector<HTMLInputElement>('[part="control"]')!
		expect(selectAll.getAttribute('aria-checked')).toBe('mixed')

		selectAll.click()
		await waitFrames(3)
		expect(selectionEvents.at(-1)?.sort()).toEqual(['a', 'b', 'c'])
		expect(selectAll.getAttribute('aria-checked')).toBe('true')

		// Expandable row toggle
		const expandEvents: Array<{ rowId: string; isExpanded: boolean }> = []
		table.addEventListener('rowexpand', (e) => expandEvents.push((e as CustomEvent).detail))

		const expandBtn = rowA.shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!
		const detailPanel = rowA.shadowRoot!.querySelector<HTMLElement>('[part="body"]')!
		expect(detailPanel.hidden).toBe(true)
		expandBtn.click()
		await waitFrames(3)
		expect(expandBtn.getAttribute('aria-expanded')).toBe('true')
		expect(detailPanel.hidden).toBe(false)
		expect(expandEvents.at(-1)?.rowId).toBe('a')
		expect(expandEvents.at(-1)?.isExpanded).toBe(true)

		// Column visibility hides header & body cells for 'role' without mutating consumer `is-hidden`
		table.hiddenColumns = ['role']
		await waitFrames(4)
		expect(roleHeader.hasAttribute('data-column-hidden')).toBe(true)
		expect(roleHeader.hasAttribute('is-hidden')).toBe(false)
		expect(getComputedStyle(roleHeader).display).toBe('none')
		expect(getComputedStyle(rowA.querySelector<HTMLElement>('z-table-cell[column="role"]')!).display).toBe('none')

		table.hiddenColumns = []
		await waitFrames(4)
		expect(getComputedStyle(roleHeader).display).not.toBe('none')

		await expectNoA11yViolations(wrapper)

		// Loading skeleton rows hide body rows and show skeleton placeholders
		table.loadingRows = 3
		table.isLoading = true
		await waitFrames(4)
		expect(table.shadowRoot!.querySelectorAll('.grid-skeleton-row').length).toBe(3)
		expect(getComputedStyle(rowA).display).toBe('none')

		table.isLoading = false
		await waitFrames(4)
		expect(table.shadowRoot!.querySelectorAll('.grid-skeleton-row').length).toBe(0)
		expect(getComputedStyle(rowA).display).not.toBe('none')

		wrapper.remove()
	})

	it('data-driven mode supports custom render(), sorting, selection, expandable details, column visibility, and loading skeletons', async () => {
		const wrapper = await mount(`
			<z-table id="dt" caption="Files" selection-mode="multiple" is-expandable is-sticky-header is-clickable></z-table>
		`)
		const table = wrapper.querySelector<
			HTMLElement & {
				columns: unknown[]
				rows: unknown[]
				hiddenColumns?: string[]
				isLoading?: boolean
				loadingRows?: number
			}
		>('#dt')!

		table.columns = [
			{ key: 'name', label: 'File', isSortable: true },
			{
				key: 'status',
				label: 'Status',
				render: (val: unknown) => {
					const badge = document.createElement('z-badge')
					badge.textContent = String(val)
					return badge
				}
			},
			{ key: 'size', label: 'Size', align: 'end', isSortable: true, sortType: 'number' }
		]
		table.rows = [
			{ id: 'f1', name: 'zest.js', status: 'Built', size: 240, details: 'Primary ESM bundle' },
			{ id: 'f2', name: 'tokens.css', status: 'Ready', size: 12, details: 'Semantic CSS custom properties' }
		]
		await waitFrames(5)

		// Custom render() mounted live <z-badge> inside <td>
		const badges = table.shadowRoot!.querySelectorAll('tbody z-badge')
		expect(badges.length).toBe(2)
		expect(badges[0].textContent).toBe('Built')

		// Sort by size ascending -> tokens.css (12) first, zest.js (240) second
		const sizeSortBtn = [...table.shadowRoot!.querySelectorAll<HTMLButtonElement>('thead th .sort-btn')].find(
			(b) => b.textContent?.includes('Size')
		)!
		sizeSortBtn.click()
		await waitFrames(4)
		expect(sizeSortBtn.closest('th')?.getAttribute('aria-sort')).toBe('ascending')
		const firstRowCells = [...table.shadowRoot!.querySelectorAll('tbody tr.data-row')[0].querySelectorAll('td')]
		expect(firstRowCells.some((td) => td.textContent?.includes('tokens.css'))).toBe(true)

		// Expand first row detail
		const expandBtn = table.shadowRoot!.querySelector<HTMLButtonElement>('tbody .expand-btn')!
		expandBtn.click()
		await waitFrames(3)
		expect(table.shadowRoot!.querySelector('tbody .detail-row')?.textContent).toContain('Semantic CSS custom properties')

		// Hide status column
		table.hiddenColumns = ['status']
		await waitFrames(4)
		expect(table.shadowRoot!.querySelectorAll('thead th').length).toBe(4) // expand + select + name + size

		await expectNoA11yViolations(wrapper)

		// Loading state
		table.loadingRows = 4
		table.isLoading = true
		await waitFrames(4)
		expect(table.shadowRoot!.querySelectorAll('tbody .skeleton-bar').length).toBe(8) // 4 rows * 2 visible data cols

		wrapper.remove()
	})
})
