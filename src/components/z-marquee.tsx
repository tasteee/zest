import { defineElement } from '../shared/define-element'
import { c, css, useEffect, useRef } from 'atomico'
import { coerceSize, sizeProp } from '../shared/layout-schema'
import { oneOf } from '../shared/prop-types'
import { warnLegacyOrientation } from '../shared/deprecate'

/*
 * z-marquee, an infinite auto-scrolling row (or column) over slotted content.
 * Seamless looping needs two equal-width copies running the same animation in
 * lockstep (copy B sits exactly one width+gap to the right of copy A, so when
 * both slide left by that same distance the loop restarts invisibly). Shadow
 * DOM can only assign a given light-DOM node to one slot, so the second copy
 * can't be a second <slot>, it is rebuilt from deep DOM clones of the first
 * copy after slot changes and component renders. Atomico owns the empty clone
 * group while the component owns its children, avoiding reconciliation against
 * serialized `innerHTML`. JS-only state still copies when the underlying node
 * supports `cloneNode`; event listeners do not, which is fine because the
 * duplicated half is inert and hidden from assistive technology.
 */
const styles = css`
	:host {
		display: block;
		overflow: hidden;
	}

	:host([is-hidden]) {
		display: none;
	}

	.viewport {
		overflow: hidden;
	}

	:host([has-fade]) .viewport {
		mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
		-webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
	}

	:host([has-fade][is-vertical]) .viewport,
	:host([has-fade][direction='vertical']) .viewport {
		mask-image: linear-gradient(to bottom, transparent, black 8%, black 92%, transparent);
		-webkit-mask-image: linear-gradient(to bottom, transparent, black 8%, black 92%, transparent);
	}

	.track {
		display: flex;
		width: max-content;
		gap: var(--z-marquee-gap, var(--space-6));
	}

	:host([is-vertical]) .track,
	:host([direction='vertical']) .track {
		flex-direction: column;
		width: auto;
		height: max-content;
	}

	.group {
		display: flex;
		flex-shrink: 0;
		gap: var(--z-marquee-gap, var(--space-6));
		animation: marquee-x var(--z-marquee-duration, 40s) linear infinite;
	}

	:host([is-vertical]) .group,
	:host([direction='vertical']) .group {
		flex-direction: column;
		animation-name: marquee-y;
	}

	:host([is-reversed]) .group {
		animation-direction: reverse;
	}

	:host([does-pause-on-hover]:hover) .group,
	:host([does-pause-on-hover]:focus-within) .group {
		animation-play-state: paused;
	}

	@keyframes marquee-x {
		to {
			transform: translateX(calc(-100% - var(--z-marquee-gap, var(--space-6))));
		}
	}

	@keyframes marquee-y {
		to {
			transform: translateY(calc(-100% - var(--z-marquee-gap, var(--space-6))));
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.group {
			animation: none;
		}
	}
`

export const ZMarquee = c(
	(props) => {
		warnLegacyOrientation({ tag: 'z-marquee', attribute: 'direction', value: props.direction, flag: 'is-vertical', flagValue: 'vertical' })
		const slotRef = useRef<HTMLSlotElement>()
		const cloneRef = useRef<HTMLDivElement>()

		const syncClone = () => {
			const slot = slotRef.current as any
			const clone = cloneRef.current
			if (!slot || !clone) return
			const elements: Element[] = slot.assignedElements()
			clone.replaceChildren(...elements.map((element) => element.cloneNode(true)))
		}

		// Atomico owns the group element but deliberately not its cloned children.
		// Refresh after every render in case reconciliation cleared the imperative
		// copy while applying a duration, gap, direction, or pause-state update.
		useEffect(() => syncClone())

		const hostStyle: Record<string, string> = {}
		if (props.duration) hostStyle['--z-marquee-duration'] = `${props.duration}s`
		const gap = coerceSize((props as any).gap)
		if (gap) hostStyle['--z-marquee-gap'] = gap

		return (
			<host shadowDom style={hostStyle}>
				<div class="viewport" part="base viewport">
					<div class="track" part="track">
						<div class="group">
							<slot ref={slotRef} onslotchange={syncClone} />
						</div>
						<div ref={cloneRef} class="group" aria-hidden="true" inert staticNode></div>
					</div>
				</div>
			</host>
		)
	},
	{
		props: {
			duration: Number,
			gap: sizeProp,
			isReversed: { type: Boolean, reflect: true },
			isVertical: { type: Boolean, reflect: true },
			/** @deprecated use is-vertical */
			direction: { type: oneOf('horizontal', 'vertical'), reflect: true },
			doesPauseOnHover: { type: Boolean, reflect: true },
			hasFade: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-marquee', ZMarquee)
