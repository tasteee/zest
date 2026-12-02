import { defineElement } from '../shared/define-element'
import { c, css, event } from 'atomico'
import { oneOf } from '../shared/prop-types'
import { useLocale } from '../shared/locale'
import { formatFileSize, renderFileCategoryIcon, resolveFileCategory } from '../shared/file-meta'

/*
 * z-file-attachment — rich file attachment card with MIME/extension icon or
 * image thumbnail, file metadata, upload progress/error/retry states, download
 * link, optional remove action, and custom trailing `actions` slot.
 */

const styles = css`
	:host {
		display: block;
		font-family: var(--font-sans);
	}
	:host([is-hidden]) {
		display: none;
	}
	.base {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-width: 12rem;
		max-width: 100%;
		box-sizing: border-box;
		border-radius: var(--z-file-attachment-radius, var(--radius-md));
		border: var(--control-border-width, 1px) solid var(--z-file-attachment-border, var(--border-default));
		background: var(--z-file-attachment-bg, var(--surface-default));
		padding: var(--space-2-5) var(--space-3);
		overflow: hidden;
		transition: border-color var(--motion-fast) var(--ease-enter);
	}
	:host([kind='filled']) .base {
		background: var(--z-file-attachment-bg, var(--surface-subtle));
		border-color: transparent;
	}
	:host([kind='subtle']) .base {
		background: var(--z-file-attachment-bg, color-mix(in oklch, var(--text-primary) 4%, transparent));
		border-color: transparent;
	}
	:host([status='error']) .base {
		border-color: var(--status-danger);
		background: color-mix(in oklab, var(--status-danger) 6%, var(--surface-default));
	}
	.icon {
		flex: 0 0 auto;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: var(--radius-sm);
		background: color-mix(in oklch, var(--accent-primary) 12%, transparent);
		color: var(--accent-primary);
		display: inline-flex;
		align-items: center;
		justify-content: center;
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
		width: 1.25rem;
		height: 1.25rem;
		stroke: currentColor;
		fill: none;
		stroke-width: var(--icon-stroke-width, 2);
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.meta {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.title {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		color: var(--text-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: var(--leading-snug);
	}
	.description {
		font-size: var(--font-size-xs);
		color: var(--text-secondary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: var(--leading-snug);
	}
	:host([status='error']) .description {
		color: var(--status-danger);
	}
	.actions {
		flex: 0 0 auto;
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
	}
	.action-btn {
		position: relative;
		flex: 0 0 auto;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2rem;
		height: 2rem;
		border-radius: var(--radius-sm);
		border: none;
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		text-decoration: none;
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
		background: color-mix(in oklch, var(--text-primary) 8%, transparent);
		color: var(--text-primary);
	}
	.action-btn:focus-visible {
		outline: 2px solid var(--border-focus);
		outline-offset: var(--focus-ring-offset, 0px);
	}
	.action-btn svg {
		width: 1rem;
		height: 1rem;
		stroke: currentColor;
		fill: none;
		stroke-width: var(--icon-stroke-width, 2);
		stroke-linecap: round;
		stroke-linejoin: round;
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

export const ZFileAttachment = c(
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
					<div class="actions" part="actions">
						<slot name="actions" />
						{isError && (
							<button
								class="action-btn"
								type="button"
								aria-label={t('retryUpload')}
								onclick={() => props.retry({ name: props.name, value: props.value })}
							>
								<svg viewBox="0 0 24 24">
									<path d="M21 12a9 9 0 1 1-2.64-6.36" />
									<path d="M21 3v6h-6" />
								</svg>
							</button>
						)}
						{props.href && !isError && !isUploading && (
							<a
								class="action-btn"
								href={props.href}
								download={props.name || ''}
								aria-label={t('downloadFile', { name: props.name || t('files') })}
							>
								<svg viewBox="0 0 24 24">
									<path d="M12 4v12M6 12l6 6 6-6" />
									<path d="M4 20h16" />
								</svg>
							</a>
						)}
						{props.isRemovable && (
							<button
								class="action-btn"
								part="close"
								type="button"
								aria-label={t('removeFile', { name: props.name || t('files') })}
								onclick={() => props.remove({ name: props.name, value: props.value })}
							>
								<svg viewBox="0 0 24 24">
									<path d="M6 6l12 12M18 6l-12 12" />
								</svg>
							</button>
						)}
					</div>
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
			href: { type: String, reflect: true },
			thumbnail: { type: String, reflect: true },
			value: { type: String, reflect: true },
			kind: { type: oneOf('outline', 'filled', 'subtle'), reflect: true, value: () => 'outline' as 'outline' | 'filled' | 'subtle' },
			status: { type: oneOf('ready', 'uploading', 'error'), reflect: true, value: () => 'ready' as 'ready' | 'uploading' | 'error' },
			progress: { type: Number, reflect: true },
			errorMessage: { type: String, reflect: true },
			isRemovable: { type: Boolean, reflect: true },
			isHidden: { type: Boolean, reflect: true },
			remove: event<{ name?: string; value?: string }>({ bubbles: true, composed: true }),
			retry: event<{ name?: string; value?: string }>({ bubbles: true, composed: true })
		},
		styles
	}
)

defineElement('z-file-attachment', ZFileAttachment)
