import { defineElement } from '../shared/define-element'
import { c, css, event, useState, useEffect, useRef } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'

/*
 * z-carousel, a one-per-view slider over slotted children. Each direct child is
 * a slide; the track translates by whole steps. Includes prev/next controls and
 * dot indicators, optional `loop`, and `autoplay` (ms between advances, paused
 * on hover/focus). Slide count is read from the slot, so markup stays declarative.
 * Fires `change` with { index } on every move.
 */
const styles = css`
	:host {
		display: block;
		position: relative;
		width: 100%;
		min-width: 0;
		--tone: var(--accent-primary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	.base {
		position: relative;
		width: 100%;
		min-width: 0;
	}

	.viewport {
		overflow: hidden;
		border-radius: var(--z-carousel-radius, var(--radius-lg));
		width: 100%;
		min-width: 0;
	}

	.track {
		display: flex;
		gap: var(--z-carousel-gap, 0px);
		width: 100%;
		min-width: 0;
		transition: transform var(--motion-slow) var(--ease-enter);
	}

	::slotted(*) {
		flex: 0 0 100%;
		width: 100%;
		max-width: 100%;
		min-width: 0;
		box-sizing: border-box;
	}

	.btn {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 2;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--surface-page) 70%, transparent);
		backdrop-filter: blur(8px);
		border: var(--control-border-width) solid var(--border-default);
		color: var(--text-primary);
		cursor: pointer;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background-color var(--motion-fast) var(--ease-enter),
			opacity var(--motion-fast) var(--ease-enter);
	}

	.btn:hover {
		border-color: var(--tone);
	}

	.btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.btn:disabled {
		opacity: 0.35;
		cursor: default;
		pointer-events: none;
	}

	.btn.prev {
		left: 0.75rem;
	}
	.btn.next {
		right: 0.75rem;
	}

	.btn svg {
		width: 1.125rem;
		height: 1.125rem;
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}

	.dots {
		display: flex;
		justify-content: center;
		gap: var(--space-2);
		margin-top: var(--space-4);
	}

	.dot {
		width: 0.5rem;
		height: 0.5rem;
		padding: 0;
		border: 0;
		border-radius: var(--radius-full);
		background: var(--border-default);
		cursor: pointer;
		transition:
			background-color var(--motion-fast) var(--ease-enter),
			width var(--motion-fast) var(--ease-enter);
	}

	.dot:hover {
		background: var(--border-strong);
	}

	.dot.is-active {
		background: var(--tone);
		width: 1.25rem;
	}

	.dot:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
`

export const ZCarousel = c(
	(props) => {
		const t = useLocale()
		const [index, setIndex] = useState(0)
		const [count, setCount] = useState(0)
		const paused = useRef(false)

		const safeIndex = count > 0 ? Math.min(index, count - 1) : 0

		const go = (next: number) => {
			if (count === 0) return
			let target = next
			if (props.doesLoop) target = (next + count) % count
			else target = Math.max(0, Math.min(next, count - 1))
			setIndex(target)
			props.change({ index: target })
		}

		const interval = typeof props.autoplay === 'number' ? props.autoplay : 0
		useEffect(() => {
			if (interval <= 0 || count <= 1) return
			const id = setInterval(() => {
				if (paused.current) return
				setIndex((prev) => {
					const next = props.doesLoop ? (prev + 1) % count : prev + 1 >= count ? 0 : prev + 1
					props.change({ index: next })
					return next
				})
			}, interval)
			return () => clearInterval(id)
		}, [interval, count, props.doesLoop])

		const atStart = !props.doesLoop && safeIndex === 0
		const atEnd = !props.doesLoop && safeIndex >= count - 1

		return (
			<host
				shadowDom
				onpointerenter={() => (paused.current = true)}
				onpointerleave={() => (paused.current = false)}
				onfocusin={() => (paused.current = true)}
				onfocusout={() => (paused.current = false)}
			>
				<div class="base" part="base">
					<div class="viewport" part="viewport">
						<div class="track" style={{ transform: `translateX(calc(-${safeIndex} * (100% + var(--z-carousel-gap, 0px))))` }}>
							<slot onslotchange={(e: Event) => setCount((e.target as HTMLSlotElement).assignedElements().length)} />
						</div>
					</div>

					{count > 1 && (
						<>
							<button
								type="button"
								class="btn prev"
								part="control"
								aria-label={t('previousSlide')}
								disabled={atStart}
								onclick={() => go(safeIndex - 1)}
							>
								<svg viewBox="0 0 24 24">
									<polyline points="15 18 9 12 15 6" />
								</svg>
							</button>
							<button
								type="button"
								class="btn next"
								part="control"
								aria-label={t('nextSlide')}
								disabled={atEnd}
								onclick={() => go(safeIndex + 1)}
							>
								<svg viewBox="0 0 24 24">
									<polyline points="9 18 15 12 9 6" />
								</svg>
							</button>
							<div class="dots">
								{Array.from({ length: count }).map((_, i) => (
									<button
										key={i}
										type="button"
										class={i === safeIndex ? 'dot is-active' : 'dot'}
										part="dot"
										aria-label={t('goToSlide', { index: i + 1 })}
										aria-current={i === safeIndex ? 'true' : 'false'}
										onclick={() => go(i)}
									/>
								))}
							</div>
						</>
					)}
				</div>
			</host>
		)
	},
	{
		props: {
			autoplay: { type: Number },
			doesLoop: { type: Boolean, reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ index: number }>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-carousel', ZCarousel)
