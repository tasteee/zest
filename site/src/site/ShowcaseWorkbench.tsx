import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'wouter'
import {
	ArrowCounterClockwise,
	CheckCircle,
	Cpu,
	FileCode,
	Faders,
	GitBranch,
	Lightning,
	LockKey,
	PaperPlaneTilt,
	Pause,
	Play,
	Pulse,
	RocketLaunch,
	ShieldCheck,
	SlidersHorizontal,
	Sparkle,
	TerminalWindow,
	Waveform
} from '@phosphor-icons/react'
import { toaster, type ChartSeriesT, type NestedOptionT, type RangeValueT } from '@tasteee/zest'
import {
	applyPreset,
	PRESET_CHANGE_EVENT,
	readStoredPreset,
	THEME_PRESETS,
	type PresetIdT
} from '@app/docs/preset-storage'
import {
	isStudioCustomized,
	readStoredStudio,
	resetAllThemeCustomizations,
	saveStudioState,
	STUDIO_CHANGE_EVENT,
	type StudioDensityT,
	type ThemeStudioStateT
} from '@app/docs/theme-studio-storage'
import { readStoredPalette } from '@app/docs/palette-storage'

type ShowcaseAppIdT = 'saas' | 'studio' | 'ai' | 'auth'

type ShowcaseTabT = {
	id: ShowcaseAppIdT
	label: string
	subtitle: string
	routeLabel: string
	badge: string
}

const SHOWCASE_TABS: readonly ShowcaseTabT[] = [
	{
		id: 'saas',
		label: 'SaaS Telemetry',
		subtitle: 'Multi-series charts, sortable tables & live deploy toasts',
		routeLabel: 'console.zest.dev / clusters / production',
		badge: 'Observability'
	},
	{
		id: 'studio',
		label: 'Studio Console',
		subtitle: 'Resizable panes, scrubbable inputs & live EQ response',
		routeLabel: 'rack.zest.audio / session / master-bus',
		badge: 'Dense UI'
	},
	{
		id: 'ai',
		label: 'AI Workspace',
		subtitle: 'Split panes, context attachments, diffs & prompt composer',
		routeLabel: 'agent.zest.dev / workspace / architecture',
		badge: 'Agentic'
	},
	{
		id: 'auth',
		label: 'Access & Auth',
		subtitle: 'Rule 18 single validity, error actions & 6-digit OTP',
		routeLabel: 'auth.zest.dev / acme / provisioning',
		badge: 'Forms & A11y'
	}
] as const

const useCustomEvent = <T = unknown>(
	ref: React.RefObject<HTMLElement | null>,
	eventName: string,
	handler: (event: CustomEvent<T>) => void
) => {
	const handlerRef = useRef(handler)
	handlerRef.current = handler
	useEffect(() => {
		const el = ref.current
		if (!el) return
		const listener = (event: Event) => handlerRef.current(event as CustomEvent<T>)
		el.addEventListener(eventName, listener)
		return () => el.removeEventListener(eventName, listener)
	}, [ref, eventName])
}

/* ════════════════════════════════════════════════════════════
   1. SaaS Telemetry Dashboard
   ════════════════════════════════════════════════════════════ */

type EnvIdT = 'prod' | 'staging' | 'preview'
type RangeIdT = '24h' | '7d' | '30d'

const ENV_OPTIONS: NestedOptionT[] = [
	{ value: 'prod', label: 'Production' },
	{ value: 'staging', label: 'Staging' },
	{ value: 'preview', label: 'Preview' }
]

type ServiceRowT = {
	id: string
	name: string
	region: string
	status: 'online' | 'busy' | 'idle'
	statusLabel: string
	p95: number
	rpm: string
	owner: string
	ownerInitials: string
	env: EnvIdT[]
}

const SERVICES: readonly ServiceRowT[] = [
	{
		id: 'edge-router',
		name: 'edge-router',
		region: 'iad-01',
		status: 'online',
		statusLabel: 'Healthy',
		p95: 14,
		rpm: '612k',
		owner: 'Elena Vance',
		ownerInitials: 'EV',
		env: ['prod', 'staging', 'preview']
	},
	{
		id: 'billing-ledger',
		name: 'billing-ledger',
		region: 'fra-02',
		status: 'online',
		statusLabel: 'Healthy',
		p95: 28,
		rpm: '248k',
		owner: 'Marcus Chen',
		ownerInitials: 'MC',
		env: ['prod', 'staging']
	},
	{
		id: 'vector-indexer',
		name: 'vector-indexer',
		region: 'sfo-03',
		status: 'busy',
		statusLabel: 'Rebalancing',
		p95: 62,
		rpm: '184k',
		owner: 'Sora Takahashi',
		ownerInitials: 'ST',
		env: ['prod', 'staging', 'preview']
	},
	{
		id: 'auth-broker',
		name: 'auth-broker',
		region: 'lhr-01',
		status: 'online',
		statusLabel: 'Healthy',
		p95: 19,
		rpm: '376k',
		owner: 'Nadia Okafor',
		ownerInitials: 'NO',
		env: ['prod', 'preview']
	}
]

const CHART_LABELS_BY_RANGE: Record<RangeIdT, string[]> = {
	'24h': ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'],
	'7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
	'30d': ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
}

const CHART_SERIES_BY_ENV: Record<EnvIdT, Record<RangeIdT, ChartSeriesT[]>> = {
	prod: {
		'24h': [
			{ name: 'Edge requests', data: [420, 460, 410, 495, 680, 890, 1020, 1140, 1080, 1260, 1340, 1420], tone: 'secondary' },
			{ name: 'Cache hits', data: [370, 405, 365, 440, 610, 805, 935, 1045, 990, 1150, 1230, 1310], tone: 'tertiary' }
		],
		'7d': [
			{ name: 'Edge requests', data: [980, 1120, 1190, 1310, 1420, 1080, 1160], tone: 'secondary' },
			{ name: 'Cache hits', data: [890, 1025, 1090, 1210, 1310, 995, 1070], tone: 'tertiary' }
		],
		'30d': [
			{ name: 'Edge requests', data: [760, 840, 910, 1030, 1140, 1220, 1310, 1420], tone: 'secondary' },
			{ name: 'Cache hits', data: [690, 760, 830, 945, 1040, 1120, 1210, 1310], tone: 'tertiary' }
		]
	},
	staging: {
		'24h': [
			{ name: 'Edge requests', data: [95, 110, 102, 134, 188, 224, 240, 218, 260, 290, 275, 312], tone: 'secondary' },
			{ name: 'Cache hits', data: [76, 88, 82, 108, 152, 184, 198, 179, 215, 242, 228, 260], tone: 'tertiary' }
		],
		'7d': [
			{ name: 'Edge requests', data: [180, 210, 240, 285, 312, 190, 205], tone: 'secondary' },
			{ name: 'Cache hits', data: [148, 172, 196, 236, 260, 155, 170], tone: 'tertiary' }
		],
		'30d': [
			{ name: 'Edge requests', data: [140, 165, 180, 215, 238, 260, 288, 312], tone: 'secondary' },
			{ name: 'Cache hits', data: [112, 135, 148, 178, 195, 214, 239, 260], tone: 'tertiary' }
		]
	},
	preview: {
		'24h': [
			{ name: 'Edge requests', data: [24, 30, 28, 42, 65, 84, 72, 96, 110, 92, 104, 118], tone: 'secondary' },
			{ name: 'Cache hits', data: [19, 24, 21, 34, 52, 68, 59, 78, 91, 74, 86, 98], tone: 'tertiary' }
		],
		'7d': [
			{ name: 'Edge requests', data: [64, 78, 82, 95, 118, 54, 62], tone: 'secondary' },
			{ name: 'Cache hits', data: [52, 63, 66, 77, 98, 43, 50], tone: 'tertiary' }
		],
		'30d': [
			{ name: 'Edge requests', data: [42, 51, 58, 70, 82, 94, 106, 118], tone: 'secondary' },
			{ name: 'Cache hits', data: [33, 41, 47, 57, 68, 78, 88, 98], tone: 'tertiary' }
		]
	}
}

