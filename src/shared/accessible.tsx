import { css, useEffect, useHost } from 'atomico'

/*
 * Cross-shadow accessible naming and description helpers shared by Zest
 * controls and non-form elements.
 *
 * Accessible name for standalone elements (Rule 3, Rule 17):
 *   1. `aria-labelledby` on the host — resolved to the text of the elements
 *      it points at (an idref cannot cross the shadow boundary, so the text
 *      is what gets forwarded);
 *   2. `aria-label` on the host;
 *   3. a `<label for>` pointing at a form-associated host via `host.labels`.
 *
 * Form controls inside a `z-field` resolve their name and description through
 * `src/shared/field-link.ts` (`useFieldLink`) and render visually hidden nodes
 * inside their own shadow root for `aria-describedby` (Rule 11).
 */

export const DESCRIPTION_ID = 'z-description'
export const ERROR_ID = 'z-error'

export const srOnlyStyles = css`
	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}
`

export const resolveHostAriaName = (host: HTMLElement): string | undefined => {
	const labelledBy = host.getAttribute('aria-labelledby')
	if (labelledBy) {
		const root = host.getRootNode() as Document | ShadowRoot
		const text = labelledBy
			.split(/\s+/)
			.map((id) => root.getElementById(id)?.textContent?.trim())
			.filter(Boolean)
			.join(' ')
		if (text) return text
	}
	const ariaLabel = host.getAttribute('aria-label')?.trim()
	if (ariaLabel) return ariaLabel
	return undefined
}

export const resolveNativeLabels = (host: HTMLElement): string | undefined => {
	const labels = (host as HTMLElement & { labels?: NodeList }).labels
	if (!labels || !labels.length) return undefined
	const text = [...labels].map((node) => node.textContent?.trim()).filter(Boolean).join(' ')
	return text || undefined
}

export const resolveAccessibleName = (host: HTMLElement): string | undefined =>
	resolveHostAriaName(host) ?? resolveNativeLabels(host)

const NAME_ATTRIBUTES = ['aria-label', 'aria-labelledby']

/**
 * The accessible name for an element's inner control, kept current when the
 * host's aria-label / aria-labelledby change after mount.
 */
export const useAccessibleName = (): string | undefined => {
	const host = useHost() as unknown as { current: HTMLElement & { update?: () => Promise<void> } }
	useEffect(() => {
		const element = host.current
		if (typeof MutationObserver === 'undefined') return
		const observer = new MutationObserver(() => { void element.update?.() })
		observer.observe(element, { attributes: true, attributeFilter: NAME_ATTRIBUTES })
		return () => observer.disconnect()
	}, [])
	return resolveAccessibleName(host.current)
}

/** The `aria-describedby` value for a control with the given description/error text, or undefined. */
export const describedBy = (description?: string, error?: string): string | undefined => {
	const ids = [description ? DESCRIPTION_ID : '', error ? ERROR_ID : ''].filter(Boolean)
	return ids.length ? ids.join(' ') : undefined
}

/** The visually hidden nodes `describedBy` points at. Render inside the shadow root next to the control. */
export const renderDescriptions = (description?: string, error?: string) => (
	<>
		{description && <span id={DESCRIPTION_ID} class="sr-only">{description}</span>}
		{error && <span id={ERROR_ID} class="sr-only">{error}</span>}
	</>
)
