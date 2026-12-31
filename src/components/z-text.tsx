import { c, css } from 'atomico'
import { oneOf } from '../shared/prop-types'

const styles = css`
	:host {
		color: var(--z-text-color, var(--text-primary));
	}

	:host([is-hidden]) {
		display: none;
	}

	/* ::selection doesn't cross shadow boundaries, so the page-wide selection
	   style (ink.css) never reaches this component's slotted text, without this
	   you'd get the browser's default blue while the window is focused. Restate
	   it here against the shared --selection-* tokens so prose highlights the
	   same as everything else. */
	::selection {
		background: var(--surface-selection);
		color: var(--text-selection);
	}

	::-moz-selection {
		background: var(--surface-selection);
		color: var(--text-selection);
	}

	.text {
		margin: 0;
		padding: 0;
		color: inherit;
		font-family: inherit;
		font-style: normal;
		font-weight: var(--z-text-weight, 400);
		text-decoration: none;
		text-transform: none;
		box-sizing: border-box;
	}

	/* ---------------------------------------------
	   heading
	--------------------------------------------- */

	/* Headings are the one tier a theme may re-face. Everything here defaults
	   back to the sans stack and its weight, so a theme that says nothing gets
	   exactly what it always got.
	   --font-heading-settings carries variable-font axes, which is how a face
	   like Fraunces gets its optical size and softness set without this
	   component knowing either name. */
	.text.is-heading {
		font-family: var(--z-heading-font-family, var(--font-heading, inherit));
		font-weight: var(--z-text-weight, var(--font-heading-weight, 700));
		font-variation-settings: var(--font-heading-settings, normal);
	}

	.text.is-heading.is-xxl {
		font-size: var(--font-size-7xl);
		line-height: var(--line-height-heading, var(--line-height-tight));
		letter-spacing: var(--font-heading-tracking, calc(-0.055em * var(--font-heading-tracking-scale, 1)));
	}

	.text.is-heading.is-xl {
		font-size: var(--font-size-6xl);
		line-height: var(--line-height-heading, var(--line-height-tight));
		letter-spacing: var(--font-heading-tracking, calc(-0.054em * var(--font-heading-tracking-scale, 1)));
	}

	.text.is-heading.is-lg {
		font-size: var(--font-size-5xl);
		line-height: var(--line-height-heading, var(--line-height-tight));
		letter-spacing: var(--font-heading-tracking, calc(-0.048em * var(--font-heading-tracking-scale, 1)));
	}

	.text.is-heading.is-md {
		font-size: var(--font-size-4xl);
		line-height: var(--line-height-heading, var(--line-height-snug));
		letter-spacing: var(--font-heading-tracking, calc(-0.04em * var(--font-heading-tracking-scale, 1)));
	}

	.text.is-heading.is-sm {
		font-size: var(--font-size-3xl);
		line-height: var(--line-height-heading, var(--line-height-tight));
		letter-spacing: var(--font-heading-tracking, calc(-0.03em * var(--font-heading-tracking-scale, 1)));
	}

	.text.is-heading.is-xs {
		font-size: var(--font-size-2xl);
		line-height: var(--line-height-heading, var(--line-height-snug));
		letter-spacing: var(--font-heading-tracking, calc(-0.02em * var(--font-heading-tracking-scale, 1)));
	}

	/* ---------------------------------------------
	   subheading
	--------------------------------------------- */

	.text.is-subheading {
		text-transform: uppercase;
		font-weight: var(--z-text-weight, 600);
	}

	.text.is-subheading.is-xl {
		font-size: var(--font-size-xl);
		line-height: var(--line-height-tight);
		letter-spacing: 0.06em;
	}

	.text.is-subheading.is-lg {
		font-size: var(--font-size-lg);
		line-height: var(--line-height-snug);
		letter-spacing: 0.06667em;
	}

	.text.is-subheading.is-md {
		font-size: var(--font-size-md);
		line-height: var(--line-height-tight);
		letter-spacing: 0.075em;
	}

	.text.is-subheading.is-sm {
		font-size: var(--font-size-sm);
		line-height: var(--line-height-snug);
		letter-spacing: 0.05714em;
	}

	.text.is-subheading.is-xs {
		font-size: var(--font-size-xs);
		line-height: var(--line-height-snug);
		letter-spacing: 0.06667em;
	}

	/* ---------------------------------------------
	   text / paragraph
	--------------------------------------------- */

	.text.is-text {
		font-weight: var(--z-text-weight, 400);
	}

	.text.is-text.is-xxl {
		font-size: var(--font-size-2xl);
		line-height: var(--line-height-normal);
		letter-spacing: -0.01833em;
	}

	.text.is-text.is-xl {
		font-size: var(--font-size-xl);
		line-height: var(--line-height-normal);
		letter-spacing: -0.016em;
	}

	.text.is-text.is-lg {
		font-size: var(--font-size-lg);
		line-height: var(--line-height-relaxed);
		letter-spacing: -0.01444em;
	}

	.text.is-text.is-md {
		font-size: var(--font-size-md);
		line-height: var(--line-height-relaxed);
		letter-spacing: -0.01125em;
	}

	.text.is-text.is-sm {
		font-size: var(--font-size-sm);
		line-height: var(--line-height-relaxed);
		letter-spacing: -0.00571em;
	}

	.text.is-text.is-xs {
		font-size: var(--font-size-xs);
		line-height: var(--line-height-snug);
		letter-spacing: 0;
	}

	/* ---------------------------------------------
	   label
	--------------------------------------------- */

	.text.is-label {
		color: var(--text-tertiary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-none);
		letter-spacing: 0.04em;
		text-transform: lowercase;
		font-variant-caps: all-small-caps;
		user-select: none;
		-webkit-user-select: none;
	}

	/* ---------------------------------------------
	   colors
	--------------------------------------------- */

	.text.is-primary {
		color: var(--z-text-color, var(--text-primary));
	}

	.text.is-heading.is-primary {
		color: var(--z-heading-color, var(--z-text-color, var(--text-primary)));
	}

	.text.is-secondary {
		color: var(--accent-secondary);
	}

	.text.is-tertiary {
		color: var(--accent-tertiary);
	}

	.text.is-muted {
		color: var(--text-secondary);
	}

	.text.is-strong {
		color: var(--text-strong);
	}

	.text.is-success {
		color: var(--status-success);
	}

	.text.is-warning {
		color: var(--status-warning);
	}

	.text.is-danger {
		color: var(--status-danger);
	}



	/* ---------------------------------------------
	   decoration overrides
	--------------------------------------------- */

	.text.is-italic {
		font-style: italic;
	}

	.text.is-underlined {
		text-decoration: underline;
	}

	.text.is-strikethrough {
		text-decoration: line-through;
	}

	.text.is-underlined.is-strikethrough {
		text-decoration: underline line-through;
	}

	/* ---------------------------------------------
	   inline (z-inline), carries no size opinion of its
	   own. font-size/line-height/letter-spacing/font-family
	   inherit from whatever it's dropped into, so it can sit
	   inside a z-text/z-heading of any size without silently
	   resetting to the md default. Only color, weight, and
	   italic/underline/strikethrough are overridable.
	--------------------------------------------- */

	.inline {
		margin: 0;
		padding: 0;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		line-height: inherit;
		letter-spacing: inherit;
		font-weight: var(--z-text-weight, inherit);
		font-style: inherit;
		text-decoration: inherit;
		text-transform: inherit;
		box-sizing: border-box;
	}

	.inline.is-secondary {
		color: var(--accent-secondary);
	}

	.inline.is-tertiary {
		color: var(--accent-tertiary);
	}

	.inline.is-muted {
		color: var(--text-secondary);
	}

	.inline.is-strong {
		color: var(--text-strong);
	}

	.inline.is-primary {
		color: var(--z-text-color, var(--text-primary));
	}

	.inline.is-success {
		color: var(--status-success);
	}

	.inline.is-warning {
		color: var(--status-warning);
	}

	.inline.is-danger {
		color: var(--status-danger);
	}






	.inline.is-italic {
		font-style: italic;
	}

	.inline.is-underlined {
		text-decoration: underline;
	}

	.inline.is-strikethrough {
		text-decoration: line-through;
	}

	.inline.is-underlined.is-strikethrough {
		text-decoration: underline line-through;
	}
`

