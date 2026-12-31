import { defineElement } from '../shared/define-element'
import { c, css, event, useEffect, useState } from 'atomico'
import {
	Theme,
	ThemePreference,
	ThemeScheme,
	getTheme,
	getThemePreference,
	getThemeScheme,
	setThemePreference,
	startTheme,
	subscribeToTheme,
	toggleTheme
} from '../shared/theme'
import type { ThemePreferenceT, ThemeStateT, ThemeT } from '../shared/theme'
import { listOf, oneOf } from '../shared/prop-types'
import { useLocale, type LocaleKeyT } from '../shared/locale'

/*
 * z-theme-switcher — the control that decides whether the page is painted in
 * the active preset’s dark or light palette.
 *
 * Two kinds, one state. `segmented` is the honest one: three explicit choices,
 * including following the OS, laid out as a single joined control. `icon` is
 * the compact one for a crowded header — a single button that flips between
 * light and dark, with no 'system' state to land on.
 *
 * Both read and write the same module-level theme state, so any number of
 * switchers anywhere on the page stay in agreement without being wired to each
 * other. Importing this file starts that state: the stored preference is read
 * and applied immediately, not on first render.
 */

startTheme()

const styles = css`
	:host {
		display: inline-flex;
		user-select: none;
		-webkit-user-select: none;
		--switcher-height: var(--control-height-md);
		--switcher-padding-inline: 0.75rem;
		--switcher-font-size: var(--font-size-sm);
		--switcher-icon-size: 0.9375rem;
		--switcher-gap: 0.4375rem;
		--switcher-inset: 3px;
		--switcher-radius: var(--radius-lg);
		--switcher-button-size: calc(var(--switcher-height) + var(--space-1));
	}

	:host([is-hidden]) {
		display: none;
	}

	/* The whole control, track included, is --control-height-xs tall, so it
	   lines up with an xs button or select (Rule 22). The segments get what is
	   left inside the track's inset and border. */
	:host([size='xs']) {
		--switcher-inset: 2px;
		--switcher-height: calc(var(--control-height-xs) - 2 * (var(--switcher-inset) + var(--control-border-width)));
		--switcher-button-size: var(--control-height-xs);
		--switcher-padding-inline: 0.4375rem;
		--switcher-font-size: var(--font-size-xs);
		--switcher-icon-size: 0.75rem;
		--switcher-gap: 0.3125rem;
		--switcher-radius: var(--radius-sm);
	}

	:host([size='sm']) {
		--switcher-height: var(--control-height-sm);
		--switcher-padding-inline: 0.5625rem;
		--switcher-font-size: var(--font-size-xs);
		--switcher-icon-size: 0.8125rem;
		--switcher-gap: 0.375rem;
	}

	:host([size='lg']) {
		--switcher-height: var(--control-height-lg);
		--switcher-padding-inline: 1rem;
		--switcher-font-size: var(--font-size-md);
		--switcher-icon-size: 1.125rem;
		--switcher-gap: 0.5rem;
	}

	/* The accent the selected segment and the icon button paint with. Neutral
	   by default so the control reads as chrome rather than as a call to
	   action; the tone attributes below opt into the accents. */
	:host {
		--switcher-accent: var(--text-primary);
		--switcher-accent-foreground: var(--on-neutral, var(--on-accent));
	}

	:host([tone='secondary']) {
		--switcher-accent: var(--accent-secondary);
		--switcher-accent-foreground: white;
	}

	:host([tone='tertiary']) {
		--switcher-accent: var(--accent-tertiary);
		--switcher-accent-foreground: white;
	}

	.segmented {
		display: inline-flex;
		align-items: center;
		box-sizing: border-box;
		padding: var(--switcher-inset);
		gap: 2px;
		border: var(--control-border-width) solid var(--z-theme-switcher-border-color, var(--border-default));
		border-radius: var(--z-theme-switcher-radius, var(--switcher-radius));
		background: var(--z-theme-switcher-bg, var(--control-surface));
	}

	.segment {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--switcher-gap);
		box-sizing: border-box;
		height: var(--switcher-height);
		padding-inline: var(--switcher-padding-inline);
		border: var(--control-border-width) solid transparent;
		border-radius: calc(var(--z-theme-switcher-radius, var(--switcher-radius)) - var(--switcher-inset));
		background: transparent;
		color: var(--text-secondary);
		font-family: inherit;
		font-size: var(--switcher-font-size);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-none);
		white-space: nowrap;
		cursor: pointer;
		transition: color var(--motion-fast) var(--ease-enter), background-color var(--motion-fast) var(--ease-enter), border-color var(--motion-fast) var(--ease-enter);
	}

	.segment:hover {
		color: var(--text-primary);
	}

	.segment[aria-checked='true'] {
		background: var(--z-theme-switcher-active-bg, var(--switcher-accent));
		border-color: var(--z-theme-switcher-active-bg, var(--switcher-accent));
		color: var(--z-theme-switcher-active-color, var(--switcher-accent-foreground));
	}

	.segment:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	.icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.iconButton {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		width: var(--switcher-button-size);
		height: var(--switcher-button-size);
		border: var(--control-border-width) solid var(--z-theme-switcher-border-color, var(--border-default));
		border-radius: var(--z-theme-switcher-radius, var(--switcher-radius));
		background: var(--z-theme-switcher-bg, var(--control-surface));
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			color var(--motion-fast) var(--ease-enter),
			border-color var(--motion-fast) var(--ease-enter);
	}


	.iconButton:hover {
		color: var(--text-primary);
		border-color: var(--border-strong);
	}

	.iconButton:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}

	/* The two glyphs are stacked in the same cell and cross-faded, so the
	   button never changes size and the swap reads as one object turning
	   rather than two icons replacing each other. */
	.glyphStack {
		display: grid;
		place-items: center;
		width: var(--switcher-icon-size);
		height: var(--switcher-icon-size);
	}

	.glyph {
		grid-area: 1 / 1;
		display: inline-flex;
		transition: opacity var(--motion-base) var(--ease-enter), transform var(--motion-base) var(--ease-enter);
	}

	.glyph.is-hidden {
		opacity: 0;
		transform: scale(0.7) rotate(-40deg);
	}

	.glyph.is-shown {
		opacity: 1;
		transform: none;
	}

	svg {
		display: block;
		width: var(--switcher-icon-size);
		height: var(--switcher-icon-size);
		stroke: currentColor;
		stroke-width: var(--icon-stroke-width);
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
`

const SunIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="12" cy="12" r="4" />
		<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
	</svg>
)

const MoonIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
	</svg>
)

const MonitorIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<rect x="2.5" y="4" width="19" height="13" rx="2" />
		<path d="M9 20.5h6M12 17v3.5" />
	</svg>
)

// Console: a rack unit, faceplate and rails.
// Studio: a knob with its pointer and travel arc.
type SegmentT = {
	preference: ThemePreferenceT
	labelKey: LocaleKeyT
	icon: () => unknown
}

// The full catalogue. A switcher renders whichever subset its `themes`
// property names, in the order it names them, so a product can offer two
// themes or all three without the component knowing anything about the choice.
const SEGMENTS_BY_PREFERENCE: Record<string, SegmentT> = {
	[ThemePreference.light]: { preference: ThemePreference.light, labelKey: 'themeLight', icon: SunIcon },
	[ThemePreference.dark]: { preference: ThemePreference.dark, labelKey: 'themeDark', icon: MoonIcon },
	[ThemePreference.system]: { preference: ThemePreference.system, labelKey: 'themeSystem', icon: MonitorIcon }
}

const DEFAULT_PREFERENCES: ThemePreferenceT[] = [ThemePreference.light, ThemePreference.dark, ThemePreference.system]

// Takes unknown[] rather than ThemePreferenceT[] because the value can arrive
// from an HTML attribute as parsed JSON, where nothing has been validated. The
// lookup below is the validation: a name that isn't in the catalogue is simply
// not rendered.
const resolveSegments = (requested: unknown[] | undefined): SegmentT[] => {
	const hasRequest = Array.isArray(requested) && requested.length > 0
	const names: unknown[] = hasRequest ? requested : DEFAULT_PREFERENCES

	const segments: SegmentT[] = []
	for (const name of names) {
		const segment = SEGMENTS_BY_PREFERENCE[String(name)]
		if (segment) segments.push(segment)
	}

	// An unrecognised list would otherwise render an empty control, which
	// looks like a bug rather than like a configuration mistake.
	const isEmpty = segments.length === 0
	if (isEmpty) return DEFAULT_PREFERENCES.map((name) => SEGMENTS_BY_PREFERENCE[name])
	return segments
}

