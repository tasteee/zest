import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { ZButton } from '../components/z-button'
import { ZColorPanel } from '../components/z-color-panel'
import { ZDialog } from '../components/z-dialog'
import { ZInput } from '../components/z-input'
import { ZRange, type RangeHandleT, type RangeValueT } from '../components/z-range'
import { ZSelect } from '../components/z-select'
import { ZSidebar, type SidebarEntryT } from '../components/z-sidebar'
import { ZTable, type TableColumnT, type TableRowT } from '../components/z-table'
import { ZTooltip } from '../components/z-tooltip'
import { ZTree, type TreeNodeT } from '../components/z-tree'
import type { ColorFormatT } from '../shared/color'
import type { NestedOptionT } from '../shared/nested-options'

/*
 * The declared types are the contract a TypeScript consumer gets. These
 * assertions are checked by `npm run typecheck`, not at runtime — a widened
 * prop is a compile error here, which is the whole point.
 */

type PropsOf<Element extends abstract new () => unknown> = InstanceType<Element>

describe('declared prop types are the documented unions', () => {
	it('z-button', () => {
		expectTypeOf<PropsOf<typeof ZButton>['size']>().toEqualTypeOf<'xs' | 'sm' | 'md' | 'lg' | undefined>()
		expectTypeOf<PropsOf<typeof ZButton>['isIcon']>().toEqualTypeOf<boolean | undefined>()
		expectTypeOf<PropsOf<typeof ZButton>['kind']>().toEqualTypeOf<'solid' | 'outline' | 'ghost' | 'soft' | 'plain' | undefined>()
		expectTypeOf<PropsOf<typeof ZButton>['type']>().toEqualTypeOf<'button' | 'submit' | 'reset' | undefined>()
		// @ts-expect-error — "huge" is not a size
		const wrong: PropsOf<typeof ZButton>['size'] = 'huge'
		expect(wrong).toBe('huge')
	})

	it('z-input', () => {
		expectTypeOf<PropsOf<typeof ZInput>['tone']>().toEqualTypeOf<'primary' | 'secondary' | 'tertiary' | undefined>()
	})

	it('z-select', () => {
		expectTypeOf<PropsOf<typeof ZSelect>['size']>().toEqualTypeOf<'xs' | 'sm' | 'md' | 'lg' | undefined>()
	})

	it('z-dialog has no size; width is set from outside', () => {
		// @ts-expect-error — z-dialog takes its width from --z-dialog-width
		const size: PropsOf<typeof ZDialog>['size'] = 'md'
		expect(size).toBe('md')
	})

	it('z-tooltip', () => {
		expectTypeOf<PropsOf<typeof ZTooltip>['placement']>().toMatchTypeOf<string | undefined>()
		// @ts-expect-error — "middle" is not a placement
		const wrong: PropsOf<typeof ZTooltip>['placement'] = 'middle'
		expect(wrong).toBe('middle')
	})

	it('array, tuple, and object props carry exact types instead of unknown', () => {
		expectTypeOf<PropsOf<typeof ZSelect>['options']>().toEqualTypeOf<NestedOptionT[] | undefined>()
		expectTypeOf<PropsOf<typeof ZSidebar>['items']>().toEqualTypeOf<SidebarEntryT[] | undefined>()
		expectTypeOf<PropsOf<typeof ZTable>['columns']>().toEqualTypeOf<TableColumnT[] | undefined>()
		expectTypeOf<PropsOf<typeof ZTable>['rows']>().toEqualTypeOf<TableRowT[] | undefined>()
		expectTypeOf<PropsOf<typeof ZRange>['value']>().toEqualTypeOf<RangeValueT | undefined>()
		expectTypeOf<PropsOf<typeof ZRange>['handles']>().toEqualTypeOf<RangeHandleT[] | undefined>()
		expectTypeOf<PropsOf<typeof ZColorPanel>['formats']>().toEqualTypeOf<ColorFormatT[] | undefined>()
		expectTypeOf<PropsOf<typeof ZTree>['items']>().toEqualTypeOf<TreeNodeT[] | undefined>()
	})

	it('dist/react.d.ts exports real types with zero unknown fallbacks', () => {
		const reactDts = readFileSync(join(__dirname, '..', '..', 'dist', 'react.d.ts'), 'utf8')
		expect(reactDts).not.toMatch(/\?:\s*unknown\b/)
		expect(reactDts).not.toContain('CustomEvent<unknown>')
		expect(reactDts).toContain('export type TableColumnT =')
		expect(reactDts).toContain('export type ColorDetailT =')
		expect(reactDts).toContain('export type TreeNodeT =')
		expect(reactDts).toContain('export type SidebarEntryT =')
	})
})
