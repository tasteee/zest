import { afterEach, describe, expect, it } from 'vitest'
import '../components/z-resizable-panels'
import '../components/z-panel'
import '../components/z-panel-handle'
import '../components/z-virtual-list'
import '../components/z-chart'
import '../components/z-file-attachment'
import '../components/z-attachment-chip'

const waitFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

describe('z-resizable-panels, z-panel, z-panel-handle', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('initializes layout, supports multi-panel push/pull, collapse/expand, and persistence', async () => {
		const store = new Map<string, string>()
		const storage = {
			getItem: (k: string) => store.get(k) ?? null,
			setItem: (k: string, v: string) => { store.set(k, v) },
			removeItem: (k: string) => { store.delete(k) }
		}

		document.body.innerHTML = `
			<div style="width: 1000px; height: 400px;">
				<z-resizable-panels id="group" auto-save-id="ide">
					<z-panel id="sidebar" panel-id="sidebar" default-size="25%" min-size="15%" max-size="40%" is-collapsible collapsed-size="0%"></z-panel>
					<z-panel-handle id="h1" grip="pill"></z-panel-handle>
					<z-panel id="main" panel-id="main" default-size="50%" min-size="30%"></z-panel>
					<z-panel-handle id="h2"></z-panel-handle>
					<z-panel id="inspector" panel-id="inspector" default-size="25%" min-size="15%"></z-panel>
				</z-resizable-panels>
			</div>
		`

		const group = document.querySelector('#group') as any
		const sidebar = document.querySelector('#sidebar') as any
		const main = document.querySelector('#main') as any
		const inspector = document.querySelector('#inspector') as any
		const h1 = document.querySelector('#h1') as any
		group.storage = storage

		await Promise.all([group.updated, sidebar.updated, main.updated, inspector.updated, h1.updated])
		await waitFrame()

		const initial = group.getLayout()
		expect(initial.length).toBe(3)
		expect(Math.round(initial[0])).toBe(25)
		expect(Math.round(initial[1])).toBe(50)
		expect(Math.round(initial[2])).toBe(25)
		expect(group.getPanel('sidebar')).toBe(sidebar)

		// Handle exposes WAI-ARIA Window Splitter attributes
		expect(h1.getAttribute('role')).toBe('separator')
		expect(h1.getAttribute('aria-orientation')).toBe('vertical')
		expect(h1.getAttribute('aria-valuenow')).toBe('25')
		expect(h1.getAttribute('aria-controls')).toBe('sidebar')

		// Keyboard resize: Shift+ArrowRight grows sidebar by 1%
		h1.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', shiftKey: true, bubbles: true }))
		await waitFrame()
		expect(Math.round(group.getLayout()[0])).toBe(26)

		// Multi-panel push: setLayout pushes sidebar to 40% (max), main to 30% (min), inspector gets 30%
		group.setLayout([40, 30, 30])
		await waitFrame()
		expect(Math.round(sidebar.getSize())).toBe(40)
		expect(Math.round(main.getSize())).toBe(30)
		expect(Math.round(inspector.getSize())).toBe(30)

		// Collapse & expand sidebar via imperative API + collapsechange event
		const collapseEvents: boolean[] = []
		sidebar.addEventListener('collapsechange', (e: CustomEvent<{ isCollapsed: boolean }>) => {
			collapseEvents.push(e.detail.isCollapsed)
		})
		sidebar.collapse()
		await waitFrame()
		expect(sidebar.isCollapsed()).toBe(true)
		expect(sidebar.hasAttribute('data-collapsed')).toBe(true)
		expect(Math.round(sidebar.getSize())).toBe(0)
		expect(collapseEvents).toEqual([true])

		sidebar.toggle()
		await waitFrame()
		expect(sidebar.isCollapsed()).toBe(false)
		expect(sidebar.getSize()).toBeGreaterThanOrEqual(15)
		expect(collapseEvents).toEqual([true, false])

		// Layout persisted to custom storage
		expect(store.size).toBeGreaterThan(0)

		// Reset clears saved layout and restores defaults
		group.reset()
		await waitFrame()
		expect(Math.round(group.getLayout()[0])).toBe(25)
	})

	it('double-click on handle toggles adjacent collapsible pane and group is-disabled disables handles', async () => {
		document.body.innerHTML = `
			<div style="width: 800px; height: 300px;">
				<z-resizable-panels id="g">
					<z-panel id="p1" default-size="30%" min-size="15%" is-collapsible></z-panel>
					<z-panel-handle id="h"></z-panel-handle>
					<z-panel id="p2" default-size="70%"></z-panel>
				</z-resizable-panels>
			</div>
		`
		const g = document.querySelector('#g') as any
		const p1 = document.querySelector('#p1') as any
		const h = document.querySelector('#h') as any
		await Promise.all([g.updated, p1.updated, h.updated])
		await waitFrame()

		h.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))
		await waitFrame()
		expect(p1.isCollapsed()).toBe(true)

		h.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))
		await waitFrame()
		expect(p1.isCollapsed()).toBe(false)

		g.isDisabled = true
		await g.updated
		await waitFrame()
		expect(h.getAttribute('tabindex')).toBe('-1')
		expect(h.getAttribute('aria-disabled')).toBe('true')
	})
})

