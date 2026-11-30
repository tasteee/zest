import { defineElement } from '../shared/define-element'
import { resolveControlDisabled, resolveInheritedValue, useGroupContext } from '../shared/group-context'
import { hasGroupValue, ToggleButtonGroupContext } from '../shared/group-channels'
import { c, event, useEffect, useHost, useRef } from 'atomico'
import { toggleVariantProps, resolveToggleButtonClass } from '../shared/toggle-schema'
import { toggleStyles } from '../shared/toggle-styles'

const PRESSED_STATE = Symbol.for('zest/toggle-group-item/pressed')

type ToggleGroupItemHostT = HTMLElement & {
	[PRESSED_STATE]?: boolean
	readonly isPressed: boolean
}

export const ZToggleButtonGroupItem = c(
	(props) => {
		const host = useHost() as unknown as { current: ToggleGroupItemHostT }
		const internalsRef = useRef<ElementInternals | null>(null)
		const inherited = useGroupContext()
		const toggleGroup = ToggleButtonGroupContext.useConsumer()

		const isDisabled = resolveControlDisabled(props.isDisabled, inherited)
		const itemValue = props.value ?? host.current.getAttribute('value') ?? ''
		const isPressed = Boolean(toggleGroup.inGroup && itemValue && hasGroupValue(toggleGroup.valuesKey, itemValue))
		host.current[PRESSED_STATE] = isPressed

		useEffect(() => {
			const element = host.current
			if (!internalsRef.current && typeof element.attachInternals === 'function') {
				try { internalsRef.current = element.attachInternals() } catch { /* already attached */ }
			}
			const states = internalsRef.current?.states
			if (!states) return
			if (isPressed) states.add('pressed')
			else states.delete('pressed')
		}, [isPressed])

		const buttonClass = resolveToggleButtonClass({
			tone: resolveInheritedValue(props.tone, inherited.tone, undefined),
			size: resolveInheritedValue(props.size, inherited.size, undefined),
			kind: resolveInheritedValue(props.kind, inherited.kind, undefined),
			isIcon: props.isIcon
		})

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<button
					type="button"
					class={buttonClass}
					part="base control"
					data-state={isPressed ? 'on' : 'off'}
					aria-pressed={isPressed ? 'true' : 'false'}
					disabled={isDisabled}
					onclick={() => {
						if (isDisabled) return
						props.press({ pressed: !isPressed, value: props.value })
					}}
				>
					<slot />
				</button>
			</host>
		)
	},
	{
		props: {
			...toggleVariantProps,
			isDisabled: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			value: String,
			press: event<{ pressed: boolean; value?: string }>({ bubbles: true, composed: true })
		},
		styles: toggleStyles
	}
)

Object.defineProperty(ZToggleButtonGroupItem.prototype, 'isPressed', {
	get(this: ToggleGroupItemHostT): boolean {
		return Boolean(this[PRESSED_STATE])
	},
	configurable: true
})

defineElement('z-toggle-button-group-item', ZToggleButtonGroupItem)
