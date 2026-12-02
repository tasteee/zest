import { defineElement } from '../shared/define-element'
import { oneOf } from '../shared/prop-types'
import { c, css } from 'atomico'

/*
 * z-aspect-ratio, a media frame primitive that constrains its child to a fixed
 * aspect ratio (e.g. "16/9", "4/3", "1", "21/9") with configurable object-fit
 * and corner radius.
 */
const styles = css`
	:host {
		display: block;
		width: 100%;
	}

	:host([is-hidden]) {
		display: none;
	}

	.frame {
		position: relative;
		width: 100%;
		overflow: hidden;
		background: var(--z-aspect-ratio-bg, transparent);
		border-radius: var(--z-aspect-ratio-radius, 0);
	}

	:host([radius='sm']) .frame {
		border-radius: var(--z-aspect-ratio-radius, var(--radius-sm));
	}

	:host([radius='md']) .frame {
		border-radius: var(--z-aspect-ratio-radius, var(--radius-md));
	}

	:host([radius='lg']) .frame {
		border-radius: var(--z-aspect-ratio-radius, var(--radius-lg));
	}

	:host([radius='full']) .frame {
		border-radius: var(--z-aspect-ratio-radius, var(--radius-full));
	}

	.frame ::slotted(*) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	:host([fit='contain']) .frame ::slotted(*) {
		object-fit: contain;
	}

	:host([fit='fill']) .frame ::slotted(*) {
		object-fit: fill;
	}

	:host([fit='none']) .frame ::slotted(*) {
		object-fit: none;
	}
`

export const ZAspectRatio = c(
	(props) => {
		const ratio = props.ratio?.trim() || '16 / 9'
		return (
			<host shadowDom>
				<div part="base" class="frame" style={{ aspectRatio: ratio }}>
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			ratio: { type: String, reflect: true },
			fit: { type: oneOf('cover', 'contain', 'fill', 'none'), reflect: true },
			radius: { type: oneOf('none', 'sm', 'md', 'lg', 'full'), reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-aspect-ratio', ZAspectRatio)
