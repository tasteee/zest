import { DocsHero, DocsSectionHead } from '@app/docs/DocsChrome'

export const Typography = () => (
	<z-box className="DocsPage">
		<DocsHero
			eyebrow="Foundations"
			title="Typography"
		>
			<nav className="DocsSubnav">
				<a href="#tokens">Size Tokens</a>
				<a href="#scale">Headings</a>
				<a href="#text">Body &amp; Labels</a>
			</nav>
		</DocsHero>


		{/* ── TOKENS ── */}
		<section className="section" id="tokens">
			<DocsSectionHead tone="primary">Size Tokens</DocsSectionHead>
			<z-text className="section-sub">Change <code className="inline">--base-font-size</code> to resize the type scale.</z-text>
			{['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl'].map((step) => (
				<z-grid className="scale-row" key={step}>
					<z-box className="scale-meta">
						<span className="token">--font-size-{step}</span>
					</z-box>
					<z-box className="scale-sample">
						<span style={{ fontSize: 'var(--font-size-' + step + ')', lineHeight: 1.2 }}>Project files</span>
					</z-box>
				</z-grid>
			))}
		</section>

		{/* ── THE SCALE ── */}
		<section className="section" id="scale">
			<DocsSectionHead tone="secondary">Headings</DocsSectionHead>
			<z-text className="section-sub">By default, size determines the heading level. Set <code className="inline">tag</code> to keep the correct level when you change size.</z-text>

			{HEADINGS.map((h) => (
				<z-grid className="scale-row" key={h.token}>
					<z-box className="scale-meta">
						<span className="token">size="{h.token}"</span>
						{h.meta}
					</z-box>
					<z-box className="scale-sample">
						<z-heading size={h.token}>{h.sample}</z-heading>
					</z-box>
				</z-grid>
			))}
		</section>

		{/* ── BODY, LABELS, EYEBROWS ── */}
		<section className="section" id="text">
			<DocsSectionHead tone="tertiary">Body and labels</DocsSectionHead>
			<z-text className="section-sub">Use <code className="inline">z-text</code> for paragraphs and <code className="inline">z-inline</code> for a phrase within a paragraph.</z-text>

			<z-box className="micro">Body, z-text</z-box>
			{BODY.map((b) => (
				<z-grid className="scale-row" key={b.token}>
					<z-box className="scale-meta">
						<span className="token">size="{b.token}"</span>
						{b.meta}
					</z-box>
					<z-box className="scale-sample">
						<z-text size={b.token} color={b.muted ? 'muted' : undefined}>
							{b.sample}
						</z-text>
					</z-box>
				</z-grid>
			))}

			<z-box className="micro" style={{ marginTop: '3.5rem' }}>Labels</z-box>
			<z-grid className="scale-row">
				<span className="token">z-label</span>
				<z-label>Last updated</z-label>
			</z-grid>
			<z-grid className="scale-row">
				<span className="token">z-subheading</span>
				<z-subheading size="sm">Project settings</z-subheading>
			</z-grid>
			<z-box className="micro" style={{ marginTop: '3.5rem' }}>
				Weight
			</z-box>
			{WEIGHTS.map((w) => (
				<z-grid className="scale-row" key={w.weight}>
					<z-box className="scale-meta">
						<span className="token">weight="{w.weight}"</span>
						{w.meta}
					</z-box>
					<z-box className="scale-sample">
						<z-text size="lg" weight={w.weight}>
							{w.sample}
						</z-text>
					</z-box>
				</z-grid>
			))}

			<z-box className="micro" style={{ marginTop: '3.5rem' }}>
				Style
			</z-box>
			<z-grid className="scale-row">
				<z-box className="scale-meta">
					<span className="token">is-italic</span>
				</z-box>
				<z-box className="scale-sample">
					<z-text size="lg" isItalic>
						Italic for emphasis and terms
					</z-text>
				</z-box>
			</z-grid>
			<z-grid className="scale-row">
				<z-box className="scale-meta">
					<span className="token">is-underlined</span>
				</z-box>
				<z-box className="scale-sample">
					<z-text size="lg" isUnderlined>
						Underlined
					</z-text>
				</z-box>
			</z-grid>
			<z-grid className="scale-row">
				<z-box className="scale-meta">
					<span className="token">is-strikethrough</span>
				</z-box>
				<z-box className="scale-sample">
					<z-text size="lg" isStrikethrough color="muted">
						Struck through
					</z-text>
				</z-box>
			</z-grid>
		</section>

	</z-box>
)

const HEADINGS = [
	{
		token: 'xxl',
		meta: 'h1',
		sample: 'Project files',
	},
	{
		token: 'xl',
		meta: 'h2',
		sample: 'Project files',
	},
	{
		token: 'lg',
		meta: 'h3',
		sample: 'Project files',
	},
	{
		token: 'md',
		meta: 'h4',
		sample: 'Project files',
	},
	{
		token: 'sm',
		meta: 'h5',
		sample: 'Project files',
	},
	{
		token: 'xs',
		meta: 'h6',
		sample: 'Project files',
	}
] as const

const BODY = [
	{
		token: 'xl',
		meta: '20px at default scale',
		sample: 'Lead paragraph',
		muted: false
	},
	{
		token: 'lg',
		meta: '18px at default scale',
		sample: 'Article body',
		muted: false
	},
	{
		token: 'md',
		meta: '16px at default scale',
		sample: 'In-app body copy and descriptions',
		muted: false
	},
	{
		token: 'sm',
		meta: '14px at default scale',
		sample: 'Captions, metadata, and helper text',
		muted: true
	},
	{
		token: 'xs',
		meta: '12px at default scale',
		sample: 'Fine print and dense metadata',
		muted: true
	}
] as const

const COLORS = [
	{
		token: 'color (default)',
		meta: '--text-primary',
		color: undefined,
		sample: 'Default foreground for primary reading',
	},
	{
		token: 'color="muted"',
		meta: '--text-secondary',
		color: 'muted',
		sample: 'Muted for support and de-emphasis',
	},
	{
		token: 'color="secondary"',
		meta: '--accent-secondary',
		color: 'secondary',
		sample: 'Secondary accent',
	},
	{
		token: 'color="tertiary"',
		meta: '--accent-tertiary',
		color: 'tertiary',
		sample: 'Tertiary accent',
	}
] as const

const WEIGHTS = [
	{
		weight: 300,
		meta: 'light',
		sample: 'Light, airy at display sizes',
	},
	{
		weight: 400,
		meta: 'regular',
		sample: 'Regular, the body default',
	},
	{
		weight: 600,
		meta: 'semibold',
		sample: 'Semibold, inline emphasis',
	},
	{
		weight: 700,
		meta: 'bold',
		sample: 'Bold, every heading',
	},
	{
		weight: 900,
		meta: 'black',
		sample: 'Black, a single hero word',
	}
] as const
