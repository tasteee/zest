import { coerceSize, sizeProp } from './layout-schema'

/*
 * Single-purpose box-model base schema (Rule 30).
 *
 * `boxProps` owns spacing (padding, margin) and sizing (width, height,
 * min/max bounds, inline, full-width/height, text wrapping) — never flex
 * direction or grid tracks. `z-box` exposes only `boxProps`; `z-row`,
 * `z-column`, and `z-grid` extend `boxProps` with their own layout props.
 */

const isPureNumber = (value: string): boolean => /^-?\d+$/.test(value)

const resolveLengthValue = (value?: string): string | undefined => {
	if (value == null || value === '') return undefined
	return isPureNumber(value) ? `${value}px` : value
}

export const boxBooleanProps = {
	isInline: { type: Boolean, reflect: true },
	doesWrapText: { type: Boolean, reflect: true },
	isFullWidth: { type: Boolean, reflect: true },
	isFullHeight: { type: Boolean, reflect: true },
	isHidden: { type: Boolean, reflect: true }
} as const

export const boxValueProps = {
	margin: sizeProp,
	marginTop: sizeProp,
	marginRight: sizeProp,
	marginBottom: sizeProp,
	marginLeft: sizeProp,
	marginX: sizeProp,
	marginY: sizeProp,
	padding: sizeProp,
	paddingTop: sizeProp,
	paddingRight: sizeProp,
	paddingBottom: sizeProp,
	paddingLeft: sizeProp,
	paddingX: sizeProp,
	paddingY: sizeProp,
	width: String,
	minWidth: String,
	maxWidth: String,
	height: String,
	minHeight: String,
	maxHeight: String
} as const

export const boxProps = { ...boxBooleanProps, ...boxValueProps }

export type BoxModelPropsT = {
	margin?: string | number
	marginTop?: string | number
	marginRight?: string | number
	marginBottom?: string | number
	marginLeft?: string | number
	marginX?: string | number
	marginY?: string | number
	padding?: string | number
	paddingTop?: string | number
	paddingRight?: string | number
	paddingBottom?: string | number
	paddingLeft?: string | number
	paddingX?: string | number
	paddingY?: string | number
	width?: string
	minWidth?: string
	maxWidth?: string
	height?: string
	minHeight?: string
	maxHeight?: string
	isInline?: boolean
	doesWrapText?: boolean
	isFullWidth?: boolean
	isFullHeight?: boolean
	isHidden?: boolean
}

export const boxModelVarNames = (prefix: string): string[] => [
	`${prefix}-pad-top`,
	`${prefix}-pad-bottom`,
	`${prefix}-pad-left`,
	`${prefix}-pad-right`,
	`${prefix}-margin-top`,
	`${prefix}-margin-bottom`,
	`${prefix}-margin-left`,
	`${prefix}-margin-right`,
	`${prefix}-width`,
	`${prefix}-min-width`,
	`${prefix}-max-width`,
	`${prefix}-height`,
	`${prefix}-min-height`,
	`${prefix}-max-height`
]

export const boxModelVars = (props: BoxModelPropsT, prefix: string): Record<string, string> => {
	const style: Record<string, string> = {}

	const set = (variable: string, value?: string) => {
		if (value !== undefined) style[variable] = value
	}

	const paddingAll = coerceSize(props.padding)
	const paddingX = coerceSize(props.paddingX)
	const paddingY = coerceSize(props.paddingY)
	set(`${prefix}-pad-top`, coerceSize(props.paddingTop) ?? paddingY ?? paddingAll)
	set(`${prefix}-pad-bottom`, coerceSize(props.paddingBottom) ?? paddingY ?? paddingAll)
	set(`${prefix}-pad-left`, coerceSize(props.paddingLeft) ?? paddingX ?? paddingAll)
	set(`${prefix}-pad-right`, coerceSize(props.paddingRight) ?? paddingX ?? paddingAll)

	const marginAll = coerceSize(props.margin)
	const marginX = coerceSize(props.marginX)
	const marginY = coerceSize(props.marginY)
	set(`${prefix}-margin-top`, coerceSize(props.marginTop) ?? marginY ?? marginAll)
	set(`${prefix}-margin-bottom`, coerceSize(props.marginBottom) ?? marginY ?? marginAll)
	set(`${prefix}-margin-left`, coerceSize(props.marginLeft) ?? marginX ?? marginAll)
	set(`${prefix}-margin-right`, coerceSize(props.marginRight) ?? marginX ?? marginAll)

	set(`${prefix}-width`, resolveLengthValue(props.width))
	set(`${prefix}-min-width`, resolveLengthValue(props.minWidth))
	set(`${prefix}-max-width`, resolveLengthValue(props.maxWidth))
	set(`${prefix}-height`, resolveLengthValue(props.height))
	set(`${prefix}-min-height`, resolveLengthValue(props.minHeight))
	set(`${prefix}-max-height`, resolveLengthValue(props.maxHeight))

	return style
}
