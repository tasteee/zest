import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { srOnlyStyles } from '../shared/accessible'
import { resolveControlDisabled, resolveInheritedValue, useGroupContext } from '../shared/group-context'
import { StepperContext } from '../shared/group-channels'
import { c, css, event, useHost } from 'atomico'
import { useLocale } from '../shared/locale'
import type { LocaleKeyT } from '../shared/locale'

/*
 * z-step, one stage in a z-stepper. Give it a `label` (and optionally a
 * `description`, `is-error`, `is-optional`, `is-disabled`); progress, number,
 * position, layout, navigability, size, and tone are derived from the enclosing
 * z-stepper through StepperContext and GroupContext (Rule 20 / L7, L10) and
 * exposed as read-only properties.
 *
 * The marker shows the number, a check once complete, or "!" with
 * `is-error`. The `icon` slot replaces the number. Horizontal steps run
 * a connector to the next marker; vertical ones drop it beneath, with
 * the default slot as room for the step's own content.
 */
const styles = css`
	:host {
		display: flex;
		flex: 1 1 auto;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.step {
		--tone: var(--accent-primary);
		--_step-marker: var(--z-step-marker, 1.75rem);
		--_step-line: var(--z-step-line, var(--border-default));
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--space-3);
		width: 100%;
		min-width: 0;
	}

	.step.is-primary { --tone: var(--accent-primary); }
	.step.is-secondary { --tone: var(--accent-secondary); }
	.step.is-tertiary { --tone: var(--accent-tertiary); }
	.step.is-success { --tone: var(--status-success); }

	.step.is-sm {
		--_step-marker: var(--z-step-marker, 1.375rem);
	}

	.step.is-disabled {
		opacity: var(--control-disabled-opacity);
	}

	.hit {
		all: unset;
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-width: 0;
		border-radius: var(--radius-md);
	}

	button.hit {
		position: relative;
		cursor: pointer;
	}
	@media (pointer: coarse) {
		button.hit::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
	button.hit:hover .label {
		color: var(--text-strong);
	}
	button.hit:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: 2px;
	}

	.marker {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		box-sizing: border-box;
		width: var(--_step-marker);
		height: var(--_step-marker);
		border: var(--control-border-width) solid var(--border-strong);
		border-radius: var(--radius-full);
		background: transparent;
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		font-variant-numeric: tabular-nums;
		line-height: var(--line-height-none);
		transition:
			background-color var(--motion-base) var(--ease-enter),
			border-color var(--motion-base) var(--ease-enter),
			color var(--motion-base) var(--ease-enter);
	}

	.step.is-sm .marker {
		font-size: var(--font-size-2xs);
	}

	.step.is-current .marker {
		border: 1.5px solid var(--tone);
		background: color-mix(in oklch, var(--tone) 14%, transparent);
		color: color-mix(in oklab, var(--tone) 70%, var(--text-strong));
	}

	.step.is-complete .marker {
		border-color: var(--tone);
		background: var(--tone);
		color: var(--on-accent);
	}

	.step.is-error .marker {
		border: 1.5px solid var(--status-danger);
		background: color-mix(in oklch, var(--status-danger) 14%, transparent);
		color: var(--status-danger);
	}

	.marker svg {
		width: 55%;
		height: 55%;
		fill: none;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.marker ::slotted(svg) {
		width: 55%;
		height: 55%;
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: var(--space-0-5);
		min-width: 0;
	}

	.label {
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-tight);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.step.is-current .label,
	.step.is-complete .label {
		color: var(--text-primary);
	}

	.step.is-current .label {
		font-weight: var(--font-weight-semibold);
	}

	.step.is-error .label {
		color: var(--status-danger);
	}

	.description {
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		line-height: var(--line-height-snug);
	}

	.description[hidden] {
		display: none;
	}

	.step:not(.is-vertical) .description {
		white-space: nowrap;
	}

	/* Horizontal: a line fills the space to the next step. */
	.connector {
		flex: 1 1 auto;
		min-width: var(--space-4);
		height: var(--control-border-width);
		background: var(--_step-line);
		transition: background-color var(--motion-base) var(--ease-enter);
	}

	/* The line is progress, not status: an errored step still hands on
	   in the stepper's accent. */
	.step.is-complete .connector {
		background: var(--tone);
	}

	.step.is-last .connector {
		display: none;
	}

	.body {
		display: none;
	}

	/* Vertical: marker column on the start side, the line drops from it. */
	.step.is-vertical {
		display: grid;
		grid-template-columns: var(--_step-marker) minmax(0, 1fr);
		column-gap: var(--space-3);
		align-items: start;
	}

	.step.is-vertical .hit {
		grid-column: 1 / -1;
		grid-row: 1;
		align-items: flex-start;
	}

	.step.is-vertical .text {
		padding-top: calc((var(--_step-marker) - 1.2em) / 2);
	}

	.step.is-vertical .label {
		white-space: normal;
	}

	/* The line runs from under this marker to the bottom of the step,
	   so it meets the next marker whatever the step holds. */
	.step.is-vertical .connector {
		position: absolute;
		inset-inline-start: calc(var(--_step-marker) / 2 - var(--control-border-width) / 2);
		top: calc(var(--_step-marker) + var(--space-1-5));
		bottom: var(--space-1-5);
		width: var(--control-border-width);
		height: auto;
		min-width: 0;
	}

	.step.is-vertical .body {
		display: block;
		grid-column: 2;
		grid-row: 2;
		min-width: 0;
		padding-top: var(--space-2);
		padding-bottom: var(--space-6);
	}

	.step.is-vertical.is-last .body {
		padding-bottom: 0;
	}
`

