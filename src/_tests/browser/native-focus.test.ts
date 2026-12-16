import { expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'

it('the browser runner traverses native buttons with Tab and Shift+Tab', async () => {
	const fixture = document.createElement('div')
	fixture.innerHTML = '<button type="button">Previous</button><button type="button">Next</button>'
	document.body.append(fixture)
	try {
		const [previous, next] = fixture.querySelectorAll('button')
		previous.focus()
		await userEvent.keyboard('{Tab}')
		expect(document.activeElement, 'Full keyboard navigation must be enabled in the browser runner').toBe(next)
		await userEvent.keyboard('{Shift>}{Tab}{/Shift}')
		expect(document.activeElement).toBe(previous)
	} finally {
		fixture.remove()
	}
})
