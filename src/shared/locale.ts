import { useEffect, useHost } from 'atomico'

/*
 * The strings zest says on its own — a close button's name, an empty
 * table's "No data", a validation message the browser cannot supply — live
 * here, in English, and nowhere else. An app in another language replaces
 * any of them once:
 *
 *   import { setLocale } from '@tasteee/zest'
 *   setLocale({ close: 'Fermer', noData: 'Aucune donnée' })
 *
 * Every mounted element re-renders with the new strings; keys left out keep
 * their English. Strings with `{name}` placeholders are filled by the
 * component. Messages the platform already localises (a native `required`
 * or `type="email"` failure) are not here; the browser's own text is used.
 */

export const englishStrings = {
	close: 'Close',
	dismiss: 'Dismiss',
	clear: 'Clear',
	notifications: 'Notifications',
	dismissNotification: 'Dismiss notification',
	noData: 'No data',
	noOptions: 'No options',
	noMatches: 'No matches',
	options: 'Options',
	selectPlaceholder: 'Select…',
	searchPlaceholder: 'Search…',
	decreaseValue: 'Decrease value',
	increaseValue: 'Increase value',
	invalidValue: 'Invalid value.',
	selectOneOfTheseOptions: 'Please select one of these options.',
	selectAnItemInTheList: 'Please select an item in the list.',
	enterANumber: 'Please enter a number.',
	valueAtLeast: 'Value must be greater than or equal to {min}.',
	valueAtMost: 'Value must be less than or equal to {max}.',
	valueOnStep: 'Please enter a valid value. The nearest valid values are {low} and {high}.',
	enterTheCode: 'Please enter all {length} characters.',
	digitOf: 'Digit {index} of {length}',
	lowerValue: 'Lower value',
	upperValue: 'Upper value',
	rangeSeparator: 'to',
	previousMonth: 'Previous month',
	nextMonth: 'Next month',
	previousYear: 'Previous year',
	nextYear: 'Next year',
	calendar: 'Calendar',
	openCalendar: 'Open calendar',
	startDate: 'Start date',
	endDate: 'End date',
	enterADate: 'Please enter a date in the format {format}.',
	dateOnOrAfter: 'Date must be on or after {min}.',
	dateOnOrBefore: 'Date must be on or before {max}.',
	row: 'row',
	column: 'column',
	selectAxis: 'Select {axis}',
	insertAxisAfter: 'Insert {axis} after',
	removeAxis: 'Remove {axis}',
	cancel: 'Cancel',
	confirm: 'Confirm',
	learnMore: 'Learn more',
	remove: 'Remove',
	previousSlide: 'Previous slide',
	nextSlide: 'Next slide',
	files: 'Files',
	chooseColor: 'Choose color',
	saturationAndBrightness: 'Saturation and brightness',
	saturationAndLightness: 'Saturation and lightness',
	chromaAndLightness: 'Chroma and lightness',
	colorAxes: 'Green to red and blue to yellow',
	hue: 'Hue',
	lightness: 'Lightness',
	opacity: 'Opacity',
	colorFormat: 'Color format',
	colorValue: 'Color value',
	colorChannels: 'Color channels',
	colorSwatches: 'Swatches',
	pickFromScreen: 'Pick a color from the screen',
	colorFormatsStandard: 'Standard',
	colorFormatsPerceptual: 'Perceptual',
	colorFormatsWideGamut: 'Wide gamut',
	channelRed: 'Red',
	channelGreen: 'Green',
	channelBlue: 'Blue',
	channelSaturation: 'Saturation',
	channelBrightness: 'Brightness',
	channelWhiteness: 'Whiteness',
	channelBlackness: 'Blackness',
	channelChroma: 'Chroma',
	channelGreenRed: 'Green to red',
	channelBlueYellow: 'Blue to yellow',
	commandSearch: 'Command search',
	commandResults: 'Commands',
	commandPlaceholder: 'Type a command or search…',
	commandEmpty: 'No results found.',
	removeSelectedFiles: 'Remove selected files',
	pagination: 'Pagination',
	breadcrumbs: 'Breadcrumb',
	tree: 'Tree',
	previousPage: 'Previous page',
	nextPage: 'Next page',
	colorTheme: 'Color theme',
	themeLight: 'Light',
	themeDark: 'Dark',
	themeSystem: 'System',
	switchToLight: 'Switch to light theme',
	switchToDark: 'Switch to dark theme',
	dropFilesHere: 'Drop files here or click to browse',
	filesSelected: '{count} files selected',
	fileTypeNotAccepted: '“{name}” is not an accepted type',
	fileTooLarge: '“{name}” exceeds the size limit',
	tooManyFiles: 'Too many files (max {max})',
	fileRequired: 'Please choose a file.',
	goToSlide: 'Go to slide {index}',
	showMore: 'Show more',
	showLess: 'Show less',
	loading: 'Loading',
	copyValue: 'Value to copy',
	copy: 'Copy',
	copied: 'Copied',
	copyLine: 'Copy line',
	copySelection: 'Copy selection',
	replay: 'Replay',
	linkTo: 'Link to "{title}"',
	selectAll: 'Select all',
	selectAtLeast: 'Please select at least {min}.',
	selectAtMost: 'Please select at most {max}.',
	removeItem: 'Remove {label}',
	addTagPlaceholder: 'Add…',
	tagsSelected: '{count} added',
	ratingValue: '{value} of {max}',
	ratedValue: 'Rated {value} of {max}',
	rating: 'Rating',
	stepOf: 'Step {index} of {count}',
	stepComplete: 'Completed',
	stepCurrent: 'Current',
	stepError: 'Has an error',
	stepOptional: 'Optional',
	steps: 'Steps',
	timeline: 'Timeline',
	imageUnavailable: 'Image unavailable',
	cropImage: 'Crop image',
	zoom: 'Zoom',
	zoomIn: 'Zoom in',
	zoomOut: 'Zoom out',
	cropPosition: 'Crop {x}% across, {y}% down, {zoom}× zoom',
	navigation: 'Navigation',
	openNavigation: 'Open navigation',
	closeNavigation: 'Close navigation',
	moreActions: 'More actions',
	table: 'Data table',
	selectRow: 'Select row',
	expandRow: 'Expand row',
	collapseRow: 'Collapse row',
	sortedBy: 'Sorted by {column}, {direction}',
	ascending: 'ascending',
	descending: 'descending',
	menubar: 'Menu bar',
	showPassword: 'Show password',
	hidePassword: 'Hide password',
	clearInput: 'Clear value',
	enterATime: 'Please enter a valid time.',
	timeOnOrAfter: 'Time must be on or after {min}.',
	timeOnOrBefore: 'Time must be on or before {max}.',
	today: 'Today',
	last7Days: 'Last 7 days',
	last30Days: 'Last 30 days',
	thisMonth: 'This month',
	createOption: 'Create "{value}"',
	resizePanels: 'Resize panels',
	downloadFile: 'Download {name}',
	removeFile: 'Remove {name}',
	retryUpload: 'Retry upload',
	chart: 'Chart',
	noChartData: 'No chart data'
} as const

