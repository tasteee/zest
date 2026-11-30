import { css } from 'atomico'

/*
 * Shared token resolvers and prop helpers for the layout primitives (Rule 30).
 *
 * Spacing attributes (`gap`, `padding*`, `margin*`, `gutter`, `space*`,
 * `z-spacer` `size`) accept numeric steps on the `--space-N` scale (`0`, `1`,
 * `2`, `3`, `4`, `6`, `8`, `12`, `16`, `24`, or half-steps like `1-5`) or any
 * explicit CSS length (`1.5rem`, `24px`). Width and radius scales remain
 * separate for `max-width` / `z-container` / `z-surface`.
 */

/* ZWidthT -> max content widths. Unknown values pass through (e.g. "32rem", "60ch"). */
const widthScale: Record<string, string> = {
	xs: '20rem',
	sm: '30rem',
	md: '48rem',
	lg: '64rem',
	xl: '80rem',
	'2xl': '96rem',
	'3xl': '120rem',
	full: '100%',
	screen: '100vw'
}

/* ZRadiusT -> radius scale. */
const radiusScale: Record<string, string> = {
	none: '0',
	sm: 'var(--radius-sm)',
	md: 'var(--radius-md)',
	lg: 'var(--radius-lg)',
	xl: 'var(--radius-xl)',
	'2xl': 'calc(var(--radius) + 8px)',
	full: '9999px'
}

/* ZAxisDistributeT -> justify-content values. */
const distributeMap: Record<string, string> = {
	start: 'flex-start',
	center: 'center',
	end: 'flex-end',
	between: 'space-between',
	around: 'space-around',
	evenly: 'space-evenly',
	stretch: 'stretch'
}

/* Cross-axis alignment. The distribution-only values collapse to stretch since
 * align-items can't space things out. */
const alignMap: Record<string, string> = {
	start: 'flex-start',
	center: 'center',
	end: 'flex-end',
	stretch: 'stretch',
	between: 'stretch',
	around: 'stretch',
	evenly: 'stretch'
}

/* Grid item alignment (justify-items / align-items take grid keywords). */
const gridAlignMap: Record<string, string> = {
	start: 'start',
	center: 'center',
	end: 'end',
	stretch: 'stretch',
	between: 'stretch',
	around: 'stretch',
	evenly: 'stretch'
}

const lookup =
	(table: Record<string, string>, passthrough: boolean) =>
	(value?: string): string | undefined => {
		if (value == null || value === '') return undefined
		return table[value] ?? (passthrough ? value : undefined)
	}

export const resolveWidth = lookup(widthScale, true)
export const resolveRadius = lookup(radiusScale, true)
export const resolveJustify = lookup(distributeMap, false)
export const resolveAlign = lookup(alignMap, false)
export const resolveGridAlign = lookup(gridAlignMap, false)

const NUMERIC_SPACE_TOKEN = /^\d+(?:-\d+)?$/

/*
 * Coerce a spacing prop (string or number) into a CSS value (Rule 30).
 * Numeric steps map 1:1 to `--space-N` (`0` -> `0`, `4` -> `var(--space-4)`,
 * `1-5` -> `var(--space-1-5)`). Explicit CSS lengths (`24px`, `1.5rem`) pass
 * through untouched.
 */
export const coerceSize = (value?: string | number): string | undefined => {
	if (value == null || value === '') return undefined
	const text = String(value).trim()
	if (!text) return undefined
	if (text === '0') return '0'
	if (NUMERIC_SPACE_TOKEN.test(text)) return `var(--space-${text})`
	return text
}

/* Prop descriptor shared by spacing props (`gap`, `padding`, `margin`, `gutter`, `space`). */
export const sizeProp = { type: String } as const

/* Maps the simple start/center/end edge values used by z-center. */
export const resolveEdge = (value?: string): string | undefined => {
	if (value === 'start') return 'flex-start'
	if (value === 'center') return 'center'
	if (value === 'end') return 'flex-end'
	return undefined
}

export type PaddingPropsT = { padding?: string | number; paddingX?: string | number; paddingY?: string | number }

/*
 * Resolves padding / padding-x / padding-y into four padding custom properties
 * under the given prefix (e.g. "--z-surface" -> "--z-surface-pad-top" ...).
 * Axis shortcuts (`padding-x` / `padding-y`) win over all-sides `padding`.
 */
export const paddingVars = (props: PaddingPropsT, prefix: string): Record<string, string> => {
	const all = coerceSize(props.padding)
	const x = coerceSize(props.paddingX)
	const y = coerceSize(props.paddingY)
	const top = y ?? all
	const bottom = y ?? all
	const left = x ?? all
	const right = x ?? all

	const out: Record<string, string> = {}
	if (top) out[`${prefix}-pad-top`] = top
	if (bottom) out[`${prefix}-pad-bottom`] = bottom
	if (left) out[`${prefix}-pad-left`] = left
	if (right) out[`${prefix}-pad-right`] = right
	return out
}

/* Shared padding props for container layout primitives (z-center, z-surface, z-scroll-area). */
export const paddingProps = {
	padding: sizeProp,
	paddingX: sizeProp,
	paddingY: sizeProp
} as const

/*
 * Custom properties inherit. Declaring each variable as `initial` on :host cuts
 * inheritance so a nested layout primitive never picks up an ancestor's gap,
 * padding, margin, or size vars.
 */
export const resetInheritedVars = (names: string[]) => {
	const declarations = names.map((name) => name + ': initial;').join(' ')
	return css`
		:host {
			${declarations}
		}
	`
}

export const padVarNames = (prefix: string): string[] => [
	prefix + '-pad-top',
	prefix + '-pad-bottom',
	prefix + '-pad-left',
	prefix + '-pad-right'
]

export const baseStyles = css`
	:host {
		box-sizing: border-box;
	}
	:host([hidden]) {
		display: none !important;
	}
`