const resolveSizeClass = (props: any, fallback: string): string => {
	if (props.size === 'xxl') return 'is-xxl'
	if (props.size === 'xl') return 'is-xl'
	if (props.size === 'lg') return 'is-lg'
	if (props.size === 'md') return 'is-md'
	if (props.size === 'sm') return 'is-sm'
	if (props.size === 'xs') return 'is-xs'
	return fallback
}

const resolveColorClass = (props: any): string => {
	if (props.color === 'secondary') return 'is-secondary'
	if (props.color === 'tertiary') return 'is-tertiary'
	if (props.color === 'muted') return 'is-muted'
	if (props.color === 'strong') return 'is-strong'
	if (props.color === 'success') return 'is-success'
	if (props.color === 'warning') return 'is-warning'
	if (props.color === 'danger') return 'is-danger'
	return 'is-primary'
}

// Weight is passed straight through to CSS rather than mapped onto a fixed
// ladder of classes. A variable face has a continuous weight axis, so pinning
// the API to 300/400/600/700/900 would put 850 — a perfectly real weight in DM
// Sans, which runs to 1000 — out of reach for no reason.
//
// An absent weight must resolve to nothing at all, not to a number: each
// variant carries its own base weight as the var()'s fallback (heading reads
// the theme's --font-heading-weight and text reads 400), and emitting a
// value here would clobber all of them.
const resolveWeightStyle = (props: any): string => {
	const isNumber = typeof props.weight === 'number'
	const hasWeight = isNumber && Number.isFinite(props.weight)
	if (!hasWeight) return ''
	return String(props.weight)
}