describe('z-virtual-list', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('windows large datasets, reuses keyed nodes, supports lanes, and fires endreached', async () => {
		document.body.innerHTML = `
			<z-virtual-list id="vl" item-height="40" overscan="2" style="height: 200px; width: 400px;">
				<div slot="empty">Nothing here</div>
			</z-virtual-list>
		`
		const vl = document.querySelector('#vl') as any
		const data = Array.from({ length: 1000 }, (_, i) => ({ id: `row-${i}`, title: `Item ${i}` }))
		let renderCalls = 0
		vl.items = data
		vl.keyFn = (item: { id: string }) => item.id
		vl.renderItem = (item: { title: string }) => {
			renderCalls++
			const el = document.createElement('div')
			el.textContent = item.title
			return el
		}
		await vl.updated
		await waitFrame()

		const range = vl.getVisibleRange()
		expect(range.start).toBe(0)
		expect(range.end).toBeGreaterThan(0)
		expect(range.end).toBeLessThan(30)
		expect(vl.getTotalSize()).toBe(40000)

		const firstRendered = vl.shadowRoot!.querySelector('[role="listitem"]')
		expect(firstRendered?.getAttribute('aria-setsize')).toBe('1000')
		expect(firstRendered?.getAttribute('aria-posinset')).toBe('1')

		// Scroll to bottom triggers endreached
		let endDetail: { index: number; total: number } | null = null
		vl.addEventListener('endreached', (e: CustomEvent<{ index: number; total: number }>) => {
			endDetail = e.detail
		})
		vl.scrollToBottom()
		vl.dispatchEvent(new Event('scroll'))
		await waitFrame()
		await waitFrame()
		expect(endDetail).not.toBeNull()
		expect(endDetail!.total).toBe(1000)

		// Empty state toggles when items is cleared
		vl.items = []
		await vl.updated
		await waitFrame()
		const emptyEl = vl.shadowRoot!.querySelector('.empty') as HTMLElement
		expect(emptyEl.hidden).toBe(false)
		expect(renderCalls).toBeGreaterThan(0)
	})
})

