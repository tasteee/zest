import { useEffect, useHost, useInsertionEffect, useRef, useState } from 'atomico'
import type { ControlSizeT } from './field-link'

/*
 * Inherited state channel (Rule 20).
 *
 * A parent group never writes into a child's public props. Instead, the group
 * publishes its defaults through a DOM-tree channel and children combine the
 * inherited state with their own props using fixed precedence:
 *
 *   - Restrictive state combines:
 *       effectiveDisabled = own.isDisabled || inherited.isDisabled || isFormDisabled
 *   - Presentation defaults yield:
 *       effectiveSize = own.size ?? inherited.size ?? 'md'
 *   - Group-owned state is read-only on the child (groups can build their own
 *     typed channels with `createInheritedChannel`).
 *
 * Why a dedicated Symbol-keyed DOM channel instead of Atomico's `useProvider`:
 * Atomico's `useProvider` writes directly to `host.value`, which collides with
 * any form/group element that owns a `value` prop (`z-radio-group`,
 * `z-checkbox-group`, `z-chip-group`, `z-accordion`), and it does not
 * reconnect descendants when a provider upgrades late or unmounts.
 */

type SubscriberT<T> = {
	onChange: (value: T) => void
	onDisconnect: () => void
}

type ProviderRecordT<T> = {
	value: T
	subscribers: Set<SubscriberT<T>>
}

type ContextRequestDetailT<T> = {
	channelId: symbol
	subscribe: (provider: ProviderRecordT<T>) => void
}

type ConsumerEntryT = {
	element: HTMLElement
	reconnect: () => void
}

export type InheritedChannelT<T extends Record<string, unknown>> = {
	readonly id: symbol
	readonly defaultValue: T
	useConsumer: () => T
	useProvider: (value: T) => void
}

const REQUEST_EVENT = 'z-inherited-channel-request'

const shallowEqual = <T extends Record<string, unknown>>(a: T, b: T): boolean => {
	if (Object.is(a, b)) return true
	const keysA = Object.keys(a)
	const keysB = Object.keys(b)
	if (keysA.length !== keysB.length) return false
	for (const key of keysA) {
		if (!Object.is(a[key], b[key])) return false
	}
	return true
}

const flatContains = (ancestor: Node, node: Node | null): boolean => {
	let current: Node | null = node
	while (current) {
		if (current === ancestor) return true
		const assigned = (current as Element).assignedSlot
		if (assigned) { current = assigned; continue }
		const parent: Node | null = current.parentNode
		current = parent instanceof ShadowRoot ? parent.host : parent
	}
	return false
}

/**
 * Creates a Shadow-DOM-crossing, Symbol-keyed inherited-state channel.
 * Nested providers on the same channel safely consume their ancestor provider
 * while publishing a composed value to their own descendants.
 */
