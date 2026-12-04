import { useRef, useState } from 'react'
import { Crop, DownloadSimple } from '@phosphor-icons/react'
import type { ImageCropperMethodsT } from '@tasteee/zest'

const covers = [
	{ file: 'dunes', label: 'Dunes', alt: 'Sun setting over terracotta dunes' },
	{ file: 'dusk', label: 'Dusk', alt: 'Layered hills at dusk' }
]

export const ShowcaseWorkbench = () => {
	const [cover, setCover] = useState(covers[0])
	const [ready, setReady] = useState(false)
	const [error, setError] = useState('')
	const cropper = useRef<HTMLElement & ImageCropperMethodsT>(null)
	const exportCover = () => {
		const url = cropper.current?.toDataURL('image/png')
		if (!url) {
			setError('The artwork is still loading. Try exporting again.')
			return
		}
		setError('')
		const link = document.createElement('a')
		link.href = url
		link.download = cover.file + '-cover.png'
		link.click()
	}

	return (
		<div className="CoverStudio">
			<header className="StudioBar">
				<span><Crop weight="bold" /> Cover studio</span>
				<small>Fieldwork / Issue 04</small>
			</header>
			<div className="StudioBody">
				<div className="StudioTitle"><h2>Cover artwork</h2><z-badge size="sm">16:9</z-badge></div>
				<z-image-cropper key={cover.file} ref={cropper as never} aspect="16/9" zoom={1.48}
					src={import.meta.env.BASE_URL + 'media/' + cover.file + '.jpg'} alt={cover.alt}
					onload={() => setReady(true)} />
				<div className="StudioTools">
					<z-select aria-label="Cover artwork" size="sm" value={cover.file}
						options={covers.map(item => ({ value: item.file, label: item.label }))}
						onchange={(event: CustomEvent<{value: string}>) => {
							const next = covers.find(item => item.file === event.detail.value)
							if (next && next !== cover) {
								setReady(false)
								setError('')
								setCover(next)
							}
						}} />
					<z-button size="sm" kind="outline" isDisabled={!ready} onClick={exportCover}>
						<DownloadSimple slot="start" /> Export crop
					</z-button>
				</div>
				{error && <z-alert tone="warning">{error}</z-alert>}
			</div>
		</div>
	)
}
