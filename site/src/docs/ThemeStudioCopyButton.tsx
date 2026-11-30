import { useEffect, useRef, useState } from 'react'
import './ThemeStudioCopyButton.css'

type CopyButtonPropsT = {
	text: string
	label: string
	ariaLabel?: string
	className?: string
}

// Tracks the last live-region announcement page-wide so VoiceOver still
// announces repeated identical messages via a trailing no-break space.
let lastAnnouncement = ''

const legacyCopy = (text: string): boolean => {
	const previousFocus = document.activeElement as HTMLElement | null
	const field = Object.assign(document.createElement('textarea'), { value: text })
	field.setAttribute('readonly', '')
	field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0'
	document.body.append(field)
	field.select()
	try {
		return document.execCommand('copy')
	} finally {
		field.remove()
		previousFocus?.focus({ preventScroll: true })
	}
}

const CopyIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<rect x="9" y="9" width="13" height="13" rx="2" />
		<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
	</svg>
)

const CheckIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<polyline points="20 6 9 17 4 12" />
	</svg>
)

export const StudioCopyButton = (props: CopyButtonPropsT) => {
	const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
	const [liveText, setLiveText] = useState('')
	const timerRef = useRef<number | null>(null)

	useEffect(() => {
		return () => {
			if (timerRef.current !== null) window.clearTimeout(timerRef.current)
		}
	}, [])

	const report = (ok: boolean) => {
		if (timerRef.current !== null) window.clearTimeout(timerRef.current)
		setStatus(ok ? 'copied' : 'failed')
		let message = ok ? 'Copied' : 'Copy failed'
		if (message === lastAnnouncement) message += '\u00A0'
		lastAnnouncement = message
		setLiveText('')
		window.requestAnimationFrame(() => setLiveText(message))
		timerRef.current = window.setTimeout(() => {
			setStatus('idle')
			setLiveText('')
			timerRef.current = null
		}, 2000)
	}

	const handleCopy = async () => {
		if (!props.text) return
		try {
			await navigator.clipboard.writeText(props.text)
			report(true)
		} catch {
			report(legacyCopy(props.text))
		}
	}

	return (
		<span className="StudioCopyWrap">
			<button
				type="button"
				className={props.className ? `StudioCopyBtn ${props.className}` : 'StudioCopyBtn'}
				aria-label={props.ariaLabel}
				data-copied={status === 'copied' ? '' : undefined}
				data-failed={status === 'failed' ? '' : undefined}
				onClick={handleCopy}
			>
				{status === 'copied' ? <CheckIcon /> : <CopyIcon />}
				<span>{status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : props.label}</span>
			</button>
			<span className="StudioCopyStatus" role="status">
				{liveText}
			</span>
		</span>
	)
}
