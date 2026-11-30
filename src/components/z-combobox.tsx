import { computePosition, autoUpdate, applyPosition, showFloating, hideFloating } from '../shared/overlay'
import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { c, css, event, useProp, useState, useHost, useEffect, useRef } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { listOf, oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { OptionListContext, collectDeclarativeOptions, matchesOptionQuery, serializeSelectedValues } from '../shared/option-context'

/*
 * z-combobox, a select you can type into. The trigger is a text input that
 * filters the option list as you type; matches highlight, Enter commits the
 * active row. Same bordered, floating popover as z-select. Options come from
 * an `options` array property: el.options = [{ value, label, isDisabled? }].
 */
const styles = css`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host {
		display: inline-flex;
		position: relative;
		width: 100%;
		min-width: 0;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-inline]) {
		width: auto;
	}

	:host([is-hidden]) {
		display: none;
	}

	.field {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		width: 100%;
		box-sizing: border-box;
		background: var(--z-combobox-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-combobox-border-color, var(--border-default));
		border-radius: var(--z-combobox-radius, var(--radius-md));
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}

	/* matches z-input's scale — a combobox is a text field first, and the two
	   sit side by side in forms often enough that they must share a baseline. */
	.field.is-xs {
		height: var(--control-height-xs);
		padding-inline: var(--space-2-5);
		border-radius: var(--z-combobox-radius, var(--radius-sm));
	}
	.field.is-sm {
		height: var(--control-height-sm);
		padding-inline: var(--space-3);
	}
	.field.is-md {
		height: var(--control-height-md);
		padding-inline: var(--space-3-5);
	}
	.field.is-lg {
		height: var(--control-height-lg);
		padding-inline: var(--space-4);
	}

	.field.is-xs input {
		font-size: var(--font-size-xs);
	}
	.field.is-sm input {
		font-size: var(--font-size-sm);
	}
	.field.is-lg input {
		font-size: var(--font-size-md);
	}

	.field.is-filled {
		background: var(--z-combobox-bg, var(--surface-subtle));
		border-color: var(--z-combobox-border-color, transparent);
	}

	.field.is-subtle {
		background: var(--z-combobox-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-combobox-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
	}

	.field.is-ghost {
		border-color: transparent;
		background: transparent;
	}

	.field:hover {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.field.is-filled:hover {
		background: var(--surface-strong);
		border-color: transparent;
	}

	.field.is-subtle:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		border-color: var(--border-default);
	}

	.field.is-open {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
	}

	.field.is-filled.is-open {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.field.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.field.is-ghost.is-open,
	.field.is-ghost:active {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-invalid:not(.is-ghost) {
		border-color: var(--status-danger);
	}

	.field.is-ghost.is-invalid {
		background: color-mix(in oklch, var(--status-danger) 18%, transparent);
	}

	.field.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	input {
		flex: 1 1 auto;
		min-width: 0;
		appearance: none;
		background: transparent;
		border: none;
		outline: none;
		color: var(--text-primary);
		font-family: inherit;
		font-size: inherit;
	}

	input::placeholder {
		color: var(--text-secondary);
		user-select: none;
		-webkit-user-select: none;
	}

	.chevron {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--text-secondary);
		transition: transform var(--motion-fast) var(--ease-enter);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
		cursor: pointer;
	}

	.field.is-open .chevron {
		transform: rotate(180deg);
		color: var(--tone);
	}

	.panel {
		position: fixed;
		margin: 0;
		box-sizing: border-box;
		/* physical: shared/overlay.ts positions the panel from measured rects */
		top: 0;
		left: 0; /* physical */
		right: auto; /* physical */
		bottom: auto;
		z-index: var(--layer-menu);
		background: var(--surface-overlay);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-overlay);
		padding: var(--space-1-5);
		max-height: var(--z-combobox-max-height, 16rem);
		overflow-y: auto;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.option {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--radius-sm);
		font-size: var(--font-size-sm);
		color: var(--text-primary);
		cursor: pointer;
		user-select: none;
		white-space: nowrap;
	}

	.option.is-active {
		background: color-mix(in oklch, var(--tone) 14%, transparent);
		color: var(--tone);
	}

	.option.is-selected {
		color: var(--tone);
		font-weight: var(--font-weight-semibold);
	}

	.option.is-disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.empty {
		padding: var(--space-2-5);
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
		text-align: center;
	}
`

export type ComboboxOptionT = { value: string; label: string; isDisabled?: boolean }
type OptionT = ComboboxOptionT

const resolveSizeClass = (size: ControlSizeT): string => {
	if (size === 'xs') return 'is-xs'
	if (size === 'sm') return 'is-sm'
	if (size === 'lg') return 'is-lg'
	return 'is-md'
}

export const ZCombobox = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const inputRef = useRef<HTMLInputElement>()
		const panelRef = useRef<HTMLDivElement>()
		const [value, setValue] = useProp<string>('value')
		const defaultValue = useRef(value)
		const [isOpen, setIsOpen] = useState(false)
		const [query, setQuery] = useState('')
		const [activeIndex, setActiveIndex] = useState(-1)
		const [slotVersion, setSlotVersion] = useState(0)
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)

		useEffect(() => {
			const el = host.current
			const observer = new MutationObserver(() => setSlotVersion((v) => v + 1))
			observer.observe(el, {
				childList: true,
				subtree: true,
				characterData: true,
				attributes: true,
				attributeFilter: ['value', 'label', 'description', 'keywords', 'is-disabled', 'is-hidden']
			})
			return () => observer.disconnect()
		}, [])

		const rawOptions: OptionT[] = Array.isArray(props.options) ? (props.options as OptionT[]) : []
		const declarativeOptions = collectDeclarativeOptions(host.current)
		const isDeclarative = declarativeOptions.length > 0 && rawOptions.length === 0
		const options: OptionT[] = isDeclarative
			? declarativeOptions.map((o) => ({ value: o.value, label: o.label, isDisabled: o.isDisabled }))
			: rawOptions
		const selected = options.find((o) => o.value === value)
		const hasValue = value != null && value !== ''
		// The inner input holds the search text, not the selection, so its
		// native validity is not what the form should see; `required` is decided
		// here against the chosen option.
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: value ?? '',
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: inputRef,
			validity: props.isRequired && !hasValue
				? { flags: { valueMissing: true }, message: t('selectAnItemInTheList') }
				: { flags: {} },
			onReset: () => { setValue(defaultValue.current); setQuery('') },
			onRestore: (state) => { if (typeof state === 'string') setValue(state) }
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			size: effectiveSize,
			isInvalid,
			isUserInvalid,
			validationMessage
		})

		const filtered = query
			? (isDeclarative
				? declarativeOptions
					.filter((o) => matchesOptionQuery(o.label, query, o.description, o.keywords))
					.map((o) => ({ value: o.value, label: o.label, isDisabled: o.isDisabled }))
				: options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())))
			: options

		useEffect(() => {
			if (!isOpen) return
			const onDocumentPointerDown = (e: Event) => {
				if (!e.composedPath().includes(host.current as EventTarget)) {
					setIsOpen(false)
					setQuery('')
				}
			}
			document.addEventListener('pointerdown', onDocumentPointerDown)
			return () => document.removeEventListener('pointerdown', onDocumentPointerDown)
		}, [isOpen])

		useEffect(() => {
			const panel = panelRef.current
			if (!panel) return
			if (!isOpen) { hideFloating(panel); return }
			showFloating(panel)
			const cleanup = autoUpdate(host.current, panel, () => {
				panel.style.width = `${host.current.getBoundingClientRect().width}px`
				applyPosition(panel, computePosition(host.current, panel, { placement: 'bottom-start', offset: 6, padding: 8 }))
			})
			return () => { cleanup(); hideFloating(panel) }
		}, [isOpen, query])

		const commit = (opt: OptionT) => {
			if (isDisabled || opt.isDisabled) return
			if (opt.value !== value) { setValue(opt.value); props.change({ value: opt.value }) }
			setIsOpen(false)
			setQuery('')
		}

		OptionListContext.useProvider({
			inList: isDeclarative,
			selectedValuesKey: serializeSelectedValues(hasValue ? [value] : []),
			activeValue: isOpen && filtered[activeIndex] ? filtered[activeIndex].value : undefined,
			query,
			isFiltering: true,
			isDisabled,
			selectOption: (val: string) => {
				const opt = filtered.find((o) => o.value === val) ?? options.find((o) => o.value === val)
				if (opt) commit(opt)
			},
			highlightOption: (val: string) => {
				const idx = filtered.findIndex((o) => o.value === val)
				if (idx >= 0) setActiveIndex(idx)
			}
		})

		const enabled = filtered.flatMap((option, index) => option.isDisabled ? [] : [index])
		useEffect(() => {
			if (isDisabled) { setIsOpen(false); setQuery('') }
		}, [isDisabled])
		useEffect(() => {
			if (!isOpen) return
			if (!filtered[activeIndex] || filtered[activeIndex].isDisabled) setActiveIndex(enabled[0] ?? -1)
			else if (!isDeclarative) host.current.shadowRoot?.querySelector<HTMLElement>(`#option-${activeIndex}`)?.scrollIntoView({ block: 'nearest' })
		}, [isOpen, activeIndex, query, props.options, slotVersion])
		const onKeyDown = (e: KeyboardEvent) => {
			if (isDisabled) return
			if (e.key === 'Escape' || e.key === 'Tab') {
				if (e.key === 'Escape' && isOpen) { e.preventDefault(); e.stopPropagation() }
				setIsOpen(false)
				setQuery('')
				return
			}
			if (e.key === 'Enter' && isOpen) {
				e.preventDefault()
				if (filtered[activeIndex]) commit(filtered[activeIndex])
				return
			}
			if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
				e.preventDefault()
				if (!isOpen) { setIsOpen(true); setActiveIndex((e.key === 'ArrowUp' ? enabled.at(-1) : enabled[0]) ?? -1); return }
				const position = enabled.indexOf(activeIndex)
				setActiveIndex(enabled[(position + (e.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length] ?? -1)
			}
		}

		const fieldClass = ['field', resolveSizeClass(effectiveSize)]
			.concat(props.kind && props.kind !== 'outline' ? [`is-${props.kind}`] : [])
			.concat(isOpen ? ['is-open'] : [])
			.concat(isUserInvalid ? ['is-invalid'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.join(' ')

		const displayValue = isOpen ? query : selected ? selected.label : ''

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<div part="base" class={fieldClass}>
					<input
						ref={inputRef}
						part="control"
						type="text"
						value={displayValue}
						placeholder={props.placeholder || t('searchPlaceholder')}
						disabled={isDisabled}
						role="combobox"
						aria-required={props.isRequired ? 'true' : undefined}
						aria-label={accessibleName}
						aria-describedby={describedBy(descriptionText, errorText)}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						aria-expanded={isOpen ? 'true' : 'false'}
						aria-autocomplete="list"
						aria-controls="combobox-options"
						aria-activedescendant={isOpen && activeIndex >= 0 && !isDeclarative ? `option-${activeIndex}` : undefined}
						onblur={() => { setIsOpen(false); setQuery('') }}
						onfocus={() => { if (!isDisabled) { setIsOpen(true); setActiveIndex(enabled[0] ?? -1) } }}
						oninput={(e: any) => {
							setQuery(e.target.value)
							setActiveIndex(-1)
							setIsOpen(true)
						}}
						onkeydown={onKeyDown}
					/>
					<svg
						part="icon"
						class="chevron"
						viewBox="0 0 24 24"
						onmousedown={(e: MouseEvent) => e.preventDefault()}
						onclick={() => {
							if (isDisabled) return
							setIsOpen(!isOpen)
							inputRef.current?.focus()
						}}
					>
						<polyline points="6 9 12 15 18 9" />
					</svg>
				</div>

				<div
					ref={panelRef}
					part="panel"
					popover="manual"
					id="combobox-options"
					class="panel"
					role={filtered.length > 0 ? 'listbox' : undefined}
					aria-label={filtered.length > 0 ? (accessibleName || t('options')) : undefined}
				>
						<slot onslotchange={() => setSlotVersion((v) => v + 1)} />
						{filtered.length === 0 && <div class="empty" role="status">{t('noMatches')}</div>}
						{!isDeclarative && filtered.map((opt, index) => {
							const optClass = ['option']
								.concat(index === activeIndex ? ['is-active'] : [])
								.concat(opt.value === value ? ['is-selected'] : [])
								.concat(opt.isDisabled ? ['is-disabled'] : [])
								.join(' ')
							return (
								<div
									key={opt.value}
									part="option"
									class={optClass}
									role="option"
									id={`option-${index}`}
									aria-disabled={opt.isDisabled ? 'true' : undefined}
									aria-selected={opt.value === value ? 'true' : 'false'}
									onmouseenter={() => !opt.isDisabled && setActiveIndex(index)}
									onmousedown={(e: MouseEvent) => e.preventDefault()}
									onclick={() => commit(opt)}
								>
									{opt.label}
								</div>
							)
						})}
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
			placeholder: String,
			options: { type: listOf<ComboboxOptionT>() },
			kind: { type: oneOf('outline', 'filled', 'subtle', 'ghost'), reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isInline: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ value: string }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZCombobox)
defineFormElement('z-combobox', ZCombobox)
