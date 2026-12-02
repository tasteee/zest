import { afterEach, describe, expect, it } from 'vitest'
import '../components/z-select'
import '../components/z-combobox'
import '../components/z-option'
import '../components/z-option-group'
import { collectDeclarativeOptions, matchesOptionQuery, readDeclarativeOptionLabel } from '../shared/option-context'

describe('declarative <z-option> and <z-option-group>', () => {
	afterEach(() => {
		document.body.innerHTML = ''
	})

	it('reads plain-text label while ignoring start/end slots', () => {
		const el = document.createElement('z-option')
		el.setAttribute('value', 'pro')
		el.innerHTML = '<span slot="start">★</span>Pro Plan<span slot="end">Popular</span>'
		expect(readDeclarativeOptionLabel(el)).toBe('Pro Plan')

		el.setAttribute('label', 'Explicit Label')
		expect(readDeclarativeOptionLabel(el)).toBe('Explicit Label')
	})

	it('collects options and propagates disabled state from z-option-group', () => {
		document.body.innerHTML = `
			<z-select aria-label="Plan">
				<z-option-group label="Standard">
					<z-option value="free" description="Hobby">Free</z-option>
					<z-option value="pro" keywords="paid">Pro</z-option>
				</z-option-group>
				<z-option-group label="Enterprise" is-disabled>
					<z-option value="ent">Enterprise</z-option>
				</z-option-group>
			</z-select>
		`
		const select = document.querySelector<HTMLElement>('z-select')!
		const entries = collectDeclarativeOptions(select)
		expect(entries.map((e) => ({ value: e.value, label: e.label, isDisabled: e.isDisabled }))).toEqual([
			{ value: 'free', label: 'Free', isDisabled: false },
			{ value: 'pro', label: 'Pro', isDisabled: false },
			{ value: 'ent', label: 'Enterprise', isDisabled: true }
		])
	})

	it('matches query across label, description, and keywords', () => {
		expect(matchesOptionQuery('TypeScript', 'script')).toBe(true)
		expect(matchesOptionQuery('TypeScript', 'typed', 'Typed JavaScript')).toBe(true)
		expect(matchesOptionQuery('TypeScript', 'frontend', '', 'frontend web')).toBe(true)
		expect(matchesOptionQuery('TypeScript', 'rust', 'Typed JavaScript', 'frontend')).toBe(false)
	})
})
