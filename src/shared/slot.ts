/*
 * Shared helpers for detecting slotted content (Rule 26 / Rule 27).
 *
 * Empty slots must collapse to no box, no gap, and no padding, updating on
 * `slotchange` and ignoring whitespace-only text nodes.
 */

export const hasSlottedContent = (slot?: HTMLSlotElement | null): boolean => {
	if (!slot) return false
	return slot
		.assignedNodes({ flatten: true })
		.some((node) => node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()))
}

export const readSlottedText = (slot?: HTMLSlotElement | null): string | undefined => {
	if (!slot) return undefined
	const text = slot
		.assignedNodes({ flatten: true })
		.map((node) => node.textContent ?? '')
		.join(' ')
		.trim()
	return text || undefined
}
