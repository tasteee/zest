import { interactionStyles } from '../shared/interaction-styles'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import type { ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { c, css, event, useEffect, useProp, useRef, useState } from 'atomico'
import { themedScrollbarStyles } from '../shared/scrollbar-styles'
import { oneOf } from '../shared/prop-types'

/*
 * z-textarea, multi-line text field. Same hairline-to-accent focus treatment
 * as z-input. Supports auto-grow (is-auto-resize) so the field tracks content
 * height without a scrollbar.
 */
const styles = css`
	.field:focus-within { outline: 1px solid var(--border-focus); outline-offset: var(--focus-ring-offset, -1px); }

	:host {
		display: block;
		width: 100%;
		min-width: 0;
	}

	:host([is-hidden]) {
		display: none;
	}

	.field {
		display: block;
		width: 100%;
		box-sizing: border-box;
		background: var(--z-textarea-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-textarea-border-color, var(--border-default));
		border-radius: var(--z-textarea-radius, var(--radius-md));
		color: var(--text-primary);
		font-family: inherit;
		line-height: var(--line-height-normal);
		transition: border-color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter);
		--tone: var(--accent-primary);
	}

	/* sizes — same scale as z-input */
	.field.is-sm {
		padding: var(--z-textarea-padding, var(--space-2) var(--space-3));
		font-size: var(--font-size-sm);
	}
	.field.is-md {
		padding: var(--z-textarea-padding, var(--space-3) var(--space-3-5));
		font-size: var(--font-size-sm);
	}
	.field.is-lg {
		padding: var(--z-textarea-padding, var(--space-3-5) var(--space-4));
		font-size: var(--font-size-md);
	}

	:host([tone='secondary']) .field {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) .field {
		--tone: var(--accent-tertiary);
	}

	textarea {
		display: block;
		width: 100%;
		box-sizing: border-box;
		resize: vertical;
		appearance: none;
		background: transparent;
		border: none;
		outline: none;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		line-height: inherit;
		padding: 0;
		min-height: 1.6em;
	}

	textarea.is-auto-resize {
		resize: none;
		overflow: hidden;
	}

	textarea::placeholder {
		color: var(--text-secondary);
		user-select: none;
		-webkit-user-select: none;
	}

	.field.is-filled {
		background: var(--z-textarea-bg, var(--surface-subtle));
		border-color: var(--z-textarea-border-color, transparent);
	}

	.field.is-subtle {
		background: var(--z-textarea-bg, color-mix(in oklch, var(--text-primary) 5%, transparent));
		border-color: var(--z-textarea-border-color, color-mix(in oklch, var(--border-default) 60%, transparent));
	}

	.field.is-ghost {
		border-color: transparent;
		background: transparent;
	}

	.field:hover {
		border-color: color-mix(in oklch, var(--text-primary) 30%, transparent);
	}

	.field.is-filled:hover {
		background: var(--surface-strong);
		border-color: transparent;
	}

	.field.is-subtle:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		border-color: var(--border-default);
	}

	.field.is-focused {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 5%, transparent);
	}

	.field.is-filled.is-focused {
		border-color: var(--tone);
		background: var(--surface-default);
	}

	.field.is-ghost:hover {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 10%, transparent);
	}

	.field.is-ghost.is-focused,
	.field.is-ghost:active {
		border-color: transparent;
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-invalid:not(.is-ghost) {
		border-color: var(--status-danger);
		--tone: var(--status-danger);
	}

	.field.is-ghost.is-invalid {
		--tone: var(--status-danger);
		background: color-mix(in oklch, var(--tone) 18%, transparent);
	}

	.field.is-disabled {
		opacity: var(--control-disabled-opacity);
		pointer-events: none;
	}
`

const autoGrow = (el: HTMLTextAreaElement) => {
	el.style.height = 'auto'
	el.style.height = `${el.scrollHeight}px`
}

const resolveSizeClass = (size: ControlSizeT): string => {
	if (size === 'sm' || size === 'xs') return 'is-sm'
	if (size === 'lg') return 'is-lg'
	return 'is-md'
}

export const ZTextarea = c(
	(props) => {
		const textareaRef = useRef<HTMLTextAreaElement>()
		const [value, setValue] = useProp<string>('value')
		const defaultValue = useRef(value ?? '')
		const committedValue = useRef(value ?? '')
		const [isFocused, setIsFocused] = useState(false)
		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		const { internals, isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: value ?? '',
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			isReadOnly: props.isReadOnly,
			control: textareaRef,
			onReset: () => setValue(defaultValue.current),
			onRestore: (state) => { if (typeof state === 'string') setValue(state) }
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			isReadOnly: props.isReadOnly,
			size: effectiveSize,
			isInvalid,
			isUserInvalid,
			validationMessage
		})

		useEffect(() => {
			const states = internals?.states
			if (!states) return
			if (isFocused) states.add('focused')
			else states.delete('focused')
		}, [internals, isFocused])

		useEffect(() => {
			const textarea = textareaRef.current
			if (!textarea) return
			if (props.isAutoResize) autoGrow(textarea)
			else textarea.style.removeProperty('height')
		}, [value, props.isAutoResize, props.rows, effectiveSize])
		useEffect(() => {
			const textarea = textareaRef.current
			if (!textarea || !props.isAutoResize || typeof ResizeObserver === 'undefined') return
			let previousWidth = -1
			const observer = new ResizeObserver(([entry]) => {
				if (!entry || entry.contentRect.width === previousWidth) return
				previousWidth = entry.contentRect.width
				autoGrow(textarea)
			})
			observer.observe(textarea)
			return () => observer.disconnect()
		}, [props.isAutoResize])

		const fieldClass = ['field', resolveSizeClass(effectiveSize)]
			.concat(props.kind && props.kind !== 'outline' ? [`is-${props.kind}`] : [])
			.concat(isFocused ? ['is-focused'] : [])
			.concat(isUserInvalid ? ['is-invalid'] : [])
			.concat(isDisabled ? ['is-disabled'] : [])
			.join(' ')

		const textareaClass = props.isAutoResize ? 'is-auto-resize' : ''

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<div part="base" class={fieldClass}>
					<textarea
						ref={textareaRef}
						part="control"
						class={textareaClass}
						value={value ?? ''}
						placeholder={props.placeholder}
						rows={props.rows || 3}
						disabled={isDisabled}
						readonly={props.isReadOnly ? true : undefined}
						required={props.isRequired}
						aria-label={accessibleName}
						aria-describedby={describedBy(descriptionText, errorText)}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						onfocus={() => { committedValue.current = value ?? ''; setIsFocused(true) }}
						onblur={(e: Event) => {
							setIsFocused(false)
							// Read the control, not the render closure: a keystroke and a blur
							// in the same task would otherwise compare against a stale value.
							const next = (e.target as HTMLInputElement).value
							if (next !== committedValue.current) { committedValue.current = next; props.change({ value: next }) }
						}}
						onchange={(e: Event) => e.stopPropagation()}
						oninput={(e: any) => {
							e.stopPropagation()
							const next = e.target.value
							setValue(next)
							if (props.isAutoResize) autoGrow(e.target)
							props.input({ value: next })
						}}
					/>
				</div>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...customValidityProp,
			value: { type: String, reflect: true },
			placeholder: String,
			name: { type: String, reflect: true },
			rows: Number,
			kind: { type: oneOf('outline', 'filled', 'subtle', 'ghost'), reflect: true },
			size: { type: oneOf('sm', 'md', 'lg'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadOnly: { type: Boolean, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isAutoResize: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			input: event<{ value: string }>({ bubbles: true, composed: true }),
			change: event<{ value: string }>({ bubbles: true, composed: true })
		},
		styles: [themedScrollbarStyles, styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZTextarea)
defineFormElement('z-textarea', ZTextarea)
