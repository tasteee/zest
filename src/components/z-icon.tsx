import { defineElement } from '../shared/define-element'
import { oneOf } from '../shared/prop-types'
import { resolveIconSvg, subscribeIconRegistry } from '../shared/icon-registry'
import { hasSlottedContent } from '../shared/slot'
import { c, css, useEffect, useHost, useRef, useState } from 'atomico'

/*
 * z-icon, a zero-bundle SVG icon element backed by `registerIconLibrary()`.
 * Renders icons resolved from a registered library (`name` + optional `library`),
 * a direct `src` URL/inline SVG, or a slotted <svg>. Inherits currentColor and
 * Zest's unified `--icon-stroke-width` and size scale.
 */
const styles = css`
	:host {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--z-icon-size, 1rem);
		height: var(--z-icon-size, 1rem);
		color: var(--z-icon-color, currentColor);
		line-height: var(--line-height-none);
		vertical-align: middle;
	}

	:host([is-hidden]) {
		display: none;
	}

	:host([size='xs']) {
		--z-icon-size: 0.75rem;
	}

	:host([size='sm']) {
		--z-icon-size: 0.875rem;
	}

	:host([size='md']) {
		--z-icon-size: 1rem;
	}

	:host([size='lg']) {
		--z-icon-size: 1.25rem;
	}

	:host([size='xl']) {
		--z-icon-size: 1.5rem;
	}

	:host([tone='primary']) {
		color: var(--z-icon-color, var(--accent-primary));
	}

	:host([tone='secondary']) {
		color: var(--z-icon-color, var(--accent-secondary));
	}

	:host([tone='tertiary']) {
		color: var(--z-icon-color, var(--accent-tertiary));
	}

	:host([tone='success']) {
		color: var(--z-icon-color, var(--status-success));
	}

	:host([tone='warning']) {
		color: var(--z-icon-color, var(--status-warning));
	}

	:host([tone='danger']) {
		color: var(--z-icon-color, var(--status-danger));
	}

	:host([tone='neutral']) {
		color: var(--z-icon-color, var(--text-secondary));
	}

	.base {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
	}

	.base svg,
	.base ::slotted(svg) {
		display: block;
		width: 100%;
		height: 100%;
		stroke-width: var(--z-icon-stroke-width, var(--icon-stroke-width, 2));
	}

	.base svg:not([fill]):not([stroke]),
	.base ::slotted(svg:not([fill]):not([stroke])) {
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
`

export const ZIcon = c(
	(props) => {
		const host = useHost()
		const slotRef = useRef<HTMLSlotElement>()
		const containerRef = useRef<HTMLSpanElement>()
		const mountedSvgRef = useRef<SVGElement | null>(null)
		const [hasSlotted, setHasSlotted] = useState(false)
		const [registryVersion, setRegistryVersion] = useState(0)

		useEffect(() => subscribeIconRegistry(() => setRegistryVersion((v) => v + 1)), [])

		const syncSlot = () => setHasSlotted(hasSlottedContent(slotRef.current))
		useEffect(syncSlot, [])

		useEffect(() => {
			const container = containerRef.current
			if (!container) return
			const clearMounted = () => {
				if (mountedSvgRef.current) {
					mountedSvgRef.current.remove()
					mountedSvgRef.current = null
				}
			}
			if (hasSlotted) {
				clearMounted()
				return
			}
			let cancelled = false
			resolveIconSvg({
				name: props.name,
				library: props.library,
				src: props.src
			}).then((svg) => {
				if (cancelled || !containerRef.current) return
				clearMounted()
				if (svg) {
					svg.setAttribute('aria-hidden', 'true')
					svg.setAttribute('focusable', 'false')
					containerRef.current.appendChild(svg)
					mountedSvgRef.current = svg
				}
			})
			return () => {
				cancelled = true
			}
		}, [props.name, props.library, props.src, hasSlotted, registryVersion])

		const isNamed =
			Boolean(host.current.getAttribute('aria-label')) ||
			Boolean(host.current.getAttribute('aria-labelledby'))

		return (
			<host
				shadowDom
				role={isNamed ? 'img' : null}
				aria-hidden={isNamed ? null : 'true'}
			>
				<span part="base icon" class="base">
					<slot ref={slotRef} onslotchange={syncSlot} />
					<span ref={containerRef} style={hasSlotted ? 'display:none' : 'display:contents'} />
				</span>
			</host>
		)
	},
	{
		props: {
			name: { type: String, reflect: true },
			library: { type: String, reflect: true },
			src: { type: String, reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg', 'xl'), reflect: true },
			tone: { type: oneOf('neutral', 'primary', 'secondary', 'tertiary', 'success', 'warning', 'danger'), reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-icon', ZIcon)
