import type { ReactNode } from 'react'

/*
 * Uniform 16:10 schematic SVG thumbnails for the /blocks category hub.
 * Every illustration reads Zest's semantic CSS tokens so it stays crisp
 * across brand presets, light/dark modes, and DPR levels.
 */

const BlueprintGuides = () => (
	<g stroke="var(--border-default)" strokeWidth="0.75" opacity="0.45">
		<line x1="24" y1="0" x2="24" y2="200" />
		<line x1="296" y1="0" x2="296" y2="200" />
		<line x1="0" y1="20" x2="320" y2="20" />
		<line x1="0" y1="180" x2="320" y2="180" />
		<circle cx="24" cy="20" r="2.5" fill="none" />
		<circle cx="296" cy="20" r="2.5" fill="none" />
		<circle cx="24" cy="180" r="2.5" fill="none" />
		<circle cx="296" cy="180" r="2.5" fill="none" />
	</g>
)

const Frame = ({ children }: { children: ReactNode }) => (
	<svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="BlocksThumbSvg" aria-hidden="true">
		<BlueprintGuides />
		{children}
	</svg>
)

const Panel = ({ x = 36, y = 32, w = 248, h = 136, rx = 10 }: { x?: number; y?: number; w?: number; h?: number; rx?: number }) => (
	<rect x={x} y={y} width={w} height={h} rx={rx} fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
)

