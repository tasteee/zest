import { defineElement } from '../shared/define-element'
import { c, css, event, useEffect, useHost, useRef } from 'atomico'
import { PANEL_GROUP_ENGINE, type PanelGroupEngineT } from './z-resizable-panels'

/*
 * z-panel — a single pane inside `z-resizable-panels`.
 *
 * Sizing constraints (`default-size`, `min-size`, `max-size`, `collapsed-size`,
 * `collapse-threshold`) accept `%` or `px`. Collapsible panes (`is-collapsible`)
 * snap cleanly on drag or via imperative `collapse()` / `expand()` / `toggle()`.
 *
 * Group-owned collapsed state is reflected as read-only `data-collapsed` /
 * `is-collapsed` and `:state(collapsed)` via ElementInternals (Rule 20).
 */

const styles = css`
	:host {
		display: block;
		position: relative;
		min-width: 0;
		min-height: 0;
		overflow: hidden;
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		width: 100%;
		height: 100%;
		min-width: 0;
		min-height: 0;
		box-sizing: border-box;
	}
`

export const ZPanel = c(
	(props) => {
		const host = useHost()
		const internalsRef = useRef<ElementInternals | null>(null)

		useEffect(() => {
			const el = host.current as any
			if (!internalsRef.current && typeof el.attachInternals === 'function') {
				try {
					internalsRef.current = el.attachInternals()
				} catch {
					// Already attached or unsupported.
				}
			}

			const getEngine = (): PanelGroupEngineT | undefined => el.parentElement?.[PANEL_GROUP_ENGINE]
			const getIndex = () => getEngine()?.panelIndex(el) ?? -1

			el.__syncCollapsed = (collapsed: boolean) => {
				el.toggleAttribute('is-collapsed', collapsed)
				el.toggleAttribute('data-collapsed', collapsed)
				const states = internalsRef.current?.states
				if (states) {
					if (collapsed) states.add('collapsed')
					else states.delete('collapsed')
				}
			}

			el.__emitSizeChange = (size: number, pixelSize: number) => {
				props.sizechange({ size, pixelSize })
			}

			el.__emitCollapseChange = (isCollapsed: boolean) => {
				props.collapsechange({ isCollapsed })
			}

			// Public imperative API
			el.collapse = () => getEngine()?.collapsePanel(getIndex())
			el.expand = () => getEngine()?.expandPanel(getIndex())
			el.toggle = () => getEngine()?.togglePanel(getIndex())
			el.resize = (size: number | string) => getEngine()?.resizePanel(getIndex(), size)
			el.getSize = () => getEngine()?.getPanelSize(getIndex()) ?? 0
			el.getPixelSize = () => getEngine()?.getPanelPixelSize(getIndex()) ?? 0
			el.isCollapsed = () => getEngine()?.isPanelCollapsed(getIndex()) ?? false
		}, [])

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
			panelId: { type: String, reflect: true },
			defaultSize: { type: String, reflect: true },
			minSize: { type: String, reflect: true },
			maxSize: { type: String, reflect: true },
			isCollapsible: { type: Boolean, reflect: true },
			isDefaultCollapsed: { type: Boolean, reflect: true },
			collapsedSize: { type: String, reflect: true },
			collapseThreshold: { type: String, reflect: true },
			order: { type: Number, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			sizechange: event<{ size: number; pixelSize: number }>({ bubbles: true, composed: true }),
			collapsechange: event<{ isCollapsed: boolean }>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-panel', ZPanel)
