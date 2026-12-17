import { defineElement } from '../shared/define-element'
import { c, css, event, useHost, useRef } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { warnLegacyOrientation } from '../shared/deprecate'
import { coerceSize, sizeProp } from '../shared/layout-schema'

/*
 * z-sortable, drag-to-reorder for its direct children. On pickup the dragged
 * child is lifted out of flow (fixed, following the pointer) and a same-sized
 * placeholder takes its place; as the pointer moves, the placeholder is moved
 * among the siblings by midpoint hit-testing; on release the child is dropped
 * where the placeholder sits. Operates on real light-DOM children, so the app
 * keeps ownership of the list, it just also gets a `sort` event to sync state.
 *
 *   <z-sortable handle=".grip" gap="2">    (a vertical list)
 *   <z-sortable is-horizontal>             (a row)
 *   <z-sortable group="board" gap="2">     (linked lists that accept drops from each other)
 *     <div>…</div> <div>…</div> …
 *   </z-sortable>
 *
 * Events: `start` {index} · `sort` {oldIndex,newIndex,from?,to?} · `end`.
 */
const styles = css`
	:host {
		display: block;
	}
	:host([is-horizontal]),
	:host([axis='x']) {
		display: flex;
	}
	:host([group]) {
		min-height: var(--space-12);
	}
	:host([is-disabled]) {
		opacity: 0.6;
	}
	.base {
		display: flex;
		flex-direction: column;
		gap: inherit;
		width: 100%;
		height: 100%;
		min-height: inherit;
	}
	:host([is-horizontal]) .base,
	:host([axis='x']) .base {
		flex-direction: row;
		align-items: inherit;
		justify-content: inherit;
	}
	::slotted(*) {
		touch-action: none;
		user-select: none;
	}
	.placeholder,
	::slotted(.placeholder) {
		box-sizing: border-box;
		border: var(--control-border-width) dashed var(--z-sortable-placeholder-border-color, var(--border-default));
		border-radius: var(--z-sortable-placeholder-radius, var(--radius-md));
		background: var(--z-sortable-placeholder-bg, color-mix(in oklch, var(--text-secondary) 8%, transparent));
	}
`

