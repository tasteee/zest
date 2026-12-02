import { defineElement } from '../shared/define-element'
import { c, css, event } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { formatFileSize, renderFileCategoryIcon, resolveFileCategory } from '../shared/file-meta'

/*
 * z-attachment-chip — compact staged-file chip for upload queues, dropzones,
 * and composers. Shows a thumbnail or smart MIME/extension icon, file name,
 * formatted size, upload progress bar, error/retry state, and remove button.
 */

const styles = css`
	:host {
		display: inline-block;
		vertical-align: top;
		font-family: var(--font-sans);
	}
	:host([is-hidden]) {
		display: none;
	}
	:host([is-disabled]) {
		opacity: 0.55;
		pointer-events: none;
	}
	.base {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		max-width: 16rem;
		box-sizing: border-box;
		border: var(--control-border-width, 1px) solid var(--z-attachment-chip-border, var(--border-default));
		border-radius: var(--z-attachment-chip-radius, var(--radius-md));
		background: var(--z-attachment-chip-bg, var(--surface-default));
		padding: var(--space-1-5) var(--space-2);
		overflow: hidden;
	}
	:host([status='error']) .base {
		border-color: var(--status-danger);
		background: color-mix(in oklab, var(--status-danger) 6%, var(--surface-default));
	}
	.icon {
		flex: 0 0 auto;
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--text-primary) 7%, transparent);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: var(--text-secondary);
		overflow: hidden;
	}
	:host([status='error']) .icon {
		background: color-mix(in oklch, var(--status-danger) 14%, transparent);
		color: var(--status-danger);
	}
	.icon img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.icon svg {
		width: 1.05rem;
		height: 1.05rem;
		stroke: currentColor;
		fill: none;
		stroke-width: var(--icon-stroke-width, 2);
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.meta {
		min-width: 0;
		flex: 1;
	}
	.title {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: var(--leading-snug);
	}
	.description {
		font-size: var(--font-size-2xs);
		color: var(--text-secondary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: var(--leading-snug);
	}
	:host([status='error']) .description {
		color: var(--status-danger);
	}
	.action-btn {
		position: relative;
		flex: 0 0 auto;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.25rem;
		height: 1.25rem;
		border: none;
		border-radius: var(--radius-full);
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-secondary);
		cursor: pointer;
		padding: 0;
		transition:
			background var(--motion-fast) var(--ease-enter),
			color var(--motion-fast) var(--ease-enter);
	}
	@media (pointer: coarse) {
		.action-btn::after {
			content: '';
			position: absolute;
			inset: -6px;
		}
	}
	.action-btn:hover {
		background: color-mix(in oklch, var(--text-primary) 14%, transparent);
		color: var(--text-primary);
	}
	.action-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset, 0px);
	}
	.action-btn svg {
		width: 0.7rem;
		height: 0.7rem;
		stroke: currentColor;
		stroke-width: 2.25;
		stroke-linecap: round;
		stroke-linejoin: round;
		fill: none;
	}
	.progress {
		position: absolute;
		inset-inline-start: 0;
		inset-block-end: 0;
		height: 2px;
		background: var(--accent-primary);
		transition: width var(--motion-base) var(--ease-enter);
	}
`

export const ZAttachmentChip = c(
	(props) => {
		const t = useLocale()
		const category = resolveFileCategory(props.type, props.name)
		const formattedSize = formatFileSize(props.fileSize)
		const progress = props.progress != null ? Math.max(0, Math.min(100, Number(props.progress))) : undefined
		const isError = props.status === 'error'
		const isUploading = props.status === 'uploading' || (progress != null && progress < 100 && !isError)
		const subtitle = isError
			? props.errorMessage || formattedSize
			: isUploading && progress != null
				? `${formattedSize ? `${formattedSize} · ` : ''}${Math.round(progress)}%`
				: formattedSize

		return (
			<host shadowDom>
				<div class="base" part="base">
					<span class="icon" part="icon" aria-hidden={props.thumbnail ? undefined : 'true'}>
						{props.thumbnail ? (
							<img src={props.thumbnail} alt={props.name || ''} />
						) : (
							<svg viewBox="0 0 24 24">{renderFileCategoryIcon(category)}</svg>
						)}
					</span>
					<div class="meta">
						<div class="title" part="title" title={props.name || ''}>
							{props.name}
						</div>
						{subtitle && (
							<div class="description" part="description">
								{subtitle}
							</div>
						)}
					</div>
					{isError && !props.isReadonly && (
						<button
							class="action-btn"
							type="button"
							disabled={props.isDisabled}
							aria-label={t('retryUpload')}
							onclick={() => props.retry({ value: props.value, name: props.name })}
						>
							<svg viewBox="0 0 24 24">
								<path d="M21 12a9 9 0 1 1-2.64-6.36" />
								<path d="M21 3v6h-6" />
							</svg>
						</button>
					)}
					{!props.isReadonly && (
						<button
							class="action-btn"
							part="close"
							type="button"
							disabled={props.isDisabled}
							aria-label={t('removeFile', { name: props.name || t('files') })}
							onclick={() => props.remove({ value: props.value, name: props.name })}
						>
							<svg viewBox="0 0 12 12">
								<path d="M3 3l6 6M9 3l-6 6" />
							</svg>
						</button>
					)}
					{isUploading && progress != null && (
						<span class="progress" part="progress" style={{ width: `${progress}%` }} />
					)}
				</div>
			</host>
		)
	},
	{
		props: {
			name: { type: String, reflect: true },
			fileSize: { type: String, reflect: true },
			type: { type: String, reflect: true },
			thumbnail: { type: String, reflect: true },
			value: { type: String, reflect: true },
			status: { type: oneOf('ready', 'uploading', 'error'), reflect: true, value: () => 'ready' as 'ready' | 'uploading' | 'error' },
			progress: { type: Number, reflect: true },
			errorMessage: { type: String, reflect: true },
			isDisabled: { type: Boolean, reflect: true },
			isReadonly: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			remove: event<{ value?: string; name?: string }>({ bubbles: true, composed: true }),
			retry: event<{ value?: string; name?: string }>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-attachment-chip', ZAttachmentChip)
