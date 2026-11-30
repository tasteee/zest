import type { ReactNode } from 'react'
import {
	ZChip as ZestChip,
	ZInput as ZestInput,
	ZSelect as ZestSelect,
	type ZInputProps as ZestInputProps,
	type ZSelectProps as ZestSelectProps
} from '@tasteee/zest/react'

// Thin site-level convenience shims on top of @tasteee/zest/react wrappers.

type SelectOption = { label: string; value: string }

type ZInputProps = {
	value: string
	onValue: (value: string) => void
	placeholder?: string
	type?: ZestInputProps['type']
	size?: ZestInputProps['size']
}

export const ZInput = ({ value, onValue, placeholder, type, size }: ZInputProps) => (
	<ZestInput
		value={value}
		placeholder={placeholder}
		type={type}
		size={size}
		onInput={(event) => onValue(event.detail.value)}
	/>
)

type ZSelectProps = {
	value: string
	options: SelectOption[]
	onValue: (value: string) => void
	placeholder?: string
	size?: ZestSelectProps['size']
}

export const ZSelect = ({ value, options, onValue, placeholder, size }: ZSelectProps) => (
	<ZestSelect
		value={value}
		options={options}
		placeholder={placeholder}
		size={size}
		onChange={(event) => onValue(event.detail.value)}
	/>
)

type ZChipProps = {
	label: string
	value: string
	tone?: 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger'
	kind?: 'soft' | 'outline'
	isSelected?: boolean
	onSelect?: (selected: boolean, value?: string) => void
	isRemovable?: boolean
	onRemove?: (value?: string) => void
	children?: ReactNode
}

export const ZChip = ({ label, value, tone, kind, isSelected, onSelect, isRemovable, onRemove }: ZChipProps) => (
	<ZestChip
		label={label}
		value={value}
		tone={tone}
		kind={kind ?? 'outline'}
		isSelected={isSelected}
		isRemovable={isRemovable}
		onSelect={(event) => onSelect?.(event.detail.selected, event.detail.value)}
		onRemove={(event) => onRemove?.(event.detail.value)}
	/>
)
