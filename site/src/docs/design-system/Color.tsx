import { DocsHero, DocsSection } from '@app/docs/DocsChrome'
import { Swatch } from './ColorSwatch'

const RAMP_STEPS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

type ScaleT = { name: string; prefix: string }

const COLOR_SCALES: ScaleT[] = [
	{ name: 'Primary', prefix: 'primary' },
	{ name: 'Secondary', prefix: 'secondary' },
	{ name: 'Tertiary', prefix: 'tertiary' },
	{ name: 'Success', prefix: 'success' },
	{ name: 'Warning', prefix: 'warning' },
	{ name: 'Danger', prefix: 'danger' }
]

// Each scale is a real token ramp in tokens.css: --primary-0…9 etc.
const ColorScale = (props: ScaleT) => {
	const swatches = RAMP_STEPS.map((step) => (
		<Swatch key={step} token={`--${props.prefix}-${step}`} label={step} />
	))

	return (
		<z-box>
			<z-heading tag="h3" size="xs">{props.name}</z-heading>
			<z-grid className="swatch-row">{swatches}</z-grid>
		</z-box>
	)
}

type RoleT = { token: string; label: string; hint: string }

const SURFACES: RoleT[] = [
	{ token: '--surface-page', label: 'Page', hint: 'Page background.' },
	{ token: '--surface-default', label: 'Default', hint: 'Card, panel and field backgrounds.' },
	{ token: '--surface-subtle', label: 'Subtle', hint: 'Table headers and hovered rows.' },
	{ token: '--surface-strong', label: 'Strong', hint: 'Chip backgrounds and slider tracks.' },
	{ token: '--surface-overlay', label: 'Overlay', hint: 'Menu, tooltip and dialog backgrounds.' },
	{ token: '--surface-inverse', label: 'Inverse', hint: 'Pair with --text-inverse.' }
]

const TEXT: RoleT[] = [
	{ token: '--text-primary', label: 'Primary', hint: 'Body text, headings and icons.' },
	{ token: '--text-secondary', label: 'Secondary', hint: 'Captions, field hints and timestamps.' },
	{ token: '--text-tertiary', label: 'Tertiary', hint: 'Decorative labels.' },
	{ token: '--text-strong', label: 'Strong', hint: 'High-contrast display text.' }
]

const BORDERS: RoleT[] = [
	{ token: '--border-default', label: 'Default', hint: 'Card borders, input outlines and dividers.' },
	{ token: '--border-strong', label: 'Strong', hint: 'Hovered controls and scrollbar thumbs.' },
	{ token: '--border-focus', label: 'Focus', hint: 'Keyboard focus rings.' }
]

const ACCENTS: RoleT[] = [
	{ token: '--accent-primary', label: 'Primary', hint: 'Used by tone="primary".' },
	{ token: '--accent-secondary', label: 'Secondary', hint: 'Used by tone="secondary".' },
	{ token: '--accent-tertiary', label: 'Tertiary', hint: 'Used by tone="tertiary".' }
]

const STATUS: RoleT[] = [
	{ token: '--status-success', label: 'Success', hint: 'Saved changes and completed steps.' },
	{ token: '--status-warning', label: 'Warning', hint: 'Actions that need attention but can proceed.' },
	{ token: '--status-danger', label: 'Danger', hint: 'Validation errors and destructive actions.' }
]

const RoleRow = ({ roles }: { roles: RoleT[] }) => (
	<z-grid className="swatch-row">
		{roles.map((role) => (
			<Swatch key={role.token} token={role.token} label={role.label} hint={role.hint} />
		))}
	</z-grid>
)

export const Color = () => (
	<z-box className="DocsPage">
		<DocsHero
			eyebrow="Foundations"
			title="Color"
		/>

		<DocsSection
			id="surfaces"
			tone="primary"
			title="Surfaces"
			tag="--surface-*"
			sub="Use --surface-page behind the app and --surface-overlay for floating panels."
		>
			<RoleRow roles={SURFACES} />
		</DocsSection>

		<DocsSection id="text" tone="primary" title="Text" tag="--text-*" sub="Pair a solid accent fill with --on-accent.">
			<RoleRow roles={TEXT} />
		</DocsSection>

		<DocsSection id="borders" tone="primary" title="Borders" tag="--border-*">
			<RoleRow roles={BORDERS} />
		</DocsSection>

		<DocsSection
			id="accents"
			tone="secondary"
			title="Accents"
			tag="--accent-*"
			sub={
				<>
					Use <code className="inline">--tone</code> inside a component to follow its current accent.
				</>
			}
		>
			<RoleRow roles={ACCENTS} />
		</DocsSection>

		<DocsSection
			id="status"
			tone="tertiary"
			title="Status"
			tag="--status-*"
			sub={
				<>
					<code className="inline">tone="success | warning | danger"</code>.
				</>
			}
		>
			<RoleRow roles={STATUS} />
		</DocsSection>

		<DocsSection
			id="color-scales"
			tone="primary"
			title="Color scales"
			tag="--{tone}-0…9"
			sub="Step 5 is the base tone. Lower steps mix in black and higher steps mix in white."
		>
			{COLOR_SCALES.map((scale) => (
				<ColorScale key={scale.prefix} name={scale.name} prefix={scale.prefix} />
			))}
		</DocsSection>

		<DocsSection
			id="neutral"
			tone="secondary"
			title="Neutral palette"
			tag="--neutral-0…9"
			sub="Choose a role token for UI colors. The same neutral step can serve different roles in light and dark themes."
		>
			<z-grid className="swatch-row">
				{RAMP_STEPS.map((step) => (
					<Swatch key={step} token={`--neutral-${step}`} label={step} />
				))}
			</z-grid>
		</DocsSection>
	</z-box>
)
