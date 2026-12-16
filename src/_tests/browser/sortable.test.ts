import { afterEach, describe, expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import '../../tokens.css'
import { mount } from './form-helpers'

afterEach(() => {
	document.body.replaceChildren()
})

const mountSortable = async () => {
	const wrapper = await mount('<z-sortable><div>One</div><div>Two</div><div>Three</div></z-sortable>')
	return wrapper.querySelector('z-sortable')!
}

describe('<z-sortable>', () => {
	it('reorders with a primary-pointer drag and cleans up on release', async () => {
		const sortable = await mountSortable()
		const start = vi.fn()
		const sort = vi.fn()
		sortable.addEventListener('start', start)
		sortable.addEventListener('sort', sort)

		const last = page.getByText('Three', { exact: true })
		const box = last.element().getBoundingClientRect()
		await userEvent.dragAndDrop(page.getByText('One', { exact: true }), last, { targetPosition: { x: 4, y: box.height - 2 } })

		expect(start).toHaveBeenCalledOnce()
		expect(sort).toHaveBeenCalledOnce()
		expect(sort.mock.calls[0][0].detail).toEqual({ oldIndex: 0, newIndex: 2 })
		expect([...sortable.children].map((child) => child.textContent)).toEqual(['Two', 'Three', 'One'])
		expect(sortable.querySelector('.placeholder')).toBeNull()
	})

	it('ignores a right-click', async () => {
		const sortable = await mountSortable()
		const start = vi.fn()
		sortable.addEventListener('start', start)
		sortable.addEventListener('contextmenu', (event) => event.preventDefault())

		await userEvent.click(page.getByText('One', { exact: true }), { button: 'right' })

		expect(start).not.toHaveBeenCalled()
		expect(sortable.querySelector('.placeholder')).toBeNull()
		expect((sortable.children[0] as HTMLElement).style.position).toBe('')
	})
})
