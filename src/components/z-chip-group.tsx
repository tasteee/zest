import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { combineGroupState, GroupContext, resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { ChipGroupContext, serializeGroupValues } from '../shared/group-channels'
import { c, css, event, useHost, useListener, useProp, useRef } from 'atomico'
import { listOf, oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import './z-chip'

/*
 * z-chip-group, a wrapping row of z-chip toggles with one value. Single
 * choice by default; `is-multiple` lets several stay selected, the
 * filter-row pattern.
 *
 * `value` is always a string[], in both modes, so its type never
 * changes under you: [] for nothing, ['a'] for one, ['a', 'b'] for many.
 * The group owns selection over ChipGroupContext (Rule 20 / L5) and publishes
 * `isDisabled`, `size`, `tone`, and `kind` defaults over GroupContext (L4, L10),
 * never writing into a child chip's public props.
 *
 * The group is the form participant: one entry per selected value under
 * its `name`. Arrow keys move focus between chips; Space toggles.
 */
const styles = css`
	:host {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--z-chip-group-gap, var(--space-2));
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.group {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: inherit;
		min-width: 0;
		width: 100%;
	}

	:host([size='sm']) {
		gap: var(--z-chip-group-gap, var(--space-1-5));
	}
	:host([size='lg']) {
		gap: var(--z-chip-group-gap, var(--space-2-5));
	}
`

type ChipElementT = HTMLElement & { isDisabled?: boolean; value?: string }
type SelectDetailT = { value?: string; selected: boolean }

const readChips = (host: HTMLElement): ChipElementT[] => {
	return [...host.querySelectorAll<ChipElementT>('z-chip')]
}

const readChipValue = (chip: ChipElementT): string => {
	if (chip.value != null) return chip.value
	return chip.getAttribute('value') ?? chip.textContent?.trim() ?? ''
}

const isChipOwnDisabled = (chip: ChipElementT): boolean => {
	return Boolean(chip.isDisabled || chip.hasAttribute('is-disabled'))
}

const buildFormValue = (name: string, values: string[]): FormData | null => {
	if (values.length === 0) return null
	const formData = new FormData()
	for (const value of values) formData.append(name, value)
	return formData
}

const getArrowStep = (key: string): number => {
	if (key === 'ArrowRight' || key === 'ArrowDown') return 1
	if (key === 'ArrowLeft' || key === 'ArrowUp') return -1
	return 0
}

const orderSelectedValues = (host: HTMLElement, wanted: Set<string>): string[] => {
	const ordered: string[] = []
	for (const chip of readChips(host)) {
		const chipValue = readChipValue(chip)
		if (wanted.has(chipValue) && !ordered.includes(chipValue)) ordered.push(chipValue)
	}
	for (const value of wanted) {
		if (!ordered.includes(value)) ordered.push(value)
	}
	return ordered
}

export const ZChipGroup = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const [value, setValue] = useProp<string[]>('value')
		const parentGroup = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, parentGroup)

		const rawValues = Array.isArray(value) ? value : []
		const selectedValues = props.isMultiple ? rawValues : rawValues.slice(0, 1)
		const defaultValue = useRef<string[]>(selectedValues)
		const isEmpty = selectedValues.length === 0
		const isMissing = Boolean(props.isRequired) && isEmpty
		const formName = host.current.getAttribute('name') ?? ''

		const chips = readChips(host.current)
		const firstEnabledChip = chips.find((chip) => !isChipOwnDisabled(chip))
		const anchorRef = { current: firstEnabledChip }

		const missingValidity = { flags: { valueMissing: true }, message: t('selectOneOfTheseOptions') }
		const validValidity = { flags: {} }

		const formControl = useFormControl({
			value: buildFormValue(formName, selectedValues),
			isDisabled: resolveControlDisabled(props.isDisabled, parentGroup),
			control: anchorRef,
			validity: isMissing ? missingValidity : validValidity,
			onReset: () => setValue(defaultValue.current),
			onRestore: (state) => {
				if (!(state instanceof FormData)) return
				setValue(state.getAll(formName).map(String))
			}
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, parentGroup, formControl.isFormDisabled)
		GroupContext.useProvider(combineGroupState(parentGroup, {
			isDisabled,
			size: props.size as ControlSizeT | undefined,
			tone: props.tone,
			kind: props.kind
		}))
		ChipGroupContext.useProvider({
			inGroup: true,
			valuesKey: serializeGroupValues(selectedValues)
		})

		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			size: effectiveSize,
			isInvalid: formControl.isInvalid,
			isUserInvalid: formControl.isUserInvalid,
			validationMessage: formControl.validationMessage
		})

		useListener(host, 'select', (rawEvent: unknown) => {
			const chipEvent = rawEvent as CustomEvent<SelectDetailT>
			const chip = chipEvent.target as ChipElementT
			if (chip.localName !== 'z-chip') return
			chipEvent.stopPropagation()
			if (isDisabled || isChipOwnDisabled(chip)) return

			const chipValue = chipEvent.detail.value ?? readChipValue(chip)
			let nextValues: string[]
			if (props.isMultiple) {
				const nextSet = new Set(selectedValues)
				if (chipEvent.detail.selected) nextSet.add(chipValue)
				else nextSet.delete(chipValue)
				nextValues = orderSelectedValues(host.current, nextSet)
			} else {
				nextValues = chipEvent.detail.selected ? [chipValue] : []
			}

			setValue(nextValues)
			props.change({ value: nextValues })
		})

		// Arrow keys move focus only; Space and Enter on a chip toggle it.
		const handleKeyDown = (keyEvent: KeyboardEvent) => {
			const step = getArrowStep(keyEvent.key)
			if (!step || isDisabled) return
			const enabledChips = readChips(host.current).filter((chip) => !isChipOwnDisabled(chip))
			if (enabledChips.length === 0) return
			const focusedPosition = enabledChips.findIndex((chip) => chip.matches(':focus-within'))
			if (focusedPosition < 0) return
			keyEvent.preventDefault()
			const nextPosition = (focusedPosition + step + enabledChips.length) % enabledChips.length
			enabledChips[nextPosition].focus()
		}

		const forwardFocus = (focusEvent: FocusEvent) => {
			if (focusEvent.target !== host.current) return
			anchorRef.current?.focus()
		}

		return (
			<host
				shadowDom
				tabindex="-1"
				onfocus={forwardFocus}
				onkeydown={handleKeyDown}
			>
				<div
					class="group"
					part="base"
					role="group"
					aria-label={accessibleName}
					aria-describedby={describedBy(descriptionText, errorText)}
					aria-invalid={formControl.isUserInvalid ? 'true' : undefined}
				>
					<slot />
				</div>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...customValidityProp,
			value: { type: listOf<string>() },
			name: { type: String, reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			size: { type: oneOf('sm', 'md', 'lg'), reflect: true },
			kind: { type: oneOf('outline', 'soft'), reflect: true },
			isMultiple: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ value: string[] }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZChipGroup)
defineFormElement('z-chip-group', ZChipGroup)
