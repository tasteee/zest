import { defineElement } from '../shared/define-element'
import { oneOf } from '../shared/prop-types'
import { useAccessibleName } from '../shared/accessible'
import { useLocale } from '../shared/locale'
import { c, css, useEffect, useHost, useRef } from 'atomico'

/*
 * z-menubar, a desktop/app-grade horizontal menu bar (`File / Edit / View`)
 * that composes <z-menu> children with roving tabindex (Rule 23: one tab stop),
 * RTL-aware ArrowLeft / ArrowRight / Home / End focus movement, and seamless
 * hover/keyboard switching when a menu is open.
 */
const styles = css`
	:host {
		display: inline-flex;
		align-items: center;
		--tone: var(--accent-primary);
	}

	:host([tone='secondary']) {
		--tone: var(--accent-secondary);
	}

	:host([tone='tertiary']) {
		--tone: var(--accent-tertiary);
	}

	:host([is-hidden]) {
		display: none;
	}

	.bar {
		display: inline-flex;
		align-items: center;
		gap: var(--z-menubar-gap, var(--space-0-5));
		padding: var(--space-1);
		background: var(--z-menubar-bg, var(--control-surface));
		border: var(--control-border-width) solid var(--z-menubar-border-color, var(--border-default));
		border-radius: var(--z-menubar-radius, var(--radius-md));
	}
`

type MenuHostT = HTMLElement & { isOpen?: boolean }

export const ZMenubar = c(
	() => {
		const host = useHost()
		const t = useLocale()
		const accessibleName = useAccessibleName()
		const activeIdxRef = useRef(0)

		const getMenus = (): MenuHostT[] =>
			Array.from(host.current.querySelectorAll<MenuHostT>(':scope > z-menu:not([is-hidden])'))

		const getTriggerOf = (menu: MenuHostT): HTMLElement | null =>
			menu.querySelector<HTMLElement>('[slot="trigger"]')

		const syncRovingTabindex = (focusIdx = activeIdxRef.current) => {
			const menus = getMenus()
			if (!menus.length) return
			const clamped = Math.max(0, Math.min(focusIdx, menus.length - 1))
			activeIdxRef.current = clamped
			menus.forEach((menu, index) => {
				const trigger = getTriggerOf(menu)
				if (trigger) {
					trigger.setAttribute('role', 'menuitem')
					trigger.setAttribute('tabindex', index === clamped ? '0' : '-1')
				}
			})
		}

		useEffect(() => {
			syncRovingTabindex(0)
			const el = host.current
			const onPointerOver = (e: Event) => {
				const menus = getMenus()
				const openMenu = menus.find((m) => m.isOpen || m.hasAttribute('is-open'))
				if (!openMenu) return
				const target = e.target as HTMLElement | null
				const hovered = target?.closest('z-menu') as MenuHostT | null
				if (!hovered || hovered === openMenu || !menus.includes(hovered)) return
				// Switch open menu smoothly on hover when another menubar menu is already open
				const prevTrigger = getTriggerOf(openMenu)
				prevTrigger?.click()
				const nextTrigger = getTriggerOf(hovered)
				nextTrigger?.focus()
				nextTrigger?.click()
				syncRovingTabindex(menus.indexOf(hovered))
			}
			el.addEventListener('pointerover', onPointerOver)
			return () => el.removeEventListener('pointerover', onPointerOver)
		}, [])

		const onKeyDown = (e: KeyboardEvent) => {
			const menus = getMenus()
			if (!menus.length) return
			const isRtl = getComputedStyle(host.current).direction === 'rtl'
			const forward = isRtl ? 'ArrowLeft' : 'ArrowRight'
			const backward = isRtl ? 'ArrowRight' : 'ArrowLeft'

			const activeEl = document.activeElement as HTMLElement | null
			const currentMenu = activeEl?.closest('z-menu') as MenuHostT | null
			const currentIndex = currentMenu ? menus.indexOf(currentMenu) : activeIdxRef.current

			if (e.key === forward || e.key === backward || e.key === 'Home' || e.key === 'End') {
				e.preventDefault()
				const nextIndex =
					e.key === 'Home'
						? 0
						: e.key === 'End'
							? menus.length - 1
							: (currentIndex + (e.key === forward ? 1 : -1) + menus.length) % menus.length
				const wasOpen = Boolean(currentMenu && (currentMenu.isOpen || currentMenu.hasAttribute('is-open')))
				if (wasOpen && currentMenu) getTriggerOf(currentMenu)?.click()
				syncRovingTabindex(nextIndex)
				const nextTrigger = getTriggerOf(menus[nextIndex])
				nextTrigger?.focus()
				if (wasOpen) nextTrigger?.click()
			}
		}

		return (
			<host shadowDom>
				<div
					part="base"
					class="bar"
					role="menubar"
					aria-label={accessibleName || t('menubar')}
					onkeydown={onKeyDown}
				>
					<slot onslotchange={() => syncRovingTabindex(activeIdxRef.current)} />
				</div>
			</host>
		)
	},
	{
		props: {
			tone: { type: oneOf('primary', 'secondary', 'tertiary'), reflect: true },
			isHidden: { type: Boolean, reflect: true }
		},
		styles
	}
)

defineElement('z-menubar', ZMenubar)
