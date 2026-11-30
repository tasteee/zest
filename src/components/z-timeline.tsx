import { interactionStyles } from '../shared/interaction-styles'
import { defineElement } from '../shared/define-element'
import { useAccessibleName } from '../shared/accessible'
import type { ControlSizeT } from '../shared/field-link'
import { useGroupProvider } from '../shared/group-context'
import { c, css } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import './z-timeline-item'

/*
 * z-timeline, events in order down a rail: an activity feed, a release
 * history, an order's journey. Slot z-timeline-item children.
 *
 * It owns the rail. Each item draws a marker and a line down to the
 * next; the last item's line is switched off from here, through the
 * --z-timeline-* properties, so items never need to know where they sit.
 *
 * `tone` and `size` defaults travel through GroupContext (Rule 20 / L10):
 * an item's own tone wins over the timeline's default.
 */
const styles = css`
	:host {
		display: flex;
		flex-direction: column;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	::slotted(:last-child) {
		--z-timeline-line: none;
		--z-timeline-gap: 0px;
	}

	.list {
		display: flex;
		flex-direction: column;
		width: 100%;
		min-width: 0;
	}
`

export const ZTimeline = c(
	(props) => {
		const t = useLocale()
		const accessibleName = useAccessibleName()
		useGroupProvider({
			size: props.size as ControlSizeT | undefined,
			tone: props.tone
		})

		return (
			<host shadowDom>
				<div class="list" part="base" role="list" aria-label={accessibleName || t('timeline')}>
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			size: { type: oneOf('sm', 'md'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles: [styles, interactionStyles]
	}
)

defineElement('z-timeline', ZTimeline)
