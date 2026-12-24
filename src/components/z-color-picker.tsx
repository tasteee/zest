import { c, css, event, useEffect, useHost, useProp, useRef } from 'atomico'
import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink, type ControlSizeT } from '../shared/field-link'
import { resolveControlDisabled, resolveControlSize, useGroupContext } from '../shared/group-context'
import { interactionStyles } from '../shared/interaction-styles'
import { useLocale } from '../shared/locale'
import { listOf, oneOf } from '../shared/prop-types'
import { overlayPositionProps } from '../shared/overlay'
import { warnDeprecated } from '../shared/deprecate'
import { resolveAllowedFormats, resolveColor, type ColorDetailT, type ColorFormatT } from '../shared/color'
import './z-popover'
import './z-color-panel'
import './z-color-swatch'

// z-color-picker: a trigger that floats a z-color-panel.
//
// The trigger is a swatch button by default. Any focusable
// element in [slot="trigger"] replaces it:
//
//   <z-color-picker value="#BF40BF">
//     <z-button slot="trigger">Accent</z-button>
//   </z-color-picker>
//
// The current color is published on the host as
// --z-color-value, so a custom trigger can paint itself with
// background: var(--z-color-value) and no script.
//
// The picker owns the form value and the open state; the
// panel owns editing. Panel events are caught here and sent
// again from the picker, so listeners see one element.
const styles = css`
	:host {
		display: inline-flex;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	z-popover {
		--z-overlay-padding: var(--space-3);
		--z-overlay-max-width: none;
	}

	.color-picker-trigger {
		display: inline-flex;
		align-items: center;
		height: var(--control-height-md);
		max-width: 100%;
		padding-inline: var(--space-2-5) var(--space-3-5);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--z-color-picker-radius, var(--radius-md));
		background: var(--z-color-picker-bg, var(--control-surface));
		cursor: pointer;
		transition: border-color var(--motion-fast) var(--ease-enter);
	}

	.color-picker-trigger z-color-swatch {
		--z-color-swatch-size: var(--z-color-picker-swatch-size, 1.25rem);
	}

	.color-picker-trigger.is-xs {
		height: var(--control-height-xs);
		padding-inline: var(--space-1-5) var(--space-2);
		border-radius: var(--z-color-picker-radius, var(--radius-sm));
		font-size: var(--font-size-xs);
	}

	.color-picker-trigger.is-xs z-color-swatch {
		--z-color-swatch-size: var(--z-color-picker-swatch-size, 0.875rem);
	}

	.color-picker-trigger.is-sm {
		height: var(--control-height-sm);
		padding-inline: var(--space-2) var(--space-3);
		font-size: var(--font-size-sm);
	}

	.color-picker-trigger.is-sm z-color-swatch {
		--z-color-swatch-size: var(--z-color-picker-swatch-size, 1rem);
	}

	.color-picker-trigger.is-lg {
		height: var(--control-height-lg);
		padding-inline: var(--space-3) var(--space-4);
		font-size: var(--font-size-md);
	}

	.color-picker-trigger.is-lg z-color-swatch {
		--z-color-swatch-size: var(--z-color-picker-swatch-size, 1.5rem);
	}

	.color-picker-trigger:hover {
		border-color: var(--border-strong);
	}

	.color-picker-trigger.isOpen {
		border-color: var(--tone);
	}

	.color-picker-trigger:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.color-picker-trigger:disabled {
		opacity: var(--control-disabled-opacity);
		cursor: not-allowed;
	}

	/* The value text is monospace, so a fixed width in characters
	   keeps the trigger still while the color moves. The widths are
	   the longest string each format can print, with alpha. */
	.color-picker-trigger z-color-swatch::part(value) {
		width: 28ch;
	}
	.color-picker-trigger[data-format='hex'] z-color-swatch::part(value) {
		width: 9ch;
	}
	.color-picker-trigger[data-format='rgb'] z-color-swatch::part(value),
	.color-picker-trigger[data-format='hsl'] z-color-swatch::part(value),
	.color-picker-trigger[data-format='hsb'] z-color-swatch::part(value),
	.color-picker-trigger[data-format='hwb'] z-color-swatch::part(value) {
		width: 24ch;
	}

	.color-picker-panel {
		width: var(--z-color-picker-panel-width, 16rem);
	}
`

