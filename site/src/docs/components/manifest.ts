import type { ComponentType } from 'react'

import { ZBoxDoc } from '@app/docs/components/z-box'
import { ZDisplayDoc } from '@app/docs/components/z-display'
import { ZEyebrowDoc } from '@app/docs/components/z-eyebrow'
import { ZRowDoc } from '@app/docs/components/z-row'
import { ZColumnDoc } from '@app/docs/components/z-column'
import { ZTextDoc } from '@app/docs/components/z-text'
import { ZHeadingDoc } from '@app/docs/components/z-heading'
import { ZSubheadingDoc } from '@app/docs/components/z-subheading'
import { ZLabelDoc } from '@app/docs/components/z-label'
import { ZInlineDoc } from '@app/docs/components/z-inline'
import { ZCardDoc } from '@app/docs/components/z-card'
import { ZLineDoc } from '@app/docs/components/z-line'
import { ZSeparatorDoc } from '@app/docs/components/z-separator'
import { ZGridDoc } from '@app/docs/components/z-grid'
import { ZBentoGridDoc } from '@app/docs/components/z-bento-grid'
import { ZCenterDoc } from '@app/docs/components/z-center'
import { ZContainerDoc } from '@app/docs/components/z-container'
import { ZSectionDoc } from '@app/docs/components/z-section'
import { ZSurfaceDoc } from '@app/docs/components/z-surface'
import { ZSpacerDoc } from '@app/docs/components/z-spacer'
import { ZChassisDoc } from '@app/docs/components/z-chassis'
import { ZResizablePanelsDoc } from '@app/docs/components/z-resizable-panels'
import { ZVirtualListDoc } from '@app/docs/components/z-virtual-list'
import { ZChartDoc } from '@app/docs/components/z-chart'
import { ZFileAttachmentDoc } from '@app/docs/components/z-file-attachment'
import { ZAttachmentChipDoc } from '@app/docs/components/z-attachment-chip'

import { ZButtonDoc } from '@app/docs/components/z-button'
import { ZButtonGroupDoc } from '@app/docs/components/z-button-group'
import { ZToggleButtonDoc } from '@app/docs/components/z-toggle-button'
import { ZToggleButtonGroupDoc } from '@app/docs/components/z-toggle-button-group'
import { ZToolbarDoc } from '@app/docs/components/z-toolbar'
import { ZThemeSwitcherDoc } from '@app/docs/components/z-theme-switcher'
import { ZSwapDoc } from '@app/docs/components/z-swap'
import { ZLinkDoc } from '@app/docs/components/z-link'

import { ZFieldDoc } from '@app/docs/components/z-field'
import { ZCopyFieldDoc } from '@app/docs/components/z-copy-field'
import { ZInputDoc } from '@app/docs/components/z-input'
import { ZNumberInputDoc } from '@app/docs/components/z-number-input'
import { ZNumberRangeInputDoc } from '@app/docs/components/z-number-range-input'
import { ZDateInputDoc } from '@app/docs/components/z-date-input'
import { ZCalendarDoc } from '@app/docs/components/z-calendar'
import { ZTextareaDoc } from '@app/docs/components/z-textarea'
import { ZCheckboxDoc } from '@app/docs/components/z-checkbox'
import { ZSwitchDoc } from '@app/docs/components/z-switch'
import { ZRadioDoc } from '@app/docs/components/z-radio'
import { ZRadioGroupDoc } from '@app/docs/components/z-radio-group'
import { ZSliderDoc } from '@app/docs/components/z-slider'
import { ZRangeDoc } from '@app/docs/components/z-range'
import { ZSelectDoc } from '@app/docs/components/z-select'
import { ZComboboxDoc } from '@app/docs/components/z-combobox'
import { ZFilterDoc } from '@app/docs/components/z-filter'
import { ZColorPickerDoc } from '@app/docs/components/z-color-picker'
import { ZColorPanelDoc } from '@app/docs/components/z-color-panel'
import { ZColorSwatchDoc } from '@app/docs/components/z-color-swatch'
import { ZInputOtpDoc } from '@app/docs/components/z-input-otp'

import { ZBadgeDoc } from '@app/docs/components/z-badge'
import { ZAvatarDoc } from '@app/docs/components/z-avatar'
import { ZAvatarStackDoc } from '@app/docs/components/z-avatar-stack'
import { ZSpinnerDoc } from '@app/docs/components/z-spinner'
import { ZProgressDoc } from '@app/docs/components/z-progress'
import { ZSkeletonDoc } from '@app/docs/components/z-skeleton'
import { ZTableDoc } from '@app/docs/components/z-table'
import { ZPaginationDoc } from '@app/docs/components/z-pagination'
import { ZStatDoc } from '@app/docs/components/z-stat'
import { ZRelativeTimeDoc } from '@app/docs/components/z-relative-time'
import { ZStatusDotDoc } from '@app/docs/components/z-status-dot'
import { ZKbdDoc } from '@app/docs/components/z-kbd'
import { ZListDoc } from '@app/docs/components/z-list'
import { ZTreeDoc } from '@app/docs/components/z-tree'

