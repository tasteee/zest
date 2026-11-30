import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { combineGroupState, GroupContext, resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { serializeGroupValues, ToggleButtonGroupContext } from '../shared/group-channels'
import { c, css, event, useEffect, useHost, useListener, useProp, useRef } from 'atomico'
import { toggleVariantProps } from '../shared/toggle-schema'
import { listOf, oneOf } from '../shared/prop-types'
import { warnLegacyOrientation } from '../shared/deprecate'
import { reportMisuse } from '../shared/misuse'

const styles = css`
	:host {
		display: flex;
		width: fit-content;
		align-items: center;
		user-select: none;
		-webkit-user-select: none;
	}

	/* align-items: center on the base :host cross-aligns by height in
	   horizontal mode, which is fine since every item shares one height. In
	   vertical mode the cross axis becomes width, and centering there lets
	   each item sit at its own fit-content width — shorter labels end up
	   narrower than longer ones, staircasing instead of stacking flush. */
	:host([is-vertical]),
	:host([direction='vertical']) {
		flex-direction: column;
		align-items: stretch;
	}

	.base {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		width: 100%;
	}

	::slotted(*) {
		--z-toggle-button-radius: 0;
		flex-shrink: 0;
		min-width: 0;
	}

	::slotted(:only-child) {
		--z-toggle-button-radius: var(--z-toggle-button-group-radius, var(--radius-md));
	}

	:host(:not([is-vertical]):not([direction='vertical']):not([columns])) ::slotted(:first-child) {
		--z-toggle-button-radius: var(--z-toggle-button-group-radius, var(--radius-md)) 0 0 var(--z-toggle-button-group-radius, var(--radius-md));
	}

	:host(:not([is-vertical]):not([direction='vertical']):not([columns])) ::slotted(:last-child) {
		--z-toggle-button-radius: 0 var(--z-toggle-button-group-radius, var(--radius-md)) var(--z-toggle-button-group-radius, var(--radius-md)) 0;
	}

	:host(:not([is-vertical]):not([direction='vertical']):not([columns])) ::slotted(:not(:first-child)) {
		margin-inline-start: calc(var(--control-border-width) * -1);
	}

	:host([is-vertical]:not([columns])) ::slotted(:first-child),
	:host([direction='vertical']:not([columns])) ::slotted(:first-child) {
		--z-toggle-button-radius: var(--z-toggle-button-group-radius, var(--radius-md)) var(--z-toggle-button-group-radius, var(--radius-md)) 0 0;
	}

	:host([is-vertical]:not([columns])) ::slotted(:last-child),
	:host([direction='vertical']:not([columns])) ::slotted(:last-child) {
		--z-toggle-button-radius: 0 0 var(--z-toggle-button-group-radius, var(--radius-md)) var(--z-toggle-button-group-radius, var(--radius-md));
	}

	:host([is-vertical]:not([columns])) ::slotted(:not(:first-child)),
	:host([direction='vertical']:not([columns])) ::slotted(:not(:first-child)) {
		margin-top: calc(var(--control-border-width) * -1);
	}

	/* Stacking ladder: items overlap by 1px (above) so neighbouring borders
	   collapse into a single seam. Earlier items are laid ABOVE later ones so
	   each item paints its OWN right/bottom border at the seam rather than being
	   covered by the next item's leading border. The hovered/focused/selected
	   item jumps above everything so its full (tone) border is never clipped. */
	::slotted(*) {
		position: relative;
		z-index: 1;
	}
	::slotted(:nth-child(1)) {
		z-index: 9;
	}
	::slotted(:nth-child(2)) {
		z-index: 8;
	}
	::slotted(:nth-child(3)) {
		z-index: 7;
	}
	::slotted(:nth-child(4)) {
		z-index: 6;
	}
	::slotted(:nth-child(5)) {
		z-index: 5;
	}
	::slotted(:nth-child(6)) {
		z-index: 4;
	}
	::slotted(:nth-child(7)) {
		z-index: 3;
	}
	::slotted(:nth-child(8)) {
		z-index: 2;
	}
	::slotted(:hover),
	::slotted(:state(pressed)),
	::slotted(:focus-visible) {
		z-index: 20;
	}

	/* columns: a grid of separate items instead of one joined strip. Seams
	   only make sense along a single line, so every item keeps its own full
	   radius and the grid gap separates them. Overrides is-vertical. */
	:host([columns]) {
		align-items: stretch;
	}

	:host([columns]) .base {
		display: grid;
		grid-template-columns: repeat(var(--columns, 1), minmax(0, 1fr));
		gap: var(--z-toggle-button-group-gap, var(--space-1));
		align-items: stretch;
		width: 100%;
	}

	:host([columns]) ::slotted(*) {
		--z-toggle-button-radius: var(--z-toggle-button-group-radius, var(--radius-md));
		margin: 0;
	}

	:host([is-hidden]) {
		display: none;
	}
`

type PressDetailT = { pressed: boolean; value?: string }
type ToggleGroupItemElementT = HTMLElement & { isDisabled?: boolean; value?: string }

const ITEM_SELECTOR = 'z-toggle-button-group-item'

const readItems = (root: HTMLElement): ToggleGroupItemElementT[] => {
	return [...root.querySelectorAll<ToggleGroupItemElementT>(ITEM_SELECTOR)]
}

const readItemValue = (item: ToggleGroupItemElementT): string => {
	return item.value ?? item.getAttribute('value') ?? ''
}

const orderValues = (root: HTMLElement, wanted: Set<string>): string[] => {
	const ordered: string[] = []
	for (const item of readItems(root)) {
		const itemValue = readItemValue(item)
		if (itemValue && wanted.has(itemValue) && !ordered.includes(itemValue)) ordered.push(itemValue)
	}
	for (const value of wanted) {
		if (value && !ordered.includes(value)) ordered.push(value)
	}
	return ordered
}

export const ZToggleButtonGroup = c(
	(props) => {
		warnLegacyOrientation({ tag: 'z-toggle-button-group', attribute: 'direction', value: props.direction, flag: 'is-vertical', flagValue: 'vertical' })
		const host = useHost()
		const [value, setValue] = useProp<string[]>('value')
		const rawValues = Array.isArray(value) ? value : []
		const pressed = props.isMultiple ? rawValues : rawValues.slice(0, 1)
		const defaults = useRef<string[]>(pressed)

		const formValue = () => {
			if (pressed.length === 0) return null
			if (!props.isMultiple) return pressed[0]
			const data = new FormData()
			const name = host.current.getAttribute('name') ?? ''
			for (const entry of pressed) data.append(name, entry)
			return data
		}
		const parentGroup = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, parentGroup)
		const { internals, isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: formValue(),
			isDisabled: resolveControlDisabled(props.isDisabled, parentGroup),
			onReset: () => setValue(defaults.current),
			onRestore: (state) => {
				if (typeof state === 'string') { setValue(state ? [state] : []); return }
				if (state instanceof FormData) {
					const name = host.current.getAttribute('name') ?? ''
					setValue(state.getAll(name).map(String))
				}
			}
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, parentGroup, isFormDisabled)
		GroupContext.useProvider(combineGroupState(parentGroup, {
			isDisabled,
			size: props.size as ControlSizeT | undefined,
			tone: props.tone,
			kind: props.kind
		}))
		ToggleButtonGroupContext.useProvider({
			inGroup: true,
			valuesKey: serializeGroupValues(pressed)
		})

		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isDisabled,
			size: effectiveSize,
			isInvalid,
			isUserInvalid,
			validationMessage
		})

		useEffect(() => {
			if (!internals) return
			if ('ariaLabel' in internals) internals.ariaLabel = accessibleName ?? null
			const description = [descriptionText, errorText].filter(Boolean).join(' ')
			if ('ariaDescription' in internals) internals.ariaDescription = description || null
			if ('ariaInvalid' in internals) internals.ariaInvalid = isUserInvalid ? 'true' : null
		}, [internals, accessibleName, descriptionText, errorText, isUserInvalid])

		useListener(
			host,
			'press',
			(rawEvent: unknown) => {
				const zEvent = rawEvent as CustomEvent<PressDetailT>
				const target = zEvent.target as ToggleGroupItemElementT
				if (target.localName !== ITEM_SELECTOR) return
				if (isDisabled || target.isDisabled || target.hasAttribute('is-disabled')) return

				const itemValue = zEvent.detail.value ?? readItemValue(target)
				if (!itemValue) return

				if (props.isMultiple) {
					const nextSet = new Set(pressed)
					if (zEvent.detail.pressed) nextSet.add(itemValue)
					else nextSet.delete(itemValue)
					const nextValues = orderValues(host.current, nextSet)
					setValue(nextValues)
					props.change({ value: nextValues })
					return
				}

				const nextValues = zEvent.detail.pressed ? [itemValue] : []
				setValue(nextValues)
				props.change({ value: nextValues[0] })
			},
			{ passive: true }
		)

		const columns = resolveColumns(props.columns)
		const isVertical = Boolean(props.isVertical) || props.direction === 'vertical'
		const hasColumns = columns > 0

		useEffect(() => {
			const hasConflict = hasColumns && isVertical
			if (!hasConflict) return
			reportMisuse(host.current, 'columns-vertical', 'z-toggle-button-group: columns and is-vertical are both set. columns wins; remove one.')
		}, [hasColumns, isVertical])

		useRovingFocus(host, { columns, isVertical, pressed, isDisabled })

		// The column count reaches the grid through a custom property set on
		// the host directly, so a consumer's own inline style is left alone.
		useEffect(() => {
			const style = host.current.style
			if (hasColumns) style.setProperty('--columns', String(columns))
			if (!hasColumns) style.removeProperty('--columns')
		}, [columns, hasColumns])

		return (
			<host shadowDom role="group" aria-disabled={isDisabled ? 'true' : undefined}>
				<div class="base" part="base">
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			...toggleVariantProps,
			...customValidityProp,
			value: { type: listOf<string>() },
			name: { type: String, reflect: true },
			isVertical: { type: Boolean, reflect: true },
			columns: { type: Number, reflect: true },
			/** @deprecated use is-vertical */
			direction: { type: oneOf('horizontal', 'vertical'), reflect: true },
			isHidden: { type: Boolean, reflect: true },
			isMultiple: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			change: event<{ value?: string | string[] }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles],
		form: true
	}
)

