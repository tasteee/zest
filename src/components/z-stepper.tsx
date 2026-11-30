import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import type { ControlSizeT } from '../shared/field-link'
import { useGroupProvider } from '../shared/group-context'
import { StepperContext } from '../shared/group-channels'
import { c, css, event, useHost, useListener, useProp, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import './z-step'

/*
 * z-stepper, progress through an ordered flow: checkout, onboarding, a
 * multi-page form. Slot one z-step per stage; `value` is the index of
 * the current one, from 0.
 *
 *   <z-stepper value="1">
 *     <z-step label="Account"></z-step>
 *     <z-step label="Profile"></z-step>
 *     <z-step label="Review"></z-step>
 *   </z-stepper>
 *
 * Steps before `value` are complete, the one at it is current, the rest
 * are upcoming. The stepper publishes progress and layout over StepperContext
 * and size/tone defaults over GroupContext (Rule 20 / L7, L10), never writing
 * into a child step's public props.
 *
 * `is-navigable` lets people click back to a completed step; the stepper
 * moves `value` and fires `change`. Moving forward stays with the app,
 * which knows whether the current step is valid.
 */
const styles = css`
	:host {
		display: flex;
		align-items: center;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-vertical]) {
		flex-direction: column;
		align-items: stretch;
	}

	:host(:not([is-vertical])) ::slotted(z-step:last-of-type) {
		flex: 0 0 auto;
	}

	.list {
		display: flex;
		flex-direction: inherit;
		align-items: inherit;
		gap: var(--z-stepper-gap, 0);
		width: 100%;
	}
`

type StepSelectDetailT = { index: number }

export const ZStepper = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const [value, setValue] = useProp<number>('value')
		const [revision, setRevision] = useState(0)
		const current = Math.max(0, Math.floor(value ?? 0))

		useGroupProvider({
			size: props.size as ControlSizeT | undefined,
			tone: props.tone
		})
		StepperContext.useProvider({
			inGroup: true,
			current,
			isVertical: Boolean(props.isVertical),
			isNavigable: Boolean(props.isNavigable),
			revision
		})

		useListener(host, 'select', (rawEvent: unknown) => {
			const stepEvent = rawEvent as CustomEvent<StepSelectDetailT>
			const step = stepEvent.target as HTMLElement
			if (step.localName !== 'z-step') return
			stepEvent.stopPropagation()
			const nextValue = stepEvent.detail.index - 1
			const canMove = Boolean(props.isNavigable) && nextValue < current
			if (!canMove) return
			setValue(nextValue)
			props.change({ value: nextValue })
		})

		const accessibleName = useAccessibleName()
		return (
			<host shadowDom>
				<div class="list" part="base" role="list" aria-label={accessibleName || t('steps')}>
					<slot onslotchange={() => setRevision((prev) => prev + 1)} />
				</div>
			</host>
		)
	},
	{
		props: {
			value: { type: Number, reflect: true },
			size: { type: oneOf('sm', 'md'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success'), reflect: true },
			isVertical: { type: Boolean, reflect: true },
			isNavigable: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ value: number }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-stepper', ZStepper)