import { ZBreadcrumbsDoc } from '@app/docs/components/z-breadcrumbs'
import { ZTabsDoc } from '@app/docs/components/z-tabs'
import { ZCollapsibleDoc } from '@app/docs/components/z-collapsible'
import { ZAccordionDoc } from '@app/docs/components/z-accordion'
import { ZMenuDoc } from '@app/docs/components/z-menu'
import { ZNavMenuDoc } from '@app/docs/components/z-nav-menu'
import { ZSidebarDoc } from '@app/docs/components/z-sidebar'
import { ZDockDoc } from '@app/docs/components/z-dock'

import { ZTooltipDoc } from '@app/docs/components/z-tooltip'
import { ZPopoverDoc } from '@app/docs/components/z-popover'
import { ZHoverCardDoc } from '@app/docs/components/z-hover-card'
import { ZDialogDoc } from '@app/docs/components/z-dialog'
import { ZAlertDialogDoc } from '@app/docs/components/z-alert-dialog'
import { ZAlertDoc } from '@app/docs/components/z-alert'
import { ZSheetDoc } from '@app/docs/components/z-sheet'
import { ZDrawerDoc } from '@app/docs/components/z-drawer'
import { ZContextMenuDoc } from '@app/docs/components/z-context-menu'
import { ZToasterDoc } from '@app/docs/components/z-toaster'
import { ZCommandDoc } from '@app/docs/components/z-command'

import { ZCalloutDoc } from '@app/docs/components/z-callout'
import { ZEmptyStateDoc } from '@app/docs/components/z-empty-state'
import { ZScrollAreaDoc } from '@app/docs/components/z-scroll-area'
import { ZCodeBlockDoc } from '@app/docs/components/z-code-block'
import { ZMarkdownDoc } from '@app/docs/components/z-markdown'
import { ZTerminalDoc } from '@app/docs/components/z-terminal'
import { ZCarouselDoc } from '@app/docs/components/z-carousel'
import { ZMarqueeDoc } from '@app/docs/components/z-marquee'
import { ZPointerFollowDoc } from '@app/docs/components/z-pointer-follow'
import { ZDraggableDoc } from '@app/docs/components/z-draggable'
import { ZDropTargetDoc } from '@app/docs/components/z-drop-target'
import { ZSortableDoc } from '@app/docs/components/z-sortable'
import { ZDropzoneDoc } from '@app/docs/components/z-dropzone'
import { ZFieldsetDoc } from '@app/docs/components/z-fieldset'
import { ZCheckboxGroupDoc } from '@app/docs/components/z-checkbox-group'
import { ZChipDoc } from '@app/docs/components/z-chip'
import { ZChipGroupDoc } from '@app/docs/components/z-chip-group'
import { ZTagInputDoc } from '@app/docs/components/z-tag-input'
import { ZRatingDoc } from '@app/docs/components/z-rating'
import { ZMeterDoc } from '@app/docs/components/z-meter'
import { ZStepperDoc } from '@app/docs/components/z-stepper'
import { ZTimelineDoc } from '@app/docs/components/z-timeline'
import { ZImageDoc } from '@app/docs/components/z-image'
import { ZImageCropperDoc } from '@app/docs/components/z-image-cropper'
import { ZAspectRatioDoc } from '@app/docs/components/z-aspect-ratio'
import { ZBannerDoc } from '@app/docs/components/z-banner'
import { ZDatetimeInputDoc } from '@app/docs/components/z-datetime-input'
import { ZIconDoc } from '@app/docs/components/z-icon'
import { ZMenubarDoc } from '@app/docs/components/z-menubar'
import { ZTimeInputDoc } from '@app/docs/components/z-time-input'
import { ZVisuallyHiddenDoc } from '@app/docs/components/z-visually-hidden'


