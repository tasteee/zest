/*
 * Pure time parsing, formatting, stepping, and comparison helpers shared by
 * z-time-input and z-datetime-input. Canonical stored values are 24-hour ISO
 * strings ("HH:MM").
 */

const pad2 = (n: number): string => String(n).padStart(2, '0')

export const parseTimeToMinutes = (raw: string | undefined | null): number | null => {
	if (!raw) return null
	const s = raw.trim().toLowerCase()
	if (!s) return null

	// Match "9:30 am", "14:05", "2pm", "0930"
	const match = s.match(/^(\d{1,2})(?::?(\d{2}))?(?::\d{2})?\s*(am|pm)?$/)
	if (!match) return null
	let h = Number(match[1])
	const m = match[2] !== undefined ? Number(match[2]) : 0
	const meridiem = match[3]

	if (!Number.isFinite(h) || !Number.isFinite(m) || m < 0 || m > 59) return null
	if (meridiem) {
		if (h < 1 || h > 12) return null
		if (meridiem === 'pm' && h < 12) h += 12
		if (meridiem === 'am' && h === 12) h = 0
	} else if (h < 0 || h > 23) {
		return null
	}
	return h * 60 + m
}

export const minutesToIsoTime = (totalMinutes: number): string => {
	const wrapped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440
	const h = Math.floor(wrapped / 60)
	const m = wrapped % 60
	return `${pad2(h)}:${pad2(m)}`
}

export const formatDisplayTime = (isoTime: string, hourFormat: '12' | '24' = '24'): string => {
	const mins = parseTimeToMinutes(isoTime)
	if (mins === null) return isoTime
	const h24 = Math.floor(mins / 60)
	const m = mins % 60
	if (hourFormat === '24') return `${pad2(h24)}:${pad2(m)}`
	const period = h24 >= 12 ? 'PM' : 'AM'
	const h12 = h24 % 12 === 0 ? 12 : h24 % 12
	return `${pad2(h12)}:${pad2(m)} ${period}`
}

export const stepIsoTime = (isoTime: string | undefined, deltaMinutes: number, min?: string, max?: string): string => {
	const current = parseTimeToMinutes(isoTime) ?? 9 * 60
	let next = ((current + deltaMinutes) % 1440 + 1440) % 1440
	const minMins = parseTimeToMinutes(min)
	const maxMins = parseTimeToMinutes(max)
	if (minMins !== null && next < minMins) next = minMins
	if (maxMins !== null && next > maxMins) next = maxMins
	return minutesToIsoTime(next)
}

export const buildTimeOptions = (stepMinutes = 30, min?: string, max?: string): string[] => {
	const step = Math.max(1, Math.min(240, Math.round(stepMinutes) || 30))
	const minMins = parseTimeToMinutes(min) ?? 0
	const maxMins = parseTimeToMinutes(max) ?? 1439
	const out: string[] = []
	for (let m = 0; m < 1440; m += step) {
		if (m >= minMins && m <= maxMins) out.push(minutesToIsoTime(m))
	}
	return out
}

export const splitIsoDatetime = (raw: string | undefined | null): { date: string; time: string } => {
	if (!raw) return { date: '', time: '' }
	const [d = '', t = ''] = raw.trim().split(/[T ]/)
	return { date: d, time: t.slice(0, 5) }
}
