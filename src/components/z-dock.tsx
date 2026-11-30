import { defineElement } from '../shared/define-element'
import { c, css, useRef } from 'atomico'
import { coerceSize, sizeProp } from '../shared/layout-schema'

/*
 * z-dock, a macOS-style dock. Tracks the pointer over the strip and pushes
 * a per-item `--dock-scale` custom property onto each slotted z-dock-item,
 * scaled by linear falloff from cursor distance, the item itself just
 * renders `transform: scale(var(--dock-scale))` (see z-dock-item), so the
 * parent owns the physics and the child owns the paint. `floating` docks the
 * whole thing to the bottom-center of the viewport; otherwise it's an inline
 * strip you position yourself.
 */
const styles = css`
	:host {
		display: inline-flex;
		--dock-item-size: var(--z-dock-item-size, 3rem);
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([is-floating]) {
		position: fixed;
		bottom: 1.25rem;
		left: 50%;
		transform: translateX(-50%);
		z-index: var(--layer-overlay);
	}

	.dock {
		display: flex;
		align-items: flex-end;
		gap: var(--z-dock-gap, var(--dock-gap, var(--space-3)));
		box-sizing: border-box;
		padding: var(--z-dock-padding, var(--space-2-5));
		border-radius: var(--z-dock-radius, var(--radius-xl));
		/* Mixes the flat ramp colour rather than --surface-overlay: in the light theme
		   --surface-overlay carries a haze layer in front of its colour, which is a
		   background shorthand value, not something color-mix can take. */
		background: var(--z-dock-bg, color-mix(in oklch, var(--surface-default) 85%, transparent));
		border: var(--control-border-width) solid var(--z-dock-border-color, var(--border-default));
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}
`

export const ZDock = c(
	(props) => {
		const slotRef = useRef<HTMLSlotElement>()
		const rafRef = useRef<number>()

		const applyScale = (pointerX: number) => {
			const slot = slotRef.current as any
			if (!slot) return
			// Keep the effect subtle. Transforms do not affect layout, so a
			// constrained maximum plus the gap-based cap below prevents overlap.
			const requestedScale = typeof props.magnification === 'number' ? props.magnification : 1.08
			const maxScale = Math.min(Math.max(requestedScale, 1), 1.12)
			const reach = typeof props.distance === 'number' ? props.distance : 96
			const items: HTMLElement[] = slot.assignedElements()
			const requestedScales = items.map((item) => {
				const rect = item.getBoundingClientRect()
				const center = rect.left + rect.width / 2
				const falloff = Math.max(0, 1 - Math.abs(pointerX - center) / reach)
				return 1 + (maxScale - 1) * falloff
			})

			items.forEach((item, index) => {
				// Ensure the transformed paint remains inside the item's closest
				// layout gap, even when two neighbours grow at once.
				const gaps = [
					index > 0 ? item.offsetLeft - (items[index - 1].offsetLeft + items[index - 1].offsetWidth) : Infinity,
					index < items.length - 1 ? items[index + 1].offsetLeft - (item.offsetLeft + item.offsetWidth) : Infinity
				]
				const closestGap = Math.max(0, Math.min(...gaps))
				const noOverlapScale = item.offsetWidth > 0 ? 1 + closestGap / item.offsetWidth : 1
				const scale = Math.min(requestedScales[index], noOverlapScale)
				item.style.setProperty('--dock-scale', scale.toFixed(3))
			})
		}

		const resetScale = () => {
			const slot = slotRef.current as any
			if (!slot) return
			const items: HTMLElement[] = slot.assignedElements()
			items.forEach((item) => item.style.setProperty('--dock-scale', '1'))
		}

		const handlePointerMove = (nativeEvent: PointerEvent) => {
			const pointerX = nativeEvent.clientX
			if (rafRef.current) return
			rafRef.current = requestAnimationFrame(() => {
				applyScale(pointerX)
				rafRef.current = undefined
			})
		}

		const hostStyle: Record<string, string> = {}
		if (props.itemSize) hostStyle['--z-dock-item-size'] = props.itemSize
		const gap = coerceSize((props as any).gap)
		if (gap) hostStyle['--z-dock-gap'] = gap

		return (
			<host shadowDom style={hostStyle} onpointermove={handlePointerMove} onpointerleave={resetScale}>
				<div class="dock" part="base">
					<slot ref={slotRef} />
				</div>
			</host>
		)
	},
	{
		props: {
			magnification: Number,
			distance: Number,
			itemSize: String,
			gap: sizeProp,
			isFloating: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-dock', ZDock)