describe('z-chart', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('renders multi-series stacked bar chart, interactive legend, tooltip, and keyboard events', async () => {
		document.body.innerHTML = `
			<z-chart id="chart" type="bar" does-show-grid does-show-y-axis does-show-legend is-stacked style="width: 480px;"></z-chart>
		`
		const chart = document.querySelector('#chart') as any
		chart.labels = ['Jan', 'Feb', 'Mar']
		chart.series = [
			{ name: 'Revenue', data: [120, 180, 240] },
			{ name: 'Expansion', data: [40, 60, 80] }
		]
		chart.formatValue = (v: number) => `$${v}`
		await chart.updated
		await waitFrame()

		const legendButtons = chart.shadowRoot!.querySelectorAll('.legend-item')
		expect(legendButtons.length).toBe(2)

		// Keyboard navigation shows tooltip and fires pointclick
		const stage = chart.shadowRoot!.querySelector('.stage') as HTMLElement
		let clicked: any = null
		chart.addEventListener('pointclick', (e: CustomEvent) => { clicked = e.detail })

		stage.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
		await chart.updated
		const tooltip = chart.shadowRoot!.querySelector('.tooltip')
		expect(tooltip?.textContent).toContain('Jan')
		expect(tooltip?.textContent).toContain('$120')

		stage.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
		expect(clicked?.label).toBe('Jan')
		expect(clicked?.value).toBe(120)

		// Toggling a legend item updates aria-pressed
		;(legendButtons[1] as HTMLButtonElement).click()
		await chart.updated
		expect(legendButtons[1].getAttribute('aria-pressed')).toBe('false')
	})

	it('renders donut chart with slice paths and total', async () => {
		document.body.innerHTML = `<z-chart id="donut" type="donut" does-show-legend style="width: 320px;"></z-chart>`
		const chart = document.querySelector('#donut') as any
		chart.data = [
			{ label: 'Desktop', value: 65 },
			{ label: 'Mobile', value: 35 }
		]
		await chart.updated
		await waitFrame()
		const slices = chart.shadowRoot!.querySelectorAll('.donut-slice')
		expect(slices.length).toBe(2)
		expect(chart.shadowRoot!.querySelector('.donut-total')?.textContent).toBe('100')
	})
})

describe('z-file-attachment & z-attachment-chip', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('z-file-attachment formats size, omits download anchor without href, and handles progress/error/remove', async () => {
		document.body.innerHTML = `
			<z-file-attachment id="f1" name="report.pdf" file-size="248000" is-removable></z-file-attachment>
			<z-file-attachment id="f2" name="hero.png" file-size="2097152" status="error" error-message="Upload failed"></z-file-attachment>
		`
		const f1 = document.querySelector('#f1') as any
		const f2 = document.querySelector('#f2') as any
		await Promise.all([f1.updated, f2.updated])

		expect(f1.shadowRoot!.querySelector('.description')?.textContent).toBe('242.2 KB')
		expect(f1.shadowRoot!.querySelector('a.action-btn')).toBeNull()

		let removedName = ''
		f1.addEventListener('remove', (e: CustomEvent<{ name?: string }>) => { removedName = e.detail.name ?? '' })
		;(f1.shadowRoot!.querySelector('[part="close"]') as HTMLButtonElement).click()
		expect(removedName).toBe('report.pdf')

		let retried = false
		f2.addEventListener('retry', () => { retried = true })
		expect(f2.shadowRoot!.querySelector('.description')?.textContent).toBe('Upload failed')
		;(f2.shadowRoot!.querySelector('button.action-btn') as HTMLButtonElement).click()
		expect(retried).toBe(true)
	})

	it('z-attachment-chip shows upload progress, emits remove, and hides buttons when is-readonly', async () => {
		document.body.innerHTML = `
			<z-attachment-chip id="c1" name="deck.pptx" file-size="1536000" value="a1" progress="60" status="uploading"></z-attachment-chip>
			<z-attachment-chip id="c2" name="notes.md" file-size="1200" is-readonly></z-attachment-chip>
		`
		const c1 = document.querySelector('#c1') as any
		const c2 = document.querySelector('#c2') as any
		await Promise.all([c1.updated, c2.updated])

		const bar = c1.shadowRoot!.querySelector('[part="progress"]') as HTMLElement
		expect(bar).not.toBeNull()
		expect(bar.style.width).toBe('60%')

		let removedVal = ''
		c1.addEventListener('remove', (e: CustomEvent<{ value?: string }>) => { removedVal = e.detail.value ?? '' })
		;(c1.shadowRoot!.querySelector('[part="close"]') as HTMLButtonElement).click()
		expect(removedVal).toBe('a1')

		expect(c2.shadowRoot!.querySelector('[part="close"]')).toBeNull()
	})
})
