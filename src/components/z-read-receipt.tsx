import { defineElement } from '../shared/define-element'
import { c, css } from 'atomico'
import './z-avatar'

/*
 * z-read-receipt, a row of small overlapping avatars showing who has seen a
 * message, with an optional "+N" overflow and a leading label. Data-driven:
 *
 *   el.avatars = [{ name: 'Bob', src }, { name: 'Priya' }, …]
 *
 * Shows up to `max` (default 3) avatars, then "+N". Composes z-avatar.
 */
type Person = { name?: string; src?: string }

const styles = css`
	:host {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1-5);
		vertical-align: middle;
	}
	:host([is-hidden]) {
		display: none;
	}
	.label {
		font-size: var(--font-size-2xs);
		color: var(--text-secondary);
	}
	.stack {
		display: inline-flex;
		align-items: center;
	}
	.stack z-avatar {
		margin-inline-start: -0.375rem;
	}
	.stack z-avatar:first-child {
		margin-inline-start: 0;
	}
	.more {
		margin-inline-start: var(--space-1);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		color: var(--text-secondary);
	}
`

export const ZReadReceipt = c(
	(props) => {
		const people: Person[] = Array.isArray(props.avatars) ? (props.avatars as Person[]) : []
		const max = (props.max as number) || 3
		const shown = people.slice(0, max)
		const extra = people.length - shown.length

		return (
			<host shadowDom>
				{props.label && <span class="label">{props.label}</span>}
				<span class="stack">
					{shown.map((p, i) => (
						<z-avatar key={i} size="xs" name={p.name} src={p.src} />
					))}
				</span>
				{extra > 0 && <span class="more">+{extra}</span>}
			</host>
		)
	},
	{
		props: {
			avatars: { type: Array },
			max: { type: Number, reflect: true },
			label: { type: String, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-read-receipt', ZReadReceipt)