export const ZColorPicker = c(
	(props) => {
		const translate = useLocale()
		const host = useHost()
		const [value, setValue] = useProp<string>('value')
		const [format, setFormat] = useProp<ColorFormatT>('format')
		const [isOpen, setIsOpen] = useProp<boolean>('isOpen')
		const defaultValue = useRef(value)
		const triggerRef = useRef<HTMLButtonElement>()

		const allowedFormats = resolveAllowedFormats(props.formats)
		const resolved = resolveColor(value, format, allowedFormats)
		const displayValue = resolved.text

		const inherited = useGroupContext()
		const effectiveSize = resolveControlSize(props.size as ControlSizeT | undefined, inherited)
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage } = useFormControl({
			value: displayValue,
			isDisabled: resolveControlDisabled(props.isDisabled, inherited),
			control: triggerRef,
			onReset: () => setValue(defaultValue.current),
			onRestore: (state) => {
				const isRestorable = typeof state === 'string' && state !== ''
				if (isRestorable) setValue(state as string)
			}
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isDisabled,
			isInvalid,
			isUserInvalid,
			validationMessage
		})

		// `presets` was the name before swatches became opt-in.
		const hasLegacyPresets = Array.isArray(props.presets)
		if (hasLegacyPresets) warnDeprecated('z-color-picker presets', 'swatches')
		const swatches = hasLegacyPresets ? props.presets : props.swatches

		useEffect(() => {
			host.current.style.setProperty('--z-color-value', displayValue)
		}, [displayValue])

		// Panel events stop here and leave again from the picker.
		const handlePanelInput = (panelEvent: CustomEvent<ColorDetailT>) => {
			const isPanelEvent = panelEvent instanceof CustomEvent
			if (!isPanelEvent) return
			panelEvent.stopPropagation()
			setValue(panelEvent.detail.value)
			props.input(panelEvent.detail)
		}

		const handlePanelChange = (panelEvent: CustomEvent<ColorDetailT>) => {
			panelEvent.stopPropagation()
			setValue(panelEvent.detail.value)
			props.change(panelEvent.detail)
		}

		const handlePanelFormatChange = (panelEvent: CustomEvent<{ value: string; format: ColorFormatT }>) => {
			panelEvent.stopPropagation()
			setFormat(panelEvent.detail.format)
			setValue(panelEvent.detail.value)
			props.formatchange(panelEvent.detail)
		}

		// A native ClipboardEvent from the value field is also
		// called "copy"; only the panel's own event is relayed.
		const handlePanelCopy = (panelEvent: CustomEvent<{ value: string }>) => {
			const isPanelEvent = panelEvent instanceof CustomEvent
			if (!isPanelEvent) return
			panelEvent.stopPropagation()
			props.copy(panelEvent.detail)
		}

		const handlePopoverToggle = (popoverEvent: CustomEvent<{ open: boolean }>) => {
			popoverEvent.stopPropagation()
			setIsOpen(popoverEvent.detail.open)
			props.toggle(popoverEvent.detail)
		}

		// The value is the trigger's only text, so a bare
		// aria-label would hide it. Name what is colored, then
		// say what it is now.
		const triggerLabel = accessibleName ? `${accessibleName}, ${displayValue}` : undefined
		const triggerClass = ['color-picker-trigger', effectiveSize !== 'md' ? `is-${effectiveSize}` : '', isOpen ? 'isOpen' : ''].filter(Boolean).join(' ')
		const placement = props.placement || 'bottom-start'

		return (
			<host shadowDom={{ delegatesFocus: true }}>
				<z-popover
					part="base"
					placement={placement}
					offset={props.offset ?? 6}
					aria-label={translate('chooseColor')}
					isOpen={Boolean(isOpen)}
					isDisabled={isDisabled}
					tone={props.tone}
					ontoggle={handlePopoverToggle}
				>
					<slot name="trigger" slot="trigger">
						<button
							ref={triggerRef}
							type="button"
							class={triggerClass}
							part="trigger"
							data-format={resolved.format}
							disabled={isDisabled}
							aria-label={triggerLabel}
							aria-describedby={describedBy(descriptionText, errorText)}
							aria-invalid={isUserInvalid ? 'true' : undefined}
						>
							<z-color-swatch value={displayValue}></z-color-swatch>
						</button>
					</slot>
					<z-color-panel
						class="color-picker-panel"
						part="panel"
						value={displayValue}
						format={resolved.format}
						formats={props.formats}
						swatches={swatches}
						tone={props.tone}
						hasAlpha={props.hasAlpha}
						hasEyedropper={props.hasEyedropper}
						isChannelsHidden={props.isChannelsHidden}
						isCopyHidden={props.isCopyHidden}
						isDisabled={isDisabled}
						oninput={handlePanelInput}
						onchange={handlePanelChange}
						onformatchange={handlePanelFormatChange}
						oncopy={handlePanelCopy}
					></z-color-panel>
				</z-popover>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		props: {
			...overlayPositionProps,
			...customValidityProp,
			value: { type: String, reflect: true },
			format: { type: oneOf('hex', 'rgb', 'hsl', 'hsb', 'hwb', 'oklch', 'oklab', 'lch', 'lab', 'p3'), reflect: true },
			formats: { type: listOf<ColorFormatT>() },
			swatches: { type: listOf<string>() },
			presets: { type: listOf<string>() },
			name: { type: String, reflect: true },
			hasAlpha: { type: Boolean, reflect: true },
			hasEyedropper: { type: Boolean, reflect: true },
			isChannelsHidden: { type: Boolean, reflect: true },
			isCopyHidden: { type: Boolean, reflect: true },
			isOpen: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			input: event<ColorDetailT>({ bubbles: true, composed: true }),
			change: event<ColorDetailT>({ bubbles: true, composed: true }),
			formatchange: event<{ value: string; format: ColorFormatT }>({ bubbles: true, composed: true }),
			copy: event<{ value: string }>({ bubbles: true, composed: true }),
			toggle: event<{ open: boolean }>({ bubbles: true, composed: true })
		},
		styles: [styles, interactionStyles, srOnlyStyles],
		form: true
	}
)

enableFieldLink(ZColorPicker)
defineFormElement('z-color-picker', ZColorPicker)