export const BlockCategoryIllustration = ({ category }: { category: string }) => {
	switch (category) {
		case 'heroes':
			return (
				<Frame>
					<Panel />
					<rect x="128" y="54" width="64" height="10" rx="5" fill="var(--accent-primary)" opacity="0.2" stroke="var(--accent-primary)" strokeWidth="0.75" />
					<rect x="74" y="76" width="172" height="14" rx="4" fill="var(--text-primary)" opacity="0.88" />
					<rect x="96" y="96" width="128" height="14" rx="4" fill="var(--text-primary)" opacity="0.7" />
					<rect x="86" y="120" width="148" height="6" rx="3" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="108" y="136" width="48" height="18" rx="5" fill="var(--accent-primary)" />
					<rect x="164" y="136" width="48" height="18" rx="5" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
				</Frame>
			)

		case 'features':
			return (
				<Frame>
					<rect x="36" y="32" width="152" height="66" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="196" y="32" width="88" height="66" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="36" y="106" width="88" height="62" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="132" y="106" width="152" height="62" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="50" y="48" width="20" height="20" rx="5" fill="var(--accent-primary)" opacity="0.22" />
					<rect x="50" y="76" width="84" height="6" rx="3" fill="var(--text-primary)" opacity="0.75" />
					<rect x="210" y="48" width="18" height="18" rx="5" fill="var(--accent-secondary)" opacity="0.28" />
					<rect x="210" y="74" width="52" height="6" rx="3" fill="var(--text-secondary)" opacity="0.55" />
					<rect x="50" y="122" width="18" height="18" rx="5" fill="var(--accent-tertiary)" opacity="0.28" />
					<rect x="50" y="148" width="56" height="6" rx="3" fill="var(--text-secondary)" opacity="0.55" />
					<rect x="148" y="124" width="118" height="10" rx="4" fill="var(--text-primary)" opacity="0.8" />
					<rect x="148" y="142" width="90" height="6" rx="3" fill="var(--text-secondary)" opacity="0.4" />
				</Frame>
			)

		case 'pricing':
			return (
				<Frame>
					<rect x="36" y="44" width="76" height="120" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="122" y="34" width="76" height="130" rx="8" fill="var(--surface-page)" stroke="var(--accent-primary)" strokeWidth="1.5" />
					<rect x="208" y="44" width="76" height="120" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="136" y="46" width="32" height="8" rx="4" fill="var(--accent-primary)" opacity="0.3" />
					<rect x="50" y="64" width="34" height="14" rx="3" fill="var(--text-primary)" opacity="0.7" />
					<rect x="136" y="64" width="40" height="14" rx="3" fill="var(--text-primary)" opacity="0.9" />
					<rect x="222" y="64" width="36" height="14" rx="3" fill="var(--text-primary)" opacity="0.7" />
					<rect x="50" y="92" width="48" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="50" y="104" width="40" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="136" y="92" width="48" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="136" y="104" width="44" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="222" y="92" width="48" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="50" y="136" width="48" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="0.75" />
					<rect x="136" y="136" width="48" height="16" rx="4" fill="var(--accent-primary)" />
					<rect x="222" y="136" width="48" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="0.75" />
				</Frame>
			)

		case 'social-proof':
			return (
				<Frame>
					<rect x="44" y="34" width="46" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="102" y="34" width="46" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="160" y="34" width="46" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="218" y="34" width="58" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<Panel x={36} y={66} w={118} h={100} rx={8} />
					<Panel x={166} y={66} w={118} h={100} rx={8} />
					<rect x="50" y="82" width="90" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="50" y="94" width="76" height="6" rx="3" fill="var(--text-secondary)" opacity="0.35" />
					<circle cx="58" cy="144" r="9" fill="var(--accent-secondary)" opacity="0.35" />
					<rect x="74" y="140" width="44" height="6" rx="3" fill="var(--text-primary)" opacity="0.75" />
					<rect x="180" y="82" width="90" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="180" y="94" width="66" height="6" rx="3" fill="var(--text-secondary)" opacity="0.35" />
					<circle cx="188" cy="144" r="9" fill="var(--accent-primary)" opacity="0.35" />
					<rect x="204" y="140" width="48" height="6" rx="3" fill="var(--text-primary)" opacity="0.75" />
				</Frame>
			)

		case 'ctas-contact':
			return (
				<Frame>
					<Panel x={36} y={48} w={248} h={104} rx={10} />
					<rect x="64" y="72" width="128" height="12" rx="4" fill="var(--text-primary)" opacity="0.88" />
					<rect x="64" y="92" width="160" height="6" rx="3" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="64" y="114" width="124" height="20" rx="5" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
					<rect x="196" y="114" width="60" height="20" rx="5" fill="var(--accent-primary)" />
				</Frame>
			)

		case 'footers':
			return (
				<Frame>
					<Panel x={36} y={56} w={248} h={108} rx={10} />
					<rect x="52" y="74" width="38" height="10" rx="3" fill="var(--text-primary)" opacity="0.8" />
					<rect x="52" y="90" width="54" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="136" y="74" width="28" height="5" rx="2.5" fill="var(--text-primary)" opacity="0.65" />
					<rect x="136" y="88" width="34" height="4" rx="2" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="136" y="98" width="30" height="4" rx="2" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="136" y="108" width="38" height="4" rx="2" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="192" y="74" width="28" height="5" rx="2.5" fill="var(--text-primary)" opacity="0.65" />
					<rect x="192" y="88" width="32" height="4" rx="2" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="192" y="98" width="36" height="4" rx="2" fill="var(--text-secondary)" opacity="0.35" />
					<line x1="52" y1="136" x2="268" y2="136" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="52" y="146" width="60" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="234" y="146" width="34" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
				</Frame>
			)

		case 'app-shells':
		case 'sidebars':
			return (
				<Frame>
					<Panel />
					<line x1="108" y1="32" x2="108" y2="168" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="48" y="46" width="46" height="8" rx="3" fill="var(--text-primary)" opacity="0.75" />
					<rect x="48" y="68" width="48" height="14" rx="4" fill="var(--accent-primary)" opacity="0.18" />
					<rect x="48" y="88" width="42" height="7" rx="3" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="48" y="102" width="46" height="7" rx="3" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="48" y="116" width="38" height="7" rx="3" fill="var(--text-secondary)" opacity="0.3" />
					<circle cx="56" cy="150" r="8" fill="var(--accent-secondary)" opacity="0.35" />
					<rect x="70" y="147" width="28" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="124" y="48" width="84" height="10" rx="4" fill="var(--text-primary)" opacity="0.8" />
					<rect x="124" y="70" width="144" height="44" rx="6" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="124" y="122" width="68" height="32" rx="6" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="200" y="122" width="68" height="32" rx="6" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
				</Frame>
			)

		case 'navbars':
			return (
				<Frame>
					<Panel x={36} y={44} w={248} h={34} rx={8} />
					<circle cx="54" cy="61" r="6" fill="var(--accent-primary)" />
					<rect x="92" y="58" width="28" height="6" rx="3" fill="var(--text-secondary)" opacity="0.55" />
					<rect x="128" y="58" width="32" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="168" y="58" width="24" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="234" y="52" width="38" height="18" rx="4" fill="var(--accent-primary)" />
					<Panel x={56} y={108} w={208} h={34} rx={17} />
					<circle cx="76" cy="125" r="5" fill="var(--accent-secondary)" />
					<rect x="108" y="122" width="24" height="6" rx="3" fill="var(--text-secondary)" opacity="0.5" />
					<rect x="140" y="122" width="28" height="6" rx="3" fill="var(--text-secondary)" opacity="0.5" />
					<rect x="210" y="116" width="40" height="18" rx="9" fill="var(--accent-primary)" opacity="0.9" />
				</Frame>
			)

		case 'headers-search':
			return (
				<Frame>
					<Panel x={36} y={32} w={248} h={50} rx={8} />
					<rect x="52" y="45" width="44" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="52" y="58" width="102" height="12" rx="3" fill="var(--text-primary)" opacity="0.85" />
					<rect x="220" y="52" width="48" height="18" rx="5" fill="var(--accent-primary)" />
					<Panel x={56} y={96} w={208} h={72} rx={10} />
					<rect x="70" y="108" width="180" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="0.75" />
					<rect x="70" y="132" width="120" height="8" rx="3" fill="var(--accent-primary)" opacity="0.22" />
					<rect x="70" y="146" width="96" height="8" rx="3" fill="var(--text-secondary)" opacity="0.3" />
				</Frame>
			)

		case 'sign-in-up':
		case 'recovery-verification':
			return (
				<Frame>
					<Panel x={88} y={30} w={144} h={140} rx={10} />
					<circle cx="160" cy="52" r="8" fill="var(--accent-primary)" opacity="0.22" stroke="var(--accent-primary)" strokeWidth="1" />
					<rect x="122" y="68" width="76" height="9" rx="3" fill="var(--text-primary)" opacity="0.85" />
					<rect x="108" y="88" width="104" height="18" rx="4" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="0.75" />
					<rect x="108" y="114" width="104" height="18" rx="4" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="0.75" />
					<rect x="108" y="140" width="104" height="18" rx="5" fill="var(--accent-primary)" />
				</Frame>
			)

		case 'metrics-feeds':
			return (
				<Frame>
					<Panel x={36} y={34} w={76} h={58} rx={8} />
					<Panel x={122} y={34} w={76} h={58} rx={8} />
					<Panel x={208} y={34} w={76} h={58} rx={8} />
					<rect x="48" y="48" width="32" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="48" y="60" width="46" height="16" rx="3" fill="var(--text-primary)" opacity="0.88" />
					<rect x="134" y="48" width="32" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="134" y="60" width="46" height="16" rx="3" fill="var(--text-primary)" opacity="0.88" />
					<rect x="220" y="48" width="32" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="220" y="60" width="46" height="16" rx="3" fill="var(--text-primary)" opacity="0.88" />
					<Panel x={36} y={102} w={248} h={64} rx={8} />
					<circle cx="56" cy="122" r="7" fill="var(--accent-primary)" opacity="0.35" />
					<rect x="70" y="119" width="136" height="6" rx="3" fill="var(--text-secondary)" opacity="0.5" />
					<circle cx="56" cy="146" r="7" fill="var(--accent-secondary)" opacity="0.35" />
					<rect x="70" y="143" width="112" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
				</Frame>
			)

		case 'data-tables':
			return (
				<Frame>
					<Panel />
					<rect x="48" y="44" width="108" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="0.75" />
					<rect x="218" y="44" width="54" height="16" rx="4" fill="var(--accent-primary)" opacity="0.2" stroke="var(--accent-primary)" strokeWidth="0.75" />
					<line x1="36" y1="70" x2="284" y2="70" stroke="var(--border-default)" strokeWidth="1" />
					{[82, 106, 130, 152].map((y, idx) => (
						<g key={y}>
							<rect x="48" y={y} width="76" height="7" rx="3" fill={idx === 0 ? 'var(--text-primary)' : 'var(--text-secondary)'} opacity={idx === 0 ? 0.8 : 0.45} />
							<rect x="148" y={y} width="54" height="7" rx="3" fill="var(--text-secondary)" opacity="0.35" />
							<rect x="228" y={y - 2} width="38" height="11" rx="5" fill={idx % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)'} opacity="0.25" />
						</g>
					))}
				</Frame>
			)

		case 'account-profile':
		case 'team-access':
		case 'billing-payments':
		case 'integrations-api':
			return (
				<Frame>
					<Panel />
					<rect x="52" y="46" width="44" height="12" rx="4" fill="var(--accent-primary)" opacity="0.2" />
					<rect x="104" y="46" width="44" height="12" rx="4" fill="var(--surface-subtle)" />
					<rect x="156" y="46" width="44" height="12" rx="4" fill="var(--surface-subtle)" />
					<line x1="36" y1="68" x2="284" y2="68" stroke="var(--border-default)" strokeWidth="1" />
					{[84, 114, 144].map((y) => (
						<g key={y}>
							<rect x="52" y={y} width="96" height="7" rx="3" fill="var(--text-primary)" opacity="0.7" />
							<rect x="52" y={y + 11} width="128" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
							<rect x="234" y={y} width="34" height="16" rx="8" fill="var(--accent-primary)" opacity="0.85" />
						</g>
					))}
				</Frame>
			)

		case 'cart-checkout':
			return (
				<Frame>
					<Panel x={36} y={36} w={150} h={128} rx={8} />
					<Panel x={198} y={36} w={86} h={128} rx={8} />
					<rect x="50" y="54" width="34" height="34" rx="5" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="94" y="58" width="76" height="7" rx="3" fill="var(--text-primary)" opacity="0.75" />
					<rect x="94" y="72" width="48" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="50" y="104" width="34" height="34" rx="5" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="94" y="108" width="64" height="7" rx="3" fill="var(--text-primary)" opacity="0.75" />
					<rect x="94" y="122" width="42" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="212" y="54" width="58" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="212" y="70" width="58" height="6" rx="3" fill="var(--text-secondary)" opacity="0.35" />
					<line x1="212" y1="96" x2="270" y2="96" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="212" y="108" width="58" height="10" rx="3" fill="var(--text-primary)" opacity="0.82" />
					<rect x="212" y="132" width="58" height="18" rx="5" fill="var(--accent-primary)" />
				</Frame>
			)

		case 'boards-issues':
		case 'inbox-tasks':
			return (
				<Frame>
					{[36, 122, 208].map((x, col) => (
						<g key={x}>
							<rect x={x} y="32" width="76" height="136" rx="8" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="1" />
							<rect x={x + 10} y="44" width="36" height="6" rx="3" fill="var(--text-primary)" opacity="0.75" />
							<rect x={x + 8} y="60" width="60" height="32" rx="5" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="0.75" />
							<rect x={x + 8} y="100" width="60" height="28" rx="5" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="0.75" />
							{col === 0 && (
								<rect x={x + 8} y="136" width="60" height="22" rx="5" fill="var(--surface-page)" stroke="var(--accent-primary)" strokeWidth="1" />
							)}
						</g>
					))}
				</Frame>
			)

		case 'states-loading':
		case 'overlays-consent':
		default:
			return (
				<Frame>
					<Panel x={56} y={40} w={208} h={120} rx={10} />
					<circle cx="160" cy="76" r="14" fill="var(--accent-primary)" opacity="0.18" stroke="var(--accent-primary)" strokeWidth="1" />
					<rect x="114" y="102" width="92" height="9" rx="3" fill="var(--text-primary)" opacity="0.82" />
					<rect x="96" y="118" width="128" height="6" rx="3" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="124" y="134" width="72" height="16" rx="5" fill="var(--accent-primary)" />
				</Frame>
			)
	}
}
