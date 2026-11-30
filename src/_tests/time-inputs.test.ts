import { afterEach, describe, expect, it } from 'vitest'
import '../components/z-time-input'
import '../components/z-datetime-input'
import { buildTimeOptions, formatDisplayTime, parseTimeToMinutes, stepIsoTime } from '../shared/time-utils'

describe('z-time-input and z-datetime-input', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('parses, formats (12h/24h), and steps times accurately', () => {
		expect(parseTimeToMinutes('2:30 pm')).toBe(14 * 60 + 30)
		expect(parseTimeToMinutes('09:15')).toBe(9 * 60 + 15)
		expect(parseTimeToMinutes('25:00')).toBeNull()
		expect(formatDisplayTime('14:30', '12')).toBe('02:30 PM')
		expect(formatDisplayTime('00:05', '12')).toBe('12:05 AM')
		expect(stepIsoTime('09:00', 15, '09:00', '17:00')).toBe('09:15')
		expect(stepIsoTime('09:00', -15, '09:00', '17:00')).toBe('09:00')
		expect(buildTimeOptions(60, '09:00', '11:00')).toEqual(['09:00', '10:00', '11:00'])
	})

	it('mounts z-time-input and z-datetime-input with 12h display and timezone badge', async () => {
		document.body.innerHTML = `
			<z-time-input aria-label="Start" value="14:30" hour-format="12"></z-time-input>
			<z-datetime-input aria-label="Meeting" value="2026-11-30T14:30" timezone="UTC"></z-datetime-input>
		`
		const timeEl = document.querySelector('z-time-input') as any
		const dtEl = document.querySelector('z-datetime-input') as any
		await timeEl.updated
		await dtEl.updated

		const timeInput = timeEl.shadowRoot!.querySelector('input') as HTMLInputElement
		expect(timeInput.value).toBe('02:30 PM')
		expect(dtEl.shadowRoot!.querySelector('.tz')?.textContent).toBe('UTC')
	})
})
