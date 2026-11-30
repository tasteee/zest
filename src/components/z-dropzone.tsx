import { customValidityProp, defineFormElement, useFormControl } from '../shared/form-control'
import type { FormValueT } from '../shared/form-control'
import { describedBy, renderDescriptions, srOnlyStyles } from '../shared/accessible'
import { enableFieldLink, useFieldLink } from '../shared/field-link'
import { resolveControlDisabled, useGroupContext } from '../shared/group-context'
import { c, css, event, useHost, useProp, useRef, useState } from 'atomico'
import { useLocale } from '../shared/locale'
import { listOf, objectOf } from '../shared/prop-types'

/*
 * z-dropzone, a file drop area with click-to-browse and validation. Unlike the
 * pointer-based z-drag-drop engine, this uses the native HTML5 drag events on
 * purpose, since that's the only way to receive files dragged in from the OS.
 * Files are validated against `accept` / `max-size` / `max-files` / `multiple`
 * before `drop` fires; anything rejected comes back on `reject` with a reason.
 *
 *   <z-dropzone accept="image/*,.pdf" multiple max-size="5000000"
 *     @drop=${e => …e.detail.files}></z-dropzone>
 *
 * Style the drag state via the reflected `data-state` attribute (`over`/`reject`)
 * or the exposed parts. Slot custom content, or use the default dashed well.
 */
const styles = css`
	:host {
		display: block;
	}
	.zone {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		padding: var(--z-dropzone-padding, var(--space-8) var(--space-6));
		text-align: center;
		border: 1.5px dashed var(--z-dropzone-border-color, var(--border-default));
		border-radius: var(--z-dropzone-radius, var(--radius-lg));
		background: var(--z-dropzone-bg, var(--surface-default));
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			border-color var(--motion-fast) var(--ease-enter),
			background var(--motion-fast) var(--ease-enter);
	}
	.zone:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset);
	}
	:host([data-state='over']) .zone {
		border-color: var(--tone);
		background: color-mix(in oklch, var(--tone) 10%, transparent);
		color: var(--text-primary);
	}
	:host([data-state='reject']) .zone,
	:host(:state(user-invalid)) .zone {
		border-color: var(--status-danger);
		background: color-mix(in oklch, var(--status-danger) 10%, transparent);
	}
	:host([is-disabled]) .zone,
	.zone.is-disabled {
		opacity: 0.5;
		pointer-events: none;
	}
	input {
		display: none;
	}
	.selected {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3);
		padding: var(--space-3-5) var(--space-4);
		border: var(--control-border-width) solid color-mix(in oklab, var(--tone) 32%, var(--border-default));
		border-radius: var(--z-dropzone-radius, var(--radius-lg));
		background: color-mix(in oklab, var(--tone) 7%, var(--surface-default));
		color: var(--text-primary);
	}
	.selected-name {
		overflow: hidden;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		text-align: start;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.clear {
		flex: 0 0 auto;
		width: 1.875rem;
		height: 1.875rem;
		border: 0;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		font-size: var(--font-size-xl);
		line-height: var(--line-height-none);
	}
	.clear:hover {
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-primary);
	}
	.hint {
		font-size: var(--font-size-xs);
	}
	.file-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-1-5);
		margin-top: var(--space-2);
	}
	.file-row {
		display: flex;
		align-items: center;
		gap: var(--space-2-5);
		padding: var(--space-2) var(--space-2-5);
		border: var(--control-border-width) solid var(--border-default);
		border-radius: var(--radius-md);
		background: var(--control-surface);
	}
	.thumb {
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius-sm);
		object-fit: cover;
		flex-shrink: 0;
		background: var(--surface-subtle);
	}
	.file-meta {
		display: flex;
		flex-direction: column;
		min-width: 0;
		flex: 1 1 auto;
		gap: 2px;
	}
	.file-name {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.file-size {
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
		font-variant-numeric: tabular-nums;
	}
	.progress-track {
		height: 3px;
		width: 100%;
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--text-primary) 10%, transparent);
		overflow: hidden;
		margin-top: 2px;
	}
	.progress-bar {
		height: 100%;
		background: var(--accent-primary);
		transition: width var(--motion-fast) var(--ease-enter);
	}
`