export const createInheritedChannel = <T extends Record<string, unknown>>(
	name: string,
	defaultValue: T
): InheritedChannelT<T> => {
	const id = Symbol.for(`zest/channel/${name}`)
	const consumers = new Set<ConsumerEntryT>()

	const reconnectDescendants = (providerHost: HTMLElement) => {
		for (const entry of consumers) {
			if (entry.element !== providerHost && flatContains(providerHost, entry.element)) {
				entry.reconnect()
			}
		}
	}

	const useProvider = (value: T): void => {
		const host = useHost() as unknown as { current: HTMLElement }
		const recordRef = useRef<ProviderRecordT<T>>()
		if (!recordRef.current) {
			recordRef.current = { value, subscribers: new Set() }
		}

		useInsertionEffect(() => {
			const record = recordRef.current!
			if (shallowEqual(record.value, value)) return
			record.value = value
			for (const subscriber of [...record.subscribers]) {
				subscriber.onChange(value)
			}
		}, [value])

		useInsertionEffect(() => {
			const element = host.current
			const record = recordRef.current!
			record.value = value

			const onRequest = (event: Event) => {
				const customEvent = event as CustomEvent<ContextRequestDetailT<T>>
				if (customEvent.detail?.channelId !== id) return
				// Skip self so a nested provider's consumer hook resolves its parent provider.
				if (event.composedPath()[0] === element) return
				event.stopPropagation()
				customEvent.detail.subscribe(record)
			}

			element.addEventListener(REQUEST_EVENT, onRequest)
			reconnectDescendants(element)

			return () => {
				element.removeEventListener(REQUEST_EVENT, onRequest)
				const active = [...record.subscribers]
				record.subscribers.clear()
				for (const subscriber of active) subscriber.onDisconnect()
			}
		}, [])
	}

	const useConsumer = (): T => {
		const host = useHost() as unknown as { current: HTMLElement }
		const providerRef = useRef<ProviderRecordT<T> | null>(null)
		const subscriberRef = useRef<SubscriberT<T> | null>(null)

		const findProvider = (element: HTMLElement): ProviderRecordT<T> | null => {
			let found: ProviderRecordT<T> | null = null
			element.dispatchEvent(new CustomEvent<ContextRequestDetailT<T>>(REQUEST_EVENT, {
				bubbles: true,
				composed: true,
				detail: {
					channelId: id,
					subscribe: (provider) => { found = provider }
				}
			}))
			return found
		}

		const [state, setState] = useState<{ value: T }>(() => {
			const initial = findProvider(host.current)
			return { value: initial ? initial.value : defaultValue }
		})

		const applyValue = (next: T) => {
			setState((prev) => (shallowEqual(prev.value, next) ? prev : { value: next }))
		}

		const detach = () => {
			if (providerRef.current && subscriberRef.current) {
				providerRef.current.subscribers.delete(subscriberRef.current)
			}
			providerRef.current = null
		}

		const connect = () => {
			const element = host.current
			const nextProvider = findProvider(element)
			if (nextProvider === providerRef.current) {
				applyValue(nextProvider ? nextProvider.value : defaultValue)
				return
			}
			detach()
			providerRef.current = nextProvider
			if (nextProvider && subscriberRef.current) {
				nextProvider.subscribers.add(subscriberRef.current)
				applyValue(nextProvider.value)
			} else {
				applyValue(defaultValue)
			}
		}

		useEffect(() => {
			const element = host.current
			const subscriber: SubscriberT<T> = {
				onChange: (next) => applyValue(next),
				onDisconnect: () => {
					providerRef.current = null
					connect()
				}
			}
			subscriberRef.current = subscriber
			const entry: ConsumerEntryT = { element, reconnect: connect }
			consumers.add(entry)
			connect()

			return () => {
				consumers.delete(entry)
				detach()
				subscriberRef.current = null
			}
		}, [])

		return state.value
	}

	return { id, defaultValue, useConsumer, useProvider }
}

export type GroupStateT = {
	isDisabled: boolean
	size?: ControlSizeT
	tone?: string
	kind?: string
}

export const DEFAULT_GROUP_STATE: GroupStateT = Object.freeze({
	isDisabled: false,
	size: undefined,
	tone: undefined,
	kind: undefined
})

export const combineGroupState = (parent: GroupStateT, own: Partial<GroupStateT>): GroupStateT => ({
	isDisabled: Boolean(parent.isDisabled || own.isDisabled),
	size: own.size ?? parent.size,
	tone: own.tone ?? parent.tone,
	kind: own.kind ?? parent.kind
})

export const GroupContext = createInheritedChannel<GroupStateT>('group-state', DEFAULT_GROUP_STATE)

/** Read inherited group defaults (`isDisabled`, `size`, `tone`, `kind`) inside a control. */
export const useGroupContext = (): GroupStateT => GroupContext.useConsumer()

/**
 * Publish group defaults to descendants, automatically combining with any
 * enclosing group according to Rule 20 (`isDisabled` ORs, presentation
 * defaults yield to the nearer group). Returns the effective combined state.
 */
export const useGroupProvider = (own: Partial<GroupStateT>): GroupStateT => {
	const parent = GroupContext.useConsumer()
	const combined = combineGroupState(parent, own)
	GroupContext.useProvider(combined)
	return combined
}

/** Rule 20 restrictive precedence: own OR inherited OR native form/fieldset disabled. */
export const resolveControlDisabled = (
	own: boolean | undefined,
	inherited: Pick<GroupStateT, 'isDisabled'>,
	isFormDisabled = false
): boolean => Boolean(own || inherited.isDisabled || isFormDisabled)

/** Rule 20 presentation precedence: own wins, then nearest group default, then fallback. */
export const resolveControlSize = (
	own: ControlSizeT | undefined,
	inherited: Pick<GroupStateT, 'size'>,
	fallback: ControlSizeT = 'md'
): ControlSizeT => own ?? inherited.size ?? fallback

/** Generic presentation-default precedence: own wins, then inherited, then fallback. */
export const resolveInheritedValue = <T>(
	own: T | undefined,
	inherited: T | undefined,
	fallback: T
): T => own ?? inherited ?? fallback
