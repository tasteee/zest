import { afterEach, describe, expect, it } from 'vitest'
import { mount } from './form-helpers'

/*
 * Phase 2A browser contract tests (Rules 31, 32, 33):
 *  - Universal ::part() styling works across Shadow DOM boundaries.
 *  - Consumer-facing --z-<component>-* tokens and --layer-* stacking tokens apply cleanly.
 *  - Structural visual-identity dials (--control-surface, --control-border-width,
 *    --card-surface, --card-shadow, --focus-ring-offset, --icon-stroke-width) and
 *    opt-in surface variants (filled, subtle, elevated) customize visual identity
 *    while preserving Zest's flat default aesthetic.
 */

afterEach(() => {
	document.body.replaceChildren()
})

describe('Rule 31: universal ::part() contract', () => {
	it('styles internal shadow parts from light-DOM CSS across core elements', async () => {
		const wrapper = await mount(`
			<style>
				#styled-card::part(title) { letter-spacing: 3px; }
				#styled-card::part(base) { gap: 18px; }
				#styled-btn::part(control) { border-radius: 2px; }
				#styled-input::part(base) { border-radius: 14px; }
				#styled-alert::part(base) { border-radius: 20px; }
				#styled-table::part(cell) { padding-left: 26px; }
			</style>
			<z-card id="styled-card" heading="Card title" description="Card description">Body</z-card>
			<z-button id="styled-btn">Action</z-button>
			<z-input id="styled-input" aria-label="Name"></z-input>
			<z-alert id="styled-alert">Heads up</z-alert>
			<z-table id="styled-table"></z-table>
		`)

		const card = wrapper.querySelector<HTMLElement>('#styled-card')!
		const btn = wrapper.querySelector<HTMLElement>('#styled-btn')!
		const input = wrapper.querySelector<HTMLElement>('#styled-input')!
		const alert = wrapper.querySelector<HTMLElement>('#styled-alert')!
		const table = wrapper.querySelector<HTMLElement & { columns: any[]; rows: any[] }>('#styled-table')!
		table.columns = [{ key: 'name', label: 'Name' }]
		table.rows = [{ name: 'Ada' }]
		await new Promise((r) => setTimeout(r, 40))

		expect(getComputedStyle(card.shadowRoot!.querySelector('[part~="title"]')!).letterSpacing).toBe('3px')
		expect(getComputedStyle(card.shadowRoot!.querySelector('[part~="base"]')!).rowGap).toBe('18px')
		expect(getComputedStyle(btn.shadowRoot!.querySelector('[part~="control"]')!).borderTopLeftRadius).toBe('2px')
		expect(getComputedStyle(input.shadowRoot!.querySelector('[part~="base"]')!).borderTopLeftRadius).toBe('14px')
		expect(getComputedStyle(alert.shadowRoot!.querySelector('[part~="base"]')!).borderTopLeftRadius).toBe('20px')
		expect(getComputedStyle(table.shadowRoot!.querySelector('[part~="cell"]')!).paddingLeft).toBe('26px')
	})
})

describe('Rule 32: component tokens (--z-*) and --layer-* stacking', () => {
	it('defines --layer-* stacking tokens and honors --z-<component>-* customization hooks', async () => {
		const wrapper = await mount(`
			<z-card id="c" style="--z-card-radius: 22px; --z-card-padding: 30px;">Card</z-card>
			<z-input id="i" aria-label="Search" style="--z-input-radius: 18px;"></z-input>
			<z-badge id="b" style="--z-badge-radius: 4px;">Beta</z-badge>
			<z-progress id="p" value="50" style="--z-progress-height: 14px;"></z-progress>
		`)

		const rootStyle = getComputedStyle(document.documentElement)
		expect(rootStyle.getPropertyValue('--layer-toolbar').trim()).toBe('40')
		expect(rootStyle.getPropertyValue('--layer-menu').trim()).toBe('50')
		expect(rootStyle.getPropertyValue('--layer-overlay').trim()).toBe('60')
		expect(rootStyle.getPropertyValue('--layer-toast').trim()).toBe('1000')

		const card = wrapper.querySelector<HTMLElement>('#c')!
		const input = wrapper.querySelector<HTMLElement>('#i')!
		const badge = wrapper.querySelector<HTMLElement>('#b')!
		const progress = wrapper.querySelector<HTMLElement>('#p')!

		expect(getComputedStyle(card).borderTopLeftRadius).toBe('22px')
		expect(getComputedStyle(card).paddingTop).toBe('30px')
		expect(getComputedStyle(input.shadowRoot!.querySelector('[part~="base"]')!).borderTopLeftRadius).toBe('18px')
		expect(getComputedStyle(badge.shadowRoot!.querySelector('[part~="base"]')!).borderTopLeftRadius).toBe('4px')
		expect(getComputedStyle(progress.shadowRoot!.querySelector('[part~="track"]')!).height).toBe('14px')
	})
})

