import { Article, Code, RefTable } from '@app/docs/Prose'
import { DocExample } from '@app/docs/DocExample'

const DURATIONS = [
	['--motion-instant', '80ms', 'Hover, press, color changes'],
	['--motion-fast', '140ms', 'Tooltips, menus, popovers'],
	['--motion-base', '200ms', 'Dialogs, toasts, command palette'],
	['--motion-slow', '280ms', 'Sheets and drawers (edge-anchored, travel far)']
]

const EXITS = [
	['--motion-exit-fast', '100ms', 'Floating surfaces, menus'],
	['--motion-exit-base', '140ms', 'Dialogs, toasts'],
	['--motion-exit-slow', '200ms', 'Sheets, drawers']
]

const CURVES = [
	['--ease-enter', 'cubic-bezier(0.22, 1, 0.36, 1)', 'Enter a view or open a panel.'],
	['--ease-exit', 'cubic-bezier(0.3, 0, 0.7, 0.4)', 'Dismiss a panel.'],
	['--ease-move', 'cubic-bezier(0.65, 0, 0.35, 1)', 'Move between two positions.']
]

export const Motion = () => (
	<Article
		eyebrow="Foundations"
		title="Motion"
		lede="Short transitions suit small changes like a hover. A drawer crossing the screen needs more time."
	>
		<DocExample demo="system/motion-exits" title="Compare opening and closing speeds" />
		<z-heading className="DocsHeading2" tag="h2" size="xs">Durations</z-heading>
		<RefTable head={['Token', 'Value', 'Use for']} rows={DURATIONS} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Exits</z-heading>
		<RefTable head={['Token', 'Value', 'Use for']} rows={EXITS} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Curves</z-heading>
		<RefTable head={['Token', 'Value', 'Character']} rows={CURVES} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Reduced motion</z-heading>
		<z-text>
			Multiply travel distance by <code>--motion-travel</code>. With reduced motion enabled the multiplier becomes 0
			and <code>--motion-scale-from</code> becomes 1. The panel below fades without sliding.
		</z-text>
		<Code
			language="css"
			code={`
.panel {
  opacity: 0;
  translate: 0 calc(var(--motion-distance-md) * var(--motion-travel));
  transition:
    opacity var(--motion-exit-base) var(--ease-exit),
    translate var(--motion-exit-base) var(--ease-exit);
}

.panel[data-state='open'] {
  opacity: 1;
  translate: 0 0;
  transition:
    opacity var(--motion-base) var(--ease-enter),
    translate var(--motion-base) var(--ease-enter);
}
`}
		/>
	</Article>
)
