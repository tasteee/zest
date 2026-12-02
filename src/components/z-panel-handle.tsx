import { defineElement } from '../shared/define-element'
import { c, css, event, useEffect, useHost, useRef, useState } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { PANEL_GROUP_ENGINE, type PanelGroupEngineT, type PanelHandleAriaT } from './z-resizable-panels'

/*
 * z-panel-handle — draggable and keyboard-accessible separator between two
 * `z-panel` elements inside `z-resizable-panels`.
 *
 * Implements the WAI-ARIA Window Splitter pattern:
 *   - `role="separator"`, `aria-orientation`, `aria-valuenow/min/max`, `aria-controls`
 *   - Arrow keys resize by group `keyboard-step` (Shift+Arrow = 1% fine step),
 *     RTL-aware for horizontal groups
 *   - Home / End jump to min (or collapse) / max
 *   - Enter or double-click toggles collapse on an adjacent collapsible panel
 *     (or resets the adjacent pair to their default sizes)
 *   - Coarse-pointer touch target expansion via `::after` (WCAG 2.2)
 */

const styles = css`
	:host {
		flex: 0 0 auto;
		display: flex;
		align-items: center;
		justify-content: center;
		align-self: stretch;
		position: relative;
		background: transparent;
		touch-action: none;
		user-select: none;
		cursor: col-resize;
		padding-inline: var(--z-panel-handle-size, 4px);
		padding-block: 0;
	}
	:host([is-hidden]) {
		display: none;
	}
	:host([data-vertical]) {
		cursor: row-resize;
		padding-inline: 0;
		padding-block: var(--z-panel-handle-size, 4px);
	}
	:host([data-disabled]) {
		cursor: default;
		pointer-events: none;
		opacity: 0.45;
	}
	@media (pointer: coarse) {
		:host::after {
			content: '';
			position: absolute;
			inset: -8px;
		}
	}
	.base {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
	}
	.grip {
		background: var(--z-panel-handle-color, var(--border-default));
		border-radius: var(--radius-full);
		transition:
			background var(--motion-fast) var(--ease-enter),
			width var(--motion-fast) var(--ease-enter),
			height var(--motion-fast) var(--ease-enter),
			opacity var(--motion-fast) var(--ease-enter);
	}
	/* kind="line" (default): full-length hairline */
	:host(:not([data-vertical])) .grip {
		width: 1px;
		height: 100%;
	}
	:host([data-vertical]) .grip {
		height: 1px;
		width: 100%;
	}
	:host(:not([data-vertical]):hover) .grip,
	:host(:not([data-vertical])[data-dragging]) .grip,
	:host(:not([data-vertical]):focus-visible) .grip {
		background: var(--z-panel-handle-active-color, var(--border-focus));
		width: 2px;
	}
	:host([data-vertical]:hover) .grip,
	:host([data-vertical][data-dragging]) .grip,
	:host([data-vertical]:focus-visible) .grip {
		background: var(--z-panel-handle-active-color, var(--border-focus));
		height: 2px;
	}
	/* grip="pill": centered tactile pill grip */
	:host([grip='pill']:not([data-vertical])) .grip {
		width: 4px;
		height: 24px;
		border-radius: var(--radius-full);
		background: var(--z-panel-handle-color, var(--border-strong));
	}
	:host([grip='pill'][data-vertical]) .grip {
		height: 4px;
		width: 24px;
		border-radius: var(--radius-full);
		background: var(--z-panel-handle-color, var(--border-strong));
	}
	:host([grip='pill']:hover) .grip,
	:host([grip='pill'][data-dragging]) .grip,
	:host([grip='pill']:focus-visible) .grip {
		background: var(--z-panel-handle-active-color, var(--border-focus));
	}
	/* grip="none": hit area only, shows highlight only while dragging/focused */
	:host([grip='none']) .grip {
		opacity: 0;
	}
	:host([grip='none'][data-dragging]) .grip,
	:host([grip='none']:focus-visible) .grip {
		opacity: 1;
	}
	:host(:focus-visible) {
		outline: 2px solid var(--border-focus);
		outline-offset: -2px;
		border-radius: var(--radius-sm);
	}
`