const KPI_BY_ENV: Record<EnvIdT, { uptime: string; rpm: string; p95: string; err: string }> = {
	prod: { uptime: '99.98%', rpm: '1.42M', p95: '18.4ms', err: '0.014%' },
	staging: { uptime: '99.91%', rpm: '312k', p95: '26.1ms', err: '0.042%' },
	preview: { uptime: '99.84%', rpm: '118k', p95: '31.8ms', err: '0.080%' }
}

const formatReqValue = (v: number) => `${v}k`

const SaasTelemetryApp = () => {
	const [env, setEnv] = useState<EnvIdT>('prod')
	const [range, setRange] = useState<RangeIdT>('24h')
	const [query, setQuery] = useState('')
	const [isDeploying, setIsDeploying] = useState(false)
	const [deployCount, setDeployCount] = useState(42)

	const searchRef = useRef<HTMLElement>(null)
	const selectRef = useRef<HTMLElement>(null)

	useCustomEvent<{ value: string }>(searchRef, 'input', (e) => setQuery(e.detail?.value ?? ''))
	useCustomEvent<{ value: string }>(selectRef, 'change', (e) => {
		const next = e.detail?.value
		if (next === 'prod' || next === 'staging' || next === 'preview') setEnv(next)
	})

	const filteredServices = useMemo(() => {
		const q = query.trim().toLowerCase()
		return SERVICES.filter(
			(row) =>
				row.env.includes(env) &&
				(!q || row.name.toLowerCase().includes(q) || row.region.toLowerCase().includes(q) || row.owner.toLowerCase().includes(q))
		)
	}, [env, query])

	const kpi = KPI_BY_ENV[env]
	const chartLabels = CHART_LABELS_BY_RANGE[range]
	const chartSeries = CHART_SERIES_BY_ENV[env][range]

	const handleDeploy = () => {
		if (isDeploying) return
		setIsDeploying(true)
		const nextRelease = `v2.18.${deployCount + 1}`
		const job = new Promise<string>((resolve) => {
			window.setTimeout(() => {
				setDeployCount((c) => c + 1)
				setIsDeploying(false)
				resolve(nextRelease)
			}, 1100)
		})
		toaster.promise(job, {
			loading: { title: `Deploying ${nextRelease}`, description: `Rolling out to ${env} edge nodes…` },
			success: (ver) => ({
				title: `Release ${ver} live`,
				description: `All ${env} regions verified with 0 dropped requests.`
			}),
			error: { title: 'Deploy cancelled' }
		})
	}

	return (
		<div className="MiniApp">
			<div className="MiniAppToolbar">
				<div className="MiniAppToolbarGroup">
					<z-input
						ref={searchRef as never}
						size="sm"
						type="search"
						isInline
						value={query}
						canClear
						aria-label="Filter telemetry services"
						placeholder="Filter services or regions…"
						className="MiniSearchInput"
					/>
					<z-select
						ref={selectRef as never}
						size="sm"
						isInline
						aria-label="Deployment environment"
						value={env}
						options={ENV_OPTIONS}
						className="MiniEnvSelect"
					/>
					<div className="MiniChipRow" role="group" aria-label="Time window">
						{(['24h', '7d', '30d'] as const).map((r) => (
							<z-chip
								key={r}
								size="sm"
								isSelected={range === r}
								onClick={() => setRange(r)}
							>
								{r}
							</z-chip>
						))}
					</div>
				</div>
				<div className="MiniAppToolbarGroup">
					<z-avatar-stack max={3} size="sm">
						<z-avatar initials="EV" name="Elena Vance" status="online" size="sm" />
						<z-avatar initials="MC" name="Marcus Chen" status="online" size="sm" />
						<z-avatar initials="ST" name="Sora Takahashi" status="busy" size="sm" />
						<z-avatar initials="NO" name="Nadia Okafor" size="sm" />
					</z-avatar-stack>
					<z-button size="sm" kind="solid" tone="primary" isLoading={isDeploying} onClick={handleDeploy}>
						<RocketLaunch slot="start" size={14} weight="bold" aria-hidden="true" />
						Deploy v2.18.{deployCount + 1}
					</z-button>
				</div>
			</div>

			<div className="MiniKpiGrid">
				<z-card gap="1" className="MiniKpiCard">
					<div className="MiniKpiHead">
						<span className="MiniKpiLabel">Availability</span>
						<z-status-dot status="online" doesPulse label="Healthy" />
					</div>
					<z-stat value={kpi.uptime} label="30-day SLA target 99.95%" size="lg" />
				</z-card>
				<z-card gap="1" className="MiniKpiCard">
					<div className="MiniKpiHead">
						<span className="MiniKpiLabel">Throughput</span>
						<z-badge size="sm" tone="secondary">+14.2%</z-badge>
					</div>
					<z-stat value={kpi.rpm} label="Requests / min" size="lg" color="secondary" />
				</z-card>
				<z-card gap="1" className="MiniKpiCard">
					<div className="MiniKpiHead">
						<span className="MiniKpiLabel">Edge Latency</span>
						<z-badge size="sm" tone="success">-3.1ms</z-badge>
					</div>
					<z-stat value={kpi.p95} label="Global P95" size="lg" />
				</z-card>
				<z-card gap="1" className="MiniKpiCard">
					<div className="MiniKpiHead">
						<span className="MiniKpiLabel">Error Budget</span>
						<z-badge size="sm" tone="tertiary">98.4% left</z-badge>
					</div>
					<z-stat value={kpi.err} label="5xx across 18 POPs" size="lg" color="success" />
				</z-card>
			</div>

			<div className="MiniSaasSplit">
				<z-card gap="3" className="MiniChartCard">
					<div className="MiniCardHead">
						<div>
							<z-heading tag="h3" size="xs">Edge Traffic &amp; Cache Ratio</z-heading>
							<z-text size="xs" color="muted">
								Hover or use arrow keys to inspect intervals · click legend to toggle series
							</z-text>
						</div>
						<z-badge size="sm" tone="primary">Live SVG</z-badge>
					</div>
					<z-chart
						type="area"
						curve="smooth"
						height="210px"
						labels={chartLabels}
						series={chartSeries}
						doesShowGrid
						doesShowYAxis
						doesShowLegend
						formatValue={formatReqValue}
					/>
				</z-card>

				<z-card gap="3" className="MiniSideCard">
					<div className="MiniCardHead">
						<z-heading tag="h3" size="xs">Regional Capacity</z-heading>
						<span className="HomeMonoTag">3 / 3 active</span>
					</div>
					<div className="MiniMeterStack">
						<z-meter label="us-east (iad-01)" value={64} min={0} max={100} high={85} optimum={50} tone="secondary" valueSuffix="%" doesShowValue size="sm" />
						<z-meter label="eu-central (fra-02)" value={52} min={0} max={100} high={85} optimum={50} tone="success" valueSuffix="%" doesShowValue size="sm" />
						<z-meter label="us-west (sfo-03)" value={81} min={0} max={100} high={80} optimum={50} tone="warning" valueSuffix="%" doesShowValue size="sm" />
					</div>
					<z-line />
					<z-timeline size="sm">
						<z-timeline-item heading={`v2.18.${deployCount} promoted`} time="4m ago" tone="success">
							Zero-downtime rollout to 18 edge POPs.
						</z-timeline-item>
						<z-timeline-item heading="vector-indexer scale-out" time="19m ago" tone="secondary">
							Added 4 warm replicas in sfo-03.
						</z-timeline-item>
					</z-timeline>
				</z-card>
			</div>

			<z-card gap="2" className="MiniTableCard">
				<div className="MiniCardHead">
					<z-heading tag="h3" size="xs">Active Services</z-heading>
					<span className="HomeMonoTag">{filteredServices.length} matching</span>
				</div>
				<div className="MiniTableWrap">
					<z-table caption="Active services telemetry" isStriped>
						<z-table-head>
							<z-table-row>
								<z-table-cell isHeader isSortable column="service">Service</z-table-cell>
								<z-table-cell isHeader isSortable column="region">Region</z-table-cell>
								<z-table-cell isHeader column="status">Status</z-table-cell>
								<z-table-cell isHeader column="owner">Owner</z-table-cell>
								<z-table-cell isHeader isSortable sortType="number" align="end" column="p95">P95</z-table-cell>
								<z-table-cell isHeader align="end" column="rpm">Req/m</z-table-cell>
							</z-table-row>
						</z-table-head>
						{filteredServices.map((row) => (
							<z-table-row key={row.id} rowId={row.id}>
								<z-table-cell isMono>{row.name}</z-table-cell>
								<z-table-cell isMono>{row.region}</z-table-cell>
								<z-table-cell>
									<span className="MiniStatusCell">
										<z-status-dot status={row.status} />
										<span>{row.statusLabel}</span>
									</span>
								</z-table-cell>
								<z-table-cell>
									<span className="MiniOwnerCell">
										<z-avatar initials={row.ownerInitials} name={row.owner} size="xs" />
										<span>{row.owner}</span>
									</span>
								</z-table-cell>
								<z-table-cell align="end" isMono sortValue={String(row.p95)}>{row.p95}ms</z-table-cell>
								<z-table-cell align="end" isMono>{row.rpm}</z-table-cell>
							</z-table-row>
						))}
					</z-table>
				</div>
			</z-card>
		</div>
	)
}

