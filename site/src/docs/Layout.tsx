import { DocsLink } from '@app/docs/DocsLink'
import { DocsFooter, DocsHero } from '@app/docs/DocsChrome'
import { CaptionAttribute } from '@app/docs/frameworks/CaptionAttribute'

// Ported from pages/layout-components.html. The kebab attributes from the HTML
// (aligns-x, min-column-width, full-height…) become camelCase props. React 19
// sets them as properties on the (already-registered) custom elements, and
// Atomico reflects them to the attributes the components' CSS reads.
export const Layout = () => (
	<div className="DocsPage">
		<DocsHero eyebrow="Foundations" title="Layout" lede="Eight composable primitives for arranging everything else.">
			<nav className="DocsSubnav">
				<a href="#row-column">Row &amp; column</a>
				<a href="#grid">Grid</a>
				<a href="#center">Center</a>
				<a href="#container">Container</a>
				<a href="#section">Section</a>
				<a href="#surface">Surface</a>
				<a href="#scroll">Scroll</a>
				<a href="#spacer">Spacer</a>
			</nav>
		</DocsHero>

		{/* ── z-row / z-column ── */}
		<section className="section" id="row-column">
			<div className="section-head">
				<span className="dot purple" />
				<h2>z-row · z-column</h2>
				<span className="tag">one-dimensional flex</span>
			</div>
			<p className="section-sub">
				Lay children out along a single axis: z-column stacks vertically, z-row runs horizontally. Alignment is expressed
				against the page axes, not the flex main/cross axis. A row can <code>does-wrap</code> onto new lines, or{' '}
				<code>stack-below</code> a breakpoint to become a column on small screens.
			</p>

			<z-grid minColumnWidth="22rem" gap="4">
				<div className="panel">
					<div className="micro">z-column</div>
					<div className="stage">
						<z-column gap="3">
							<z-surface className="tile" tone="secondary" kind="soft" radius="md">
								one
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								two
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								three
							</z-surface>
						</z-column>
					</div>
					<p className="cap">
						<span className="el">&lt;z-column</span> <CaptionAttribute name="gap" />="3"<span className="el">&gt;</span>
					</p>
				</div>

				<div className="panel">
					<div className="micro">z-row</div>
					<div className="stage">
						<z-row gap="3">
							<z-surface className="tile" tone="secondary" kind="soft" radius="md">
								one
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								two
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								three
							</z-surface>
						</z-row>
					</div>
					<p className="cap">
						<span className="el">&lt;z-row</span> <CaptionAttribute name="gap" />="3"<span className="el">&gt;</span>
					</p>
				</div>
			</z-grid>

			<div className="block">
				<div className="block-title">
					<h3>the axis model</h3>
					<span className="desc">aligns-x distributes across the row · aligns-y centers it vertically</span>
				</div>
				<div className="panel">
					<div className="stage" style={{ height: '8rem' }}>
						<z-row alignsX="between" alignsY="center" isFullHeight>
							<z-surface className="tile" tone="secondary" kind="soft" radius="md">
								start
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								middle
							</z-surface>
							<z-surface className="tile" tone="tertiary" kind="soft" radius="md">
								end
							</z-surface>
						</z-row>
					</div>
					<p className="cap">
						<span className="el">&lt;z-row</span> <CaptionAttribute name="aligns-x" />="between" <CaptionAttribute name="aligns-y" />
						="center" <CaptionAttribute name="is-full-height" />
						<span className="el">&gt;</span>
					</p>
				</div>
			</div>
		</section>

		{/* ── z-grid ── */}
		<section className="section" id="grid">
			<div className="section-head">
				<span className="dot pink" />
				<h2>z-grid</h2>
				<span className="tag">css grid</span>
			</div>
			<p className="section-sub">
				Fixed <code>columns</code> for a known count, or <code>min-column-width</code> for a responsive auto-fit grid that
				reflows on its own, no breakpoints to wire up.
			</p>

			<div className="block">
				<div className="block-title">
					<h3>columns="4"</h3>
					<span className="desc">a fixed four-track grid</span>
				</div>
				<div className="panel">
					<div className="stage">
						<z-grid columns="4" gap="3">
							<z-surface className="tile" tone="secondary" kind="soft" radius="md">
								1
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								2
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								3
							</z-surface>
							<z-surface className="tile" tone="tertiary" kind="soft" radius="md">
								4
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								5
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								6
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								7
							</z-surface>
							<z-surface className="tile" tone="secondary" kind="soft" radius="md">
								8
							</z-surface>
						</z-grid>
					</div>
					<p className="cap">
						<span className="el">&lt;z-grid</span> <CaptionAttribute name="columns" />="4" <CaptionAttribute name="gap" />="3"<span className="el">&gt;</span>
					</p>
				</div>
			</div>

			<div className="block">
				<div className="block-title">
					<h3>min-column-width="14rem"</h3>
					<span className="desc">resize the window, tracks add and drop themselves</span>
				</div>
				<div className="panel">
					<div className="stage">
						<z-grid minColumnWidth="14rem" gap="3">
							<z-surface className="tile" tone="secondary" kind="soft" radius="md">
								auto-fit
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								auto-fit
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								auto-fit
							</z-surface>
							<z-surface className="tile" tone="tertiary" kind="soft" radius="md">
								auto-fit
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								auto-fit
							</z-surface>
						</z-grid>
					</div>
					<p className="cap">
						<span className="el">&lt;z-grid</span> <CaptionAttribute name="min-column-width" />="14rem" <CaptionAttribute name="gap" />="3"
						<span className="el">&gt;</span>
					</p>
				</div>
			</div>
		</section>

		{/* ── z-row wrap ── */}
		<section className="section" id="wrap">
			<div className="section-head">
				<span className="dot purple" />
				<h2>z-row wrap</h2>
				<span className="tag">wrapping row</span>
			</div>
			<p className="section-sub">
				Add <code>does-wrap</code> and a row flows onto new lines when it runs out of room: the right tool for tags, filters,
				toolbars, and badge groups.
			</p>

			<div className="panel">
				<div className="micro">tags & actions · wraps onto new lines</div>
				<div className="stage">
					<z-row does-wrap gap="3" alignsY="center">
						<z-badge kind="outline">Design systems</z-badge>
						<z-badge kind="outline">Web platform</z-badge>
						<z-badge kind="outline">OKLCH</z-badge>
						<z-badge kind="outline">Shadow DOM</z-badge>
						<z-badge kind="outline">Atomico</z-badge>
						<z-badge kind="outline">Tokens</z-badge>
						<z-badge tone="secondary" kind="outline">
							+6 more
						</z-badge>
					</z-row>
				</div>
				<p className="cap">
					<span className="el">&lt;z-row</span> <CaptionAttribute name="does-wrap" /> <CaptionAttribute name="gap" />="3" <CaptionAttribute name="aligns-y" />="center"
					<span className="el">&gt;</span>
				</p>
			</div>

			<div className="block">
				<div className="block-title">
					<h3>aligns-x="end"</h3>
					<span className="desc">push the group to the trailing edge, e.g. dialog footers</span>
				</div>
				<div className="panel">
					<div className="stage">
						<z-row does-wrap gap="3" alignsX="end" alignsY="center" isFullWidth>
							<z-button kind="outline" size="sm">
								Cancel
							</z-button>
							<z-button tone="secondary" kind="solid" size="sm">
								Save changes
							</z-button>
						</z-row>
					</div>
					<p className="cap">
						<span className="el">&lt;z-row</span> <CaptionAttribute name="does-wrap" /> <CaptionAttribute name="aligns-x" />="end" <CaptionAttribute name="gap" />="3" <CaptionAttribute name="is-full-width" />
						<span className="el">&gt;</span>
					</p>
				</div>
			</div>
		</section>

		{/* ── z-center ── */}
		<section className="section" id="center">
			<div className="section-head">
				<span className="dot pink" />
				<h2>z-center</h2>
				<span className="tag">centering</span>
			</div>
			<p className="section-sub">
				Centers content on both axes. Add <code>min-height</code> for hero centering and <code>max-width</code> to constrain
				the inner content block in one move.
			</p>

			<div className="panel">
				<div className="micro">both axes · min-height · constrained content</div>
				<div className="stage" style={{ padding: 0 }}>
					<z-center minHeight="16rem" maxWidth="sm" does-center-text padding="6">
						<z-column gap="3" alignsX="center">
							<z-heading size="xs" tag="h3">
								Perfectly centered
							</z-heading>
							<z-text size="sm" color="muted">
								Vertically and horizontally, with the content capped at the <code>sm</code> width token.
							</z-text>
						</z-column>
					</z-center>
				</div>
				<p className="cap">
					<span className="el">&lt;z-center</span> <CaptionAttribute name="min-height" />="16rem" <CaptionAttribute name="max-width" />="sm" <CaptionAttribute name="does-center-text" /> <CaptionAttribute name="padding" />
					="6"
					<span className="el">&gt;</span>
				</p>
			</div>
		</section>

		{/* ── z-container ── */}
		<section className="section" id="container">
			<div className="section-head">
				<span className="dot purple" />
				<h2>z-container</h2>
				<span className="tag">page width</span>
			</div>
			<p className="section-sub">
				The centered, max-width page wrapper with horizontal gutters. <code>size</code> takes a width token (or any CSS
				length); <code>gutter</code> sets the side padding.
			</p>

			<div className="panel">
				<div className="micro">size="md" · centered within a wider stage</div>
				<div className="stage">
					<z-container size="md" gutter="4">
						<z-surface className="tile lead" tone="secondary" kind="soft" radius="md">
							max-width: md · centered · gutter padding
						</z-surface>
					</z-container>
				</div>
				<p className="cap">
					<span className="el">&lt;z-container</span> <CaptionAttribute name="size" />="md" <CaptionAttribute name="gutter" />="4"<span className="el">&gt;</span>
				</p>
			</div>
		</section>

		{/* ── z-section ── */}
		<section className="section" id="section">
			<div className="section-head">
				<span className="dot pink" />
				<h2>z-section</h2>
				<span className="tag">vertical band</span>
			</div>
			<p className="section-sub">
				A vertical page band with <code>space</code> top/bottom padding. Fold in a <code>container</code> and{' '}
				<code>gutter</code> to get a centered content column in the same element.
			</p>

			<div className="panel">
				<div className="micro">space="8" · built-in container="md"</div>
				<div className="stage" style={{ padding: 0 }}>
					<z-section
						space="8"
						container="md"
						gutter="4"
						style={{ background: 'color-mix(in oklch, var(--accent-secondary) 7%, transparent)' }}
					>
						<z-surface className="tile lead" tone="tertiary" kind="soft" radius="md">
							vertical space above &amp; below · content centered to md
						</z-surface>
					</z-section>
				</div>
				<p className="cap">
					<span className="el">&lt;z-section</span> <CaptionAttribute name="space" />="8" <CaptionAttribute name="container" />="md" <CaptionAttribute name="gutter" />="4"
					<span className="el">&gt;</span>
				</p>
			</div>
		</section>

		{/* ── z-surface ── */}
		<section className="section" id="surface">
			<div className="section-head">
				<span className="dot purple" />
				<h2>z-surface</h2>
				<span className="tag">themed panel</span>
			</div>
			<p className="section-sub">
				The everyday path is <code>level</code>, a neutral elevation stepped straight from the theme's neutral ramp, for
				layering UI. For accent surfaces, pick a <code>tone</code> and a <code>variant</code> and the surface composes its
				background, border, and text colour from a single tone variable.
			</p>

			<div className="panel">
				<div className="micro">level · neutral elevation (page → overlay)</div>
				<z-grid minColumnWidth="11rem" gap="3">
					<z-surface level="0" radius="md" padding="6">
						level="0"
					</z-surface>
					<z-surface level="1" radius="md" padding="6">
						level="1"
					</z-surface>
					<z-surface level="2" radius="md" padding="6">
						level="2"
					</z-surface>
					<z-surface level="3" radius="md" padding="6">
						level="3"
					</z-surface>
				</z-grid>
				<p className="cap">
					<span className="el">&lt;z-surface</span> <CaptionAttribute name="level" />="0 | 1 | 2 | 3"<span className="el">&gt;</span>, neutral-0
					… neutral-3 + hairline
				</p>
			</div>

			<div className="block">
				<div className="block-title">
					<h3>tone × variant</h3>
					<span className="desc">accent surfaces, composed from one tone variable</span>
				</div>
				<div className="panel">
					<z-grid minColumnWidth="9rem" gap="3">
						<z-surface tone="secondary" kind="soft" radius="md" padding="4">
							primary · soft
						</z-surface>
						<z-surface tone="tertiary" kind="soft" radius="md" padding="4">
							secondary · soft
						</z-surface>
						<z-surface tone="success" kind="soft" radius="md" padding="4">
							success · soft
						</z-surface>
						<z-surface tone="warning" kind="soft" radius="md" padding="4">
							warning · soft
						</z-surface>
						<z-surface tone="danger" kind="soft" radius="md" padding="4">
							danger · soft
						</z-surface>

						<z-surface tone="secondary" kind="solid" radius="md" padding="4">
							primary · solid
						</z-surface>
						<z-surface tone="tertiary" kind="solid" radius="md" padding="4">
							secondary · solid
						</z-surface>
						<z-surface tone="success" kind="solid" radius="md" padding="4">
							success · solid
						</z-surface>
						<z-surface tone="warning" kind="solid" radius="md" padding="4">
							warning · solid
						</z-surface>
						<z-surface tone="danger" kind="solid" radius="md" padding="4">
							danger · solid
						</z-surface>

						<z-surface tone="secondary" kind="outline" radius="md" padding="4">
							primary · outlined
						</z-surface>
						<z-surface tone="tertiary" kind="outline" radius="md" padding="4">
							secondary · outlined
						</z-surface>
						<z-surface tone="success" kind="outline" radius="md" padding="4">
							success · outlined
						</z-surface>
						<z-surface tone="warning" kind="outline" radius="md" padding="4">
							warning · outlined
						</z-surface>
						<z-surface tone="danger" kind="outline" radius="md" padding="4">
							danger · outlined
						</z-surface>
					</z-grid>
					<p className="cap">
						<span className="el">&lt;z-surface</span> <CaptionAttribute name="tone" />="primary" <CaptionAttribute name="kind" />="solid|soft|outline|ghost|plain"{' '}
						<CaptionAttribute name="radius" />
						="md" <CaptionAttribute name="padding" />="4"<span className="el">&gt;</span>
					</p>
				</div>
			</div>

			<div className="block">
				<div className="block-title">
					<h3>toggles</h3>
					<span className="desc">border · elevated · interactive (hover the last one)</span>
				</div>
				<div className="panel">
					<z-grid minColumnWidth="12rem" gap="3">
						<z-surface tone="primary" kind="plain" radius="lg" padding="6" is-bordered>
							border
						</z-surface>
						<z-surface tone="tertiary" kind="soft" radius="lg" padding="6" is-elevated>
							elevated
						</z-surface>
						<z-surface tone="secondary" kind="outline" radius="lg" padding="6" is-interactive>
							interactive →
						</z-surface>
					</z-grid>
					<p className="cap">
						<span className="el">&lt;z-surface</span> … <CaptionAttribute name="is-bordered" /> · <CaptionAttribute name="is-elevated" /> · <CaptionAttribute name="is-interactive" />
						<span className="el">&gt;</span>
					</p>
				</div>
			</div>
		</section>

		{/* ── z-scroll-area ── */}
		<section className="section" id="scroll">
			<div className="section-head">
				<span className="dot pink" />
				<h2>z-scroll-area</h2>
				<span className="tag">overflow container</span>
			</div>
			<p className="section-sub">
				A constrained overflow region with the system's slim, themed scrollbars. Set a <code>max-height</code> (or{' '}
				<code>max-width</code>) and pick the scrolling <code>direction</code>.
			</p>

			<z-grid minColumnWidth="22rem" gap="4">
				<div className="panel">
					<div className="micro">direction · vertical · max-height="14rem"</div>
					<z-scroll-area
						direction="vertical"
						maxHeight="14rem"
						padding="3"
						style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}
					>
						<z-column gap="3">
							<z-surface className="tile" tone="secondary" kind="soft" radius="md">
								row 01
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								row 02
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								row 03
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								row 04
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								row 05
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								row 06
							</z-surface>
							<z-surface className="tile" tone="tertiary" kind="soft" radius="md">
								row 07
							</z-surface>
							<z-surface className="tile" kind="soft" radius="md">
								row 08
							</z-surface>
						</z-column>
					</z-scroll-area>
					<p className="cap">
						<span className="el">&lt;z-scroll-area</span> <CaptionAttribute name="direction" />="vertical" <CaptionAttribute name="max-height" />="14rem"
						<span className="el">&gt;</span>
					</p>
				</div>

				<div className="panel">
					<div className="micro">direction · horizontal</div>
					<z-scroll-area
						direction="horizontal"
						padding="3"
						style={{ border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}
					>
						<z-row gap="3">
							<z-surface className="tile tall" tone="secondary" kind="soft" radius="md">
								A
							</z-surface>
							<z-surface className="tile tall" kind="soft" radius="md">
								B
							</z-surface>
							<z-surface className="tile tall" kind="soft" radius="md">
								C
							</z-surface>
							<z-surface className="tile tall" kind="soft" radius="md">
								D
							</z-surface>
							<z-surface className="tile tall" kind="soft" radius="md">
								E
							</z-surface>
							<z-surface className="tile tall" tone="tertiary" kind="soft" radius="md">
								F
							</z-surface>
							<z-surface className="tile tall" kind="soft" radius="md">
								G
							</z-surface>
							<z-surface className="tile tall" kind="soft" radius="md">
								H
							</z-surface>
						</z-row>
					</z-scroll-area>
					<p className="cap">
						<span className="el">&lt;z-scroll-area</span> <CaptionAttribute name="direction" />="horizontal"<span className="el">&gt;</span>
					</p>
				</div>
			</z-grid>
		</section>

		{/* ── z-spacer ── */}
		<section className="section" id="spacer">
			<div className="section-head">
				<span className="dot purple" />
				<h2>z-spacer</h2>
				<span className="tag">flexible gap</span>
			</div>
			<p className="section-sub">
				Empty space inside a flex layout, a fixed <code>size</code>, or <code>can-grow</code> to soak up everything left over
				and push trailing items to the far edge of a toolbar.
			</p>

			<div className="panel">
				<div className="micro">grow · pushes the trailing action to the end</div>
				<div className="stage">
					<z-row gap="3" alignsY="center">
						<z-surface className="tile" tone="secondary" kind="soft" radius="md">
							Logo
						</z-surface>
						<z-surface className="tile" kind="soft" radius="md">
							Home
						</z-surface>
						<z-surface className="tile" kind="soft" radius="md">
							Docs
						</z-surface>
						<z-spacer can-grow />
						<z-button tone="secondary" kind="solid" size="sm">
							Sign in
						</z-button>
					</z-row>
				</div>
				<p className="cap">
					… <span className="el">&lt;z-spacer</span> <CaptionAttribute name="can-grow" />
					<span className="el">&gt;&lt;/z-spacer&gt;</span> …
				</p>
			</div>

			<div className="block">
				<div className="block-title">
					<h3>size="12"</h3>
					<span className="desc">a fixed-size gap between two items</span>
				</div>
				<div className="panel">
					<div className="stage">
						<z-row gap="0" alignsY="center">
							<z-surface className="tile" tone="secondary" kind="soft" radius="md">
								before
							</z-surface>
							<z-spacer size="12" />
							<z-surface className="tile" tone="tertiary" kind="soft" radius="md">
								after
							</z-surface>
						</z-row>
					</div>
					<p className="cap">
						<span className="el">&lt;z-spacer</span> <CaptionAttribute name="size" />="12"<span className="el">&gt;&lt;/z-spacer&gt;</span>
					</p>
				</div>
			</div>
		</section>

		<DocsFooter
			links={
				<>
					<DocsLink href="/typography">Typography</DocsLink> · <DocsLink href="/color">Color</DocsLink> ·{' '}
					<DocsLink href="~/">Home</DocsLink>
				</>
			}
		>
			zesty-wc · layout primitives · flat surfaces, floating shadows
		</DocsFooter>
	</div>
)
