import { useEffect, useState } from 'atomico'

/*
 * Shared narrow-viewport / narrow-container responsiveness for app-shell
 * navigation elements (`z-chassis`, `z-sidebar`, `z-nav-menu`).
 *
 * Uses the exact same breakpoint vocabulary as `z-row`'s `stack-below`
 * (`small` = 40rem, `medium` = 48rem, `large` = 64rem, `extra-large` = 80rem).
 *
 *   - `'container'` mode (used by `z-chassis`) measures the host's own inline
 *     size via `ResizeObserver`, falling back to `matchMedia` when the host has
 *     no layout box yet (e.g. happy-dom or SSR hydration).
 *   - `'viewport'` mode (used by `z-sidebar` and `z-nav-menu`) observes the
 *     matching viewport media query (`max-width: calc(<rem> - 0.02px)`).
 */

export const RESPONSIVE_BREAKPOINT_REM: Record<string, string> = {
	small: '40rem',
	medium: '48rem',
	large: '64rem',
	'extra-large': '80rem'
}

export const RESPONSIVE_BREAKPOINT_PX: Record<string, number> = {
	small: 640,
	medium: 768,
	large: 1024,
	'extra-large': 1280
}

export const useCompactBreakpoint = (
	host: { current: HTMLElement | null | undefined },
	breakpoint: string | undefined,
	mode: 'container' | 'viewport' = 'viewport'
): boolean => {
	const [isCompact, setIsCompact] = useState(false)

	useEffect(() => {
		const rem = breakpoint ? RESPONSIVE_BREAKPOINT_REM[breakpoint] : undefined
		const thresholdPx = breakpoint ? RESPONSIVE_BREAKPOINT_PX[breakpoint] : undefined
		if (!rem || !thresholdPx) {
			setIsCompact(false)
			return
		}

		const query = `(max-width: calc(${rem} - 0.02px))`
		const mql = typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(query) : null

		if (mode === 'container' && typeof ResizeObserver !== 'undefined' && host.current) {
			const el = host.current
			const evaluate = (inlineWidth?: number) => {
				const width = inlineWidth ?? el.getBoundingClientRect().width
				if (width > 0) {
					setIsCompact(width < thresholdPx)
				} else if (mql) {
					setIsCompact(mql.matches)
				}
			}
			evaluate()
			const observer = new ResizeObserver((entries) => {
				const entry = entries[0]
				const inlineSize = entry?.borderBoxSize?.[0]?.inlineSize ?? entry?.contentRect?.width
				evaluate(inlineSize)
			})
			observer.observe(el)
			const onMedia = () => evaluate()
			mql?.addEventListener?.('change', onMedia)
			return () => {
				observer.disconnect()
				mql?.removeEventListener?.('change', onMedia)
			}
		}

		if (mql) {
			setIsCompact(mql.matches)
			const onChange = (event: MediaQueryListEvent) => setIsCompact(event.matches)
			mql.addEventListener?.('change', onChange)
			return () => mql.removeEventListener?.('change', onChange)
		}

		setIsCompact(false)
	}, [breakpoint, mode])

	return isCompact
}
