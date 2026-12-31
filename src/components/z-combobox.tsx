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
 * active row. Same bordered, floating popover as z-select. A click on the text
 * opens the list whenever it is closed, also right after a pick, when the input
 * still has focus and no focus event fires. It opens on the selected option,
 * as the ARIA combobox pattern does. Options come from
 * an `options` array property: el.options = [{ value, label, isDisabled? }].
 */
const styles = css`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host {
		display: inline-flex;
		position: relative;
		width: 100%;
		min-width: 0;
		--tone: var(--accent-primary-text, var(--accent-primary));
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary-text, var(--accent-secondary));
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

	.chips {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1);
		flex: 1 1 auto;
		min-width: 0;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		padding: 0 var(--space-1-5);
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--tone) 12%, transparent);
		color: var(--tone);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-normal);
	}

	.chip-remove {
		border: 0;
		padding: 0;
		background: transparent;
		color: inherit;
		cursor: pointer;
		font-size: 0.875em;
		line-height: var(--line-height-none);
	}

	.clear-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.25rem;
		height: 1.25rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
	}
	.clear-btn:hover { color: var(--text-primary); background: color-mix(in oklch, var(--text-primary) 8%, transparent); }
	.clear-btn svg { width: 0.875rem; height: 0.875rem; stroke: currentColor; stroke-width: var(--icon-stroke-width); stroke-linecap: round; stroke-linejoin: round; fill: none; }

	.create-opt {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-2-5);
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--tone);
		font: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-align: start;
		cursor: pointer;
		width: 100%;
	}
	.create-opt:hover { background: color-mix(in oklch, var(--tone) 12%, transparent); }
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
		const [valuesProp, setValuesProp] = useProp<string[]>('values')
		const isMultiple = Boolean(props.isMultiple)
		const selectedValues: string[] = isMultiple
			? (Array.isArray(valuesProp) ? valuesProp : (value ? value.split(',').map((s) => s.trim()).filter(Boolean) : []))
			: (value != null && value !== '' ? [value] : [])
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
		const hasValue = selectedValues.length > 0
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

		const disableFilter = props.filter === 'none'
		const filtered = query && !disableFilter
			? (isDeclarative
				? declarativeOptions
					.filter((o) => matchesOptionQuery(o.label, query, o.description, o.keywords))
					.map((o) => ({ value: o.value, label: o.label, isDisabled: o.isDisabled }))
				: options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())))
			: options
		const trimmedQuery = query.trim()
		const canCreateCurrent = Boolean(
			props.canCreate &&
			trimmedQuery &&
			!options.some((o) => o.label.toLowerCase() === trimmedQuery.toLowerCase() || o.value.toLowerCase() === trimmedQuery.toLowerCase())
		)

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
			if (isMultiple) {
				const exists = selectedValues.includes(opt.value)
				const next = exists ? selectedValues.filter((v) => v !== opt.value) : [...selectedValues, opt.value]
				setValuesProp(next)
				setValue(next.join(','))
				props.change({ value: next.join(','), values: next })
				setQuery('')
				return
			}
			if (opt.value !== value) { setValue(opt.value); props.change({ value: opt.value, values: [opt.value] }) }
			setIsOpen(false)
			setQuery('')
		}

		const createCurrent = () => {
			if (!canCreateCurrent || isDisabled) return
			props.create({ value: trimmedQuery })
			if (isMultiple) {
				const next = selectedValues.includes(trimmedQuery) ? selectedValues : [...selectedValues, trimmedQuery]
				setValuesProp(next)
				setValue(next.join(','))
				props.change({ value: next.join(','), values: next })
			} else {
				setValue(trimmedQuery)
				props.change({ value: trimmedQuery, values: [trimmedQuery] })
				setIsOpen(false)
			}
			setQuery('')
		}

		const clearSelection = (e: MouseEvent) => {
			e.stopPropagation()
			if (isDisabled) return
			setValue('')
			if (isMultiple) setValuesProp([])
			setQuery('')
			props.change({ value: '', values: [] })
			inputRef.current?.focus()
		}

		OptionListContext.useProvider({
			inList: isDeclarative,
			selectedValuesKey: serializeSelectedValues(selectedValues),
			activeValue: isOpen && filtered[activeIndex] ? filtered[activeIndex].value : undefined,
			query,
			isFiltering: !disableFilter,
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
		// Opens on the selected option, or on `fallback` when nothing is selected.
		const openList = (fallback = enabled[0]) => {
			if (isDisabled || isOpen) return
			const selectedIndex = enabled.find((index) => selectedValues.includes(filtered[index].value))
			setIsOpen(true)
			setActiveIndex(selectedIndex ?? fallback ?? -1)
		}

		// Declarative options live in the host's own tree, where an id reference
		// from this shadow root cannot reach. Element reflection can.
		const activeOptionValue = isOpen ? filtered[activeIndex]?.value : undefined
		useEffect(() => {
			const input = inputRef.current
			if (!input || !isDeclarative || !('ariaActiveDescendantElement' in input)) return
			input.ariaActiveDescendantElement = declarativeOptions.find((option) => option.value === activeOptionValue)?.el ?? null
		}, [isDeclarative, activeOptionValue, slotVersion])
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
				if (!isOpen) { openList(e.key === 'ArrowUp' ? enabled.at(-1) : enabled[0]); return }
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

		const displayValue = isMultiple ? query : (isOpen ? query : selected ? selected.label : '')

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<div part="base" class={fieldClass}>
					{isMultiple && selectedValues.length > 0 && (
						<span class="chips">
							{selectedValues.map((val) => {
								const opt = options.find((o) => o.value === val)
								const label = opt?.label ?? val
								return (
									<span key={val} class="chip">
										<span>{label}</span>
										<button
											type="button"
											tabindex={-1}
											class="chip-remove"
											aria-label={t('removeItem', { label })}
											onmousedown={(e: MouseEvent) => e.preventDefault()}
											onclick={() => {
												const next = selectedValues.filter((v) => v !== val)
												setValuesProp(next)
												setValue(next.join(','))
												props.change({ value: next.join(','), values: next })
											}}
										>
											×
										</button>
									</span>
								)
							})}
						</span>
					)}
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
						onfocus={() => openList()}
						onclick={() => openList()}
						oninput={(e: any) => {
							const q = e.target.value
							setQuery(q)
							setActiveIndex(-1)
							setIsOpen(true)
							props.search({ query: q })
						}}
						onkeydown={onKeyDown}
					/>
					{props.canClear && hasValue && !isDisabled && (
						<button
							type="button"
							part="close"
							class="clear-btn"
							aria-label={t('clearInput')}
							onmousedown={(e: MouseEvent) => e.preventDefault()}
							onclick={clearSelection}
						>
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<line x1="18" y1="6" x2="6" y2="18" />
								<line x1="6" y1="6" x2="18" y2="18" />
							</svg>
						</button>
					)}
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
						{props.isLoading && <div class="empty" role="status">{t('loading')}…</div>}
						{!props.isLoading && filtered.length === 0 && !canCreateCurrent && <div class="empty" role="status">{t('noMatches')}</div>}
						{!isDeclarative && !props.isLoading && filtered.map((opt, index) => {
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
						{!props.isLoading && canCreateCurrent && (
							<button
								type="button"
								class="create-opt"
								onmousedown={(e: MouseEvent) => e.preventDefault()}
								onclick={createCurrent}
							>
								{t('createOption', { value: trimmedQuery })}
							</button>
						)}
					</div>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...customValidityProp,
			value: { type: String, reflect: true },
			values: { type: listOf<string>() },
			name: { type: String, reflect: true },
			placeholder: String,
			options: { type: listOf<ComboboxOptionT>() },
			filter: { type: oneOf('contains', 'none'), reflect: true },
			kind: { type: oneOf('outline', 'filled', 'subtle', 'ghost'), reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isMultiple: { type: Boolean, reflect: true },
			canClear: { type: Boolean, reflect: true },
			canCreate: { type: Boolean, reflect: true },
			isLoading: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isInline: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ value: string; values?: string[] }>({ bubbles: true, composed: true }),
			search: event<{ query: string }>({ bubbles: true, composed: true }),
			create: event<{ value: string }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZCombobox)
defineFormElement('z-combobox', ZCombobox)