describe('Rule 33: structural visual-identity dials and surface variants', () => {
	it('stays flat and 1px-bordered by default, and shifts identity when structural dials change', async () => {
		const wrapper = await mount(`
			<div id="default-zone">
				<z-card id="flat-card">Flat card</z-card>
				<z-input id="flat-input" aria-label="Flat input"></z-input>
			</div>
			<div id="custom-zone" style="
				--control-surface: rgb(240, 244, 248);
				--control-border-width: 2px;
				--card-surface: rgb(250, 250, 252);
				--card-shadow: var(--shadow-card);
				--focus-ring-offset: 3px;
				--icon-stroke-width: 1.5;
			">
				<z-card id="dial-card">Dialed card</z-card>
				<z-input id="dial-input" aria-label="Dialed input"></z-input>
				<z-select id="dial-select" aria-label="Dialed select"></z-select>
			</div>
		`)

		const flatCard = wrapper.querySelector<HTMLElement>('#flat-card')!
		const flatInputField = wrapper.querySelector<HTMLElement>('#flat-input')!.shadowRoot!.querySelector<HTMLElement>('[part~="base"]')!
		expect(getComputedStyle(flatCard).boxShadow).toBe('none')
		expect(getComputedStyle(flatCard).borderTopWidth).toBe('1px')
		expect(getComputedStyle(flatInputField).borderTopWidth).toBe('1px')

		const dialCard = wrapper.querySelector<HTMLElement>('#dial-card')!
		const dialInputField = wrapper.querySelector<HTMLElement>('#dial-input')!.shadowRoot!.querySelector<HTMLElement>('[part~="base"]')!
		const dialSelectIcon = wrapper.querySelector<HTMLElement>('#dial-select')!.shadowRoot!.querySelector<SVGElement>('[part~="icon"]')!

		expect(getComputedStyle(dialCard).backgroundColor).toBe('rgb(250, 250, 252)')
		expect(getComputedStyle(dialCard).borderTopWidth).toBe('2px')
		expect(getComputedStyle(dialCard).boxShadow).not.toBe('none')
		expect(getComputedStyle(dialInputField).backgroundColor).toBe('rgb(240, 244, 248)')
		expect(getComputedStyle(dialInputField).borderTopWidth).toBe('2px')
		expect(getComputedStyle(dialSelectIcon).strokeWidth).toBe('1.5px')
	})

	it('supports opt-in filled, subtle, and elevated surface variants on cards, surfaces, and controls', async () => {
		const wrapper = await mount(`
			<z-card id="card-filled" kind="filled">Filled</z-card>
			<z-card id="card-subtle" kind="subtle">Subtle</z-card>
			<z-card id="card-elevated" kind="elevated">Elevated</z-card>
			<z-surface id="surf-elevated" is-elevated>Surface</z-surface>
			<z-input id="input-filled" kind="filled" aria-label="Filled input"></z-input>
			<z-input id="input-subtle" kind="subtle" aria-label="Subtle input"></z-input>
			<z-textarea id="ta-filled" kind="filled" aria-label="Filled textarea"></z-textarea>
			<z-select id="sel-filled" kind="filled" aria-label="Filled select"></z-select>
		`)

		const cardFilled = getComputedStyle(wrapper.querySelector('#card-filled')!)
		const cardSubtle = getComputedStyle(wrapper.querySelector('#card-subtle')!)
		const cardElevated = getComputedStyle(wrapper.querySelector('#card-elevated')!)
		const surfElevated = getComputedStyle(wrapper.querySelector('#surf-elevated')!)
		const inputFilled = getComputedStyle(wrapper.querySelector('#input-filled')!.shadowRoot!.querySelector('[part~="base"]')!)
		const inputSubtle = getComputedStyle(wrapper.querySelector('#input-subtle')!.shadowRoot!.querySelector('[part~="base"]')!)
		const taFilled = getComputedStyle(wrapper.querySelector('#ta-filled')!.shadowRoot!.querySelector('[part~="base"]')!)
		const selFilled = getComputedStyle(wrapper.querySelector('#sel-filled')!.shadowRoot!.querySelector('[part~="trigger"]')!)

		expect(cardFilled.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
		expect(cardSubtle.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
		expect(cardSubtle.borderTopColor).toBe('rgba(0, 0, 0, 0)')
		expect(cardElevated.boxShadow).not.toBe('none')
		expect(surfElevated.boxShadow).not.toBe('none')

		expect(inputFilled.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
		expect(inputFilled.borderTopColor).toBe('rgba(0, 0, 0, 0)')
		expect(inputSubtle.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
		expect(taFilled.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
		expect(selFilled.backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
	})
})