type StepStateT = 'upcoming' | 'current' | 'complete'

type DerivedStepStateT = {
	state: StepStateT
	index: number
	isLast: boolean
	isVertical: boolean
	isNavigable: boolean
	size: 'sm' | 'md'
}

const DERIVED_STEP_STATE = Symbol.for('zest/step/derived')

type StepHostT = HTMLElement & {
	[DERIVED_STEP_STATE]?: DerivedStepStateT
	readonly state: StepStateT
	readonly index: number
	readonly isLast: boolean
	readonly isVertical: boolean
	readonly isNavigable: boolean
	readonly size: 'sm' | 'md'
}

const CheckMark = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<polyline points="5 12.5 10 17.5 19 7" />
	</svg>
)

const getStateText = (state: StepStateT, isError: boolean, t: (key: LocaleKeyT) => string): string => {
	if (isError) return t('stepError')
	if (state === 'complete') return t('stepComplete')
	if (state === 'current') return t('stepCurrent')
	return ''
}

const readStepPosition = (host: HTMLElement): { position: number; isLast: boolean } => {
	const parent = host.parentElement
	if (!parent) return { position: 0, isLast: true }
	const siblings = [...parent.children].filter((child) => child.localName === 'z-step')
	const position = siblings.indexOf(host)
	if (position < 0) return { position: 0, isLast: true }
	return { position, isLast: position === siblings.length - 1 }
}

export const ZStep = c(
	(props) => {
		const t = useLocale()
		const host = useHost() as unknown as { current: StepHostT }
		const inherited = useGroupContext()
		const stepper = StepperContext.useConsumer()

		const { position, isLast } = readStepPosition(host.current)
		const index = position + 1
		const state: StepStateT = !stepper.inGroup
			? 'upcoming'
			: position < stepper.current
				? 'complete'
				: position === stepper.current
					? 'current'
					: 'upcoming'
		const isComplete = state === 'complete'
		const isCurrent = state === 'current'
		const isError = Boolean(props.isError)
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited)
		const isVertical = stepper.isVertical
		const isNavigable = stepper.isNavigable && isComplete && !isDisabled
		const effectiveSize: 'sm' | 'md' = inherited.size === 'sm' ? 'sm' : 'md'
		const effectiveTone = resolveInheritedValue(undefined, inherited.tone, 'primary')

		host.current[DERIVED_STEP_STATE] = {
			state,
			index,
			isLast,
			isVertical,
			isNavigable,
			size: effectiveSize
		}

		const hasDescription = Boolean(props.description) || Boolean(props.isOptional)
		const descriptionText = props.description || t('stepOptional')

		const stateText = getStateText(state, isError, t)
		const optionalText = props.isOptional ? t('stepOptional') : ''
		const screenReaderParts = [stateText, optionalText].filter(Boolean)
		const screenReaderText = screenReaderParts.join(', ')

		const showCheck = isComplete && !isError
		const markerContent = isError ? '!' : String(index)

		const handleSelect = () => {
			if (!isNavigable) return
			props.select({ index })
		}

		const stepClass = ['step', `is-${effectiveTone}`, `is-${state}`]
			.concat(effectiveSize === 'sm' ? ['is-sm'] : [])
			.concat(isLast ? ['is-last'] : [])
			.concat(isVertical ? ['is-vertical'] : [])
			.concat(isError ? ['is-error'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.join(' ')

		const marker = (
			<span class="marker" part="marker" aria-hidden="true">
				<slot name="icon">{showCheck ? <CheckMark /> : markerContent}</slot>
			</span>
		)

		const text = (
			<span class="text">
				<span class="label" part="label">
					{props.label}
				</span>
				<span class="description" part="description" hidden={!hasDescription}>
					{descriptionText}
				</span>
				{screenReaderText && <span class="sr-only">{`, ${screenReaderText}`}</span>}
			</span>
		)

		const hitArea = isNavigable ? (
			<button class="hit" type="button" onclick={handleSelect}>
				{marker}
				{text}
			</button>
		) : (
			<span class="hit">
				{marker}
				{text}
			</span>
		)

		return (
			<host shadowDom role="listitem" aria-current={isCurrent ? 'step' : undefined}>
				<div class={stepClass} part="base">
					{hitArea}
					<span class="connector" part="line" aria-hidden="true"></span>
					<div class="body" part="body">
						<slot />
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			label: String,
			description: String,
			isError: { type: Boolean, reflect: true },
			isOptional: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			select: event<{ index: number }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles]
	}
)

Object.defineProperties(ZStep.prototype, {
	state: { get(this: StepHostT): StepStateT { return this[DERIVED_STEP_STATE]?.state ?? 'upcoming' }, configurable: true },
	index: { get(this: StepHostT): number { return this[DERIVED_STEP_STATE]?.index ?? 1 }, configurable: true },
	isLast: { get(this: StepHostT): boolean { return this[DERIVED_STEP_STATE]?.isLast ?? true }, configurable: true },
	isVertical: { get(this: StepHostT): boolean { return this[DERIVED_STEP_STATE]?.isVertical ?? false }, configurable: true },
	isNavigable: { get(this: StepHostT): boolean { return this[DERIVED_STEP_STATE]?.isNavigable ?? false }, configurable: true },
	size: { get(this: StepHostT): 'sm' | 'md' { return this[DERIVED_STEP_STATE]?.size ?? 'md' }, configurable: true }
})

defineElement('z-step', ZStep)
