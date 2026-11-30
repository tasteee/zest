import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { c, css, event, useProp, useState, useHost, useEffect, useRef } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { computePosition, autoUpdate, applyPosition, showFloating, hideFloating } from '../shared/overlay'
import { listOf, oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { enabledIndicesOf, findPath, flattenOptionGroups, hasChildren, nodeAt, segmentByGroup, siblingsOf, valuesAlong } from '../shared/nested-options'
import type { FlatOptionT, NestedOptionT } from '../shared/nested-options'
export type { NestedOptionT } from '../shared/nested-options'
import { reportMisuse } from '../shared/misuse'
import { OptionListContext, collectDeclarativeOptions, serializeSelectedValues } from '../shared/option-context'

/*
 * z-select, a custom dropdown. Trigger shows the selected label (or a
 * placeholder); the panel is a bordered, floating popover that drops below.
 * Options are supplied as an `options` array property:
 *   el.options = [{ value, label, isDisabled?, children? }]
 * An option with `children` is a branch: it opens a cascading submenu and is
 * never itself selectable. Only leaves are picked, `value` stays a single
 * (tree-unique) string, and `change` also reports `path`, the values from the
 * root down to the leaf.
 * `value-prefix` puts a string before the selected label in the trigger only.
 * Selection highlights with an accent tint. Keyboard: ↑/↓ move within a level,
 * →/Enter open a branch (← in RTL), ←/Esc close a submenu (→ in RTL), Enter
 * picks a leaf, Esc at the top level closes. Clicking outside closes.
 */
const styles = css`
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

	.trigger {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2-5);
		width: 100%;
		box-sizing: border-box;
		background: var(--z-select-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-select-border-color, var(--border-default));
		border-radius: var(--z-button-group-control-radius, var(--z-select-radius, var(--radius-md)));
		color: var(--text-primary);
		font-family: inherit;
		cursor: pointer;
		text-align: start;
		user-select: none;
		-webkit-user-select: none;
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
	}

	.trigger.is-xs {
		height: var(--control-height-xs);
		padding-inline: var(--space-2-5);
		border-radius: var(--z-button-group-control-radius, var(--z-select-radius, var(--radius-sm)));
		font-size: var(--font-size-xs);
	}
	.trigger.is-sm {
		height: var(--control-height-sm);
		padding-inline: var(--space-3);
		font-size: var(--font-size-sm);
	}
	.trigger.is-md {
		height: var(--control-height-md);
		padding-inline: var(--space-3-5);
		font-size: var(--font-size-sm);
	}
	.trigger.is-lg {
		height: var(--control-height-lg);
		padding-inline: var(--space-4);
		font-size: var(--font-size-md);
	}

	.trigger.is-filled {
		background: var(--z-select-bg, var(--surface-subtle));
		border-color: var(--z-select-border-color, transparent);
	}

	.trigger.is-subtle {
		background: var(--z-select-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-select-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
	}

	.trigger.is-ghost, .trigger.is-soft {
		border-color: transparent;
	}

	.trigger.is-ghost {
		background: transparent;
	}

	.trigger.is-soft {
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.trigger:hover {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.trigger.is-filled:hover {
		background: var(--surface-strong);
		border-color: transparent;
	}

	.trigger.is-subtle:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		border-color: var(--border-default);
	}

	.trigger.is-open {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
	}

	.trigger.is-filled.is-open {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.trigger.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.trigger.is-ghost.is-open,
	.trigger.is-ghost:active {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.trigger.is-invalid:not(.is-ghost) {
		border-color: var(--status-danger);
	}

	.trigger.is-ghost.is-invalid {
		background: color-mix(in oklch, var(--status-danger) 18%, transparent);
	}

	.trigger.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}

	.trigger:focus-visible {
		outline: 1px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset, -1px);
	}

	.value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

	.value.is-placeholder {
		color: var(--text-secondary);
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-1);
		min-width: 0;
		flex: 1 1 auto;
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
		display: inline-flex;
		align-items: center;
		justify-content: center;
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
	.trail { display: inline-flex; align-items: center; gap: var(--space-1); flex-shrink: 0; }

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
	}

	.trigger.is-ghost:not(:hover, :focus-visible, .is-open) .chevron {
		visibility: hidden;
	}

	.trigger.is-open .chevron {
		transform: rotate(180deg);
		color: var(--tone);
	}

	/* Fixed + top-layer (via [popover]) rather than absolute-in-:host, so the
	   panel escapes any scrollable ancestor (e.g. a dialog body) instead of
	   enlarging its scrollable overflow. The display property is left unset
	   here (outside :popover-open) so the UA's popover stylesheet still hides
	   it when closed — an author display declaration would out-cascade that
	   regardless of specificity, since origin wins first. See shared/overlay.ts. */
	.panel {
		position: fixed;
		box-sizing: border-box;
		margin: 0;
		/* physical: shared/overlay.ts positions the panel from measured rects */
		left: 0;
		top: 0;
		right: auto; /* physical */
		bottom: auto;
		z-index: var(--layer-menu);
		background: var(--surface-overlay);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-overlay);
		padding: var(--space-1-5);
		max-height: var(--z-select-max-height, 16rem);
		overflow-y: auto;
		gap: 1px;
	}

	.panel:popover-open {
		display: flex;
		flex-direction: column;
	}

	.group-heading {
		padding: var(--space-2) var(--space-2-5) var(--space-1);
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		user-select: none;
	}

	.option {
		display: flex;
		align-items: center;
		justify-content: space-between;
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

	.option.is-selected,
	.option.is-ancestor {
		color: var(--tone);
		font-weight: var(--font-weight-semibold);
	}

	.levels {
		display: contents;
	}

	.panel.submenu {
		min-width: 10rem;
	}

	.branch-chevron {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	:host(:dir(rtl)) .branch-chevron {
		transform: scaleX(-1);
	}

	.option.is-disabled {
		opacity: 0.4;
		pointer-events: none;
	}

	.tick {
		width: 0.875rem;
		height: 0.875rem;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.empty {
		padding: var(--space-2-5);
		font-size: var(--font-size-sm);
		color: var(--text-secondary);
		text-align: center;
	}
`

const resolveSizeClass = (size: ControlSizeT): string => {
	if (size === 'xs') return 'is-xs'
	if (size === 'sm') return 'is-sm'
	if (size === 'lg') return 'is-lg'
	return 'is-md'
}

type OptionT = FlatOptionT

export const ZSelect = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const panelRef = useRef<HTMLDivElement>()
		const triggerRef = useRef<HTMLButtonElement>()
		const [value, setValue] = useProp<string>('value')
		const [valuesProp, setValuesProp] = useProp<string[]>('values')
		const isMultiple = Boolean(props.isMultiple)
		const selectedValues: string[] = isMultiple
			? (Array.isArray(valuesProp) ? valuesProp : (value ? value.split(',').map((s) => s.trim()).filter(Boolean) : []))
			: (value != null && value !== '' ? [value] : [])
		const defaultValue = useRef(value)
		const [isOpen, setIsOpen] = useState(false)
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		// Index path to the highlighted option, one entry per open level. A
		// branch's submenu is open when the path continues past it, or when
		// `isSubOpen` says the branch itself was just opened (hover/click/→).
		const [activePath, setActivePath] = useState<number[]>([])
		const [isSubOpen, setIsSubOpen] = useState(false)
		const [slotVersion, setSlotVersion] = useState(0)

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

		const rawOptions: NestedOptionT[] = Array.isArray(props.options) ? (props.options as NestedOptionT[]) : []
		const declarativeOptions = collectDeclarativeOptions(host.current)
		const isDeclarative = declarativeOptions.length > 0 && rawOptions.length === 0
		// Headed groups are flattened into their level up front, so every path,
		// key and typeahead below works on plain levels.
		const flattened = isDeclarative
			? {
				options: declarativeOptions.map((o) => ({ value: o.value, label: o.label, isDisabled: o.isDisabled })),
				hasEmptyGroup: false
			}
			: flattenOptionGroups(rawOptions)
		const options: OptionT[] = flattened.options
		useEffect(() => {
			if (!flattened.hasEmptyGroup) return
			reportMisuse(host.current, 'empty-group', 'z-select: an option has isGroup but no children, so it is not shown.')
		}, [flattened.hasEmptyGroup])
		const selectedPath = findPath(options, value)
		const selected = selectedPath ? nodeAt(options, selectedPath) : undefined
		const hasValue = selectedValues.length > 0
		// The trigger is a <button>, which has no validity of its own, so
		// `required` is decided here and anchored to it for the browser's bubble.
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: value ?? '',
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: triggerRef,
			validity: props.isRequired && !hasValue
				? { flags: { valueMissing: true }, message: t('selectAnItemInTheList') }
				: { flags: {} },
			onReset: () => setValue(defaultValue.current),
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

		useEffect(() => {
			if (!isOpen) return
			const onDocumentPointerDown = (e: Event) => {
				if (!e.composedPath().includes(host.current as EventTarget)) setIsOpen(false)
			}
			document.addEventListener('pointerdown', onDocumentPointerDown)
			return () => document.removeEventListener('pointerdown', onDocumentPointerDown)
		}, [isOpen])

		useEffect(() => {
			const panel = panelRef.current
			if (!panel) return
			if (!isOpen) {
				hideFloating(panel)
				return
			}
			showFloating(panel)
			const update = () => {
				panel.style.width = `${host.current.getBoundingClientRect().width}px`
				applyPosition(panel, computePosition(host.current, panel, { placement: 'bottom-start', offset: 6, padding: 8 }))
			}
			const cleanup = autoUpdate(host.current, panel, update)
			return () => {
				cleanup()
				hideFloating(panel)
			}
		}, [isOpen])

		const rootEnabled = enabledIndicesOf(options)
		const activeNode = nodeAt(options, activePath)
		const activeId = activePath.length ? `option-${activePath.join('-')}` : undefined
		const isRtl = () => getComputedStyle(host.current).direction === 'rtl'

		// The panels on screen, outermost first: the roots, then the children of
		// each branch along the active path whose submenu is open.
		const levels: Array<{ nodes: OptionT[]; parentPath: number[] }> = [{ nodes: options, parentPath: [] }]
		if (isOpen) {
			let nodes = options
			for (let depth = 0; depth < activePath.length; depth++) {
				const node = nodes[activePath[depth]]
				if (!hasChildren(node)) break
				if (depth === activePath.length - 1 && !isSubOpen) break
				nodes = node.children as OptionT[]
				levels.push({ nodes, parentPath: activePath.slice(0, depth + 1) })
			}
		}
		const levelKey = levels.map((level) => level.parentPath.join('-')).join('|')

		const open = (fromEnd = false) => {
			if (isDisabled) return
			const path = selectedPath && !nodeAt(options, selectedPath)?.isDisabled ? selectedPath : undefined
			setActivePath(path ?? [(fromEnd ? rootEnabled.at(-1) : rootEnabled[0]) ?? -1])
			setIsSubOpen(false)
			setIsOpen(true)
		}
		const commit = (opt: OptionT, path: number[]) => {
			if (isDisabled || opt.isDisabled || hasChildren(opt)) return
			if (isMultiple) {
				const exists = selectedValues.includes(opt.value)
				const next = exists ? selectedValues.filter((v) => v !== opt.value) : [...selectedValues, opt.value]
				setValuesProp(next)
				setValue(next.join(','))
				props.change({ value: next.join(','), values: next, path: valuesAlong(options, path) })
				return
			}
			setIsOpen(false)
			if (opt.value !== value) {
				setValue(opt.value)
				props.change({ value: opt.value, path: valuesAlong(options, path) })
			}
			host.current.shadowRoot?.querySelector<HTMLButtonElement>('.trigger')?.focus()
		}
		const clearSelection = (e: MouseEvent) => {
			e.stopPropagation()
			if (isDisabled) return
			setValue('')
			if (isMultiple) setValuesProp([])
			props.change({ value: '', values: [], path: [] })
		}
		const removeMultiValue = (val: string, e: MouseEvent) => {
			e.stopPropagation()
			if (isDisabled) return
			const next = selectedValues.filter((v) => v !== val)
			setValuesProp(next)
			setValue(next.join(','))
			props.change({ value: next.join(','), values: next, path: [] })
		}
		// Open the highlighted branch, landing on its first enabled child.
		const enterBranch = (path: number[]) => {
			const node = nodeAt(options, path)
			if (!node || node.isDisabled || !hasChildren(node)) return
			const first = enabledIndicesOf(node.children as OptionT[])[0]
			setActivePath(first === undefined ? path : [...path, first])
			setIsSubOpen(true)
		}
		const leaveBranch = () => {
			setActivePath(activePath.slice(0, -1))
			setIsSubOpen(false)
		}
		const activate = (opt: OptionT, path: number[]) => hasChildren(opt) ? enterBranch(path) : commit(opt, path)

		OptionListContext.useProvider({
			inList: isDeclarative,
			selectedValuesKey: serializeSelectedValues(selectedValues),
			activeValue: isOpen && activeNode ? activeNode.value : undefined,
			query: '',
			isFiltering: false,
			isDisabled,
			selectOption: (val: string) => {
				const idx = options.findIndex((o) => o.value === val)
				if (idx >= 0) commit(options[idx], [idx])
			},
			highlightOption: (val: string) => {
				const idx = options.findIndex((o) => o.value === val)
				if (idx >= 0) {
					setActivePath([idx])
					setIsSubOpen(false)
				}
			}
		})

		useEffect(() => {
			if (isDisabled) setIsOpen(false)
		}, [isDisabled])

		useEffect(() => {
			if (!isOpen) return
			if (!activeNode || activeNode.isDisabled) {
				setActivePath([rootEnabled[0] ?? -1])
				return
			}
			if (!isDeclarative) {
				host.current.shadowRoot?.querySelector<HTMLElement>(`#option-${activePath.join('-')}`)?.scrollIntoView({ block: 'nearest' })
			}
		}, [isOpen, activePath.join('-'), props.options, slotVersion])

		// Submenus are their own top-layer panels, each anchored to its parent row.
		// They leave the top layer when they leave the DOM, so only the autoUpdate
		// subscriptions need tearing down here.
		useEffect(() => {
			if (!isOpen) return
			const root = host.current.shadowRoot
			const cleanups: Array<() => void> = []
			root?.querySelectorAll<HTMLElement>('.submenu').forEach((panel) => {
				const anchor = root.querySelector<HTMLElement>(`#${panel.dataset.parent}`)
				if (!anchor) return
				if (!panel.matches(':popover-open')) showFloating(panel)
				const placement = isRtl() ? 'left-start' : 'right-start'
				cleanups.push(autoUpdate(anchor, panel, () => applyPosition(panel, computePosition(anchor, panel, { placement, offset: 2, padding: 8 }))))
			})
			return () => cleanups.forEach((cleanup) => cleanup())
		}, [isOpen, levelKey])

		const search = useRef({ text: '', time: 0 })
		const onKeyDown = (e: KeyboardEvent) => {
			if (isDisabled) return
			if (e.key === 'Tab') {
				setIsOpen(false)
				return
			}
			if (e.key === 'Escape') {
				if (!isOpen) return
				e.preventDefault()
				e.stopPropagation()
				// Esc backs out one submenu at a time before it closes the select.
				if (activePath.length > 1) leaveBranch()
				else setIsOpen(false)
				return
			}
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault()
				if (!isOpen) open()
				else if (activeNode) activate(activeNode, activePath)
				return
			}
			if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
				if (!isOpen) return
				e.preventDefault()
				const opensBranch = (e.key === 'ArrowRight') !== isRtl()
				if (opensBranch) enterBranch(activePath)
				else if (activePath.length > 1) leaveBranch()
				return
			}
			if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
				e.preventDefault()
				if (!isOpen) { open(e.key === 'ArrowUp' || e.key === 'End'); return }
				const enabled = enabledIndicesOf(siblingsOf(options, activePath))
				const current = activePath.at(-1) as number
				const position = enabled.indexOf(current)
				const next = e.key === 'Home' ? enabled[0]
					: e.key === 'End' ? enabled.at(-1)
					: enabled[(position + (e.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length]
				setActivePath([...activePath.slice(0, -1), next ?? -1])
				setIsSubOpen(false)
				return
			}
			if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
				e.preventDefault()
				const now = Date.now()
				const text = (now - search.current.time < 600 ? search.current.text : '') + e.key.toLowerCase()
				search.current = { text, time: now }
				const query = [...text].every((char) => char === text[0]) ? text[0] : text
				// typeahead searches the level the highlight is on
				const level = isOpen ? siblingsOf(options, activePath) : options
				const enabled = enabledIndicesOf(level)
				const start = isOpen ? enabled.indexOf(activePath.at(-1) as number) : -1
				const ordered = [...enabled.slice(start + 1), ...enabled.slice(0, start + 1)]
				const match = ordered.find((index) => level[index].label.toLowerCase().startsWith(query))
				if (match !== undefined) {
					if (!isOpen) setIsOpen(true)
					setActivePath([...(isOpen ? activePath.slice(0, -1) : []), match])
					setIsSubOpen(false)
				}
			}
		}

		const renderOption = (opt: OptionT, index: number, level: { nodes: OptionT[]; parentPath: number[] }, depth: number, levelActive: number) => {
			const path = [...level.parentPath, index]
			const isBranch = hasChildren(opt)
			const isAncestor = isBranch && selectedPath !== undefined && path.every((entry, i) => selectedPath[i] === entry)
			const optClass = ['option']
				.concat(index === levelActive ? ['is-active'] : [])
				.concat(!isBranch && opt.value === value ? ['is-selected'] : [])
				.concat(isAncestor ? ['is-ancestor'] : [])
				.concat(opt.isDisabled ? ['is-disabled'] : [])
				.join(' ')
			return (
				<div
					key={opt.value}
					part="option"
					class={optClass}
					role="option"
					id={`option-${path.join('-')}`}
					aria-disabled={opt.isDisabled ? 'true' : undefined}
					aria-selected={!isBranch && opt.value === value ? 'true' : 'false'}
					aria-haspopup={isBranch ? 'listbox' : undefined}
					aria-expanded={isBranch ? (levels[depth + 1]?.parentPath.join('-') === path.join('-') ? 'true' : 'false') : undefined}
					onmouseenter={() => {
						if (opt.isDisabled) return
						setActivePath(path)
						setIsSubOpen(isBranch)
					}}
					onmousedown={(e: MouseEvent) => e.preventDefault()}
					onclick={() => {
						if (!isBranch) return commit(opt, path)
						if (opt.isDisabled) return
						setActivePath(path)
						setIsSubOpen(true)
					}}
				>
					<span>{opt.label}</span>
					{isBranch ? (
						<svg class="branch-chevron" viewBox="0 0 24 24">
							<polyline points="9 6 15 12 9 18" />
						</svg>
					) : opt.value === value && (
						<svg class="tick" viewBox="0 0 24 24">
							<polyline points="4 12 10 18 20 6" />
						</svg>
					)}
				</div>
			)
		}

		const triggerClass = ['trigger', resolveSizeClass(effectiveSize)]
			.concat(props.kind && props.kind !== 'outline' ? [`is-${props.kind}`] : [])
			.concat(isOpen ? ['is-open'] : [])
			.concat(isUserInvalid ? ['is-invalid'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.join(' ')

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<button
					ref={triggerRef}
					part="base trigger control"
					type="button"
					class={triggerClass}
					disabled={isDisabled}
					role="combobox"
					aria-required={props.isRequired ? 'true' : undefined}
					aria-haspopup="listbox"
					aria-controls="select-options"
					aria-activedescendant={isOpen && activeNode && !isDeclarative ? activeId : undefined}
					aria-label={accessibleName}
					aria-describedby={describedBy(descriptionText, errorText)}
					aria-invalid={isUserInvalid ? 'true' : undefined}
					aria-expanded={isOpen ? 'true' : 'false'}
					onclick={() => isOpen ? setIsOpen(false) : open()}
					onkeydown={onKeyDown}
				>
					{isMultiple && selectedValues.length > 0 ? (
						<span part="value" class="chips">
							{selectedValues.map((val) => {
								const opt = options.find((o) => o.value === val)
								const label = opt?.label ?? val
								return (
									<span key={val} class="chip">
										<span>{label}</span>
										<span
											role="button"
											tabindex={-1}
											class="chip-remove"
											aria-label={t('removeItem', { label })}
											onclick={(e: MouseEvent) => removeMultiValue(val, e)}
										>
											×
										</span>
									</span>
								)
							})}
						</span>
					) : (
						<span part="value" class={selected ? 'value' : 'value is-placeholder'}>
							{selected ? `${props.valuePrefix ?? ''}${selected.label}` : props.placeholder || t('selectPlaceholder')}
						</span>
					)}
					<span class="trail">
						{props.canClear && hasValue && !isDisabled && (
							<span
								role="button"
								tabindex={-1}
								part="close"
								class="clear-btn"
								aria-label={t('clearInput')}
								onclick={clearSelection}
							>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<line x1="18" y1="6" x2="6" y2="18" />
									<line x1="6" y1="6" x2="18" y2="18" />
								</svg>
							</span>
						)}
						<svg part="icon" class="chevron" viewBox="0 0 24 24">
							<polyline points="6 9 12 15 18 9" />
						</svg>
					</span>
				</button>

				<div class="levels">
				{levels.map((level, depth) => {
					const isRoot = depth === 0
					const parentNode = isRoot ? undefined : nodeAt(options, level.parentPath)
					const levelActive = activePath.length > depth ? activePath[depth] : -1
					return (
						<div
							key={`level-${level.parentPath.join('-')}`}
							ref={isRoot ? panelRef : undefined}
							part="panel"
							id={isRoot ? 'select-options' : `select-options-${level.parentPath.join('-')}`}
							class={isRoot ? 'panel' : 'panel submenu'}
							role="listbox"
							aria-label={isRoot ? accessibleName || props.placeholder || t('options') : parentNode?.label}
							data-parent={isRoot ? undefined : `option-${level.parentPath.join('-')}`}
							popover="manual"
						>
							{isRoot && <slot onslotchange={() => setSlotVersion((v) => v + 1)} />}
							{isRoot && options.length === 0 && <div class="empty">{t('noOptions')}</div>}
							{!isDeclarative && segmentByGroup(level.nodes).map((segment) => {
								const renderedOptions = segment.entries.map((entry) => renderOption(entry.option, entry.index, level, depth, levelActive))
								if (!segment.groupId) return renderedOptions
								const headingId = `${segment.groupId}-heading`
								return (
									<div key={segment.groupId} role="group" aria-labelledby={headingId}>
										<div class="group-heading" id={headingId} role="presentation">{segment.groupLabel}</div>
										{renderedOptions}
									</div>
								)
							})}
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
			values: { type: listOf<string>() },
			name: { type: String, reflect: true },
			placeholder: String,
			// Text shown before the selected label in the trigger, e.g. "Weight: ".
			// The options in the panel are not affected.
			valuePrefix: String,
			options: { type: listOf<NestedOptionT>() },
			kind: { type: oneOf('outline', 'filled', 'subtle', 'soft', 'ghost'), reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isMultiple: { type: Boolean, reflect: true },
			canClear: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isInline: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ value: string; values?: string[]; path: string[] }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZSelect)
defineFormElement('z-select', ZSelect)