/*
 * The visual size scale and the semantic heading levels are the same six steps,
 * so the tag is derived straight from `size` (xxl→h1 … xs→h6) rather than
 * carrying a separate `level` prop. When you need the element to diverge from
 * its visual weight (a large-looking h2, say), the `tag` prop overrides.
 */
const SIZE_TO_HEADING_TAG: Record<string, string> = {
	xxl: 'h1',
	xl: 'h2',
	lg: 'h3',
	md: 'h4',
	sm: 'h5',
	xs: 'h6'
}

const resolveHeadingTag = (props: any): string => {
	if (props.tag) return props.tag
	return SIZE_TO_HEADING_TAG[props.size] || 'h4'
}

const resolveTextClass = (props: any, variantClass: string, fallbackSizeClass: string): string => {
	const sizeClass = resolveSizeClass(props, fallbackSizeClass)
	const colorClass = resolveColorClass(props)

	return ['text', variantClass, sizeClass, colorClass]
		.concat(props.isItalic ? ['is-italic'] : [])
		.concat(props.isUnderlined ? ['is-underlined'] : [])
		.concat(props.isStrikethrough ? ['is-strikethrough'] : [])
		.join(' ')
}

const resolveInlineColorClass = (props: any): string => {
	if (props.color === 'secondary') return 'is-secondary'
	if (props.color === 'tertiary') return 'is-tertiary'
	if (props.color === 'muted') return 'is-muted'
	if (props.color === 'strong') return 'is-strong'
	if (props.color === 'primary') return 'is-primary'
	// No explicit color: emit no override class so color inherits from
	// whatever context this is dropped into, instead of forcing --text-primary.
	return ''
}

