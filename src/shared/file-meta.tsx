export type FileCategoryT = 'image' | 'video' | 'audio' | 'archive' | 'sheet' | 'code' | 'pdf' | 'document'

const EXT_CATEGORY: Record<string, FileCategoryT> = {
	png: 'image', jpg: 'image', jpeg: 'image', gif: 'image', webp: 'image', svg: 'image', avif: 'image', heic: 'image',
	mp4: 'video', mov: 'video', webm: 'video', mkv: 'video', avi: 'video',
	mp3: 'audio', wav: 'audio', flac: 'audio', aac: 'audio', ogg: 'audio', m4a: 'audio',
	zip: 'archive', tar: 'archive', gz: 'archive', tgz: 'archive', '7z': 'archive', rar: 'archive',
	csv: 'sheet', xls: 'sheet', xlsx: 'sheet', numbers: 'sheet', ods: 'sheet',
	ts: 'code', tsx: 'code', js: 'code', jsx: 'code', json: 'code', html: 'code', css: 'code', py: 'code', rs: 'code', go: 'code', md: 'code', yml: 'code', yaml: 'code',
	pdf: 'pdf'
}

export const resolveFileCategory = (type?: unknown, name?: unknown): FileCategoryT => {
	const raw = String(type ?? '').trim().toLowerCase()
	if (raw) {
		if (raw === 'image' || raw.startsWith('image/')) return 'image'
		if (raw === 'video' || raw.startsWith('video/')) return 'video'
		if (raw === 'audio' || raw.startsWith('audio/')) return 'audio'
		if (raw === 'pdf' || raw.includes('pdf')) return 'pdf'
		if (raw === 'archive' || /zip|compressed|tar|gzip|7z|rar/.test(raw)) return 'archive'
		if (raw === 'sheet' || /sheet|csv|excel/.test(raw)) return 'sheet'
		if (raw === 'code' || /json|javascript|typescript|xml|html|css|code/.test(raw)) return 'code'
	}
	const fileName = String(name ?? '').trim().toLowerCase()
	const dot = fileName.lastIndexOf('.')
	if (dot > 0 && dot < fileName.length - 1) {
		const ext = fileName.slice(dot + 1)
		if (EXT_CATEGORY[ext]) return EXT_CATEGORY[ext]
	}
	return 'document'
}

export const formatFileSize = (raw: unknown): string => {
	if (raw == null || raw === '') return ''
	const n = Number(raw)
	if (!Number.isFinite(n) || n < 0) return String(raw)
	if (n < 1024) return `${n} B`
	if (n < 1024 * 1024) return `${(n / 1024).toFixed(1).replace(/\.0$/, '')} KB`
	if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1).replace(/\.0$/, '')} MB`
	return `${(n / (1024 * 1024 * 1024)).toFixed(2).replace(/\.?0+$/, '')} GB`
}

export const renderFileCategoryIcon = (category: FileCategoryT) => {
	switch (category) {
		case 'image':
			return (
				<>
					<rect x="3" y="3" width="18" height="18" rx="2" />
					<circle cx="9" cy="9" r="2" />
					<path d="M21 15l-5-5L5 21" />
				</>
			)
		case 'video':
			return (
				<>
					<rect x="2" y="4" width="15" height="16" rx="2" />
					<path d="M17 9l5-3v12l-5-3" />
				</>
			)
		case 'audio':
			return (
				<>
					<path d="M9 18V5l12-2v13" />
					<circle cx="6" cy="18" r="3" />
					<circle cx="18" cy="16" r="3" />
				</>
			)
		case 'archive':
			return (
				<>
					<rect x="3" y="4" width="18" height="16" rx="2" />
					<path d="M3 9h18" />
					<path d="M10 13h4" />
				</>
			)
		case 'sheet':
			return (
				<>
					<rect x="3" y="3" width="18" height="18" rx="2" />
					<path d="M3 9h18M3 15h18M9 3v18" />
				</>
			)
		case 'code':
			return (
				<>
					<path d="M9 9l-3 3 3 3" />
					<path d="M15 9l3 3-3 3" />
					<path d="M13 7l-2 10" />
				</>
			)
		case 'pdf':
		case 'document':
		default:
			return (
				<>
					<path d="M14 3v5h5" />
					<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
					<path d="M8 13h8M8 17h5" />
				</>
			)
	}
}
