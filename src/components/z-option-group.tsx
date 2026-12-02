import { defineElement } from '../shared/define-element'
import { interactionStyles } from '../shared/interaction-styles'
import { OptionGroupContext, OptionListContext, matchesOptionQuery, readDeclarativeOptionLabel } from '../shared/option-context'
import { c, css, useHost } from 'atomico'

/*
 * z-option-group, a declarative headed group for <z-option> items inside
 * <z-select> and <z-combobox>. Publishes OptionGroupContext so disabling
 * the group disables its options without mutating their public props (Rule 20).
 */
const styles = css`
	:host {
		display: block;
	}

	:host([is-hidden]),
	:host([data-empty]) {
		display: none;
	}

	.group {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.heading {
		padding: var(--space-2) var(--space-2-5) var(--space-1);
		color: var(--text-secondary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		user-select: none;
		-webkit-user-select: none;
	}

	:host([is-disabled]) .heading {
		opacity: var(--control-disabled-opacity);
	}
`

export const ZOptionGroup = c(
	(props) => {
		const host = useHost()
		const list = OptionListContext.useConsumer()

		OptionGroupContext.useProvider({
			inGroup: true,
			isDisabled: Boolean(props.isDisabled)
		})

		let isEmpty = false
		if (list.inList && list.isFiltering && list.query.trim() !== '') {
			const children = Array.from(host.current.querySelectorAll<HTMLElement>('z-option'))
			if (children.length > 0) {
				isEmpty = children.every((el) => {
					if (el.hasAttribute('is-hidden')) return true
					const label = readDeclarativeOptionLabel(el)
					return !matchesOptionQuery(label, list.query, el.getAttribute('description') ?? '', el.getAttribute('keywords') ?? '')
				})
			}
		}

		return (
			<host
				shadowDom
				role="group"
				aria-label={props.label || null}
				data-empty={isEmpty ? '' : null}
			>
				<div part="base" class="group">
					{props.label && (
						<div part="label" class="heading" role="presentation">{props.label}</div>
					)}
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			label: { type: String, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-option-group', ZOptionGroup)