export const ZSortable = c(
	(props) => {
		warnLegacyOrientation({ tag: 'z-sortable', attribute: 'axis', value: props.axis, flag: 'is-horizontal', flagValue: 'x' })
		const host = useHost()
		const s = useRef({
			dragged: null as HTMLElement | null,
			placeholder: null as HTMLElement | null,
			target: null as HTMLElement | null,
			oldIndex: -1,
			grabX: 0,
			grabY: 0
		}).current!

		const el = () => host.current as HTMLElement
		// `axis="x"` is the deprecated spelling of is-horizontal
		const axisOf = (node: HTMLElement) => {
			if (node === el()) {
				const isHorizontal = Boolean(props.isHorizontal) || props.axis === 'x'
				return isHorizontal ? 'x' : 'y'
			}
			return node.hasAttribute('is-horizontal') || node.getAttribute('axis') === 'x' ? 'x' : 'y'
		}

		const findTarget = (clientX: number, clientY: number): HTMLElement => {
			const group = props.group as string | undefined
			if (!group) return el()
			const root = el().getRootNode() as Document | ShadowRoot
			const lists = [...root.querySelectorAll('z-sortable')] as HTMLElement[]
			for (const list of lists) {
				if (list.getAttribute('group') !== group || list.hasAttribute('is-disabled')) continue
				const r = list.getBoundingClientRect()
				if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
					return list
				}
			}
			return s.target ?? el()
		}

		const childOf = (e: PointerEvent): HTMLElement | null => {
			for (const node of e.composedPath()) {
				const n = node as HTMLElement
				if (n.parentElement === el()) return n
			}
			return null
		}

		const onDown = (e: PointerEvent) => {
			if (props.isDisabled) return
			// Only the primary button drags. A right-click (or a synthetic event with no
			// real pointer behind it) would otherwise start a drag that never ends.
			const isPrimary = e.button === 0 && e.isPrimary !== false
			if (!isPrimary) return
			const child = childOf(e)
			if (!child || child.classList.contains('placeholder')) return
			if (props.handle && !(e.target as HTMLElement).closest(props.handle as string)) return

			const kids = [...el().children] as HTMLElement[]
			s.dragged = child
			s.target = el()
			s.oldIndex = kids.indexOf(child)
			const r = child.getBoundingClientRect()
			s.grabX = e.clientX - r.left
			s.grabY = e.clientY - r.top

			const ph = document.createElement('div')
			ph.className = 'placeholder'
			ph.style.width = `${r.width}px`
			ph.style.height = `${r.height}px`
			s.placeholder = ph
			el().insertBefore(ph, child)

			Object.assign(child.style, {
				position: 'fixed',
				left: `${r.left}px`,
				top: `${r.top}px`,
				width: `${r.width}px`,
				height: `${r.height}px`,
				margin: '0',
				zIndex: 'var(--layer-toast)',
				pointerEvents: 'none',
				outline: 'var(--control-border-width) solid var(--border-default)',
				background: 'var(--surface-page)'
			})
			;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
			props.start({ index: s.oldIndex })
		}

		const onMove = (e: PointerEvent) => {
			if (!s.dragged || !s.placeholder) return
			const a = axisOf(el())
			if (props.group || a !== 'x') s.dragged.style.top = `${e.clientY - s.grabY}px`
			if (props.group || a !== 'y') s.dragged.style.left = `${e.clientX - s.grabX}px`

			const target = findTarget(e.clientX, e.clientY)
			s.target = target
			const targetAxis = axisOf(target)

			const sibs = [...target.children].filter(
				(c) => c !== s.dragged && c !== s.placeholder
			) as HTMLElement[]
			let placed = false
			for (const sib of sibs) {
				const r = sib.getBoundingClientRect()
				const mid = targetAxis === 'x' ? r.left + r.width / 2 : r.top + r.height / 2
				const p = targetAxis === 'x' ? e.clientX : e.clientY
				if (p < mid) {
					if (sib.previousElementSibling !== s.placeholder) target.insertBefore(s.placeholder, sib)
					placed = true
					break
				}
			}
			if (!placed && target.lastElementChild !== s.placeholder) target.appendChild(s.placeholder)
		}

		const onUp = () => {
			if (!s.dragged || !s.placeholder) return
			const source = el()
			const target = s.placeholder.parentElement || s.target || source
			const child = s.dragged
			target.insertBefore(child, s.placeholder)
			s.placeholder.remove()
			for (const prop of ['position', 'left', 'top', 'width', 'height', 'margin', 'zIndex', 'pointerEvents', 'outline', 'background'])
				child.style.removeProperty(prop.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()))

			const newIndex = [...target.children].indexOf(child)
			s.dragged = null
			s.placeholder = null
			s.target = null
			if (target !== source) {
				props.sort({ oldIndex: s.oldIndex, newIndex, from: source, to: target })
			} else if (newIndex !== s.oldIndex) {
				props.sort({ oldIndex: s.oldIndex, newIndex })
			}
			props.end()
		}

		const gap = coerceSize(props.gap)

		return (
			<host
				shadowDom
				onpointerdown={onDown}
				onpointermove={onMove}
				onpointerup={onUp}
				onpointercancel={onUp}
			>
				<div class="base" part="base" style={gap ? { gap } : undefined}>
					<slot />
				</div>
			</host>
		)
	},
	{
		props: {
			isHorizontal: { type: Boolean, reflect: true },
			/** @deprecated use is-horizontal */
			axis: { type: oneOf('x', 'y'), reflect: true },
			group: { type: String, reflect: true },
			gap: sizeProp,
			handle: { type: String },
			isDisabled: { type: Boolean, reflect: true },
			start: event<{ index: number }>({ bubbles: true, composed: true }),
			sort: event<{ oldIndex: number; newIndex: number; from?: HTMLElement; to?: HTMLElement }>({ bubbles: true, composed: true }),
			end: event<void>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-sortable', ZSortable)