const resolveInlineClass = (props: any): string => {
	const colorClass = resolveInlineColorClass(props)

	return ['inline']
		.concat(colorClass ? [colorClass] : [])
		.concat(props.isItalic ? ['is-italic'] : [])
		.concat(props.isUnderlined ? ['is-underlined'] : [])
		.concat(props.isStrikethrough ? ['is-strikethrough'] : [])
		.join(' ')
}

const baseTextProps = {
	color: { type: oneOf('primary', 'secondary', 'tertiary', 'success', 'warning', 'danger', 'muted', 'strong'), reflect: true },
	weight: { type: Number, reflect: true },
	tag: String,
	isHidden: { type: Boolean, reflect: true },
	isItalic: { type: Boolean, reflect: true },
	isUnderlined: { type: Boolean, reflect: true },
	isStrikethrough: { type: Boolean, reflect: true }
}

const zHeadingProps = {
	...baseTextProps,
	size: { type: oneOf('xs', 'sm', 'md', 'lg', 'xl', 'xxl'), reflect: true }
}

export const ZHeading = c(
	(props) => {
		const Tag = resolveHeadingTag(props) as any
		const className = resolveTextClass(props, 'is-heading', 'is-md')
		const weight = resolveWeightStyle(props)

		return (
			<host shadowDom style={weight ? { '--z-text-weight': weight } : {}}>
				<Tag class={className} part="base">
					<slot />
				</Tag>
			</host>
		)
	},
	{
		props: zHeadingProps,
		styles
	}
)

const zSubheadingProps = {
	...baseTextProps,
	size: { type: oneOf('xs', 'sm', 'md', 'lg', 'xl'), reflect: true }
}

export const ZSubheading = c(
	(props) => {
		const Tag = (props.tag || 'p') as any
		const className = resolveTextClass(props, 'is-subheading', 'is-md')
		const weight = resolveWeightStyle(props)

		return (
			<host shadowDom style={weight ? { '--z-text-weight': weight } : {}}>
				<Tag class={className} part="base">
					<slot />
				</Tag>
			</host>
		)
	},
	{
		props: zSubheadingProps,
		styles
	}
)

const zTextProps = {
	...baseTextProps,
	size: { type: oneOf('xs', 'sm', 'md', 'lg', 'xl', 'xxl'), reflect: true }
}

export const ZText = c(
	(props) => {
		const Tag = (props.tag || 'p') as any
		const className = resolveTextClass(props, 'is-text', 'is-md')
		const weight = resolveWeightStyle(props)

		return (
			<host shadowDom style={weight ? { '--z-text-weight': weight } : {}}>
				<Tag class={className} part="base">
					<slot />
				</Tag>
			</host>
		)
	},
	{
		props: zTextProps,
		styles
	}
)

export const ZLabel = c(
	(props) => {
		const Tag = (props.tag || 'span') as any
		const className = resolveTextClass(props, 'is-label', 'is-md')
		const weight = resolveWeightStyle(props)

		return (
			<host shadowDom style={weight ? { '--z-text-weight': weight } : {}}>
				<Tag class={className} part="base">
					<slot />
				</Tag>
			</host>
		)
	},
	{
		props: baseTextProps,
		styles
	}
)

const inlineProps = {
	color: { type: oneOf('primary', 'secondary', 'tertiary', 'muted', 'strong'), reflect: true },
	weight: { type: Number, reflect: true },
	tag: String,
	isHidden: { type: Boolean, reflect: true },
	isItalic: { type: Boolean, reflect: true },
	isUnderlined: { type: Boolean, reflect: true },
	isStrikethrough: { type: Boolean, reflect: true }
}

export const ZInline = c(
	(props) => {
		const Tag = (props.tag || 'span') as any
		const className = resolveInlineClass(props)
		const weight = resolveWeightStyle(props)

		return (
			<host shadowDom style={weight ? { '--z-text-weight': weight } : {}}>
				<Tag class={className} part="base">
					<slot />
				</Tag>
			</host>
		)
	},
	{
		props: inlineProps,
		styles
	}
)