export type LocaleStringsT = { [Key in keyof typeof englishStrings]: string }
export type LocaleKeyT = keyof LocaleStringsT
export type LocaleParamsT = Record<string, string | number>

let overrides: Partial<LocaleStringsT> = {}
const subscribers = new Set<() => void>()

const interpolate = (template: string, params?: LocaleParamsT): string =>
	params ? template.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match)) : template

/** Replaces zest's strings. Keys left out keep their English. Every mounted element re-renders. */
export const setLocale = (strings: Partial<LocaleStringsT>): void => {
	overrides = { ...strings }
	for (const notify of subscribers) notify()
}

/** The current strings, overrides merged over English. */
export const getLocale = (): LocaleStringsT => ({ ...englishStrings, ...overrides })

export const getLocaleString = (key: LocaleKeyT, params?: LocaleParamsT): string =>
	interpolate(overrides[key] ?? englishStrings[key], params)

/**
 * A translator bound to the current locale that re-renders the host when
 * `setLocale` runs, so a language switch reaches every element on the page.
 */
export const useLocale = (): ((key: LocaleKeyT, params?: LocaleParamsT) => string) => {
	const host = useHost() as unknown as { current: HTMLElement & { update?: () => Promise<void> } }
	useEffect(() => {
		const notify = () => { void host.current.update?.() }
		subscribers.add(notify)
		return () => { subscribers.delete(notify) }
	}, [])
	return getLocaleString
}
