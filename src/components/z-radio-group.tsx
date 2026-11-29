import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import { resolveControlDisabled, useGroupContext } from '../shared/group-context'
import { c, css, event, useEffect, useHost, useListener, useProp, useRef } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { warnLegacyOrientation } from '../shared/deprecate'

/*
 * z-radio-group, coordinates single-selection across slotted z-radio items.
 * Listens for the bubbling `select` event, clears every other radio, and
 * re-emits a `change` with the chosen value. Mirrors z-toggle-button-group's model.
 *
 * `value` is the single source of truth in both directions. Set it and the
 * matching child is checked for you; leave it unset and the group adopts
 * whichever child was seeded with `is-checked`. Either way, reading `value`
 * afterwards tells the truth.
 *
 * The group, not the radios, is the form participant: it submits `value`
 * under its `name`, is what `is-required` validates, and forwards a form or
 * fieldset disabling to its children.
 */
const styles = css`
	:host {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		--z-radio-group-accent: var(--accent-primary);
	}

	:host([tone='secondary']) { --z-radio-group-accent: var(--accent-secondary); }
	:host([tone='tertiary']) { --z-radio-group-accent: var(--accent-tertiary); }
	:host([tone='success']) { --z-radio-group-accent: var(--status-success); }
	:host([tone='warning']) { --z-radio-group-accent: var(--status-warning); }
	:host([tone='danger']) { --z-radio-group-accent: var(--status-danger); }

	:host([is-horizontal]),
	:host([direction='horizontal']) {
		flex-direction: row;
		gap: var(--space-6);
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
type RadioElementT = HTMLElement & { isChecked?: boolean; isDisabled?: boolean; value?: string }

// A slotted child may not have upgraded yet when the group first reads it, so
// the attribute is the reliable fallback for its value.
const readRadioValue = (radio: RadioElementT): string | undefined => {
	if (radio.value != null) return radio.value
	return radio.getAttribute('value') ?? undefined
}

const readRadios = (host: HTMLElement): RadioElementT[] => {
	return [...host.querySelectorAll<RadioElementT>('z-radio')]
}

const findCheckedRadio = (radios: RadioElementT[]): RadioElementT | undefined => {
	return radios.find((radio) => radio.isChecked || radio.hasAttribute('is-checked'))
}

export const ZRadioGroup = c(
	(props) => {
		warnLegacyOrientation({ tag: 'z-radio-group', attribute: 'direction', value: props.direction, flag: 'is-horizontal', flagValue: 'horizontal' })
		const t = useLocale()
		const host = useHost()
		const [value, setValue] = useProp<string>('value')
		const defaultValue = useRef(value)
		const inherited = useGroupContext()
		const hasValue = value != null && value !== ''
		// The group has no native control of its own, so the browser's validation
		// bubble (and the focus that comes with it) is anchored to the checked
		// radio, or the first one that can be chosen.
		const radios = readRadios(host.current)
		const anchorRef = { current: findCheckedRadio(radios) ?? radios.find((radio) => !radio.isDisabled && !radio.hasAttribute('is-disabled')) }
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: hasValue ? value : null,
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: anchorRef,
			validity: props.isRequired && !hasValue
				? { flags: { valueMissing: true }, message: t('selectOneOfTheseOptions') }
				: { flags: {} },
			onReset: () => setValue(defaultValue.current),
			onRestore: (state) => { if (typeof state === 'string') setValue(state) }
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			isInvalid,
			isUserInvalid,
			validationMessage
		})

		// Disabling the group disables its radios, but only the ones it disabled
		// get re-enabled, so an individually disabled radio stays that way.
		const disabledByGroup = useRef(new Set<RadioElementT>())
		const syncDisabled = () => {
			const radios = readRadios(host.current)
			if (isDisabled) {
				for (const radio of radios) {
					if (radio.isDisabled || radio.hasAttribute('is-disabled')) continue
					radio.isDisabled = true
					disabledByGroup.current.add(radio)
				}
				return
			}
			for (const radio of disabledByGroup.current) radio.isDisabled = false
			disabledByGroup.current.clear()
		}
		useEffect(syncDisabled, [isDisabled])

		useListener(
			host,
			'select',
			(rawEvent: unknown) => {
				const zEvent = rawEvent as CustomEvent<SelectDetailT>
				const target = zEvent.target as RadioElementT

				for (const item of readRadios(host.current)) {
					if (item !== target) item.isChecked = false
				}

				setValue(zEvent.detail.value)
				props.change({ value: zEvent.detail.value })
			},
			{ passive: true }
		)

		// Keep the children and `value` agreeing, whichever one was set first.
		// Assigning isChecked does not re-fire `select`, so this cannot loop.
		const syncSelection = () => {
			const radios = readRadios(host.current)
			const hasRadios = radios.length > 0
			if (!hasRadios) return

			const hasValue = value != null && value !== ''
			if (!hasValue) {
				const checkedRadio = findCheckedRadio(radios)
				if (checkedRadio) setValue(readRadioValue(checkedRadio))
				return
			}

			for (const radio of radios) {
				radio.isChecked = readRadioValue(radio) === value
			}
		}

		useEffect(syncSelection, [value])
		const onSlotChange = () => { syncSelection(); syncDisabled() }

		// Arrow keys move selection and focus through the enabled radios, wrapping
		// at the ends, as a native radio group does. The radios are separate
		// elements with no shared name, so the platform will not do this for us.
		const onKeyDown = (event: KeyboardEvent) => {
			const step = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1
				: event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1
				: 0
			if (!step || isDisabled) return
			const enabled = readRadios(host.current).filter((radio) => !radio.isDisabled && !radio.hasAttribute('is-disabled'))
			if (enabled.length === 0) return
			event.preventDefault()
			const focused = enabled.findIndex((radio) => radio === event.target || radio.contains(event.target as Node))
			const current = focused >= 0 ? focused : enabled.findIndex((radio) => radio.isChecked)
			const next = enabled[((current < 0 ? (step > 0 ? -1 : 0) : current) + step + enabled.length) % enabled.length]
			next.focus()
			const value = readRadioValue(next)
			if (value === undefined || value === props.value) return
			for (const radio of readRadios(host.current)) radio.isChecked = radio === next
			setValue(value)
			props.change({ value })
		}

		// The radios are light-DOM children, which delegatesFocus does not reach,
		// so the host takes focus itself (programmatic or from reportValidity)
		// and passes it straight on to the checked or first usable radio.
		const forwardFocus = (event: FocusEvent) => {
			if (event.target !== host.current) return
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
					role="radiogroup"
					aria-label={accessibleName}
					aria-describedby={describedBy(descriptionText, errorText)}
					aria-invalid={isUserInvalid ? 'true' : undefined}
					aria-required={props.isRequired ? 'true' : undefined}
				>
					<slot onslotchange={onSlotChange} />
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
