import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'wouter'
import { loadDemo, runDemoScript, type DemoT } from '@app/docs/demos/registry'
import { loadDemoCode, type DemoCodeT } from '@app/docs/frameworks/demo-code'
import { FRAMEWORK_LABELS, useFramework } from '@app/docs/frameworks/framework-storage'
import { ELEMENT_PART_PARENTS } from '@app/docs/nav'
import type { BlockItemT } from '@app/blocks/catalog'

const MEDIA_PATTERN = /(src|srcset)="\/media\//g
const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')
const mediaBase = `${baseUrl}media/`
const withMediaBase = (html: string): string => html.replace(MEDIA_PATTERN, (_m, attr: string) => `${attr}="${mediaBase}"`)

type ViewportT = 'desktop' | 'tablet' | 'mobile' | 'custom'

const VIEWPORT_WIDTHS: Record<'tablet' | 'mobile', number> = {
	tablet: 768,
	mobile: 390
}

const ReplayIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<path d="M3 12a9 9 0 1 0 3-6.7" />
		<polyline points="3 3 3 9 9 9" />
	</svg>
)

const ExternalIcon = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<path d="M14 4h6v6" />
		<path d="M20 4 10 14" />
		<path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
	</svg>
)

const CopyIcon = ({ isDone }: { isDone: boolean }) =>
	isDone ? (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<polyline points="4 12 10 18 20 6" />
		</svg>
	) : (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<rect x="9" y="9" width="11" height="11" rx="2" />
			<path d="M5 15V5a2 2 0 0 1 2-2h10" />
		</svg>
	)

const BlockDemoCanvas = ({ demo, runKey }: { demo: DemoT; runKey: number }) => {
	const stageRef = useRef<HTMLElement>(null)

	useLayoutEffect(() => {
		const stage = stageRef.current
		if (!stage) return
		stage.innerHTML = (demo.css ? `<style>${demo.css}</style>` : '') + withMediaBase(demo.html)
		if (demo.js) runDemoScript(demo.js, stage)
		return () => {
			stage.innerHTML = ''
		}
	}, [demo, runKey])

	return <z-row ref={stageRef as never} className="Example-stage" isFullWidth />
}

const resolveElementDocHref = (tag: string): string => `/docs/elements/${ELEMENT_PART_PARENTS[tag] ?? tag}`