const getIconButtonLabel = (theme: ThemeT, t: (key: LocaleKeyT) => string): string => {
	const isDark = getThemeScheme(theme) === ThemeScheme.dark
	if (isDark) return t('switchToLight')
	return t('switchToDark')
}

export const ZThemeSwitcher = c(
	(props) => {
		const t = useLocale()
		const [preference, setPreference] = useState<ThemePreferenceT>(getThemePreference)
		const [theme, setTheme] = useState<ThemeT>(getTheme)

		// One subscription per element. It covers both the case where another
		// switcher on the page changed the preference and the case where the OS
		// flipped underneath a 'system' preference.
		useEffect(() => {
			const unsubscribe = subscribeToTheme((state: ThemeStateT) => {
				setPreference(state.preference)
				setTheme(state.theme)
			})

			setPreference(getThemePreference())
			setTheme(getTheme())

			return unsubscribe
		}, [])

		const isIconKind = props.kind === 'icon'
		const shouldShowLabels = !props.isIconOnly

		const handleSegmentClick = (nextPreference: ThemePreferenceT): void => {
			setThemePreference(nextPreference)
			props.change({ preference: nextPreference, theme: getTheme() })
		}

		const handleIconClick = (): void => {
			toggleTheme()
			props.change({ preference: getThemePreference(), theme: getTheme() })
		}

		if (isIconKind) {
			const isDark = theme === Theme.dark
			const buttonLabel = getIconButtonLabel(theme, t)
			const sunClass = isDark ? 'glyph is-hidden' : 'glyph is-shown'
			const moonClass = isDark ? 'glyph is-shown' : 'glyph is-hidden'

			return (
				<host shadowDom>
					<button
						class="iconButton"
						part="base control"
						type="button"
						aria-label={buttonLabel}
						title={buttonLabel}
						onclick={handleIconClick}
					>
						<span class="glyphStack" part="icon">
							<span class={sunClass}>
								<SunIcon />
							</span>
							<span class={moonClass}>
								<MoonIcon />
							</span>
						</span>
					</button>
				</host>
			)
		}

		const segments = resolveSegments(props.themes).map((segment) => {
			const isSelected = segment.preference === preference
			const SegmentIcon = segment.icon
			const segmentLabel = t(segment.labelKey)

			return (
				<button
					class="segment"
					part="control"
					type="button"
					role="radio"
					aria-checked={isSelected}
					aria-label={segmentLabel}
					title={segmentLabel}
					onclick={() => handleSegmentClick(segment.preference)}
				>
					<span class="icon" part="icon">
						<SegmentIcon />
					</span>
					{shouldShowLabels ? <span part="label">{segmentLabel}</span> : null}
				</button>
			)
		})

		return (
			<host shadowDom>
				<div class="segmented" part="base" role="radiogroup" aria-label={t('colorTheme')}>
					{segments}
				</div>
			</host>
		)
	},
	{
		props: {
			kind: { type: oneOf('segmented', 'icon'), reflect: true },
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			themes: { type: listOf<ThemePreferenceT>() },
			isIconOnly: { type: Boolean, reflect: true },
			size: { type: oneOf('xs', 'sm', 'md', 'lg'), reflect: true },
			isHidden: { type: Boolean, reflect: true },
			change: event<{ preference: ThemePreferenceT; theme: ThemeT }>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-theme-switcher', ZThemeSwitcher)
