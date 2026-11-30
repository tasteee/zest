import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { AccordionContext, serializeGroupValues } from '../shared/group-channels'
import { c, css, event, useHost, useListener, useProp } from 'atomico'
import { listOf, oneOf } from '../shared/prop-types'

/*
 * z-accordion, wraps slotted <z-collapsible> items and draws hairline dividers
 * between them. `value` (open item ids) is the single source of truth (Rule 1 /
 * L8): type="single" (default) keeps at most one section open at a time;
 * type="multiple" lets several stay open. Open state is published to direct
 * child z-collapsible items over AccordionContext (Rule 20) without ever
 * writing a child's `isOpen` prop.
 */
const styles = css`
	:host {
		display: block;
		border: var(--control-border-width) solid var(--z-accordion-border-color, var(--border-default));
		border-radius: var(--z-accordion-radius, var(--radius-lg));
		padding: 0 var(--z-accordion-padding-inline, var(--space-6));
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		display: block;
	}

	::slotted(z-collapsible:not(:first-child)) {
		border-top: var(--control-border-width) solid var(--z-accordion-border-color, var(--border-default));
	}
`

type ToggleDetailT = { value: string; open: boolean }

export const ZAccordion = c(
	(props) => {
		const host = useHost()
		const [value, setValue] = useProp<string[]>('value')
		const rawValues = Array.isArray(value) ? value : []
		const openValues = props.type === 'multiple' ? rawValues : rawValues.slice(0, 1)

		AccordionContext.useProvider({
			inGroup: true,
			openKey: serializeGroupValues(openValues),
			accordionHost: host.current
		})

		useListener(host, 'toggle', (rawEvent: unknown) => {
			const toggleEvent = rawEvent as CustomEvent<ToggleDetailT>
			const target = toggleEvent.target as HTMLElement
			if (target.parentElement !== host.current || target.localName !== 'z-collapsible') return
			const detail = toggleEvent.detail
			if (!detail || !detail.value) return

			const nextValues = detail.open
				? props.type === 'multiple'
					? [...openValues.filter((item) => item !== detail.value), detail.value]
					: [detail.value]
				: openValues.filter((item) => item !== detail.value)

			setValue(nextValues)
			props.change({ value: nextValues })
		})

		return (
			<host shadowDom>
				<div class="base" part="base">
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			value: { type: listOf<string>() },
			type: { type: oneOf('single', 'multiple'), reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ value: string[] }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-accordion', ZAccordion)
