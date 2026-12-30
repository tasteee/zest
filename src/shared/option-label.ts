import { useEffect, useHost, useRef, useState } from 'atomico'
import { hasSlottedContent } from './slot'

/*
 * The visible label of an intrinsic-label control (Rule 2): z-checkbox,
 * z-radio, z-switch. The `label` prop is the default slot's fallback content.
 *
 * A control named by z-field or aria-label has no text of its own, and must
 * then take no space for one (Rule 27: empty means invisible).
 */
export const useOptionLabel = (label?: string) => {
	const host = useHost()
	const slotRef = useRef<HTMLSlotElement>()
	const [hasSlotted, setHasSlotted] = useState(() =>
		[...(host.current?.childNodes ?? [])].some((node) => Boolean(node.textContent?.trim()) || node.nodeType === 1)
	)
	const syncSlot = () => setHasSlotted(hasSlottedContent(slotRef.current))

	useEffect(syncSlot, [label])

	return { slotRef, syncSlot, hasLabel: Boolean(label?.trim()) || hasSlotted }
}