// A whole number of columns, or 0 when the group is a single line.
const resolveColumns = (value: unknown): number => {
	const count = Math.floor(Number(value))
	const isUsable = Number.isFinite(count) && count >= 1
	return isUsable ? count : 0
}

type RovingOptionsT = { columns: number; isVertical: boolean; pressed: string[]; isDisabled: boolean }
type RovingItemT = HTMLElement & { isDisabled?: boolean; value?: string }

/*
 * One tab stop for the whole group (roving tabindex on the item hosts). The
 * stop sits on the pressed item, or the first enabled one. Arrow keys move
 * focus without pressing: along the line for a single-line group, or in two
 * dimensions when `columns` is set (←/→ step and wrap across rows, ↑/↓ jump a
 * row). Home/End go to the first/last enabled item. Disabled items are skipped.
 *
 * Inside a z-toolbar the toolbar already owns roving focus for every control,
 * including these items, so the group stays out of its way.
 */
const useRovingFocus = (host: { current: HTMLElement }, options: RovingOptionsT): void => {
	useEffect(() => {
		const element = host.current
		const isInsideToolbar = Boolean(element.parentElement?.closest('z-toolbar'))
		if (isInsideToolbar) return

		const getItems = () => [...element.querySelectorAll<RovingItemT>(ITEM_SELECTOR)]
		const isEnabled = (item: RovingItemT) =>
			!options.isDisabled && !item.isDisabled && !item.hasAttribute('is-disabled') && !item.hasAttribute('is-hidden')

		const setStop = (stopItem: RovingItemT | undefined) => {
			for (const item of getItems()) item.tabIndex = item === stopItem ? 0 : -1
		}

		const findDefaultStop = () => {
			const items = getItems()
			const pressedSet = new Set(options.pressed)
			const pressedItem = items.find((item) => pressedSet.has(readItemValue(item)) && isEnabled(item))
			const firstEnabled = items.find(isEnabled)
			return pressedItem ?? firstEnabled
		}

		const isRightToLeft = () => getComputedStyle(element).direction === 'rtl'

		// Steps from `start` by `step` until an enabled item, wrapping when asked.
		const findFrom = (items: RovingItemT[], start: number, step: number, shouldWrap: boolean) => {
			for (const attempt of items.keys()) {
				const rawIndex = start + step * (attempt + 1)
				const isOutside = rawIndex < 0 || rawIndex >= items.length
				if (isOutside && !shouldWrap) return undefined
				const index = ((rawIndex % items.length) + items.length) % items.length
				const candidate = items[index]
				if (isEnabled(candidate)) return candidate
			}
			return undefined
		}

		const resolveStep = (key: string): { step: number; shouldWrap: boolean } | undefined => {
			const forward = isRightToLeft() ? 'ArrowLeft' : 'ArrowRight'
			const backward = isRightToLeft() ? 'ArrowRight' : 'ArrowLeft'
			const hasColumns = options.columns > 0
			if (hasColumns) {
				if (key === forward) return { step: 1, shouldWrap: true }
				if (key === backward) return { step: -1, shouldWrap: true }
				if (key === 'ArrowDown') return { step: options.columns, shouldWrap: false }
				if (key === 'ArrowUp') return { step: -options.columns, shouldWrap: false }
				return undefined
			}
			const next = options.isVertical ? 'ArrowDown' : forward
			const previous = options.isVertical ? 'ArrowUp' : backward
			if (key === next) return { step: 1, shouldWrap: true }
			if (key === previous) return { step: -1, shouldWrap: true }
			return undefined
		}

		const onKeyDown = (keyEvent: KeyboardEvent) => {
			const items = getItems()
			const current = (keyEvent.target as HTMLElement).closest(ITEM_SELECTOR) as RovingItemT | null
			const currentIndex = current ? items.indexOf(current) : -1
			if (currentIndex < 0) return
			const enabledItems = items.filter(isEnabled)
			const isHome = keyEvent.key === 'Home'
			const isEnd = keyEvent.key === 'End'
			const move = resolveStep(keyEvent.key)
			const isHandled = isHome || isEnd || Boolean(move)
			if (!isHandled) return
			keyEvent.preventDefault()
			const homeItem = enabledItems[0]
			const endItem = enabledItems[enabledItems.length - 1]
			const steppedItem = move ? findFrom(items, currentIndex, move.step, move.shouldWrap) : undefined
			const target = isHome ? homeItem : isEnd ? endItem : steppedItem
			if (!target) return
			setStop(target)
			target.focus()
		}

		const onFocusIn = (focusEvent: FocusEvent) => {
			const item = (focusEvent.target as HTMLElement).closest(ITEM_SELECTOR) as RovingItemT | null
			const isOwnItem = Boolean(item) && item!.parentElement === element
			if (isOwnItem) setStop(item!)
		}

		const onFocusOut = (focusEvent: FocusEvent) => {
			const nextTarget = focusEvent.relatedTarget as Node | null
			const isLeavingGroup = !nextTarget || !element.contains(nextTarget)
			if (isLeavingGroup) setStop(findDefaultStop())
		}

		setStop(findDefaultStop())
		element.addEventListener('keydown', onKeyDown)
		element.addEventListener('focusin', onFocusIn)
		element.addEventListener('focusout', onFocusOut)
		const observer = new MutationObserver(() => {
			const isFocusInside = element.contains(document.activeElement)
			if (!isFocusInside) setStop(findDefaultStop())
		})
		observer.observe(element, { childList: true, subtree: true, attributes: true, attributeFilter: ['is-disabled', 'is-hidden'] })

		return () => {
			element.removeEventListener('keydown', onKeyDown)
			element.removeEventListener('focusin', onFocusIn)
			element.removeEventListener('focusout', onFocusOut)
			observer.disconnect()
		}
	}, [options.columns, options.isVertical, options.isDisabled, options.pressed.join('\u0000')])
}

enableFieldLink(ZToggleButtonGroup)
defineFormElement('z-toggle-button-group', ZToggleButtonGroup)
