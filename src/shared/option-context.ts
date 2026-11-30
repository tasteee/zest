import { createInheritedChannel } from './group-context'

/*
 * Shared state channels and DOM helpers for declarative <z-option> and
 * <z-option-group> inside <z-select> and <z-combobox>.
 *
 * Per Rule 1 & Rule 20, the owning control (z-select / z-combobox) owns
 * selection, active highlight, and filter query and publishes them downward
 * over OptionListContext. Child options observe the channel and never have
 * their public props overwritten by the parent.
 */

export type OptionListChannelT = {
	inList: boolean
	selectedValuesKey: string
	activeValue?: string
	query: string
	isFiltering: boolean
	isDisabled: boolean
	selectOption?: (value: string) => void
	highlightOption?: (value: string) => void
}

export const OptionListContext = createInheritedChannel<OptionListChannelT>('option-list', {
	inList: false,
	selectedValuesKey: '[]',
	activeValue: undefined,
	query: '',
	isFiltering: false,
	isDisabled: false
})

export type OptionGroupChannelT = {
	inGroup: boolean
	isDisabled: boolean
}

export const OptionGroupContext = createInheritedChannel<OptionGroupChannelT>('option-group', {
	inGroup: false,
	isDisabled: false
})

export const serializeSelectedValues = (values: readonly string[]): string => JSON.stringify(values)

export const hasSelectedValue = (serialized: string, value: string | undefined): boolean => {
	if (!value || !serialized || serialized === '[]') return false
	try {
		const parsed = JSON.parse(serialized) as unknown
		return Array.isArray(parsed) && parsed.includes(value)
	} catch {
		return false
	}
}

export type DeclarativeOptionEntryT = {
	el: HTMLElement
	value: string
	label: string
	description: string
	keywords: string
	isDisabled: boolean
}

/**
 * Reads the canonical plain-text label of a <z-option>.
 * Prefers an explicit `label` attribute, otherwise collects text from default-slot
 * nodes (ignoring elements assigned to `start` or `end` slots).
 */
export const readDeclarativeOptionLabel = (el: HTMLElement): string => {
	const attrLabel = el.getAttribute('label')?.trim()
	if (attrLabel) return attrLabel
	let text = ''
	for (const node of Array.from(el.childNodes)) {
		if (node.nodeType === Node.ELEMENT_NODE) {
			const slotAttr = (node as HTMLElement).getAttribute('slot')
			if (slotAttr === 'start' || slotAttr === 'end') continue
		}
		text += node.textContent ?? ''
	}
	const trimmed = text.replace(/\s+/g, ' ').trim()
	return trimmed || el.getAttribute('value') || ''
}

export const collectDeclarativeOptions = (host: HTMLElement): DeclarativeOptionEntryT[] => {
	const nodes = Array.from(host.querySelectorAll<HTMLElement>('z-option'))
	return nodes
		.filter((el) => !el.hasAttribute('is-hidden'))
		.map((el) => {
			const value = el.getAttribute('value') ?? ''
			const label = readDeclarativeOptionLabel(el)
			const description = el.getAttribute('description')?.trim() ?? ''
			const keywords = el.getAttribute('keywords')?.trim() ?? ''
			const isDisabled = el.hasAttribute('is-disabled') || Boolean(el.closest('z-option-group[is-disabled]'))
			return { el, value, label, description, keywords, isDisabled }
		})
}

export const matchesOptionQuery = (
	label: string,
	query: string,
	description = '',
	keywords = ''
): boolean => {
	const q = query.trim().toLowerCase()
	if (!q) return true
	return (
		label.toLowerCase().includes(q) ||
		description.toLowerCase().includes(q) ||
		keywords.toLowerCase().includes(q)
	)
}