export const BlockVariantCard = ({ block }: { block: BlockItemT }) => {
	const framework = useFramework()
	const sectionRef = useRef<HTMLElement>(null)
	const frameRef = useRef<HTMLDivElement>(null)
	const [isActivated, setIsActivated] = useState(() => {
		if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return true
		return window.location.hash === `#${block.id}`
	})
	const [demo, setDemo] = useState<DemoT | undefined>()
	const [demoCode, setDemoCode] = useState<DemoCodeT | undefined>()
	const [view, setView] = useState<'preview' | 'code'>('preview')
	const [viewport, setViewport] = useState<ViewportT>('desktop')
	const [customWidth, setCustomWidth] = useState<number>(768)
	const [iframeHeight, setIframeHeight] = useState<number>(420)
	const [fileIndex, setFileIndex] = useState(0)
	const [runKey, setRunKey] = useState(0)
	const [isCopiedCode, setIsCopiedCode] = useState(false)
	const [isCopiedAi, setIsCopiedAi] = useState(false)

	useEffect(() => {
		if (isActivated) return
		const node = sectionRef.current
		if (!node || typeof IntersectionObserver === 'undefined') {
			setIsActivated(true)
			return
		}
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					setIsActivated(true)
					observer.disconnect()
				}
			},
			{ rootMargin: '300px' }
		)
		observer.observe(node)
		return () => observer.disconnect()
	}, [isActivated])

	useEffect(() => {
		if (!isActivated) return
		let cancelled = false
		void loadDemo(block.demo).then((loaded) => {
			if (!cancelled) setDemo(loaded)
		})
		return () => {
			cancelled = true
		}
	}, [isActivated, block.demo])

	useEffect(() => {
		if (!demo || view !== 'code') return
		let cancelled = false
		void loadDemoCode(demo, framework).then((loaded) => {
			if (!cancelled) setDemoCode(loaded)
		})
		return () => {
			cancelled = true
		}
	}, [demo, view, framework])

	// Sync embedded iframe height from BlockPreviewPage via postMessage
	useEffect(() => {
		if (viewport === 'desktop') return
		const onMessage = (event: MessageEvent) => {
			if (event.data?.type === 'zest-block-height' && event.data?.id === block.id && typeof event.data.height === 'number') {
				setIframeHeight(Math.max(220, Math.min(2400, Math.ceil(event.data.height))))
			}
		}
		window.addEventListener('message', onMessage)
		return () => window.removeEventListener('message', onMessage)
	}, [viewport, block.id])

	const previewSrc = `${baseUrl}blocks/preview/${block.id}`
	const iframeWidth =
		viewport === 'tablet' ? VIEWPORT_WIDTHS.tablet : viewport === 'mobile' ? VIEWPORT_WIDTHS.mobile : customWidth

	const handleStartResize = (pointerEvent: React.PointerEvent<HTMLButtonElement>) => {
		pointerEvent.preventDefault()
		const startX = pointerEvent.clientX
		const startWidth = frameRef.current?.getBoundingClientRect().width ?? iframeWidth
		const onMove = (me: PointerEvent) => {
			const delta = (me.clientX - startX) * 2
			setViewport('custom')
			setCustomWidth(Math.max(320, Math.min(1280, Math.round(startWidth + delta))))
		}
		const onUp = () => {
			window.removeEventListener('pointermove', onMove)
			window.removeEventListener('pointerup', onUp)
		}
		window.addEventListener('pointermove', onMove)
		window.addEventListener('pointerup', onUp)
	}

	const files = demoCode?.files ?? []
	const activeFile = files[Math.min(fileIndex, Math.max(0, files.length - 1))]

	const copyCode = async () => {
		if (!activeFile) return
		try {
			await navigator.clipboard.writeText(activeFile.code)
			setIsCopiedCode(true)
			setTimeout(() => setIsCopiedCode(false), 1400)
		} catch {
			/* clipboard unavailable */
		}
	}

	const copyForAi = async () => {
		try {
			const response = await fetch(`${baseUrl}llms/blocks/${block.id}.txt`)
			if (!response.ok) return
			const text = await response.text()
			await navigator.clipboard.writeText(text)
			setIsCopiedAi(true)
			setTimeout(() => setIsCopiedAi(false), 1400)
		} catch {
			/* clipboard unavailable */
		}
	}

	const canvasClass = ['Example-canvas', block.isContained ? 'is-contained' : ''].filter(Boolean).join(' ')
	const uniqueDocTags = [...new Set(block.elements.map((tag) => ELEMENT_PART_PARENTS[tag] ?? tag))]

	return (
		<section ref={sectionRef} id={block.id} className="BlockVariant">
			<header className="BlockVariantHead">
				<div className="BlockVariantTitleRow">
					<h2 className="BlockVariantTitle">{block.title}</h2>
					<a href={`#${block.id}`} className="BlockVariantAnchor" aria-label={`Link to ${block.title}`}>
						#{block.id}
					</a>
				</div>
				<p className="BlockVariantSummary">{block.summary}</p>
				{uniqueDocTags.length > 0 && (
					<div className="BlocksElementPills" aria-label="Elements used">
						{uniqueDocTags.map((tag) => (
							<Link key={tag} href={resolveElementDocHref(tag)} className="BlocksElementPill">
								{tag}
							</Link>
						))}
					</div>
				)}
			</header>

			<div className="BlockVariantCard">
				<div className="BlockVariantToolbar">
					<div className="BlockVariantTabs" role="tablist" aria-label={`${block.title} view`}>
						<button
							type="button"
							role="tab"
							aria-selected={view === 'preview'}
							className={view === 'preview' ? 'BlockToolBtn is-active' : 'BlockToolBtn'}
							onClick={() => setView('preview')}
						>
							Preview
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={view === 'code'}
							className={view === 'code' ? 'BlockToolBtn is-active' : 'BlockToolBtn'}
							onClick={() => setView('code')}
						>
							Code
						</button>
					</div>

					{view === 'preview' && (
						<div className="BlockVariantViewport" role="group" aria-label="Preview viewport">
							<button
								type="button"
								className={viewport === 'desktop' ? 'BlockToolBtn is-active' : 'BlockToolBtn'}
								aria-pressed={viewport === 'desktop'}
								onClick={() => setViewport('desktop')}
							>
								Desktop
							</button>
							<button
								type="button"
								className={viewport === 'tablet' ? 'BlockToolBtn is-active' : 'BlockToolBtn'}
								aria-pressed={viewport === 'tablet'}
								onClick={() => setViewport('tablet')}
							>
								Tablet
							</button>
							<button
								type="button"
								className={viewport === 'mobile' ? 'BlockToolBtn is-active' : 'BlockToolBtn'}
								aria-pressed={viewport === 'mobile'}
								onClick={() => setViewport('mobile')}
							>
								Mobile
							</button>
							{viewport !== 'desktop' && <span className="BlockViewportBadge">{iframeWidth}px</span>}
						</div>
					)}

					<div className="BlockVariantActions">
						<button
							type="button"
							className={isCopiedAi ? 'BlockToolBtn is-done' : 'BlockToolBtn'}
							onClick={copyForAi}
							aria-label={isCopiedAi ? 'Copied AI recipe' : `Copy ${block.title} for AI`}
						>
							<CopyIcon isDone={isCopiedAi} />
							<span>{isCopiedAi ? 'Copied' : 'Copy AI'}</span>
						</button>
						<button
							type="button"
							className="BlockToolBtn is-icon"
							aria-label={`Open ${block.title} fullscreen`}
							title="Open fullscreen preview"
							onClick={() => window.open(previewSrc, '_blank', 'noopener,noreferrer')}
						>
							<ExternalIcon />
						</button>
						{view === 'preview' ? (
							<button
								type="button"
								className="BlockToolBtn is-icon"
								aria-label="Replay demo"
								title="Replay demo"
								onClick={() => setRunKey((k) => k + 1)}
							>
								<ReplayIcon />
							</button>
						) : (
							<button
								type="button"
								className={isCopiedCode ? 'BlockToolBtn is-icon is-done' : 'BlockToolBtn is-icon'}
								aria-label={isCopiedCode ? 'Copied' : `Copy ${activeFile?.name ?? 'code'}`}
								onClick={copyCode}
							>
								<CopyIcon isDone={isCopiedCode} />
							</button>
						)}
					</div>
				</div>

				{view === 'preview' ? (
					!isActivated || !demo ? (
						<div className="BlockPreviewPlaceholder">Loading preview…</div>
					) : viewport === 'desktop' ? (
						<z-grid className={canvasClass} alignsX="center" alignsY="center">
							<BlockDemoCanvas demo={demo} runKey={runKey} />
						</z-grid>
					) : (
						<div className="BlockIframeOuter">
							<div ref={frameRef} className="BlockIframeFrame" style={{ width: `${iframeWidth}px` }}>
								<iframe
									key={`${block.id}-${runKey}`}
									src={previewSrc}
									title={`${block.title} preview`}
									style={{ height: `${iframeHeight}px` }}
								/>
								<button
									type="button"
									className="BlockResizeHandle"
									aria-label="Drag to resize preview width"
									onPointerDown={handleStartResize}
								>
									<span className="BlockResizeGrip" aria-hidden="true" />
								</button>
							</div>
						</div>
					)
				) : (
					<div className="BlockCodePanel">
						{files.length > 0 && (
							<div className="BlockCodeFiles">
								<div className="BlockVariantTabs" role="tablist" aria-label="Files">
									{files.map((file, index) => (
										<button
											key={file.name}
											type="button"
											role="tab"
											aria-selected={file === activeFile}
											className={file === activeFile ? 'BlockToolBtn is-active' : 'BlockToolBtn'}
											onClick={() => setFileIndex(index)}
										>
											{file.name}
										</button>
									))}
								</div>
							</div>
						)}
						{demoCode?.isFallback && (
							<div className="BlockCodeNote">
								No {FRAMEWORK_LABELS[framework]} version of this block yet, so this is the plain HTML and JavaScript.
							</div>
						)}
						{activeFile ? (
							<z-code-block code={activeFile.code} language={activeFile.language} hasLineNumbers isHeaderHidden isFlush />
						) : (
							<div className="BlockPreviewPlaceholder">Loading code…</div>
						)}
					</div>
				)}
			</div>
		</section>
	)
}
