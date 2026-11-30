import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { combineGroupState, GroupContext, resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { CheckboxGroupContext, serializeGroupValues } from '../shared/group-channels'
import { c, css, event, useHost, useListener, useProp, useRef } from 'atomico'
import { listOf, oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import type { ValidityFlagsT } from '../shared/form-control'
import './z-checkbox'

/*
 * z-checkbox-group, many-of-many selection across slotted z-checkbox
 * items. The sibling of z-radio-group: same layout, same tone, same
 * `value` contract, except `value` is a string[].
 *
 * `value` is the single source of truth (Rule 1). The group publishes its
 * selected values over CheckboxGroupContext and its `isDisabled`, `size`,
 * and `tone` defaults over GroupContext (Rule 20 / L4, L10), never writing
 * into a child checkbox's public props.
 *
 * The group, not the checkboxes, is the form participant. It submits one
 * entry per checked value under its `name`, and is what `is-required`,
 * `min` and `max` validate.
 *
 * `has-select-all` adds a parent checkbox above the list. It is checked
 * when every enabled child is, mixed when some are, and toggles them all.
 */
const styles = css`
	:host {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	:host([is-hidden]) {
		display: none;
	}

	.items {
		display: flex;
		flex-direction: column;
		gap: var(--z-checkbox-group-gap, var(--space-3));
	}

	:host([is-horizontal]) .items {
		flex-direction: row;
		flex-wrap: wrap;
		gap: var(--z-checkbox-group-gap, var(--space-3)) var(--space-6);
	}

	/* Children sit under the parent's label, so the hierarchy reads at a glance. */
	:host([has-select-all]:not([is-horizontal])) .items {
		padding-inline-start: calc(1.125rem + var(--space-2-5));
	}

	.select-all {
		padding-bottom: var(--space-3);
		border-bottom: var(--control-border-width) solid var(--border-default);
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: var(--z-checkbox-group-gap, var(--space-3));
		width: 100%;
	}
`

type CheckboxElementT = HTMLElement & { isDisabled?: boolean; value?: string }
type SelectAllStateT = { isChecked: boolean; isIndeterminate: boolean }
type GroupValidityT = { flags: ValidityFlagsT; message?: string }

const readCheckboxes = (host: HTMLElement): CheckboxElementT[] => {
	return [...host.querySelectorAll<CheckboxElementT>('z-checkbox')]
}

const readCheckboxValue = (checkbox: CheckboxElementT): string => {
	if (checkbox.value != null) return checkbox.value
	return checkbox.getAttribute('value') ?? 'on'
}

const isCheckboxOwnDisabled = (checkbox: CheckboxElementT): boolean => {
	return Boolean(checkbox.isDisabled || checkbox.hasAttribute('is-disabled'))
}

const getSelectAllState = (checkboxes: CheckboxElementT[], selectedSet: Set<string>): SelectAllStateT => {
	const enabledBoxes = checkboxes.filter((checkbox) => !isCheckboxOwnDisabled(checkbox))
	const checkedCount = enabledBoxes.filter((checkbox) => selectedSet.has(readCheckboxValue(checkbox))).length
	const hasEnabled = enabledBoxes.length > 0
	const isAllChecked = hasEnabled && checkedCount === enabledBoxes.length
	const isSomeChecked = checkedCount > 0 && !isAllChecked
	return { isChecked: isAllChecked, isIndeterminate: isSomeChecked }
}

const buildFormValue = (name: string, values: string[]): FormData | null => {
	if (values.length === 0) return null
	const formData = new FormData()
	for (const value of values) formData.append(name, value)
	return formData
}

const areSameValues = (first: string[], second: string[]): boolean => {
	if (first.length !== second.length) return false
	return first.every((value, position) => value === second[position])
}

const orderValues = (host: HTMLElement, wanted: Set<string>): string[] => {
	const ordered: string[] = []
	for (const box of readCheckboxes(host)) {
		const boxValue = readCheckboxValue(box)
		if (wanted.has(boxValue) && !ordered.includes(boxValue)) ordered.push(boxValue)
	}
	for (const value of wanted) {
		if (!ordered.includes(value)) ordered.push(value)
	}
	return ordered
}

export const ZCheckboxGroup = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const [value, setValue] = useProp<string[]>('value')
		const parentGroup = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, parentGroup)

		const selectedValues = Array.isArray(value) ? value : []
		const defaultValue = useRef<string[]>(selectedValues)
		const selectedCount = selectedValues.length
		const selectedSet = new Set(selectedValues)

		const getValidity = (): GroupValidityT => {
			const isEmpty = selectedCount === 0
			const isMissing = Boolean(props.isRequired) && isEmpty
			if (isMissing) return { flags: { valueMissing: true }, message: t('selectAtLeast', { min: props.min ?? 1 }) }
			if (isEmpty) return { flags: {} }
			const hasMin = typeof props.min === 'number'
			const isUnderMin = hasMin && selectedCount < (props.min as number)
			if (isUnderMin) return { flags: { rangeUnderflow: true }, message: t('selectAtLeast', { min: props.min as number }) }
			const hasMax = typeof props.max === 'number'
			const isOverMax = hasMax && selectedCount > (props.max as number)
			if (isOverMax) return { flags: { rangeOverflow: true }, message: t('selectAtMost', { max: props.max as number }) }
			return { flags: {} }
		}

		// The group has no native control of its own, so the validation
		// bubble is anchored to the first checkbox that can be chosen.
		const checkboxes = readCheckboxes(host.current)
		const firstEnabledBox = checkboxes.find((checkbox) => !isCheckboxOwnDisabled(checkbox))
		const anchorRef = { current: firstEnabledBox }
		const formName = host.current.getAttribute('name') ?? ''

		const formControl = useFormControl({
			value: buildFormValue(formName, selectedValues),
			isDisabled: resolveControlDisabled(props.isDisabled, parentGroup),
			control: anchorRef,
			validity: getValidity(),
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
			tone: props.tone
		}))
		CheckboxGroupContext.useProvider({
			inGroup: true,
			valuesKey: serializeGroupValues(selectedValues),
			groupHost: host.current
		})

		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			size: effectiveSize,
			isInvalid: formControl.isInvalid,
			isUserInvalid: formControl.isUserInvalid,
			validationMessage: formControl.validationMessage
		})

		const commitValues = (nextValues: string[]) => {
			if (areSameValues(nextValues, selectedValues)) return
			setValue(nextValues)
			props.change({ value: nextValues })
		}

		useListener(host, 'change', (rawEvent: unknown) => {
			const childEvent = rawEvent as CustomEvent<{ checked?: boolean; value?: string }>
			if (childEvent.target === host.current) return
			const target = childEvent.target as CheckboxElementT
			if (target.localName !== 'z-checkbox') return
			// The group speaks for its children: one `change`, with the whole value.
			childEvent.stopPropagation()
			if (isDisabled || isCheckboxOwnDisabled(target)) return

			const boxValue = childEvent.detail?.value ?? readCheckboxValue(target)
			const nextSet = new Set(selectedValues)
			if (childEvent.detail?.checked) nextSet.add(boxValue)
			else nextSet.delete(boxValue)
			commitValues(orderValues(host.current, nextSet))
		})

		const handleSelectAll = (changeEvent: Event) => {
			changeEvent.stopPropagation()
			if (isDisabled) return
			const boxes = readCheckboxes(host.current)
			const enabledBoxes = boxes.filter((checkbox) => !isCheckboxOwnDisabled(checkbox))
			const selectAllState = getSelectAllState(boxes, selectedSet)
			const shouldCheckAll = !selectAllState.isChecked
			const nextSet = new Set(selectedValues)
			for (const checkbox of enabledBoxes) {
				const boxValue = readCheckboxValue(checkbox)
				if (shouldCheckAll) nextSet.add(boxValue)
				else nextSet.delete(boxValue)
			}
			commitValues(orderValues(host.current, nextSet))
		}

		// The checkboxes are light-DOM children, which delegatesFocus does
		// not reach, so the host passes focus on to the first usable one.
		const forwardFocus = (focusEvent: FocusEvent) => {
			if (focusEvent.target !== host.current) return
			anchorRef.current?.focus()
		}

		const selectAllState = getSelectAllState(checkboxes, selectedSet)
		const selectAllLabel = props.selectAllLabel || t('selectAll')

		return (
			<host
				shadowDom
				tabindex="-1"
				onfocus={forwardFocus}
			>
				<div
					class="group"
					part="base"
					role="group"
					aria-label={accessibleName}
					aria-describedby={describedBy(descriptionText, errorText)}
					aria-invalid={formControl.isUserInvalid ? 'true' : undefined}
				>
					{props.hasSelectAll && (
						<div class="select-all" part="header">
							<z-checkbox
								size={effectiveSize === 'xs' ? 'sm' : effectiveSize}
								isChecked={selectAllState.isChecked}
								isIndeterminate={selectAllState.isIndeterminate}
								isDisabled={isDisabled}
								onchange={handleSelectAll}
							>
								{selectAllLabel}
							</z-checkbox>
						</div>
					)}
					<div class="items" part="body">
						<slot />
					</div>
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
			min: { type: Number, reflect: true },
			max: { type: Number, reflect: true },
			size: { type: oneOf('sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			selectAllLabel: String,
			hasSelectAll: { type: Boolean, reflect: true },
			isHorizontal: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ value: string[] }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZCheckboxGroup)
defineFormElement('z-checkbox-group', ZCheckboxGroup)