const formatFileSize = (bytes: number): string => {
	if (bytes < 1024) return `${bytes} B`
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const matchesAccept = (file: File, accept: string): boolean => {
	const tokens = accept
		.split(',')
		.map((t) => t.trim().toLowerCase())
		.filter(Boolean)
	if (!tokens.length) return true
	const name = file.name.toLowerCase()
	const mime = file.type.toLowerCase()
	return tokens.some((tok) => {
		if (tok.startsWith('.')) return name.endsWith(tok)
		if (tok.endsWith('/*')) return mime.startsWith(tok.slice(0, -1))
		return mime === tok
	})
}

const buildFormValue = (name: string | undefined, files: File[]): FormValueT => {
	if (!files.length) return null
	if (files.length === 1 || !name) return files[0]
	const data = new FormData()
	for (const file of files) data.append(name, file)
	return data
}

export const ZDropzone = c(
	(props) => {
		const t = useLocale()
		const host = useHost()
		const inputRef = useRef<HTMLInputElement>()
		const zoneRef = useRef<HTMLDivElement>()
		const [depth, setDepth] = useState(0)
		const [filesProp, setFilesProp] = useProp<File[]>('files')
		const selectedFiles = Array.isArray(filesProp) ? filesProp : []
		const inherited = useGroupContext()

		const ownDisabled = resolveControlDisabled(props.isDisabled, inherited)
		const { isFormDisabled, isInvalid, isUserInvalid, validationMessage, markInteracted } = useFormControl({
			value: buildFormValue(props.name, selectedFiles),
			isDisabled: ownDisabled,
			control: zoneRef,
			validity: props.isRequired && selectedFiles.length === 0
				? { flags: { valueMissing: true }, message: t('fileRequired') }
				: undefined,
			onReset: () => setFilesProp([])
		})
		const isDisabled = resolveControlDisabled(props.isDisabled, inherited, isFormDisabled)
		const { accessibleName, descriptionText, errorText } = useFieldLink({
			isRequired: props.isRequired,
			isDisabled,
			isInvalid,
			isUserInvalid,
			validationMessage
		})
		const describedById = describedBy(descriptionText, errorText)

		const setState = (v: string | null) => {
			const el = host.current as HTMLElement
			if (v) el.setAttribute('data-state', v)
			else el.removeAttribute('data-state')
		}

		const validate = (fileList: FileList | File[]): { files: File[]; reason?: string } => {
			let files = [...fileList]
			const accept = (props.accept as string) || ''
			if (accept) {
				const bad = files.find((f) => !matchesAccept(f, accept))
				if (bad) return { files: [], reason: t('fileTypeNotAccepted', { name: bad.name }) }
			}
			if (props.maxSize) {
				const big = files.find((f) => f.size > (props.maxSize as number))
				if (big) return { files: [], reason: t('fileTooLarge', { name: big.name }) }
			}
			if (!props.isMultiple) files = files.slice(0, 1)
			if (props.maxFiles && files.length > (props.maxFiles as number))
				return { files: [], reason: t('tooManyFiles', { max: props.maxFiles as number }) }
			return { files }
		}

		const commit = (fileList: FileList | File[]) => {
			const { files, reason } = validate(fileList)
			markInteracted()
			if (reason) {
				props.reject({ files: [...fileList], reason })
			} else {
				setFilesProp(files)
				props.drop({ files })
			}
		}

		const onDragEnter = (e: DragEvent) => {
			e.preventDefault()
			if (isDisabled) return
			setDepth((d) => d + 1)
			// dataTransfer.items types aren't file contents yet, so optimistically show "over"
			setState('over')
		}
		const onDragOver = (e: DragEvent) => {
			e.preventDefault()
		}
		const onDragLeave = (e: DragEvent) => {
			e.preventDefault()
			setDepth((d) => {
				const next = d - 1
				if (next <= 0) setState(null)
				return Math.max(0, next)
			})
		}
		const onDrop = (e: DragEvent) => {
			e.preventDefault()
			setDepth(0)
			setState(null)
			if (isDisabled) return
			if (e.dataTransfer?.files?.length) commit(e.dataTransfer.files)
		}

		const openPicker = () => {
			if (isDisabled) return
			inputRef.current?.click()
		}
		// The drop area is a button to the keyboard: Enter or Space opens the picker.
		const onZoneKeyDown = (e: KeyboardEvent) => {
			const isActivation = e.key === 'Enter' || e.key === ' '
			if (!isActivation) return
			e.preventDefault()
			openPicker()
		}
		const onPick = (e: Event) => {
			const input = e.target as HTMLInputElement
			if (input.files?.length) commit(input.files)
			input.value = ''
		}
		const clear = (e: MouseEvent) => {
			e.stopPropagation()
			if (isDisabled) return
			markInteracted()
			setFilesProp([])
			props.clear()
		}
		const removeOne = (index: number) => {
			if (isDisabled) return
			const target = selectedFiles[index]
			if (!target) return
			markInteracted()
			const next = selectedFiles.filter((_, i) => i !== index)
			setFilesProp(next)
			props.remove({ file: target, files: next })
			if (next.length === 0) props.clear()
		}
		const progressMap = (props.progress && typeof props.progress === 'object' ? props.progress : {}) as Record<string, number>
		const showList = Boolean(props.doesShowList)

		return (
			<host
				shadowDom={{ delegatesFocus: true }}
				ondragenter={onDragEnter}
				ondragover={onDragOver}
				ondragleave={onDragLeave}
				ondrop={onDrop}
			>
				{selectedFiles.length && !showList ? (
					<div class="selected" part="base selected">
						<span class="selected-name" part="label" title={selectedFiles.map((file) => file.name).join(', ')}>
							{selectedFiles.length === 1 ? selectedFiles[0].name : t('filesSelected', { count: selectedFiles.length })}
						</span>
						<button class="clear" part="close" type="button" disabled={isDisabled} aria-label={t('removeSelectedFiles')} onclick={clear}>
							×
						</button>
					</div>
				) : (
					<div
						ref={zoneRef}
						class={isDisabled ? 'zone is-disabled' : 'zone'}
						part="base zone"
						role="button"
						tabindex={isDisabled ? -1 : 0}
						aria-disabled={isDisabled ? 'true' : undefined}
						aria-label={accessibleName || undefined}
						aria-describedby={describedById}
						aria-invalid={isUserInvalid ? 'true' : undefined}
						onclick={openPicker}
						onkeydown={onZoneKeyDown}
					>
						<slot>
							<span>{t('dropFilesHere')}</span>
							{props.accept && <span class="hint" part="description">{props.accept as string}</span>}
						</slot>
					</div>
				)}
				{showList && selectedFiles.length > 0 && (
					<div class="file-list" role="list">
						{selectedFiles.map((file, idx) => {
							const pct = progressMap[file.name]
							const thumbUrl = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' && file.type.startsWith('image/')
								? URL.createObjectURL(file)
								: null
							return (
								<div key={`${file.name}-${idx}`} class="file-row" part="row" role="listitem">
									{thumbUrl && <img class="thumb" src={thumbUrl} alt="" onload={() => URL.revokeObjectURL(thumbUrl)} />}
									<div class="file-meta">
										<span class="file-name">{file.name}</span>
										<span class="file-size">{formatFileSize(file.size)}</span>
										{typeof pct === 'number' && (
											<div class="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
												<div class="progress-bar" style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
											</div>
										)}
									</div>
									<button
										class="clear"
										part="close"
										type="button"
										disabled={isDisabled}
										aria-label={t('removeItem', { label: file.name })}
										onclick={() => removeOne(idx)}
									>
										×
									</button>
								</div>
							)
						})}
					</div>
				)}
				<input
					ref={inputRef}
					type="file"
					disabled={isDisabled}
					accept={(props.accept as string) || undefined}
					multiple={Boolean(props.isMultiple)}
					onchange={onPick}
				/>
				{renderDescriptions(descriptionText, errorText)}
			</host>
		)
	},
	{
		form: true,
		props: {
			name: { type: String, reflect: true },
			accept: { type: String, reflect: true },
			isMultiple: { type: Boolean, reflect: true },
			maxSize: { type: Number, reflect: true },
			maxFiles: { type: Number, reflect: true },
			isRequired: { type: Boolean, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			doesShowList: { type: Boolean, reflect: true },
			...customValidityProp,
			files: { type: listOf<File>() },
			progress: { type: objectOf<Record<string, number>>() },
			drop: event<{ files: File[] }>({ bubbles: true, composed: true }),
			remove: event<{ file: File; files: File[] }>({ bubbles: true, composed: true }),
			clear: event<void>({ bubbles: true, composed: true }),
			reject: event<{ files: File[]; reason: string }>({ bubbles: true, composed: true })
		},
		styles: [styles, srOnlyStyles]
	}
)

enableFieldLink(ZDropzone)
defineFormElement('z-dropzone', ZDropzone)
