import { DocsHero, DocsSectionHead } from '@app/docs/DocsChrome'

export const Typography = () => (
	<div className="DocsPage">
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
			<p className="section-sub">Change <code className="inline">--base-font-size</code> to resize the type scale.</p>
			{['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl'].map((step) => (
				<div className="scale-row" key={step}>
					<div className="scale-meta">
						<span className="token">--font-size-{step}</span>
					</div>
					<div className="scale-sample">
						<span style={{ fontSize: 'var(--font-size-' + step + ')', lineHeight: 1.2 }}>Project files</span>
					</div>
				</div>
			))}
		</section>

		{/* ── THE SCALE ── */}
		<section className="section" id="scale">
			<DocsSectionHead tone="secondary">Headings</DocsSectionHead>
			<p className="section-sub">By default, size determines the heading level. Set <code className="inline">tag</code> to keep the correct level when you change size.</p>

			{HEADINGS.map((h) => (
				<div className="scale-row" key={h.token}>
					<div className="scale-meta">
						<span className="token">size="{h.token}"</span>
						{h.meta}
					</div>
					<div className="scale-sample">
						<z-heading size={h.token}>{h.sample}</z-heading>
					</div>
				</div>
			))}
		</section>

		{/* ── BODY, LABELS, EYEBROWS ── */}
		<section className="section" id="text">
			<DocsSectionHead tone="tertiary">Body and labels</DocsSectionHead>
			<p className="section-sub">Use <code className="inline">z-text</code> for paragraphs and <code className="inline">z-inline</code> for a phrase within a paragraph.</p>

			<div className="micro">Body, z-text</div>
			{BODY.map((b) => (
				<div className="scale-row" key={b.token}>
					<div className="scale-meta">
						<span className="token">size="{b.token}"</span>
						{b.meta}
					</div>
					<div className="scale-sample">
						<z-text size={b.token} color={b.muted ? 'muted' : undefined}>
							{b.sample}
						</z-text>
					</div>
				</div>
			))}

			<div className="micro" style={{ marginTop: '3.5rem' }}>Labels</div>
			<div className="scale-row">
				<span className="token">z-label</span>
				<z-label>Last updated</z-label>
			</div>
			<div className="scale-row">
				<span className="token">z-subheading</span>
				<z-subheading size="sm">Project settings</z-subheading>
			</div>
			<div className="micro" style={{ marginTop: '3.5rem' }}>
				Weight
			</div>
			{WEIGHTS.map((w) => (
				<div className="scale-row" key={w.weight}>
					<div className="scale-meta">
						<span className="token">weight="{w.weight}"</span>
						{w.meta}
					</div>
					<div className="scale-sample">
						<z-text size="lg" weight={w.weight}>
							{w.sample}
						</z-text>
					</div>
				</div>
			))}

			<div className="micro" style={{ marginTop: '3.5rem' }}>
				Style
			</div>
			<div className="scale-row">
				<div className="scale-meta">
					<span className="token">is-italic</span>
				</div>
				<div className="scale-sample">
					<z-text size="lg" isItalic>
						Italic for emphasis and terms
					</z-text>
				</div>
			</div>
			<div className="scale-row">
				<div className="scale-meta">
					<span className="token">is-underlined</span>
				</div>
				<div className="scale-sample">
					<z-text size="lg" isUnderlined>
						Underlined
					</z-text>
				</div>
			</div>
			<div className="scale-row">
				<div className="scale-meta">
					<span className="token">is-strikethrough</span>
				</div>
				<div className="scale-sample">
					<z-text size="lg" isStrikethrough color="muted">
						Struck through
					</z-text>
				</div>
			</div>
		</section>

	</div>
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
