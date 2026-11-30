import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { resolveControlDisabled, useGroupContext } from '../shared/group-context'
import { AccordionContext, hasGroupValue } from '../shared/group-channels'
import { reportMisuse } from '../shared/misuse'
import { c, css, event, useEffect, useHost, useProp } from 'atomico'
import { oneOf } from '../shared/prop-types'

/*
 * z-collapsible, a single disclosure section. A trigger row (the `label` prop,
 * or a slotted [slot="trigger"] for richer content) toggles a content region
 * (the default slot). Borders only, accent chevron, no shadows. Fires a
 * `toggle` event carrying { value, open } so a parent <z-accordion> can
 * coordinate single/multiple open behavior over AccordionContext (Rule 20 / L8).
 */
const styles = css`
	:host {
		display: block;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	.trigger {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		width: 100%;
		box-sizing: border-box;
		background: transparent;
		border: 0;
		padding: var(--z-collapsible-padding-block, var(--space-3-5)) 0;
		font-family: inherit;
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		text-align: start;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter);
	}

	.trigger:hover {
		color: var(--tone);
	}

	.trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
		border-radius: var(--radius-sm);
	}

	.trigger:disabled {
		opacity: 0.5;
		pointer-events: none;
	}

	.chevron {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--text-secondary);
		transition:
			transform var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.trigger:hover .chevron,
	.trigger.is-open .chevron {
		color: var(--tone);
	}

	.trigger.is-open .chevron {
		transform: rotate(180deg);
	}

	.content {
		display: none;
		padding: 0 0 var(--z-collapsible-content-padding-bottom, var(--space-4));
		color: var(--text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}

	.content.is-open {
		display: block;
	}
`

const readDirectIndex = (host: HTMLElement): string => {
	const parent = host.parentElement
	if (!parent) return '0'
	const siblings = [...parent.children].filter((child) => child.localName === 'z-collapsible')
	const index = siblings.indexOf(host)
	return String(index >= 0 ? index : 0)
}

export const ZCollapsible = c(
	(props) => {
		const host = useHost()
		const [ownOpen, setOwnOpen] = useProp<boolean>('isOpen')
		const inherited = useGroupContext()
		const accordion = AccordionContext.useConsumer()

		const inAccordion = Boolean(accordion.inGroup && host.current.parentElement === accordion.accordionHost)
		const itemKey = props.value || host.current.getAttribute('value') || (inAccordion ? readDirectIndex(host.current) : '')
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited)
		const effectiveOpen = inAccordion
			? hasGroupValue(accordion.openKey, itemKey)
			: Boolean(ownOpen)

		useEffect(() => {
			if (!inAccordion || !props.isOpen) return
			reportMisuse(
				host.current,
				'collapsible-open-in-accordion',
				'z-collapsible: is-open is ignored inside z-accordion; set value on z-accordion instead.'
			)
		}, [inAccordion, props.isOpen])

		const toggle = () => {
			if (isDisabled) return
			const next = !effectiveOpen
			if (!inAccordion) setOwnOpen(next)
			props.toggle({ value: itemKey, open: next })
		}

		const triggerClass = effectiveOpen ? 'trigger is-open' : 'trigger'
		const contentClass = effectiveOpen ? 'content is-open' : 'content'

		return (
			<host shadowDom>
				<div class="base" part="base">
					<button
						type="button"
						id="trigger"
						class={triggerClass}
						part="trigger"
						disabled={isDisabled}
						aria-expanded={effectiveOpen ? 'true' : 'false'}
						onclick={toggle}
					>
						<slot name="trigger">{props.label}</slot>
						<svg class="chevron" part="icon" viewBox="0 0 24 24" aria-hidden="true">
							<polyline points="6 9 12 15 18 9" />
						</svg>
					</button>
					<div class={contentClass} part="panel" role="region" aria-labelledby="trigger">
						<slot />
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			value: { type: String, reflect: true },
			label: String,
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isOpen: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			toggle: event<{ value: string; open: boolean }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-collapsible', ZCollapsible)