export const ZPanelHandle = c(
	(props) => {
		const host = useHost()
		const t = useLocale()
		const internalsRef = useRef<ElementInternals | null>(null)
		const dragRef = useRef({ active: false, origin: 0, handleIndex: -1 }).current!
		const [aria, setAria] = useState<PanelHandleAriaT>({
			isVertical: false,
			isDisabled: false,
			valueNow: 50,
			valueMin: 0,
			valueMax: 100
		})

		const getEngine = (): PanelGroupEngineT | undefined =>
			((host.current as HTMLElement).parentElement as any)?.[PANEL_GROUP_ENGINE]

		const effectiveDisabled = Boolean(props.isDisabled || aria.isDisabled)

		useEffect(() => {
			const el = host.current as any
			if (!internalsRef.current && typeof el.attachInternals === 'function') {
				try {
					internalsRef.current = el.attachInternals()
				} catch {
					// Already attached or unsupported.
				}
			}

			el.__syncFromGroup = (next: PanelHandleAriaT) => {
				setAria((prev) =>
					prev.isVertical === next.isVertical &&
					prev.isDisabled === next.isDisabled &&
					prev.valueNow === next.valueNow &&
					prev.valueMin === next.valueMin &&
					prev.valueMax === next.valueMax &&
					prev.controlsId === next.controlsId
						? prev
						: next
				)
			}

			const eng = getEngine()
			if (eng) el.__syncFromGroup(eng.getHandleAria(el))
		}, [])

		useEffect(() => {
			const el = host.current as HTMLElement
			el.toggleAttribute('data-vertical', aria.isVertical)
			el.toggleAttribute('data-disabled', effectiveDisabled)
		}, [aria.isVertical, effectiveDisabled])

		const setDraggingState = (dragging: boolean) => {
			const el = host.current as HTMLElement
			el.toggleAttribute('data-dragging', dragging)
			const states = internalsRef.current?.states
			if (states) {
				if (dragging) states.add('dragging')
				else states.delete('dragging')
			}
		}

		const onPointerDown = (e: PointerEvent) => {
			if (e.button !== 0 && e.pointerType === 'mouse') return
			const eng = getEngine()
			if (effectiveDisabled || !eng) return
			const idx = eng.panelIndexOfHandle(host.current)
			if (idx < 0) return

			e.preventDefault()
			dragRef.active = true
			dragRef.handleIndex = idx
			dragRef.origin = eng.isVertical() ? e.clientY : e.clientX
			;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
			eng.startDrag(idx)
			setDraggingState(true)
			props.dragging({ isDragging: true })
		}

		const onPointerMove = (e: PointerEvent) => {
			if (!dragRef.active) return
			const eng = getEngine()
			if (!eng) return
			const pos = eng.isVertical() ? e.clientY : e.clientX
			eng.dragTo(dragRef.handleIndex, pos - dragRef.origin)
		}

		const endPointerDrag = () => {
			if (!dragRef.active) return
			dragRef.active = false
			const eng = getEngine()
			eng?.endDrag(dragRef.handleIndex)
			setDraggingState(false)
			props.dragging({ isDragging: false })
		}

		const onDoubleClick = () => {
			const eng = getEngine()
			if (effectiveDisabled || !eng) return
			const idx = eng.panelIndexOfHandle(host.current)
			if (idx >= 0) eng.handleDoubleClick(idx)
		}

		const onKeyDown = (e: KeyboardEvent) => {
			const eng = getEngine()
			if (effectiveDisabled || !eng) return
			const idx = eng.panelIndexOfHandle(host.current)
			if (idx < 0) return

			const vertical = eng.isVertical()
			const rtl = eng.isRtl()
			const forwardKey = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight'
			const backKey = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft'
			const step = e.shiftKey ? 1 : eng.keyboardStep()

			if (e.key === forwardKey) {
				e.preventDefault()
				eng.stepResize(idx, step)
			} else if (e.key === backKey) {
				e.preventDefault()
				eng.stepResize(idx, -step)
			} else if (e.key === 'Home') {
				e.preventDefault()
				eng.collapseToMin(idx)
			} else if (e.key === 'End') {
				e.preventDefault()
				eng.expandToMax(idx)
			} else if (e.key === 'Enter') {
				e.preventDefault()
				eng.handleDoubleClick(idx)
			}
		}

		const accessibleName = (host.current as HTMLElement).getAttribute('aria-label') || t('resizePanels')

		return (
			<host
				shadowDom
				role="separator"
				tabindex={effectiveDisabled ? '-1' : '0'}
				aria-orientation={aria.isVertical ? 'horizontal' : 'vertical'}
				aria-valuenow={String(aria.valueNow)}
				aria-valuemin={String(aria.valueMin)}
				aria-valuemax={String(aria.valueMax)}
				aria-controls={aria.controlsId}
				aria-disabled={effectiveDisabled ? 'true' : undefined}
				aria-label={accessibleName}
				onpointerdown={onPointerDown}
				onpointermove={onPointerMove}
				onpointerup={endPointerDrag}
				onpointercancel={endPointerDrag}
				ondblclick={onDoubleClick}
				onkeydown={onKeyDown}
			>
				<div class="base" part="base">
					<slot>
						<div class="grip" part="grip" />
					</slot>
				</div>
			</host>
		)
	},
	{
		props: {
			grip: { type: oneOf('line', 'pill', 'none'), reflect: true, value: () => 'line' as 'line' | 'pill' | 'none' },
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			dragging: event<{ isDragging: boolean }>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-panel-handle', ZPanelHandle)
