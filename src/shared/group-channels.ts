import { createInheritedChannel } from './group-context'

/*
 * Typed group-owned state channels (Rule 20).
 *
 * Each channel carries state owned exclusively by a coordinating group down
 * to its children so the group never writes into a child's public props.
 * Keeping channel definitions in a shared leaf module preserves tree-shaking
 * for per-element entry points (importing `elements/z-radio` does not pull in
 * `z-radio-group`).
 */

export const serializeGroupValues = (values: readonly string[]): string => JSON.stringify(values)

export const hasGroupValue = (valuesKey: string, value: string): boolean => {
	if (!valuesKey || valuesKey === '[]') return false
	try {
		const parsed = JSON.parse(valuesKey) as unknown
		return Array.isArray(parsed) && parsed.includes(value)
	} catch {
		return false
	}
}

export type RadioGroupChannelT = {
	inGroup: boolean
	value?: string
}

export const RadioGroupContext = createInheritedChannel<RadioGroupChannelT>('radio-group', {
	inGroup: false,
	value: undefined
})

export type CheckboxGroupChannelT = {
	inGroup: boolean
	valuesKey: string
	groupHost?: HTMLElement
}

export const CheckboxGroupContext = createInheritedChannel<CheckboxGroupChannelT>('checkbox-group', {
	inGroup: false,
	valuesKey: '[]',
	groupHost: undefined
})

export type ChipGroupChannelT = {
	inGroup: boolean
	valuesKey: string
}

export const ChipGroupContext = createInheritedChannel<ChipGroupChannelT>('chip-group', {
	inGroup: false,
	valuesKey: '[]'
})

export type ToggleButtonGroupChannelT = {
	inGroup: boolean
	valuesKey: string
}

export const ToggleButtonGroupContext = createInheritedChannel<ToggleButtonGroupChannelT>('toggle-button-group', {
	inGroup: false,
	valuesKey: '[]'
})

export type StepperChannelT = {
	inGroup: boolean
	current: number
	isVertical: boolean
	isNavigable: boolean
	revision: number
}

export const StepperContext = createInheritedChannel<StepperChannelT>('stepper', {
	inGroup: false,
	current: 0,
	isVertical: false,
	isNavigable: false,
	revision: 0
})

export type AccordionChannelT = {
	inGroup: boolean
	openKey: string
	accordionHost?: HTMLElement
}

export const AccordionContext = createInheritedChannel<AccordionChannelT>('accordion', {
	inGroup: false,
	openKey: '[]',
	accordionHost: undefined
})