// slug → page component for every element doc. Which of them are listed (and
// routed) is decided by the Elements navigation in docs/nav.ts.
export const ELEMENT_DOCS: Record<string, ComponentType> = {
	'z-box': ZBoxDoc,
	'z-display': ZDisplayDoc,
	'z-eyebrow': ZEyebrowDoc,
	'z-row': ZRowDoc,
	'z-column': ZColumnDoc,
	'z-text': ZTextDoc,
	'z-heading': ZHeadingDoc,
	'z-subheading': ZSubheadingDoc,
	'z-label': ZLabelDoc,
	'z-inline': ZInlineDoc,
	'z-card': ZCardDoc,
	'z-line': ZLineDoc,
	'z-separator': ZSeparatorDoc,
	'z-grid': ZGridDoc,
	'z-bento-grid': ZBentoGridDoc,
	'z-center': ZCenterDoc,
	'z-container': ZContainerDoc,
	'z-section': ZSectionDoc,
	'z-surface': ZSurfaceDoc,
	'z-spacer': ZSpacerDoc,
	'z-chassis': ZChassisDoc,
	'z-button': ZButtonDoc,
	'z-button-group': ZButtonGroupDoc,
	'z-toggle-button': ZToggleButtonDoc,
	'z-toggle-button-group': ZToggleButtonGroupDoc,
	'z-toolbar': ZToolbarDoc,
	'z-swap': ZSwapDoc,
	'z-theme-switcher': ZThemeSwitcherDoc,
	'z-link': ZLinkDoc,
	'z-field': ZFieldDoc,
	'z-input': ZInputDoc,
	'z-copy-field': ZCopyFieldDoc,
	'z-number-input': ZNumberInputDoc,
	'z-number-range-input': ZNumberRangeInputDoc,
	'z-date-input': ZDateInputDoc,
	'z-calendar': ZCalendarDoc,
	'z-textarea': ZTextareaDoc,
	'z-checkbox': ZCheckboxDoc,
	'z-switch': ZSwitchDoc,
	'z-radio': ZRadioDoc,
	'z-radio-group': ZRadioGroupDoc,
	'z-slider': ZSliderDoc,
	'z-range': ZRangeDoc,
	'z-select': ZSelectDoc,
	'z-combobox': ZComboboxDoc,
	'z-filter': ZFilterDoc,
	'z-color-picker': ZColorPickerDoc,
	'z-color-panel': ZColorPanelDoc,
	'z-color-swatch': ZColorSwatchDoc,
	'z-input-otp': ZInputOtpDoc,
	'z-badge': ZBadgeDoc,
	'z-avatar': ZAvatarDoc,
	'z-avatar-stack': ZAvatarStackDoc,
	'z-progress': ZProgressDoc,
	'z-spinner': ZSpinnerDoc,
	'z-skeleton': ZSkeletonDoc,
	'z-table': ZTableDoc,
	'z-pagination': ZPaginationDoc,
	'z-stat': ZStatDoc,
	'z-relative-time': ZRelativeTimeDoc,
	'z-status-dot': ZStatusDotDoc,
	'z-kbd': ZKbdDoc,
	'z-list': ZListDoc,
	'z-tree': ZTreeDoc,
	'z-breadcrumbs': ZBreadcrumbsDoc,
	'z-tabs': ZTabsDoc,
	'z-collapsible': ZCollapsibleDoc,
	'z-accordion': ZAccordionDoc,
	'z-menu': ZMenuDoc,
	'z-nav-menu': ZNavMenuDoc,
	'z-sidebar': ZSidebarDoc,
	'z-dock': ZDockDoc,
	'z-tooltip': ZTooltipDoc,
	'z-popover': ZPopoverDoc,
	'z-hover-card': ZHoverCardDoc,
	'z-dialog': ZDialogDoc,
	'z-alert-dialog': ZAlertDialogDoc,
	'z-alert': ZAlertDoc,
	'z-sheet': ZSheetDoc,
	'z-drawer': ZDrawerDoc,
	'z-context-menu': ZContextMenuDoc,
	'z-toaster': ZToasterDoc,
	'z-command': ZCommandDoc,
	'z-callout': ZCalloutDoc,
	'z-empty-state': ZEmptyStateDoc,
	'z-scroll-area': ZScrollAreaDoc,
	'z-code-block': ZCodeBlockDoc,
	'z-markdown': ZMarkdownDoc,
	'z-terminal': ZTerminalDoc,
	'z-carousel': ZCarouselDoc,
	'z-marquee': ZMarqueeDoc,
	'z-pointer-follow': ZPointerFollowDoc,
	'z-draggable': ZDraggableDoc,
	'z-drop-target': ZDropTargetDoc,
	'z-sortable': ZSortableDoc,
	'z-dropzone': ZDropzoneDoc,
	'z-fieldset': ZFieldsetDoc,
	'z-checkbox-group': ZCheckboxGroupDoc,
	'z-chip': ZChipDoc,
	'z-chip-group': ZChipGroupDoc,
	'z-tag-input': ZTagInputDoc,
	'z-rating': ZRatingDoc,
	'z-meter': ZMeterDoc,
	'z-stepper': ZStepperDoc,
	'z-timeline': ZTimelineDoc,
	'z-image': ZImageDoc,
	'z-image-cropper': ZImageCropperDoc,
	'z-aspect-ratio': ZAspectRatioDoc,
	'z-banner': ZBannerDoc,
	'z-datetime-input': ZDatetimeInputDoc,
	'z-icon': ZIconDoc,
	'z-menubar': ZMenubarDoc,
	'z-time-input': ZTimeInputDoc,
	'z-visually-hidden': ZVisuallyHiddenDoc,
	'z-resizable-panels': ZResizablePanelsDoc,
	'z-virtual-list': ZVirtualListDoc,
	'z-chart': ZChartDoc,
	'z-file-attachment': ZFileAttachmentDoc,
	'z-attachment-chip': ZAttachmentChipDoc,
}