/* ════════════════════════════════════════════════════════════
   2. Dense Studio Audio Console
   ════════════════════════════════════════════════════════════ */

type TrackIdT = 'master' | 'drums' | 'bass' | 'vocal' | 'tape'

const TRACK_DEFAULTS: Record<
	TrackIdT,
	{ name: string; drive: number; tilt: number; range: RangeValueT; modules: string[]; headroom: number }
> = {
	master: { name: 'Master Bus', drive: 34, tilt: 12, range: [80, 11400], modules: ['eq', 'comp', 'limit'], headroom: 72 },
	drums: { name: 'Drum Bus', drive: 58, tilt: 28, range: [60, 9200], modules: ['eq', 'comp', 'tape'], headroom: 84 },
	bass: { name: 'Analog Sub', drive: 46, tilt: -22, range: [36, 1800], modules: ['eq', 'tape'], headroom: 68 },
	vocal: { name: 'Vocal Lead', drive: 24, tilt: 34, range: [140, 12800], modules: ['eq', 'comp'], headroom: 61 },
	tape: { name: 'Tape Return', drive: 70, tilt: -10, range: [110, 7600], modules: ['tape', 'limit'], headroom: 54 }
}

const FREQ_LABELS = ['40', '80', '160', '320', '640', '1.2k', '2.5k', '5k', '10k', '16k']
const FREQ_VALUES = [40, 80, 160, 320, 640, 1200, 2500, 5000, 10000, 16000]
const RANGE_HANDLES = [{ label: 'Low cut' }, { label: 'High cut', tone: 'tertiary' }]
const formatDb = (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(1)} dB`

const StudioConsoleApp = () => {
	const [trackId, setTrackId] = useState<TrackIdT>('master')
	const [bpm, setBpm] = useState(124)
	const [isPlaying, setIsPlaying] = useState(false)
	const [isLooping, setIsLooping] = useState(true)
	const [isOversampling, setIsOversampling] = useState(true)
	const [isMono, setIsMono] = useState(false)
	const [drive, setDrive] = useState(TRACK_DEFAULTS.master.drive)
	const [tilt, setTilt] = useState(TRACK_DEFAULTS.master.tilt)
	const [bandpass, setBandpass] = useState<RangeValueT>(TRACK_DEFAULTS.master.range)
	const [modules, setModules] = useState<string[]>(TRACK_DEFAULTS.master.modules)
	const [meterPulse, setMeterPulse] = useState(0)

	const treeRef = useRef<HTMLElement>(null)
	const bpmRef = useRef<HTMLElement>(null)
	const driveRef = useRef<HTMLElement>(null)
	const tiltRef = useRef<HTMLElement>(null)
	const rangeRef = useRef<HTMLElement>(null)
	const rackRef = useRef<HTMLElement>(null)

	useCustomEvent<{ value?: string }>(treeRef, 'select', (e) => {
		const id = e.detail?.value as TrackIdT | undefined
		if (id && id in TRACK_DEFAULTS) {
			setTrackId(id)
			const preset = TRACK_DEFAULTS[id]
			setDrive(preset.drive)
			setTilt(preset.tilt)
			setBandpass(preset.range)
			setModules(preset.modules)
		}
	})

	useCustomEvent<{ value?: number }>(bpmRef, 'input', (e) => {
		if (typeof e.detail?.value === 'number') setBpm(e.detail.value)
	})
	useCustomEvent<{ value?: number }>(driveRef, 'input', (e) => {
		if (typeof e.detail?.value === 'number') setDrive(e.detail.value)
	})
	useCustomEvent<{ value?: number }>(tiltRef, 'input', (e) => {
		if (typeof e.detail?.value === 'number') setTilt(e.detail.value)
	})
	useCustomEvent<{ value?: RangeValueT }>(rangeRef, 'input', (e) => {
		if (Array.isArray(e.detail?.value)) setBandpass(e.detail.value)
	})
	useCustomEvent<{ value?: string[] }>(rackRef, 'change', (e) => {
		if (Array.isArray(e.detail?.value)) setModules(e.detail.value)
	})

	useEffect(() => {
		if (!isPlaying) {
			setMeterPulse(0)
			return
		}
		const id = window.setInterval(() => {
			setMeterPulse((n) => (n + 1) % 8)
		}, 240)
		return () => window.clearInterval(id)
	}, [isPlaying])

	const eqSeries: ChartSeriesT[] = useMemo(() => {
		const [lo, hi] = bandpass
		const eqActive = modules.includes('eq')
		const tapeActive = modules.includes('tape')
		const values = FREQ_VALUES.map((freq, index) => {
			const norm = (index / (FREQ_VALUES.length - 1)) * 2 - 1 // -1 .. +1
			let db = 0
			if (eqActive) {
				if (freq < lo) db -= Math.min(12, Math.log2(lo / freq) * 6.5)
				if (freq > hi) db -= Math.min(12, Math.log2(freq / hi) * 6.5)
				db += (tilt / 50) * norm * 4.5
			}
			db += (drive / 100) * (tapeActive ? 2.8 : 1.4) * Math.cos(norm * 1.1)
			return Number(Math.max(-12, Math.min(8, db)).toFixed(1))
		})
		return [{ name: `${TRACK_DEFAULTS[trackId].name} Response`, data: values, tone: 'secondary' }]
	}, [bandpass, drive, tilt, modules, trackId])

	const baseHeadroom = TRACK_DEFAULTS[trackId].headroom
	const pulseDelta = isPlaying ? [3, 8, -2, 6, 10, 1, 5, -3][meterPulse] : 0
	const leftLevel = Math.min(96, Math.max(24, Math.round(baseHeadroom + drive * 0.12 + pulseDelta)))
	const rightLevel = isMono ? leftLevel : Math.min(96, Math.max(24, leftLevel - (isPlaying ? 3 : 2)))

	return (
		<div className="MiniApp MiniStudioApp" data-density="compact">
			<div className="MiniStudioTransport">
				<div className="MiniAppToolbarGroup">
					<z-button
						size="xs"
						kind={isPlaying ? 'solid' : 'outline'}
						tone={isPlaying ? 'secondary' : 'primary'}
						onClick={() => setIsPlaying((p) => !p)}
					>
						{isPlaying ? <Pause slot="start" size={13} weight="fill" aria-hidden="true" /> : <Play slot="start" size={13} weight="fill" aria-hidden="true" />}
						{isPlaying ? 'Stop' : 'Audition'}
					</z-button>
					<z-toggle-button
						size="xs"
						isPressed={isLooping}
						onClick={() => setIsLooping((v) => !v)}
					>
						Loop
					</z-toggle-button>
					<z-number-input
						ref={bpmRef as never}
						size="xs"
						aria-label="Session tempo BPM"
						value={bpm}
						min={60}
						max={200}
						valueSuffix=" BPM"
						canScrub
						hasStepperButtons
					/>
					<span className="MiniTimecode" aria-label="Playhead position">
						{isPlaying ? `01:14:0${(meterPulse % 4) + 1}` : '01:14:00'}
					</span>
				</div>
				<div className="MiniAppToolbarGroup">
					<z-badge size="sm" tone="primary">48 kHz</z-badge>
					<z-badge size="sm" tone="secondary">{isOversampling ? '4× OS' : '1× OS'}</z-badge>
					<z-badge size="sm" tone={leftLevel > 85 ? 'warning' : 'success'}>
						{leftLevel > 85 ? '-0.6 dBFS' : '-2.4 dBFS'}
					</z-badge>
				</div>
			</div>

			<div className="MiniSplitFrame">
				<z-resizable-panels>
					<z-panel defaultSize="26%" minSize="20%" maxSize="36%">
						<div className="MiniPane">
							<div className="MiniPaneTitle">
								<Waveform size={14} aria-hidden="true" />
								<span>Session Tracks</span>
							</div>
							<z-tree ref={treeRef as never} doesShowGuides selected={[trackId]}>
								<z-tree-item value="master" label="Master Bus" isExpanded isSelected={trackId === 'master'}>
									<z-tree-item slot="children" value="drums" label="Drum Bus" isSelected={trackId === 'drums'} />
									<z-tree-item slot="children" value="bass" label="Analog Sub" isSelected={trackId === 'bass'} />
									<z-tree-item slot="children" value="vocal" label="Vocal Lead" isSelected={trackId === 'vocal'} />
									<z-tree-item slot="children" value="tape" label="Tape Return" isSelected={trackId === 'tape'} />
								</z-tree-item>
							</z-tree>
							<div className="MiniPaneNote">
								Drag the vertical handle to resize panes, or drag the BPM input to scrub.
							</div>
						</div>
					</z-panel>

					<z-panel-handle grip="pill" />

					<z-panel defaultSize="48%" minSize="34%">
						<div className="MiniPane">
							<div className="MiniCardHead">
								<div className="MiniPaneTitle">
									<Faders size={14} aria-hidden="true" />
									<span>{TRACK_DEFAULTS[trackId].name} · Parametric Rack</span>
								</div>
								<z-toggle-button-group
									ref={rackRef as never}
									size="xs"
									isMultiple
									value={modules}
									aria-label="Active processing modules"
								>
									<z-toggle-button-group-item value="eq">EQ</z-toggle-button-group-item>
									<z-toggle-button-group-item value="comp">Comp</z-toggle-button-group-item>
									<z-toggle-button-group-item value="tape">Tape</z-toggle-button-group-item>
									<z-toggle-button-group-item value="limit">Limit</z-toggle-button-group-item>
								</z-toggle-button-group>
							</div>

							<z-chart
								type="area"
								curve="smooth"
								height="148px"
								labels={FREQ_LABELS}
								series={eqSeries}
								doesShowGrid
								doesShowYAxis
								formatValue={formatDb}
							/>

							<div className="MiniStudioControls">
								<z-field label="Harmonic Drive">
									<z-slider
										ref={driveRef as never}
										value={drive}
										min={0}
										max={100}
										valueSuffix="%"
										tone="secondary"
										doesShowValue
									/>
								</z-field>
								<z-field label="Spectral Tilt">
									<z-slider
										ref={tiltRef as never}
										value={tilt}
										min={-50}
										max={50}
										valueSuffix="%"
										tone="tertiary"
										doesShowValue
									/>
								</z-field>
								<z-field label="Bandpass Cutoff">
									<z-range
										ref={rangeRef as never}
										value={bandpass}
										handles={RANGE_HANDLES}
										min={20}
										max={16000}
										step={20}
										valueSuffix=" Hz"
										doesShowValue
									/>
								</z-field>
							</div>
						</div>
					</z-panel>

					<z-panel-handle grip="pill" />

					<z-panel defaultSize="26%" minSize="20%">
						<div className="MiniPane">
							<div className="MiniPaneTitle">
								<Pulse size={14} aria-hidden="true" />
								<span>Output Stage</span>
							</div>
							<div className="MiniMeterStack">
								<z-meter label="Channel L" value={leftLevel} min={0} max={100} high={85} optimum={55} segments={12} tone="success" valueSuffix="%" doesShowValue size="sm" />
								<z-meter label="Channel R" value={rightLevel} min={0} max={100} high={85} optimum={55} segments={12} tone="success" valueSuffix="%" doesShowValue size="sm" />
								<z-meter label="LUFS Integrated" value={Math.min(95, 58 + Math.round(drive * 0.3))} min={0} max={100} high={84} optimum={65} tone="secondary" valueSuffix="%" doesShowValue size="sm" />
							</div>
							<z-line />
							<div className="MiniSwitchStack">
								<z-switch
									size="sm"
									isChecked={isOversampling}
									label="4× Linear Oversampling"
									onClick={() => setIsOversampling((v) => !v)}
								/>
								<z-switch
									size="sm"
									isChecked={isMono}
									label="Mono Compatibility Check"
									onClick={() => setIsMono((v) => !v)}
								/>
							</div>
							<z-button
								size="xs"
								kind="outline"
								isFullWidth
								onClick={() => {
									const preset = TRACK_DEFAULTS[trackId]
									setDrive(preset.drive)
									setTilt(preset.tilt)
									setBandpass(preset.range)
									setModules(preset.modules)
									toaster.show({ title: 'Channel reset', description: `Restored factory curve for ${preset.name}.` })
								}}
							>
								Reset channel curve
							</z-button>
						</div>
					</z-panel>
				</z-resizable-panels>
			</div>
		</div>
	)
}

/* ════════════════════════════════════════════════════════════
   3. AI Agent Workspace
   ════════════════════════════════════════════════════════════ */

const MODEL_OPTIONS: NestedOptionT[] = [
	{ value: 'zest-pro', label: 'Gemini 4 Pro · 2M ctx' },
	{ value: 'zest-flash', label: 'Gemini 4 Flash · Fast' },
	{ value: 'zest-reason', label: 'Deep Think · Strict' }
]

const DIFF_SNIPPET = `/* One source of truth: control owns validity, field renders it */
<z-field label="Work email">
  <z-input
    name="email"
    type="email"
    is-required
    custom-validity="That email is already registered."
  ></z-input>
  <z-link slot="error-action" href="/sign-in">Sign in</z-link>
