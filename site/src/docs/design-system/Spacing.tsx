import { Link } from 'wouter'
import { DocsHero, DocsSection } from '@app/docs/DocsChrome'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'

const SpaceRow = ({ token, rem }: { token: string; rem: string }) => (
	<z-row className="space-row">
		<span className="space-token">{token}</span>
		<z-box className="space-bar" style={{ width: `var(${token})` }} />
		<span className="space-value">{rem}</span>
	</z-row>
)

const STEPS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40]
const SPACE_SCALE = STEPS.map((n) => ({ token: '--space-' + String(n).replace('.', '-'), rem: n / 4 + 'rem' }))

const RADIUS_SCALE = [
	{ key: 'xs', token: '--radius-xs', px: '2px' },
	{ key: 'sm', token: '--radius-sm', px: '6px' },
	{ key: 'md', token: '--radius-md', px: '8px' },
	{ key: 'lg', token: '--radius-lg', px: '10px' },
	{ key: 'xl', token: '--radius-xl', px: '14px' }
]

export const Spacing = () => (
	<z-box className="DocsPage">
		<DocsHero
			eyebrow="Foundations"
			title="Spacing"
		/>
		<DocsSection id="gap-scale" tone="secondary" title="Set spacing on a layout">
			<z-text>
				A number selects a step on the spacing scale. With the default <code>--base-spacing</code> of 0.25rem,
				<code> gap="3"</code> leaves 0.75rem between children. Use <code>1-5</code> for a half step
				or a CSS length such as <code>6px</code> for a fixed distance.
			</z-text>
			<MarkupCode html={`<z-row gap="3" padding-x="4" padding-y="1-5">
  <z-button>Save</z-button>
  <z-button kind="plain">Cancel</z-button>
</z-row>`} />
			<z-text>To see where spacers take up room, enable <Link href="/elements/z-spacer">spacer outlines</Link> in development.</z-text>
		</DocsSection>
		<DocsSection id="raw-scale" tone="tertiary" title="Spacing tokens" tag="Default values">
			<z-column gap="0">
				{SPACE_SCALE.map((s) => (
					<SpaceRow key={s.token} token={s.token} rem={s.rem} />
				))}
			</z-column>
		</DocsSection>

		<DocsSection
			id="radius"
			tone="secondary"
			title="Radius"
			tag="--radius-xs…xl"
			sub={
				<>
					<code className="inline">--base-radius</code> is 0.625rem (10px at the default root size). The sizes below add or subtract a fixed offset. Use <code>--radius-full</code> for pills.
				</>
			}
		>
			<z-grid className="swatch-row">
				{RADIUS_SCALE.map((r) => (
					<z-column className="swatch" key={r.key}>
						<z-grid
							className="swatch-fill"
							style={{ borderRadius: `var(${r.token})`, background: 'var(--surface-subtle)' }}
						/>
						<span className="swatch-label">{r.key}</span>
						<span className="swatch-token">
							{r.token} · {r.px}
						</span>
					</z-column>
				))}
			</z-grid>
		</DocsSection>
	</z-box>
)
