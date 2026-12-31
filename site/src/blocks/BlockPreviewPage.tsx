import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useParams } from 'wouter'
import { loadDemo, runDemoScript, type DemoT } from '@app/docs/demos/registry'
import { applyPreset, PRESET_STORAGE_KEY, readStoredPreset, isPresetId } from '@app/docs/preset-storage'
import { applyStudioToDocument, readStoredStudio, STUDIO_STORAGE_KEY } from '@app/docs/theme-studio-storage'
import { getBlockById } from '@app/blocks/catalog'
import './blocks.css'

const MEDIA_PATTERN = /(src|srcset)="\/media\//g
const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')
const mediaBase = `${baseUrl}media/`
const withMediaBase = (html: string): string => html.replace(MEDIA_PATTERN, (_m, attr: string) => `${attr}="${mediaBase}"`)

/**
 * Chromeless isolated preview route (`/blocks/preview/:id`).
 * Used both as a fullscreen preview tab and as the `<iframe>` source for
 * accurate responsive viewport testing inside `/blocks/:domain/:category`.
 */
export const BlockPreviewPage = () => {
	const { id = '' } = useParams<{ id: string }>()
	const block = getBlockById(id)
	const [demo, setDemo] = useState<DemoT | undefined>()
	const stageRef = useRef<HTMLDivElement>(null)
	const wrapperRef = useRef<HTMLDivElement>(null)
	const isEmbedded = window.parent !== window

	useEffect(() => {
		if (!block) return
		let cancelled = false
		void loadDemo(block.demo).then((loaded) => {
			if (!cancelled) setDemo(loaded)
		})
		return () => {
			cancelled = true
		}
	}, [block])

	// Keep theme preset & density in sync when changed in the parent window.
	useEffect(() => {
		const onStorage = (event: StorageEvent) => {
			if (event.key === PRESET_STORAGE_KEY) applyPreset(readStoredPreset())
			if (event.key === STUDIO_STORAGE_KEY) applyStudioToDocument(readStoredStudio())
			if (event.key === 'zest-theme-preference' && event.newValue) {
				document.documentElement.setAttribute('data-theme', event.newValue)
			}
		}
		const params = new URLSearchParams(window.location.search)
		const presetParam = params.get('preset')
		if (isPresetId(presetParam)) applyPreset(presetParam)
		window.addEventListener('storage', onStorage)
		return () => window.removeEventListener('storage', onStorage)
	}, [])

	useLayoutEffect(() => {
		const stage = stageRef.current
		if (!stage || !demo) return
		stage.innerHTML = (demo.css ? `<style>${demo.css}</style>` : '') + withMediaBase(demo.html)
		if (demo.js) runDemoScript(demo.js, stage)
		return () => {
			stage.innerHTML = ''
		}
	}, [demo])

	// Post live content height back to parent iframe when embedded.
	useEffect(() => {
		const wrapper = wrapperRef.current
		if (!wrapper || !block || window.parent === window) return
		const postHeight = () => {
			// The box already includes its padding. Adding to it here would grow the
			// iframe, which reports again, up to the parent's maximum.
			const height = Math.ceil(wrapper.getBoundingClientRect().height)
			window.parent.postMessage({ type: 'zest-block-height', id: block.id, height }, '*')
		}
		postHeight()
		if (typeof ResizeObserver === 'undefined') return
		const observer = new ResizeObserver(postHeight)
		observer.observe(wrapper)
		return () => observer.disconnect()
	}, [demo, block])

	if (!block) {
		return (
			<div className="BlockPreviewPage">
				<z-empty-state heading="Block not found">No block exists with id “{id}”.</z-empty-state>
			</div>
		)
	}

	return (
		<div ref={wrapperRef} className={isEmbedded ? 'BlockPreviewPage is-embedded' : 'BlockPreviewPage'}>
			<div ref={stageRef} className="BlockPreviewStage" />
		</div>
	)
}
