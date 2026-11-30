import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import { combineGroupState, GroupContext, resolveControlDisabled, useGroupContext } from '../shared/group-context'
import { RadioGroupContext } from '../shared/group-channels'
import { c, css, event, useHost, useListener, useProp, useRef } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { warnLegacyOrientation } from '../shared/deprecate'

/*
 * z-radio-group, coordinates single-selection across slotted z-radio items.
 *
 * `value` is the single source of truth (Rule 1 / L3). The group publishes its
 * `value` over RadioGroupContext and its `isDisabled` / `tone` defaults over
 * GroupContext (Rule 20 / L4, L10), never writing into a child radio's public
 * props.
 *
 * The group, not the radios, is the form participant: it submits `value`
 * under its `name` and is what `is-required` validates.
 */
const styles = css`
	:host {
		display: flex;
		flex-direction: column;
		gap: var(--z-radio-group-gap, var(--space-3));
	}

	:host([is-horizontal]),
	:host([direction='horizontal']) {
		flex-direction: row;
		gap: var(--z-radio-group-gap, var(--space-6));
	}

	:host([is-hidden]) {
		display: none;
	}

	.group {
		display: flex;
		flex-direction: inherit;
		gap: inherit;
		width: 100%;
	}
`

type SelectDetailT = { value?: string }
type RadioElementT = HTMLElement & { isDisabled?: boolean; value?: string }

// A slotted child may not have upgraded yet when the group first reads it, so
// the attribute is the reliable fallback for its value.
const readRadioValue = (radio: RadioElementT): string | undefined => {
	if (radio.value != null) return radio.value
	return radio.getAttribute('value') ?? undefined
}

const isRadioOwnDisabled = (radio: RadioElementT): boolean => {
	return Boolean(radio.isDisabled || radio.hasAttribute('is-disabled'))
}

const readRadios = (host: HTMLElement): RadioElementT[] => {
	return [...host.querySelectorAll<RadioElementT>('z-radio')]
}

export const ZRadioGroup = c(
	(props) => {
		warnLegacyOrientation({ tag: 'z-radio-group', attribute: 'direction', value: props.direction, flag: 'is-horizontal', flagValue: 'horizontal' })
		const t = useLocale()
		const host = useHost()
		const [value, setValue] = useProp<string>('value')
		const defaultValue = useRef(value)
		const parentGroup = useGroupContext()
		const hasValue = value != null && value !== ''
		// The group has no native control of its own, so the browser's validation
		// bubble (and the focus that comes with it) is anchored to the checked
		// radio, or the first one that can be chosen.
		const radios = readRadios(host.current)
		const selectedRadio = hasValue ? radios.find((radio) => readRadioValue(radio) === value) : undefined
		const anchorRef = { current: selectedRadio ?? radios.find((radio) => !isRadioOwnDisabled(radio)) }
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: hasValue ? value : null,
			isDisabled: resolveControlDisabled(props.isDisabled, parentGroup),
			control: anchorRef,
			validity: props.isRequired && !hasValue
				? { flags: { valueMissing: true }, message: t('selectOneOfTheseOptions') }
				: { flags: {} },
			onReset: () => setValue(defaultValue.current),
			onRestore: (state) => { if (typeof state === 'string') setValue(state) }
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, parentGroup, isFormDisabled)
		GroupContext.useProvider(combineGroupState(parentGroup, { isDisabled, tone: props.tone }))
		RadioGroupContext.useProvider({ inGroup: true, value: hasValue ? value : undefined })

		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			isInvalid,
			isUserInvalid,
			validationMessage
		})

		useListener(
			host,
			'select',
			(rawEvent: unknown) => {
				const zEvent = rawEvent as CustomEvent<SelectDetailT>
				const target = zEvent.target as HTMLElement
				if (target.localName !== 'z-radio') return
				if (isDisabled) return
				const next = zEvent.detail.value
				if (next === value) return
				setValue(next)
				props.change({ value: next })
			},
			{ passive: true }
		)

		// Arrow keys move selection and focus through the enabled radios, wrapping
		// at the ends, as a native radio group does. The radios are separate
		// elements with no shared name, so the platform will not do this for us.
		const onKeyDown = (keyEvent: KeyboardEvent) => {
			const step = keyEvent.key === 'ArrowDown' || keyEvent.key === 'ArrowRight' ? 1
				: keyEvent.key === 'ArrowUp' || keyEvent.key === 'ArrowLeft' ? -1
				: 0
			if (!step || isDisabled) return
			const enabled = readRadios(host.current).filter((radio) => !isRadioOwnDisabled(radio))
			if (enabled.length === 0) return
			keyEvent.preventDefault()
			const focused = enabled.findIndex((radio) => radio === keyEvent.target || radio.contains(keyEvent.target as Node))
			const current = focused >= 0 ? focused : enabled.findIndex((radio) => readRadioValue(radio) === value)
			const next = enabled[((current < 0 ? (step > 0 ? -1 : 0) : current) + step + enabled.length) % enabled.length]
			next.focus()
			const nextValue = readRadioValue(next)
			if (nextValue === undefined || nextValue === value) return
			setValue(nextValue)
			props.change({ value: nextValue })
		}

		// The radios are light-DOM children, which delegatesFocus does not reach,
		// so the host takes focus itself (programmatic or from reportValidity)
		// and passes it straight on to the checked or first usable radio.
		const forwardFocus = (focusEvent: FocusEvent) => {
			if (focusEvent.target !== host.current) return
			anchorRef.current?.focus()
		}

		return (
			<host
				shadowDom
				tabindex="-1"
				onfocus={forwardFocus}
				onkeydown={onKeyDown}
			>
				<div
					class="group"
					part="base"
					role="radiogroup"
					aria-label={accessibleName}
					aria-describedby={describedBy(descriptionText, errorText)}
					aria-invalid={isUserInvalid ? 'true' : undefined}
					aria-required={props.isRequired ? 'true' : undefined}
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
			value: { type: String, reflect: true },
			name: { type: String, reflect: true },
			isHorizontal: { type: Boolean, reflect: true },
			/** @deprecated use is-horizontal */
			direction: { type: oneOf('vertical', 'horizontal'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ value?: string }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZRadioGroup)
defineFormElement('z-radio-group', ZRadioGroup)
