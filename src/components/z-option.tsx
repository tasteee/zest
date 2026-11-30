import { defineElement } from '../shared/define-element'
import { interactionStyles } from '../shared/interaction-styles'
import { hasSlottedContent } from '../shared/slot'
import {
	OptionGroupContext,
	OptionListContext,
	hasSelectedValue,
	matchesOptionQuery,
	readDeclarativeOptionLabel
} from '../shared/option-context'
import { c, css, useEffect, useHost, useRef, useState } from 'atomico'

/*
 * z-option, a declarative option item for <z-select> and <z-combobox>.
 * Supports rich content via default, `start` (icon/avatar), and `end`
 * (badge/shortcut) slots, plus optional `description` and `shortcut` props.
 * Observes OptionListContext for selection, active highlight, and filtering
 * without having its public props mutated by the parent control (Rules 1, 20).
 */
const styles = css`
	:host {
		display: block;
	}

	:host([is-hidden]),
	:host([data-filtered-out]) {
		display: none;
	}

	.option {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-2-5);
		border-radius: var(--z-option-radius, var(--radius-sm));
		background: var(--z-option-bg, transparent);
		font-size: var(--font-size-sm);
		color: var(--z-option-color, var(--text-primary));
		cursor: pointer;
		user-select: none;
		-webkit-user-select: none;
		transition: background-color var(--motion-instant) var(--ease-enter), color var(--motion-instant) var(--ease-enter);
	}

	:host([data-active]) .option {
		background: color-mix(in oklch, var(--tone, var(--accent-primary)) 14%, transparent);
		color: var(--tone, var(--accent-primary));
	}

	:host([data-selected]) .option {
		color: var(--tone, var(--accent-primary));
		font-weight: var(--font-weight-semibold);
	}

	:host([data-disabled]) .option {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
		cursor: default;
	}

	.start,
	.end {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
		gap: var(--space-1-5);
	}

	.start.is-empty,
	.end.is-empty {
		display: none;
	}

	.content {
		display: flex;
		flex-direction: column;
		min-width: 0;
		flex: 1 1 auto;
		gap: 1px;
	}

	.label {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.description {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-regular);
		color: var(--text-secondary);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.shortcut {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-regular);
		color: var(--text-secondary);
		flex-shrink: 0;
		margin-inline-start: auto;
	}

	.tick {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
`

export const ZOption = c(
	(props) => {
		const host = useHost()
		const list = OptionListContext.useConsumer()
		const group = OptionGroupContext.useConsumer()
		const startSlotRef = useRef<HTMLSlotElement>()
		const defaultSlotRef = useRef<HTMLSlotElement>()
		const endSlotRef = useRef<HTMLSlotElement>()
		const [hasStart, setHasStart] = useState(false)
		const [hasDefault, setHasDefault] = useState(false)
		const [hasEnd, setHasEnd] = useState(false)

		const syncSlots = () => {
			setHasStart(hasSlottedContent(startSlotRef.current))
			setHasDefault(hasSlottedContent(defaultSlotRef.current))
			setHasEnd(hasSlottedContent(endSlotRef.current))
		}

		useEffect(syncSlots, [])

		const value = props.value ?? ''
		const isDisabled = Boolean(props.isDisabled || group.isDisabled || list.isDisabled)
		const isSelected = list.inList && hasSelectedValue(list.selectedValuesKey, value)
		const isActive = list.inList && list.activeValue != null && list.activeValue === value

		const plainLabel = readDeclarativeOptionLabel(host.current)
		const isFilteredOut =
			list.inList &&
			list.isFiltering &&
			list.query.trim() !== '' &&
			!matchesOptionQuery(plainLabel, list.query, props.description ?? '', props.keywords ?? '')

		useEffect(() => {
			if (isActive) {
				host.current.scrollIntoView({ block: 'nearest' })
			}
		}, [isActive])

		return (
			<host
				shadowDom
				role="option"
				aria-selected={isSelected ? 'true' : 'false'}
				aria-disabled={isDisabled ? 'true' : null}
				data-active={isActive ? '' : null}
				data-selected={isSelected ? '' : null}
				data-disabled={isDisabled ? '' : null}
				data-filtered-out={isFilteredOut ? '' : null}
			>
				<div
					part="base option"
					class="option"
					onmouseenter={() => {
						if (!isDisabled) list.highlightOption?.(value)
					}}
					onmousedown={(e: MouseEvent) => e.preventDefault()}
					onclick={() => {
						if (!isDisabled) list.selectOption?.(value)
					}}
				>
					<span class={hasStart ? 'start' : 'start is-empty'}>
						<slot ref={startSlotRef} name="start" onslotchange={syncSlots} />
					</span>
					<span class="content">
						<span part="label" class="label">
							<slot ref={defaultSlotRef} onslotchange={syncSlots} />
							{!hasDefault && (props.label || value)}
						</span>
						{props.description && (
							<span part="description" class="description">{props.description}</span>
						)}
					</span>
					{props.shortcut && <span class="shortcut">{props.shortcut}</span>}
					<span class={hasEnd ? 'end' : 'end is-empty'}>
						<slot ref={endSlotRef} name="end" onslotchange={syncSlots} />
					</span>
					{isSelected && (
						<svg part="icon" class="tick" viewBox="0 0 24 24" aria-hidden="true">
							<polyline points="4 12 10 18 20 6" />
						</svg>
					)}
				</div>
			</host>
		)
	},
	{
		props: {
			value: { type: String, reflect: true },
			label: String,
			description: String,
			shortcut: String,
			keywords: String,
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-option', ZOption)
