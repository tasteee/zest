/*
 * Uniform 16:10 vector schematics for the Browse by Category grid.
 * Every illustration reads Zest's semantic CSS tokens so it stays
 * razor-sharp at any DPR and adapts seamlessly to dark and light mode.
 */

const BlueprintGuides = () => (
	<g className="CatIllustGuides" stroke="var(--border-default)" strokeWidth="0.75" opacity="0.48">
		<line x1="28" y1="0" x2="28" y2="200" />
		<line x1="292" y1="0" x2="292" y2="200" />
		<line x1="0" y1="24" x2="320" y2="24" />
		<line x1="0" y1="176" x2="320" y2="176" />
		<circle cx="28" cy="24" r="3" fill="none" />
		<circle cx="292" cy="24" r="3" fill="none" />
		<circle cx="28" cy="176" r="3" fill="none" />
		<circle cx="292" cy="176" r="3" fill="none" />
	</g>
)

const SvgFrame = ({ children }: { children: React.ReactNode }) => (
	<svg
		viewBox="0 0 320 200"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="CatIllustSvg"
		aria-hidden="true"
	>
		<BlueprintGuides />
		{children}
	</svg>
)

export const CategoryIllustration = ({ category }: { category: string }) => {
	switch (category) {
		case 'Typography':
			return (
				<SvgFrame>
					<rect x="44" y="36" width="232" height="128" rx="10" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<line x1="60" y1="114" x2="260" y2="114" stroke="var(--accent-secondary)" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.55" />
					<text
						x="64"
						y="108"
						fill="var(--text-primary)"
						fontFamily="var(--font-sans)"
						fontSize="48"
						fontWeight="700"
						letterSpacing="-2"
					>
						Aa
					</text>
					<rect x="148" y="64" width="96" height="8" rx="4" fill="var(--text-primary)" opacity="0.82" />
					<rect x="148" y="80" width="72" height="6" rx="3" fill="var(--text-secondary)" opacity="0.5" />
					<rect x="148" y="93" width="84" height="6" rx="3" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="64" y="130" width="44" height="18" rx="5" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
					<text x="86" y="142" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5">
						⌘ K
					</text>
					<rect x="118" y="136" width="66" height="6" rx="3" fill="var(--accent-secondary)" opacity="0.7" />
				</SvgFrame>
			)

		case 'Layout':
			return (
				<SvgFrame>
					<rect x="42" y="34" width="236" height="132" rx="10" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					{/* Window header */}
					<line x1="42" y1="54" x2="278" y2="54" stroke="var(--border-default)" strokeWidth="1" />
					<circle cx="56" cy="44" r="2.75" fill="var(--status-danger)" opacity="0.8" />
					<circle cx="66" cy="44" r="2.75" fill="var(--status-warning)" opacity="0.8" />
					<circle cx="76" cy="44" r="2.75" fill="var(--status-success)" opacity="0.8" />
					{/* Sidebar pane */}
					<rect x="52" y="64" width="54" height="92" rx="6" fill="var(--surface-default)" stroke="var(--border-default)" strokeWidth="0.9" />
					<rect x="60" y="74" width="32" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.55" />
					<rect x="60" y="86" width="38" height="12" rx="4" fill="var(--accent-secondary)" opacity="0.22" />
					<rect x="60" y="105" width="28" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
					<rect x="60" y="117" width="34" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
					{/* Resize handle pill */}
					<rect x="111" y="98" width="3" height="24" rx="1.5" fill="var(--accent-secondary)" />
					{/* Right 2-row bento grid */}
					<rect x="120" y="64" width="70" height="42" rx="6" fill="var(--surface-default)" stroke="var(--border-default)" strokeWidth="0.9" />
					<rect x="198" y="64" width="70" height="42" rx="6" fill="var(--surface-default)" stroke="var(--border-default)" strokeWidth="0.9" />
					<rect x="120" y="114" width="148" height="42" rx="6" fill="var(--surface-default)" stroke="var(--border-default)" strokeWidth="0.9" />
				</SvgFrame>
			)

		case 'Actions':
			return (
				<SvgFrame>
					{/* Segmented button group inspired by reference */}
					<rect x="50" y="76" width="220" height="44" rx="9" fill="var(--surface-page)" stroke="var(--border-strong)" strokeWidth="1.1" />
					<rect x="54" y="80" width="70" height="36" rx="6" fill="var(--surface-subtle)" />
					<line x1="126" y1="76" x2="126" y2="120" stroke="var(--border-default)" strokeWidth="1" />
					<line x1="198" y1="76" x2="198" y2="120" stroke="var(--border-default)" strokeWidth="1" />
					<text x="89" y="102" textAnchor="middle" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600">
						View all
					</text>
					<text x="162" y="102" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="500">
						Active
					</text>
					<text x="234" y="102" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="500">
						Archived
					</text>
					{/* Crisp pointer cursor */}
					<path
						d="M107 109 L107 129 L112.5 124.5 L116.5 132 L119.5 130.5 L115.5 123 L122 122.5 Z"
						fill="var(--text-primary)"
						stroke="var(--surface-page)"
						strokeWidth="1.4"
						strokeLinejoin="round"
					/>
				</SvgFrame>
			)

		case 'Forms':
			return (
				<SvgFrame>
					{/* Clean input + dual-handle slider inspired by reference */}
					<rect x="52" y="48" width="216" height="36" rx="8" fill="var(--surface-page)" stroke="var(--accent-secondary)" strokeWidth="1.25" />
					<rect x="66" y="63" width="96" height="6" rx="3" fill="var(--text-primary)" opacity="0.75" />
					<rect x="234" y="58" width="22" height="16" rx="4" fill="var(--surface-subtle)" />
					{/* Dual-handle slider */}
					<rect x="52" y="122" width="216" height="7" rx="3.5" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.75" />
					<rect x="78" y="122" width="134" height="7" rx="3.5" fill="var(--accent-secondary)" />
					<circle cx="78" cy="125.5" r="8.5" fill="var(--surface-page)" stroke="var(--accent-secondary)" strokeWidth="2.25" />
					<circle cx="212" cy="125.5" r="8.5" fill="var(--surface-page)" stroke="var(--accent-secondary)" strokeWidth="2.25" />
					<text x="78" y="150" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="500">
						0%
					</text>
					<text x="212" y="150" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="500">
						75%
					</text>
				</SvgFrame>
			)

		case 'Feedback':
			return (
				<SvgFrame>
					{/* Live alert banner */}
					<rect x="46" y="42" width="228" height="48" rx="9" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<circle cx="66" cy="66" r="6" fill="var(--status-success)" />
					<rect x="82" y="57" width="94" height="7" rx="3.5" fill="var(--text-primary)" opacity="0.85" />
					<rect x="82" y="70" width="132" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="228" y="58" width="32" height="16" rx="5" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.8" />
					{/* Segmented meter */}
					<rect x="46" y="108" width="228" height="48" rx="9" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="62" y="121" width="66" height="5.5" rx="2.75" fill="var(--text-secondary)" opacity="0.65" />
					<rect x="234" y="120" width="24" height="7" rx="3.5" fill="var(--accent-secondary)" opacity="0.3" />
					{Array.from({ length: 10 }).map((_, i) => (
						<rect
							key={i}
							x={62 + i * 20}
							y="136"
							width="15"
							height="7"
							rx="2"
							fill={i < 7 ? 'var(--status-success)' : 'var(--surface-subtle)'}
							opacity={i < 7 ? 0.88 : 1}
						/>
					))}
				</SvgFrame>
			)

		case 'Overlays':
			return (
				<SvgFrame>
					{/* Subtle background sheet */}
					<rect x="38" y="34" width="244" height="132" rx="10" fill="var(--surface-subtle)" opacity="0.55" />
					{/* Floating command / modal dialog */}
					<rect x="62" y="42" width="196" height="116" rx="10" fill="var(--surface-page)" stroke="var(--border-strong)" strokeWidth="1.1" />
					<line x1="62" y1="74" x2="258" y2="74" stroke="var(--border-default)" strokeWidth="1" />
					<circle cx="80" cy="58" r="5" stroke="var(--text-secondary)" strokeWidth="1.5" />
					<rect x="93" y="55" width="76" height="6" rx="3" fill="var(--text-secondary)" opacity="0.55" />
					<rect x="224" y="51" width="22" height="14" rx="4" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.8" />
					{/* Highlighted active item */}
					<rect x="72" y="83" width="176" height="22" rx="6" fill="var(--accent-secondary)" opacity="0.18" />
					<circle cx="85" cy="94" r="3.5" fill="var(--accent-secondary)" />
					<rect x="96" y="91" width="84" height="6" rx="3" fill="var(--text-primary)" opacity="0.88" />
					{/* Second & third rows */}
					<circle cx="85" cy="118" r="3.5" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="96" y="115" width="68" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<circle cx="85" cy="138" r="3.5" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="96" y="135" width="92" height="6" rx="3" fill="var(--text-secondary)" opacity="0.35" />
				</SvgFrame>
			)

		case 'Navigation':
			return (
				<SvgFrame>
					<rect x="44" y="38" width="232" height="124" rx="10" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					{/* Top underline tabs */}
					<line x1="44" y1="74" x2="276" y2="74" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="60" y="54" width="44" height="6" rx="3" fill="var(--text-primary)" opacity="0.9" />
					<rect x="58" y="72" width="48" height="2.5" rx="1.25" fill="var(--accent-secondary)" />
					<rect x="122" y="54" width="42" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="182" y="54" width="48" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					{/* Breadcrumbs + stepper dots */}
					<rect x="60" y="92" width="38" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.4" />
					<path d="M105 92 L109 94.5 L105 97" stroke="var(--text-secondary)" strokeWidth="1.2" opacity="0.5" />
					<rect x="116" y="92" width="52" height="5" rx="2.5" fill="var(--text-primary)" opacity="0.8" />
					{/* Stepper rail */}
					<line x1="72" y1="130" x2="248" y2="130" stroke="var(--border-default)" strokeWidth="2" />
					<line x1="72" y1="130" x2="160" y2="130" stroke="var(--accent-secondary)" strokeWidth="2" />
					<circle cx="72" cy="130" r="6" fill="var(--accent-secondary)" />
					<circle cx="160" cy="130" r="6" fill="var(--surface-page)" stroke="var(--accent-secondary)" strokeWidth="2.2" />
					<circle cx="248" cy="130" r="6" fill="var(--surface-page)" stroke="var(--border-strong)" strokeWidth="1.5" />
				</SvgFrame>
			)

		case 'Data display':
			return (
				<SvgFrame>
					{/* Clean table card inspired by Untitled UI reference */}
					<rect x="44" y="34" width="232" height="132" rx="10" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<text x="60" y="55" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
						Team members
					</text>
					<rect x="224" y="45" width="38" height="14" rx="4" fill="var(--accent-secondary)" />
					<line x1="44" y1="68" x2="276" y2="68" stroke="var(--border-default)" strokeWidth="0.9" />
					{[0, 1, 2, 3].map((row) => {
						const y = 84 + row * 22
						return (
							<g key={row}>
								<circle cx="64" cy={y} r="6.5" fill={row % 2 === 0 ? 'var(--accent-secondary)' : 'var(--accent-tertiary)'} opacity="0.35" />
								<rect x="78" y={y - 3} width="56" height="5.5" rx="2.75" fill="var(--text-primary)" opacity="0.72" />
								<rect x="148" y={y - 2.5} width="42" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.35" />
								<rect x="218" y={y - 5.5} width="42" height="11" rx="5.5" fill="var(--accent-secondary)" opacity={row === 2 ? 0.35 : 0.85} />
							</g>
						)
					})}
				</SvgFrame>
			)

		case 'Drag & drop':
			return (
				<SvgFrame>
					{/* Top stationary row */}
					<rect x="52" y="42" width="216" height="30" rx="7" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<circle cx="68" cy="54" r="1.4" fill="var(--text-secondary)" />
					<circle cx="68" cy="60" r="1.4" fill="var(--text-secondary)" />
					<rect x="80" y="54" width="92" height="6" rx="3" fill="var(--text-secondary)" opacity="0.55" />
					{/* Target drop indicator */}
					<line x1="56" y1="81" x2="264" y2="81" stroke="var(--accent-secondary)" strokeWidth="2" strokeLinecap="round" />
					<circle cx="56" cy="81" r="3.5" fill="var(--accent-secondary)" />
					{/* Lifted active draggable row */}
					<g transform="translate(6, -1)">
						<rect x="52" y="90" width="216" height="32" rx="7" fill="var(--surface-page)" stroke="var(--accent-secondary)" strokeWidth="1.25" />
						<circle cx="68" cy="103" r="1.5" fill="var(--accent-secondary)" />
						<circle cx="68" cy="109" r="1.5" fill="var(--accent-secondary)" />
						<rect x="80" y="103" width="112" height="6" rx="3" fill="var(--text-primary)" opacity="0.88" />
						<rect x="228" y="100" width="28" height="12" rx="4" fill="var(--accent-secondary)" opacity="0.22" />
					</g>
					{/* Bottom stationary row */}
					<rect x="52" y="132" width="216" height="30" rx="7" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<circle cx="68" cy="144" r="1.4" fill="var(--text-secondary)" />
					<circle cx="68" cy="150" r="1.4" fill="var(--text-secondary)" />
					<rect x="80" y="144" width="76" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
				</SvgFrame>
			)

		case 'Effects':
			return (
				<SvgFrame>
					{/* Kinetic horizontal marquee tiles */}
					<rect x="18" y="64" width="76" height="44" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" opacity="0.5" />
					<rect x="106" y="64" width="108" height="44" rx="8" fill="var(--surface-page)" stroke="var(--accent-secondary)" strokeWidth="1.15" />
					<circle cx="128" cy="86" r="10" fill="var(--accent-secondary)" opacity="0.22" />
					<circle cx="128" cy="86" r="4" fill="var(--accent-secondary)" />
					<rect x="148" y="79" width="48" height="6" rx="3" fill="var(--text-primary)" opacity="0.85" />
					<rect x="148" y="90" width="34" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="226" y="64" width="76" height="44" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" opacity="0.5" />
					{/* Motion trail rail */}
					<line x1="76" y1="132" x2="244" y2="132" stroke="var(--border-default)" strokeWidth="1.2" strokeDasharray="4 4" />
					<path d="M238 127 L245 132 L238 137" stroke="var(--accent-secondary)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
				</SvgFrame>
			)

		case 'Blocks':
			return (
				<SvgFrame>
					{/* Desktop + overlapping mobile wireframe inspired by Untitled UI */}
					<rect x="76" y="36" width="194" height="122" rx="9" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<line x1="76" y1="54" x2="270" y2="54" stroke="var(--border-default)" strokeWidth="0.9" />
					<circle cx="89" cy="45" r="2.5" fill="var(--status-danger)" opacity="0.8" />
					<circle cx="98" cy="45" r="2.5" fill="var(--status-warning)" opacity="0.8" />
					<circle cx="107" cy="45" r="2.5" fill="var(--status-success)" opacity="0.8" />
					<rect x="116" y="70" width="96" height="8" rx="4" fill="var(--text-primary)" opacity="0.78" />
					<rect x="116" y="85" width="72" height="5" rx="2.5" fill="var(--text-secondary)" opacity="0.4" />
					<rect x="116" y="102" width="44" height="16" rx="5" fill="var(--accent-secondary)" />
					<rect x="168" y="102" width="44" height="16" rx="5" fill="var(--surface-subtle)" stroke="var(--border-default)" strokeWidth="0.9" />
					{/* Overlapping mobile phone frame */}
					<rect x="44" y="64" width="62" height="102" rx="10" fill="var(--surface-page)" stroke="var(--border-strong)" strokeWidth="1.1" />
					<rect x="65" y="71" width="20" height="3" rx="1.5" fill="var(--border-strong)" />
					<rect x="54" y="84" width="42" height="24" rx="5" fill="var(--surface-subtle)" />
					<rect x="54" y="116" width="42" height="6" rx="3" fill="var(--text-secondary)" opacity="0.45" />
					<rect x="54" y="128" width="28" height="6" rx="3" fill="var(--text-secondary)" opacity="0.3" />
					<rect x="54" y="142" width="42" height="14" rx="4" fill="var(--accent-secondary)" opacity="0.85" />
				</SvgFrame>
			)

		default:
			/* All elements mosaic */
			return (
				<SvgFrame>
					{/* Mini avatar stack + add button inspired by reference */}
					<circle cx="116" cy="76" r="16" fill="var(--accent-secondary)" opacity="0.32" stroke="var(--surface-page)" strokeWidth="2.5" />
					<circle cx="140" cy="76" r="16" fill="var(--accent-tertiary)" opacity="0.38" stroke="var(--surface-page)" strokeWidth="2.5" />
					<circle cx="164" cy="76" r="16" fill="var(--status-success)" opacity="0.32" stroke="var(--surface-page)" strokeWidth="2.5" />
					<circle cx="196" cy="76" r="15" fill="var(--surface-page)" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 2" />
					<path d="M196 71 V81 M191 76 H201" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" />
					{/* Mini sparkline + switch row */}
					<rect x="64" y="112" width="90" height="44" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<path d="M76 144 C90 142, 96 130, 108 134 C120 138, 128 122, 142 124" stroke="var(--accent-secondary)" strokeWidth="2" strokeLinecap="round" />
					<rect x="166" y="112" width="90" height="44" rx="8" fill="var(--surface-page)" stroke="var(--border-default)" strokeWidth="1" />
					<rect x="184" y="126" width="34" height="18" rx="9" fill="var(--accent-secondary)" />
					<circle cx="209" cy="135" r="6" fill="var(--surface-page)" />
					<circle cx="236" cy="135" r="4.5" fill="var(--status-success)" />
				</SvgFrame>
			)
	}
}