</z-field>`

type AgentMsgT = {
	id: string
	role: 'user' | 'assistant'
	text: string
	hasDiff?: boolean
}

const INITIAL_MESSAGES: AgentMsgT[] = [
	{
		id: 'm1',
		role: 'user',
		text: 'Audit our signup email field so server-side uniqueness errors surface an inline sign-in action without duplicating error state.'
	},
	{
		id: 'm2',
		role: 'assistant',
		text: 'Applied Zest Rule 18: set custom-validity directly on <z-input> so :state(user-invalid) activates immediately, and slotted a validity-gated error-action link into <z-field>.',
		hasDiff: true
	}
]

const SUGGESTIONS = [
	'Add passkey checkbox',
	'Switch to compact density',
	'Export Tailwind @theme'
] as const

const AiWorkspaceApp = () => {
	const [model, setModel] = useState('zest-pro')
	const [temperature, setTemperature] = useState(0.2)
	const [strictRules, setStrictRules] = useState(true)
	const [draft, setDraft] = useState('')
	const [messages, setMessages] = useState<AgentMsgT[]>(INITIAL_MESSAGES)
	const [attachments, setAttachments] = useState([
		{ id: 'f1', name: 'architecture.md', size: '31 KB', type: 'text/markdown' },
		{ id: 'f2', name: 'DESIGN.md', size: '11 KB', type: 'text/markdown' }
	])
	const [selectedFile, setSelectedFile] = useState('z-field.tsx')

	const modelRef = useRef<HTMLElement>(null)
	const tempRef = useRef<HTMLElement>(null)
	const inputRef = useRef<HTMLElement>(null)
	const treeRef = useRef<HTMLElement>(null)

	useCustomEvent<{ value?: string }>(modelRef, 'change', (e) => {
		if (e.detail?.value) setModel(e.detail.value)
	})
	useCustomEvent<{ value?: number }>(tempRef, 'input', (e) => {
		if (typeof e.detail?.value === 'number') setTemperature(e.detail.value)
	})
	useCustomEvent<{ value?: string }>(inputRef, 'input', (e) => {
		setDraft(e.detail?.value ?? '')
	})
	useCustomEvent<{ value?: string }>(treeRef, 'select', (e) => {
		if (e.detail?.value) setSelectedFile(e.detail.value)
	})

	const submitPrompt = (text: string) => {
		const trimmed = text.trim()
		if (!trimmed) return
		const userMsg: AgentMsgT = { id: `u-${Date.now()}`, role: 'user', text: trimmed }
		const replyMsg: AgentMsgT = {
			id: `a-${Date.now() + 1}`,
			role: 'assistant',
			text: `Checked against llms-full.txt & ${selectedFile}: verified 0 Rule 21 misuse warnings and generated zero-dependency custom element markup for "${trimmed}".`
		}
		setMessages((prev) => [...prev, userMsg, replyMsg])
		setDraft('')
	}

	return (
		<div className="MiniApp">
			<div className="MiniSplitFrame MiniAiSplitFrame">
				<z-resizable-panels>
					<z-panel defaultSize="24%" minSize="18%" maxSize="34%">
						<div className="MiniPane">
							<div className="MiniPaneTitle">
								<FileCode size={14} aria-hidden="true" />
								<span>Context Index</span>
							</div>
							<z-tree ref={treeRef as never} doesShowGuides selected={[selectedFile]}>
								<z-tree-item value="src" label="zest / src" isExpanded>
									<z-tree-item slot="children" value="z-field.tsx" label="z-field.tsx" isSelected={selectedFile === 'z-field.tsx'} />
									<z-tree-item slot="children" value="form-control.ts" label="form-control.ts" isSelected={selectedFile === 'form-control.ts'} />
									<z-tree-item slot="children" value="tokens.css" label="tokens.css" isSelected={selectedFile === 'tokens.css'} />
								</z-tree-item>
								<z-tree-item value="llms.txt" label="llms.txt (auto)" isSelected={selectedFile === 'llms.txt'} />
							</z-tree>
							<z-line />
							<div className="MiniPaneTitle">
								<Sparkle size={14} aria-hidden="true" />
								<span>Pinned Specs</span>
							</div>
							<div className="MiniAttachmentList">
								<z-file-attachment name="llms-full.txt" fileSize="148 KB" type="text/plain" status="ready" kind="subtle" />
								<z-file-attachment name="custom-elements.json" fileSize="94 KB" type="application/json" status="ready" kind="subtle" />
							</div>
						</div>
					</z-panel>

					<z-panel-handle grip="line" />

					<z-panel defaultSize="52%" minSize="36%">
						<div className="MiniPane MiniAiChatPane">
							<div className="MiniCardHead">
								<div className="MiniPaneTitle">
									<Cpu size={14} aria-hidden="true" />
									<span>Design System Agent</span>
								</div>
								<z-badge size="sm" tone="secondary">143 elements indexed</z-badge>
							</div>

							<div className="MiniAiStream">
								{messages.map((msg) => (
									<div key={msg.id} className={msg.role === 'user' ? 'MiniAiBubble is-user' : 'MiniAiBubble is-assistant'}>
										<div className="MiniAiBubbleMeta">
											<span className="HomeMonoTag">{msg.role === 'user' ? 'You' : 'Zest Agent'}</span>
											{msg.role === 'assistant' && <z-badge size="sm" tone="success">Rule 18 ✓</z-badge>}
										</div>
										<p className="MiniAiBubbleText">{msg.text}</p>
										{msg.hasDiff && (
											<div className="MiniAiCodeWrap">
												<z-callout tone="secondary" heading="Verified 3 architecture checks" isExpandable>
													Single source of truth preserved: validity stays on <code>z-input</code>, accessible name comes from{' '}
													<code>z-field</code>, and <code>error-action</code> mounts only during <code>:state(user-invalid)</code>.
												</z-callout>
												<z-code-block
													language="html"
													filename="signup-field.html"
													code={DIFF_SNIPPET}
													addedLines="7,9"
													isFlush
												/>
											</div>
										)}
									</div>
								))}
							</div>

							<div className="MiniAiComposer">
								{attachments.length > 0 && (
									<div className="MiniChipRow">
										{attachments.map((file) => (
											<z-attachment-chip
												key={file.id}
												name={file.name}
												type={file.type}
												status="ready"
												onClick={() => setAttachments((prev) => prev.filter((item) => item.id !== file.id))}
											/>
										))}
									</div>
								)}
								<div className="MiniChipRow">
									{SUGGESTIONS.map((s) => (
										<z-chip key={s} size="sm" kind="outline" onClick={() => submitPrompt(s)}>
											{s}
										</z-chip>
									))}
								</div>
								<div className="MiniComposerRow">
									<z-input
										ref={inputRef as never}
										size="sm"
										value={draft}
										placeholder="Ask the agent to compose a Zest block…"
										aria-label="Prompt the AI agent"
										onKeyDown={(e) => {
											if (e.key === 'Enter') submitPrompt(draft)
										}}
									/>
									<z-button size="sm" kind="solid" tone="primary" onClick={() => submitPrompt(draft)}>
										<PaperPlaneTilt slot="start" size={14} aria-hidden="true" />
										Run
									</z-button>
								</div>
							</div>
						</div>
					</z-panel>

					<z-panel-handle grip="line" />

					<z-panel defaultSize="24%" minSize="18%">
						<div className="MiniPane">
							<div className="MiniPaneTitle">
								<SlidersHorizontal size={14} aria-hidden="true" />
								<span>Run Parameters</span>
							</div>
							<z-field label="Model">
								<z-select ref={modelRef as never} size="sm" value={model} options={MODEL_OPTIONS} />
							</z-field>
							<z-field label="Temperature">
								<z-slider
									ref={tempRef as never}
									value={temperature}
									min={0}
									max={1}
									step={0.1}
									tone="secondary"
									doesShowValue
								/>
							</z-field>
							<z-switch
								size="sm"
								isChecked={strictRules}
								label="Enforce Rule 1–33 invariants"
								onClick={() => setStrictRules((v) => !v)}
							/>
							<z-line />
							<div className="MiniQuotaStack">
								<div className="MiniCardHead">
									<span className="MiniKpiLabel">Context Window</span>
									<span className="HomeMonoTag">42k / 200k</span>
								</div>
								<z-progress value={21} size="sm" tone="primary" aria-label="Context window usage" />
							</div>
							<z-timeline size="sm">
								<z-timeline-item heading="Read llms.txt" time="0.12s" tone="success" />
								<z-timeline-item heading="Validate CEM props" time="0.28s" tone="secondary" />
								<z-timeline-item heading="Zero misuse check" time="0.41s" tone="success" />
							</z-timeline>
						</div>
					</z-panel>
				</z-resizable-panels>
			</div>
		</div>
	)
}

/* ════════════════════════════════════════════════════════════
   4. Access & Auth (Rule 18 Live Validity + 6-digit OTP)
   ════════════════════════════════════════════════════════════ */

const ROLE_OPTIONS: NestedOptionT[] = [
	{ value: 'admin', label: 'Admin' },
	{ value: 'editor', label: 'Editor' },
	{ value: 'viewer', label: 'Viewer' }
]

const AccessAuthApp = () => {
	const [email, setEmail] = useState('ops@acme.example')
	const [simulateTaken, setSimulateTaken] = useState(true)
	const [role, setRole] = useState('editor')
	const [otp, setOtp] = useState('')
	const [otpVerified, setOtpVerified] = useState(false)
	const [isSaving, setIsSaving] = useState(false)

	const emailRef = useRef<HTMLElement>(null)
	const otpRef = useRef<HTMLElement>(null)
	const radioRef = useRef<HTMLElement>(null)

	useCustomEvent<{ value?: string }>(emailRef, 'input', (e) => {
		const next = e.detail?.value ?? ''
		setEmail(next)
		if (next.trim().toLowerCase() !== 'ops@acme.example') setSimulateTaken(false)
	})
	useCustomEvent<{ value?: string }>(otpRef, 'change', (e) => {
		const val = e.detail?.value ?? ''
		setOtp(val)
		if (val.length < 6) setOtpVerified(false)
	})
	useCustomEvent<{ value?: string }>(otpRef, 'complete', (e) => {
		setOtp(e.detail?.value ?? '')
		setOtpVerified(true)
		toaster.show({
			tone: 'success',
			title: 'Hardware token verified',
			description: 'Session elevated with WebAuthn & 6-digit TOTP.'
		})
	})
	useCustomEvent<{ value?: string }>(radioRef, 'change', (e) => {
		if (e.detail?.value) setRole(e.detail.value)
	})

	const emailError = simulateTaken && email.trim().toLowerCase() === 'ops@acme.example'
		? 'That email is already registered on acme.example.'
		: ''

	const handleProvision = () => {
		if (emailError) {
			toaster.show({
				tone: 'warning',
				title: 'Resolve validation error',
				description: 'Clear the simulated duplicate email or type a new address.'
			})
			return
		}
		setIsSaving(true)
		window.setTimeout(() => {
			setIsSaving(false)
			toaster.show({
				tone: 'success',
				title: 'Workspace invite sent',
				description: `Invited ${email || 'member'} with ${role} permissions.`
			})
		}, 650)
	}

	return (
		<div className="MiniApp">
			<div className="MiniAuthGrid">
				<z-card gap="4" className="MiniAuthCard">
					<div className="MiniCardHead">
						<div>
							<z-heading tag="h3" size="xs">Provision Workspace Member</z-heading>
							<z-text size="xs" color="muted">
								Live Rule 18 validity: control owns the error, field renders it + action slot
							</z-text>
						</div>
						<z-badge size="sm" tone="secondary">Rule 18</z-badge>
					</div>

					<z-field label="Work email" description="Try editing the email or toggling the server-error check.">
						<z-button
							slot="end"
							size="xs"
							kind="ghost"
							tone="secondary"
							onClick={() => {
								if (emailError) {
									setEmail('maya@acme.example')
									setSimulateTaken(false)
								} else {
									setEmail('ops@acme.example')
									setSimulateTaken(true)
								}
							}}
						>
							{emailError ? 'Use free email' : 'Simulate taken'}
						</z-button>
						<z-input
							ref={emailRef as never}
							size="sm"
							type="email"
							value={email}
							isRequired
							canClear
							customValidity={emailError}
						/>
						<z-button
							slot="error-action"
							size="xs"
							kind="ghost"
							tone="primary"
							onClick={() =>
								toaster.show({
									title: 'Switched to SSO sign-in',
									description: 'Redirecting ops@acme.example to Okta SAML…'
								})
							}
						>
							Sign in instead →
						</z-button>
					</z-field>

					<z-field label="Temporary passphrase">
						<z-input
							size="sm"
							type="password"
							value="zest-ink-2026"
							canReveal
						/>
					</z-field>

					<z-fieldset legend="Default permission tier">
						<z-radio-group ref={radioRef as never} value={role} isHorizontal>
							<z-radio value="viewer" label="Viewer" />
							<z-radio value="editor" label="Editor" />
							<z-radio value="admin" label="Admin" />
						</z-radio-group>
					</z-fieldset>

					<z-checkbox isChecked label="Require hardware passkey on production deploys" />

					<div className="MiniCardFooter">
						<z-button size="sm" kind="ghost" onClick={() => { setEmail('ops@acme.example'); setSimulateTaken(true) }}>
							Reset
						</z-button>
						<z-button size="sm" kind="solid" tone="primary" isLoading={isSaving} onClick={handleProvision}>
							<LockKey slot="start" size={14} aria-hidden="true" />
							Send invitation
						</z-button>
					</div>
				</z-card>

				<div className="MiniAuthRight">
					<z-alert tone="secondary" heading="SAML 2.0 domain verified">
						Single sign-on is enforced for all members on <strong>acme.example</strong>.
					</z-alert>

					<z-card gap="3" className="MiniAuthCard">
						<div className="MiniCardHead">
							<div>
								<z-heading tag="h3" size="xs">Two-Factor Verification</z-heading>
								<z-text size="xs" color="muted">Type any 6 digits to verify live</z-text>
							</div>
							<ShieldCheck size={18} aria-hidden="true" />
						</div>

						<div className="MiniOtpWrap">
							<z-input-otp
								ref={otpRef as never}
								length={6}
								value={otp}
								size="md"
								aria-label="Six-digit verification code"
							/>
						</div>

						{otpVerified ? (
							<z-alert tone="success" heading="Passkey challenge passed">
								Code <strong>{otp}</strong> verified. Production write access unlocked for 8 hours.
							</z-alert>
						) : (
							<div className="MiniOtpHint">
								<z-text size="xs" color="muted">
									Supports paste, Backspace navigation, and keyboard arrows.
								</z-text>
								<z-button
									size="xs"
									kind="outline"
									onClick={() => {
										setOtp('482910')
										setOtpVerified(true)
										toaster.show({ tone: 'success', title: 'Code autofilled & verified' })
									}}
								>
									Autofill demo code
								</z-button>
							</div>
						)}
					</z-card>

					<z-card gap="2" className="MiniAuthCard">
						<div className="MiniCardHead">
							<z-heading tag="h3" size="xs">Security Roster</z-heading>
							<span className="HomeMonoTag">3 active</span>
						</div>
						<div className="MiniRosterList">
							{[
								{ initials: 'EV', name: 'Elena Vance', handle: 'elena@acme.example', role: 'admin' },
								{ initials: 'MC', name: 'Marcus Chen', handle: 'marcus@acme.example', role: 'editor' }
							].map((person) => (
								<div key={person.handle} className="MiniRosterRow">
									<div className="MiniOwnerCell">
										<z-avatar initials={person.initials} name={person.name} status="online" size="sm" />
										<div className="MiniRosterInfo">
											<span className="MiniRosterName">{person.name}</span>
											<span className="MiniRosterEmail">{person.handle}</span>
										</div>
									</div>
									<z-select
										size="xs"
										value={person.role}
										options={ROLE_OPTIONS}
										aria-label={`Role for ${person.name}`}
									/>
								</div>
							))}
						</div>
					</z-card>
				</div>
			</div>
		</div>
	)
}

/* ════════════════════════════════════════════════════════════
   Main Showcase Workbench Shell (Live Theme & Density Bar)
   ════════════════════════════════════════════════════════════ */

const TAB_ICONS: Record<ShowcaseAppIdT, React.ReactNode> = {
	saas: <Pulse size={15} weight="bold" aria-hidden="true" />,
	studio: <Waveform size={15} weight="bold" aria-hidden="true" />,
	ai: <Sparkle size={15} weight="bold" aria-hidden="true" />,
	auth: <ShieldCheck size={15} weight="bold" aria-hidden="true" />
}

export const ShowcaseWorkbench = () => {
	const [activeApp, setActiveApp] = useState<ShowcaseAppIdT>('saas')
	const [preset, setPreset] = useState<PresetIdT>(readStoredPreset)
	const [studio, setStudio] = useState<ThemeStudioStateT>(readStoredStudio)
	const [hasCustomColors, setHasCustomColors] = useState(() => Object.keys(readStoredPalette()).length > 0)

	useEffect(() => {
		const sync = () => {
			setPreset(readStoredPreset())
			setStudio(readStoredStudio())
			setHasCustomColors(Object.keys(readStoredPalette()).length > 0)
		}
		window.addEventListener(PRESET_CHANGE_EVENT, sync)
		window.addEventListener(STUDIO_CHANGE_EVENT, sync)
		return () => {
			window.removeEventListener(PRESET_CHANGE_EVENT, sync)
			window.removeEventListener(STUDIO_CHANGE_EVENT, sync)
		}
	}, [])

	const setDensity = (density: StudioDensityT) => {
		const next = { ...studio, density }
		setStudio(next)
		saveStudioState(next)
	}

	const isCustomized = preset !== 'ink' || isStudioCustomized(studio) || hasCustomColors
	const activeMeta = SHOWCASE_TABS.find((t) => t.id === activeApp) ?? SHOWCASE_TABS[0]
	const activePresetMeta = THEME_PRESETS.find((p) => p.id === preset) ?? THEME_PRESETS[0]

	return (
		<section className="HomeWorkbenchSection" aria-labelledby="workbench-heading">
			<z-visually-hidden>
				<h2 id="workbench-heading">Interactive Zest Showcase Workbench</h2>
			</z-visually-hidden>
			{/* Top App Switcher + Live Theme & Density Strip */}
			<div className="WorkbenchControlDeck">
				<div className="WorkbenchAppTabs" role="tablist" aria-label="Interactive showcase applications">
					{SHOWCASE_TABS.map((tab) => {
						const isActive = tab.id === activeApp
						return (
							<button
								key={tab.id}
								type="button"
								role="tab"
								id={`showcase-tab-${tab.id}`}
								aria-selected={isActive}
								aria-controls={`showcase-panel-${tab.id}`}
								className={isActive ? 'WorkbenchAppTab is-active' : 'WorkbenchAppTab'}
								onClick={() => setActiveApp(tab.id)}
							>
								<span className="WorkbenchAppTabIcon">{TAB_ICONS[tab.id]}</span>
								<span className="WorkbenchAppTabText">
									<span className="WorkbenchAppTabTitle">{tab.label}</span>
									<span className="WorkbenchAppTabSub">{tab.badge}</span>
								</span>
							</button>
						)
					})}
				</div>

				<div className="WorkbenchThemeStrip" aria-label="Live theme and density controls">
					<div className="WorkbenchPresetPills" role="group" aria-label="Theme presets">
						<span className="WorkbenchStripLabel">Identity</span>
						<div className="WorkbenchPresetScroll">
							{THEME_PRESETS.map((item) => {
								const isActive = item.id === preset
								return (
									<button
										key={item.id}
										type="button"
										aria-pressed={isActive}
										className={isActive ? 'WorkbenchPresetBtn is-active' : 'WorkbenchPresetBtn'}
										onClick={() => applyPreset(item.id)}
									>
										{item.name}
									</button>
								)
							})}
						</div>
					</div>

					<div className="WorkbenchRightDials">
						<div className="WorkbenchDensitySeg" role="group" aria-label="Interface density">
							{(['default', 'compact'] as const).map((mode) => (
								<button
									key={mode}
									type="button"
									aria-pressed={studio.density === mode}
									className={studio.density === mode ? 'WorkbenchSegBtn is-active' : 'WorkbenchSegBtn'}
									onClick={() => setDensity(mode)}
								>
									{mode === 'default' ? 'Default' : 'Compact'}
								</button>
							))}
						</div>

						<z-theme-switcher size="sm" />

						{isCustomized && (
							<button
								type="button"
								className="WorkbenchResetBtn"
								aria-label="Reset theme to default Ink"
								title="Reset to default Ink"
								onClick={() => resetAllThemeCustomizations()}
							>
								<ArrowCounterClockwise size={14} aria-hidden="true" />
							</button>
						)}

						<Link href="/docs/guide/theme-studio" className="WorkbenchStudioLink">
							Theme Studio →
						</Link>
					</div>
				</div>
			</div>

			{/* Architectural App Window Frame */}
			<div
				className="WorkbenchFrame"
				role="tabpanel"
				id={`showcase-panel-${activeApp}`}
				aria-labelledby={`showcase-tab-${activeApp}`}
			>
				<div className="WorkbenchChromeBar">
					<div className="WorkbenchDots" aria-hidden="true">
						<span />
						<span />
						<span />
					</div>
					<div className="WorkbenchAddress">
						<TerminalWindow size={13} aria-hidden="true" />
						<span>{activeMeta.routeLabel}</span>
					</div>
					<div className="WorkbenchChromeMeta">
						<span className="HomeMonoTag">{activePresetMeta.name}</span>
						<span className="WorkbenchChromeSep" aria-hidden="true">·</span>
						<span className="HomeMonoTag">{studio.density === 'compact' ? 'Compact' : 'Comfortable'}</span>
					</div>
				</div>

				<div className="WorkbenchViewport">
					{activeApp === 'saas' && <SaasTelemetryApp />}
					{activeApp === 'studio' && <StudioConsoleApp />}
					{activeApp === 'ai' && <AiWorkspaceApp />}
					{activeApp === 'auth' && <AccessAuthApp />}
				</div>

				<div className="WorkbenchFooterStrip">
					<div className="WorkbenchFooterLeft">
						<CheckCircle size={14} weight="fill" aria-hidden="true" />
						<span>
							Every surface, chart, table, slider, split-pane, and input above is a live <code>@tasteee/zest</code> custom element.
						</span>
					</div>
					<div className="WorkbenchFooterRight">
						<GitBranch size={13} aria-hidden="true" />
						<span>{activeMeta.subtitle}</span>
						<Lightning size={13} aria-hidden="true" />
					</div>
				</div>
			</div>
		</section>
	)
}
