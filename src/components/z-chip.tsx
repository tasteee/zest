import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { resolveControlDisabled, resolveInheritedValue, useGroupContext } from '../shared/group-context'
import { ChipGroupContext, hasGroupValue } from '../shared/group-channels'
import { reportMisuse } from '../shared/misuse'
import { hasSlottedContent } from '../shared/slot'
import { c, css, event, useEffect, useHost, useProp, useRef, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { CheckIcon, RemoveIcon, chipStyles, resolveChipKindClass, resolveChipSizeClass, resolveChipToneClass } from '../shared/chip-styles'

/*
 * z-chip, a compact toggle. Click it and it flips `is-selected`, grows
 * a check, and fires `select`. Put several in a z-chip-group for a
 * filter row or a single choice; the group owns the value over
 * ChipGroupContext (Rule 20 / L5).
 *
 * `is-removable` adds an × that fires `remove`. Delete or Backspace on
 * a focused chip does the same. The chip does not take itself out of
 * the page; the listener decides.
 *
 * For a read-only label, use z-badge. A chip is always an input.
 */
const styles = css`
	:host {
		display: inline-flex;
		max-width: 100%;
		vertical-align: middle;
	}

	:host([is-hidden]) {
		display: none;
	}

	.adornment {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		flex-shrink: 0;
		max-height: 100%;
	}
	.adornment[hidden] {
		display: none;
	}

	::slotted(svg) {
		width: 1em;
		height: 1em;
	}

	.adornment.is-start ::slotted(img) {
		width: 1.25em;
		height: 1.25em;
		margin-inline-start: calc(var(--space-1-5) * -1);
		border-radius: var(--radius-full);
		object-fit: cover;
	}

	.adornment.is-end ::slotted(img) {
		width: 1.25em;
		height: 1.25em;
		margin-inline-end: calc(var(--space-1-5) * -1);
		border-radius: var(--radius-full);
		object-fit: cover;
	}
`

const readChipText = (host: HTMLElement, label?: string): string => {
	if (label) return label
	return host.textContent?.trim() ?? ''
}

export const ZChip = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const mainRef = useRef<HTMLButtonElement>()
		const startSlotRef = useRef<HTMLSlotElement>()
		const endSlotRef = useRef<HTMLSlotElement>()
		const [hasStart, setHasStart] = useState(false)
		const [hasEnd, setHasEnd] = useState(false)
		const [ownSelected, setOwnSelected] = useProp<boolean>('isSelected')
		const inherited = useGroupContext()
		const chipGroup = ChipGroupContext.useConsumer()

		const syncSlots = () => {
			const nextStart = hasSlottedContent(startSlotRef.current)
			const nextEnd = hasSlottedContent(endSlotRef.current)
			setHasStart((prev) => (prev === nextStart ? prev : nextStart))
			setHasEnd((prev) => (prev === nextEnd ? prev : nextEnd))
		}
		useEffect(syncSlots, [])

		const isDisabled = resolveControlDisabled(props.isDisabled, inherited)
		const chipValue = props.value ?? host.current.getAttribute('value') ?? host.current.textContent?.trim() ?? ''
		const isChecked = chipGroup.inGroup
			? hasGroupValue(chipGroup.valuesKey, chipValue)
			: Boolean(ownSelected)

		useEffect(() => {
			if (!chipGroup.inGroup || !props.isSelected) return
			reportMisuse(
				host.current,
				'chip-selected-in-group',
				'z-chip: is-selected is ignored inside z-chip-group; set value on z-chip-group instead.'
			)
		}, [chipGroup.inGroup, props.isSelected])

		const inheritedSize = inherited.size === 'xs' ? 'sm' : inherited.size
		const effectiveSize = resolveInheritedValue(props.size, inheritedSize, undefined)
		const effectiveTone = resolveInheritedValue(props.tone, inherited.tone, undefined)
		const effectiveKind = resolveInheritedValue(props.kind, inherited.kind, undefined)

		const chipText = readChipText(host.current, props.label)
		const removeLabel = t('removeItem', { label: chipText })

		const chipClass = [
			'chip',
			'is-interactive',
			resolveChipSizeClass(effectiveSize),
			resolveChipToneClass(effectiveTone),
			resolveChipKindClass(effectiveKind)
		]
			.concat(isChecked ? ['is-selected'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.filter(Boolean)
			.join(' ')

		const handleToggle = () => {
			if (isDisabled) return
			const nextSelected = !isChecked
			if (!chipGroup.inGroup) setOwnSelected(nextSelected)
			props.select({ value: props.value, selected: nextSelected })
		}

		const handleRemove = (clickEvent: Event) => {
			clickEvent.stopPropagation()
			if (isDisabled) return
			props.remove({ value: props.value })
		}

		const handleKeyDown = (keyEvent: KeyboardEvent) => {
			const isDeleteKey = keyEvent.key === 'Delete' || keyEvent.key === 'Backspace'
			const canRemove = isDeleteKey && props.isRemovable && !isDisabled
			if (!canRemove) return
			keyEvent.preventDefault()
			props.remove({ value: props.value })
		}

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<span class={chipClass} part="base chip">
					<button
						ref={mainRef}
						class="main"
						part="control"
						type="button"
						disabled={isDisabled}
						aria-pressed={isChecked ? 'true' : 'false'}
						aria-labelledby="label"
						onclick={handleToggle}
						onkeydown={handleKeyDown}
					></button>
					<span class="content">
						<CheckIcon />
						<span class="adornment is-start" hidden={!hasStart} inert={isDisabled || undefined}>
							<slot ref={startSlotRef} name="start" onslotchange={syncSlots} />
						</span>
						<span class="label" id="label" part="label">
							<slot>{props.label}</slot>
						</span>
						<span class="adornment is-end" hidden={!hasEnd} inert={isDisabled || undefined}>
							<slot ref={endSlotRef} name="end" onslotchange={syncSlots} />
						</span>
					</span>
					{props.isRemovable && (
						<button
							class="remove"
							part="close"
							type="button"
							tabindex="-1"
							disabled={isDisabled}
							aria-label={removeLabel}
							onclick={handleRemove}
						>
							<RemoveIcon />
						</button>
					)}
				</span>
			</host>
		)
	},
	{
		props: {
			label: String,
			value: { type: String, reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			size: { type: oneOf('sm', 'md', 'lg'), reflect: true },
			kind: { type: oneOf('outline', 'soft'), reflect: true },
			isSelected: { type: Boolean, reflect: true },
			isRemovable: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			select: event<{ value?: string; selected: boolean }>({ bubbles: true, composed: true }),
			remove: event<{ value?: string }>({ bubbles: true, composed: true })
		},
		styles: [chipStyles, styles, interactionStyles]
	}
)

defineElement('z-chip', ZChip)
