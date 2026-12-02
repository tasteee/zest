import { useEffect, useRef, useState } from 'react'
import {
	CheckCircle,
	PaperPlaneTilt,
	Plus,
	ShieldCheck,
	Sparkle,
	Star,
	TrendUp,
	UsersThree
} from '@phosphor-icons/react'
import { toaster, type ChartSeriesT, type NestedOptionT } from '@tasteee/zest'

export type TeamMemberT = {
	id: string
	name: string
	role: string
	tone: 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger'
	activeCount: number
	capacity: number
}

export const TEAM_MEMBERS: readonly TeamMemberT[] = [
	{ id: 'alex', name: 'Alex Reed', role: 'Case Lead', tone: 'secondary', activeCount: 2, capacity: 78 },
	{ id: 'priya', name: 'Priya Nair', role: 'Solutions Eng', tone: 'secondary', activeCount: 3, capacity: 91 },
	{ id: 'elena', name: 'Elena Voss', role: 'Support Lead', tone: 'tertiary', activeCount: 2, capacity: 64 },
	{ id: 'maya', name: 'Maya Lin', role: 'Account Mgr', tone: 'danger', activeCount: 1, capacity: 54 },
	{ id: 'marcus', name: 'Marcus Cole', role: 'Escalations', tone: 'warning', activeCount: 0, capacity: 42 },
	{ id: 'david', name: 'David Kim', role: 'Technical CSM', tone: 'success', activeCount: 0, capacity: 38 },
	{ id: 'sam', name: 'Sam Frank', role: 'Onboarding', tone: 'primary', activeCount: 0, capacity: 48 },
	{ id: 'jordan', name: 'Jordan Lee', role: 'TAM', tone: 'tertiary', activeCount: 0, capacity: 35 }
]

const useElEvent = <T = unknown>(
	ref: React.RefObject<HTMLElement | null>,
	name: string,
	handler: (event: CustomEvent<T>) => void
) => {
	const latest = useRef(handler)
	latest.current = handler
	useEffect(() => {
		const el = ref.current
		if (!el) return
		const listener = (e: Event) => latest.current(e as CustomEvent<T>)
		el.addEventListener(name, listener)
		return () => el.removeEventListener(name, listener)
	}, [ref, name])
}

/* ── 1. OPPORTUNITIES PIPELINE (Kanban Board) ───────────────── */

type DealT = {
	id: string
	account: string
	title: string
	amount: number
	stage: 'qualified' | 'discovery' | 'proposal' | 'negotiation'
	probability: number
	owner: string
	tier: 'Enterprise' | 'Mid-Market' | 'Growth'
	tone: 'secondary' | 'tertiary' | 'success' | 'warning'
}

const INITIAL_DEALS: DealT[] = [
	{ id: 'd1', account: 'Northstar Logistics', title: 'Global Fleet Telemetry', amount: 148000, stage: 'qualified', probability: 30, owner: 'Alex Reed', tier: 'Enterprise', tone: 'secondary' },
	{ id: 'd2', account: 'Kestrel Health', title: 'HIPAA Support Desk', amount: 64000, stage: 'qualified', probability: 25, owner: 'Sam Frank', tier: 'Mid-Market', tone: 'tertiary' },
	{ id: 'd3', account: 'Vanguard Bio', title: 'Multi-Region SSO & SLA', amount: 215000, stage: 'discovery', probability: 50, owner: 'Priya Nair', tier: 'Enterprise', tone: 'secondary' },
	{ id: 'd4', account: 'Loomis Studio', title: 'Creative Ops Portal', amount: 42000, stage: 'discovery', probability: 45, owner: 'Jordan Lee', tier: 'Growth', tone: 'warning' },
	{ id: 'd5', account: 'Helios Energy', title: 'Grid Incident Journeys', amount: 310000, stage: 'proposal', probability: 75, owner: 'Elena Voss', tier: 'Enterprise', tone: 'success' },
	{ id: 'd6', account: 'Boreal Bank', title: 'Tier-1 Case Routing', amount: 185000, stage: 'proposal', probability: 70, owner: 'Maya Lin', tier: 'Enterprise', tone: 'secondary' },
	{ id: 'd7', account: 'Stratos Cloud', title: 'Annual Seat Expansion', amount: 290000, stage: 'negotiation', probability: 90, owner: 'Priya Nair', tier: 'Enterprise', tone: 'success' }
]

const STAGES: ReadonlyArray<{ id: DealT['stage']; label: string; tone: 'primary' | 'secondary' | 'tertiary' | 'success' }> = [
	{ id: 'qualified', label: 'Qualified', tone: 'primary' },
	{ id: 'discovery', label: 'Discovery', tone: 'secondary' },
	{ id: 'proposal', label: 'Proposal', tone: 'tertiary' },
	{ id: 'negotiation', label: 'Negotiation', tone: 'success' }
]

export const OpportunitiesView = () => {
	const [deals, setDeals] = useState<DealT[]>(INITIAL_DEALS)
	const [tierFilter, setTierFilter] = useState<'all' | DealT['tier']>('all')
	const [isNewOpen, setIsNewOpen] = useState(false)
	const [newAccount, setNewAccount] = useState('')
	const [newAmount, setNewAmount] = useState(85000)

	const dialogRef = useRef<HTMLElement>(null)
	const accountInputRef = useRef<HTMLElement>(null)
	const amountInputRef = useRef<HTMLElement>(null)

	useElEvent(dialogRef, 'close', () => setIsNewOpen(false))
	useElEvent<{ value?: string }>(accountInputRef, 'input', (e) => setNewAccount(e.detail?.value ?? ''))
	useElEvent<{ value?: number }>(amountInputRef, 'change', (e) => {
		if (typeof e.detail?.value === 'number') setNewAmount(e.detail.value)
	})

	const visibleDeals = tierFilter === 'all' ? deals : deals.filter((d) => d.tier === tierFilter)
	const totalValue = visibleDeals.reduce((sum, d) => sum + d.amount, 0)

	const advanceDeal = (dealId: string) => {
		const order: DealT['stage'][] = ['qualified', 'discovery', 'proposal', 'negotiation']
		setDeals((prev) =>
			prev.map((d) => {
				if (d.id !== dealId) return d
				const nextIdx = (order.indexOf(d.stage) + 1) % order.length
				const nextStage = order[nextIdx]
				return { ...d, stage: nextStage, probability: Math.min(95, (nextIdx + 1) * 24) }
			})
		)
	}

	const handleCreateDeal = () => {
		const account = newAccount.trim() || 'Solstice Robotics'
		setDeals((prev) => [
			{
				id: `d-${Date.now()}`,
				account,
				title: 'Customer Journey Suite',
				amount: newAmount || 85000,
				stage: 'qualified',
				probability: 35,
				owner: 'Maya Lin',
				tier: 'Enterprise',
				tone: 'secondary'
			},
			...prev
		])
		setNewAccount('')
		setIsNewOpen(false)
		toaster.show({
			tone: 'success',
			title: 'Opportunity created',
			description: `${account} added to Qualified pipeline.`
		})
	}

	return (
		<div className="DashView">
			<div className="DashViewHead">
				<div>
					<z-heading tag="h1" size="xl">Opportunities Pipeline</z-heading>
					<z-text size="sm" color="muted">
						Weighted active ARR across 4 stages ·{' '}
						<strong className="DashMono">${(totalValue / 1000).toFixed(0)}k</strong> total pipeline
					</z-text>
				</div>
				<div className="DashHeadActions">
					<div className="DashChipRow" role="group" aria-label="Filter by segment">
						{(['all', 'Enterprise', 'Mid-Market', 'Growth'] as const).map((tier) => (
							<z-chip
								key={tier}
								size="sm"
								isSelected={tierFilter === tier}
								onClick={() => setTierFilter(tier)}
							>
								{tier === 'all' ? 'All segments' : tier}
							</z-chip>
						))}
					</div>
					<z-button size="sm" kind="solid" tone="primary" onClick={() => setIsNewOpen(true)}>
						<Plus slot="start" size={14} />
						New Opportunity
					</z-button>
				</div>
			</div>

			<div className="DashKanbanGrid">
				{STAGES.map((stage) => {
					const items = visibleDeals.filter((d) => d.stage === stage.id)
					const stageSum = items.reduce((s, d) => s + d.amount, 0)
					return (
						<section key={stage.id} className="DashKanbanCol" aria-label={stage.label}>
							<div className="DashKanbanHead">
								<div className="DashInline">
									<z-badge isDot tone={stage.tone} />
									<z-heading tag="h2" size="xs">{stage.label}</z-heading>
									<z-badge size="sm" kind="soft">{items.length}</z-badge>
								</div>
								<span className="DashMono DashMuted">${(stageSum / 1000).toFixed(0)}k</span>
							</div>

							<div className="DashKanbanList">
								{items.map((deal) => (
									<z-card key={deal.id} className="DashDealCard" gap="2.5">
										<div className="DashRowBetween">
											<z-badge size="sm" tone={deal.tone}>{deal.tier}</z-badge>
											<span className="DashMono DashDealAmount">
												${deal.amount.toLocaleString()}
											</span>
										</div>
										<div>
											<z-heading tag="h3" size="xs">{deal.account}</z-heading>
											<z-text size="xs" color="muted">{deal.title}</z-text>
										</div>
										<div className="DashDealProb">
											<div className="DashRowBetween">
												<span className="DashSmallMuted">Win probability</span>
												<span className="DashMono DashSmallMuted">{deal.probability}%</span>
											</div>
											<z-progress
												value={deal.probability}
												size="sm"
												tone={deal.tone === 'success' ? 'success' : deal.tone === 'tertiary' ? 'tertiary' : 'primary'}
												aria-label={`${deal.account} probability`}
											/>
										</div>
										<div className="DashRowBetween">
											<div className="DashInline">
												<z-avatar size="xs" name={deal.owner} tone={deal.tone} />
												<span className="DashSmallMuted">{deal.owner}</span>
											</div>
											<z-button size="xs" kind="ghost" onClick={() => advanceDeal(deal.id)}>
												Advance →
											</z-button>
										</div>
									</z-card>
								))}
							</div>
						</section>
					)
				})}
			</div>

			<z-dialog
				ref={dialogRef as never}
				size="sm"
				heading="New Opportunity"
				description="Add an account to the active revenue pipeline."
				isOpen={isNewOpen}
			>
				<div className="DashFormStack">
					<z-field label="Account name">
						<z-input ref={accountInputRef as never} placeholder="e.g. Solstice Robotics" value={newAccount} />
					</z-field>
					<z-field label="Estimated ARR (USD)">
						<z-number-input
							ref={amountInputRef as never}
							value={newAmount}
							min={5000}
							max={1000000}
							step={5000}
							hasStepperButtons
						/>
					</z-field>
				</div>
				<div slot="footer" className="DashDialogFooter">
					<z-button size="sm" kind="ghost" onClick={() => setIsNewOpen(false)}>Cancel</z-button>
					<z-button size="sm" kind="solid" tone="primary" onClick={handleCreateDeal}>Add deal</z-button>
				</div>
			</z-dialog>
		</div>
	)
}

/* ── 2. LEADS & ACCOUNTS DIRECTORY ──────────────────────────── */

type AccountT = {
	id: string
	company: string
	contact: string
	email: string
	status: 'Active' | 'Onboarding' | 'At Risk' | 'Trial'
	tone: 'success' | 'secondary' | 'danger' | 'warning'
	health: number
	arr: string
	region: string
	openCases: number
}

const ACCOUNTS: readonly AccountT[] = [
	{ id: 'a1', company: 'Helios Energy', contact: 'Claire Okafor', email: 'claire@helios.io', status: 'Active', tone: 'success', health: 94, arr: '$310,000', region: 'NA-East', openCases: 2 },
	{ id: 'a2', company: 'Vanguard Bio', contact: 'Henrik Lindqvist', email: 'h.lindqvist@vanguardbio.com', status: 'Onboarding', tone: 'secondary', health: 82, arr: '$215,000', region: 'EU-North', openCases: 5 },
	{ id: 'a3', company: 'Boreal Bank', contact: 'Nadia Benali', email: 'nbenali@borealbank.ca', status: 'At Risk', tone: 'danger', health: 44, arr: '$185,000', region: 'NA-East', openCases: 7 },
	{ id: 'a4', company: 'Northstar Logistics', contact: 'Devon Park', email: 'dpark@northstar.co', status: 'Active', tone: 'success', health: 89, arr: '$148,000', region: 'NA-West', openCases: 1 },
	{ id: 'a5', company: 'Kestrel Health', contact: 'Sonia Alvarez', email: 'salvarez@kestrel.health', status: 'Trial', tone: 'warning', health: 71, arr: '$64,000', region: 'NA-Central', openCases: 3 },
	{ id: 'a6', company: 'Stratos Cloud', contact: 'Kenji Sato', email: 'ksato@stratos.cloud', status: 'Active', tone: 'success', health: 96, arr: '$290,000', region: 'APAC', openCases: 0 }
]

const ACCOUNT_STATUS_OPTIONS: NestedOptionT[] = [
	{ value: 'all', label: 'All statuses' },
	{ value: 'Active', label: 'Active' },
	{ value: 'Onboarding', label: 'Onboarding' },
	{ value: 'At Risk', label: 'At Risk' },
	{ value: 'Trial', label: 'Trial' }
]

export const AccountsView = () => {
	const [query, setQuery] = useState('')
	const [status, setStatus] = useState('all')
	const [selectedId, setSelectedId] = useState<string>(ACCOUNTS[0].id)
	const [detailTab, setDetailTab] = useState('profile')

	const searchRef = useRef<HTMLElement>(null)
	const statusRef = useRef<HTMLElement>(null)
	const tabsRef = useRef<HTMLElement>(null)

	useElEvent<{ value?: string }>(searchRef, 'input', (e) => setQuery(e.detail?.value ?? ''))
	useElEvent<{ value?: string }>(statusRef, 'change', (e) => {
		if (e.detail?.value) setStatus(e.detail.value)
	})
	useElEvent<{ value?: string }>(tabsRef, 'change', (e) => {
		if (e.detail?.value) setDetailTab(e.detail.value)
	})

	const filtered = ACCOUNTS.filter((acc) => {
		if (status !== 'all' && acc.status !== status) return false
		if (query.trim()) {
			const q = query.trim().toLowerCase()
			return (
				acc.company.toLowerCase().includes(q) ||
				acc.contact.toLowerCase().includes(q) ||
				acc.region.toLowerCase().includes(q)
			)
		}
		return true
	})

	const selected = ACCOUNTS.find((a) => a.id === selectedId) ?? ACCOUNTS[0]

	return (
		<div className="DashView">
			<div className="DashViewHead">
				<div>
					<z-heading tag="h1" size="xl">Accounts & Relationships</z-heading>
					<z-text size="sm" color="muted">Customer health scores, ARR commitments, and active support journeys</z-text>
				</div>
				<div className="DashHeadActions">
					<z-input
						ref={searchRef as never}
						size="sm"
						type="search"
						aria-label="Search accounts"
						placeholder="Search companies or contacts…"
						value={query}
					/>
					<z-select
						ref={statusRef as never}
						size="sm"
						aria-label="Filter status"
						value={status}
						options={ACCOUNT_STATUS_OPTIONS}
					/>
				</div>
			</div>

			<div className="DashSplit2to1">
				<z-card className="DashPanelCard" gap="3">
					<z-table>
						<z-table-head>
							<z-table-row>
								<z-table-cell isHeader>Account</z-table-cell>
								<z-table-cell isHeader>Status</z-table-cell>
								<z-table-cell isHeader>Health</z-table-cell>
								<z-table-cell isHeader align="end">ARR</z-table-cell>
								<z-table-cell isHeader align="end">Cases</z-table-cell>
							</z-table-row>
						</z-table-head>
						{filtered.map((acc) => (
							<z-table-row
								key={acc.id}
								rowId={acc.id}
								onClick={() => setSelectedId(acc.id)}
								style={{ cursor: 'pointer' }}
							>
								<z-table-cell>
									<div className="DashInline">
										<z-avatar size="xs" name={acc.contact} tone={acc.tone} />
										<div>
											<div className="DashStrongText">{acc.company}</div>
											<div className="DashSmallMuted">{acc.contact} · {acc.region}</div>
										</div>
									</div>
								</z-table-cell>
								<z-table-cell>
									<z-badge size="sm" tone={acc.tone}>{acc.status}</z-badge>
								</z-table-cell>
								<z-table-cell>
									<span className="DashMono">{acc.health}%</span>
								</z-table-cell>
								<z-table-cell align="end" isMono>{acc.arr}</z-table-cell>
								<z-table-cell align="end" isMono>{acc.openCases}</z-table-cell>
							</z-table-row>
						))}
					</z-table>
				</z-card>

				<z-card className="DashPanelCard" gap="4">
					<div className="DashRowBetween">
						<div className="DashInline">
							<z-avatar size="md" name={selected.contact} tone={selected.tone} status="online" />
							<div>
								<z-heading tag="h2" size="xs">{selected.company}</z-heading>
								<z-text size="xs" color="muted">{selected.email}</z-text>
							</div>
						</div>
						<z-badge tone={selected.tone}>{selected.status}</z-badge>
					</div>

					<z-meter
						label="Account Health Score"
						value={selected.health}
						min={0}
						max={100}
						low={50}
						high={80}
						optimum={90}
						tone={selected.health < 55 ? 'danger' : 'success'}
						valueSuffix="%"
						doesShowValue
					/>

					<z-tabs ref={tabsRef as never} value={detailTab}>
						<z-tab value="profile">Profile</z-tab>
						<z-tab value="activity">Activity</z-tab>
					</z-tabs>

					{detailTab === 'profile' ? (
						<div className="DashMetaGrid">
							<div className="DashMetaCell">
								<span className="DashSmallMuted">Annual Value</span>
								<strong className="DashMono">{selected.arr}</strong>
							</div>
							<div className="DashMetaCell">
								<span className="DashSmallMuted">Region</span>
								<strong className="DashMono">{selected.region}</strong>
							</div>
							<div className="DashMetaCell">
								<span className="DashSmallMuted">Open Journeys</span>
								<strong className="DashMono">{selected.openCases} active</strong>
							</div>
							<div className="DashMetaCell">
								<span className="DashSmallMuted">Primary Contact</span>
								<strong>{selected.contact}</strong>
							</div>
						</div>
					) : (
						<z-timeline>
							<z-timeline-item
								heading="Quarterly business review scheduled"
								description="Executive sponsor confirmed attendance."
								time="2h ago"
								tone="secondary"
							/>
							<z-timeline-item
								heading="SSO certificate renewed"
								description="Automated rotation succeeded with zero downtime."
								time="Yesterday"
								tone="success"
							/>
						</z-timeline>
					)}

					<div className="DashRowBetween">
						<z-button
							size="sm"
							kind="outline"
							onClick={() =>
								toaster.show({
									title: `Opened ${selected.company}`,
									description: 'Account summary copied to clipboard.'
								})
							}
						>
							Share summary
						</z-button>
						<z-button
							size="sm"
							kind="solid"
							tone="primary"
							onClick={() =>
								toaster.show({
									tone: 'success',
									title: 'Playbook launched',
									description: `Started renewal workflow for ${selected.company}.`
								})
							}
						>
							Launch playbook
						</z-button>
					</div>
				</z-card>
			</div>
		</div>
	)
}

/* ── 3. REPORTS & ANALYTICS ─────────────────────────────────── */

const REVENUE_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
const REVENUE_SERIES: ChartSeriesT[] = [
	{ name: 'Expansion ARR', data: [142, 168, 195, 224, 260, 294, 338, 384], tone: 'secondary' },
	{ name: 'New Business', data: [110, 128, 146, 172, 188, 210, 245, 276], tone: 'tertiary' }
]
const SLA_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const SLA_SERIES: ChartSeriesT[] = [
	{ name: 'Resolved <1h', data: [42, 54, 48, 63, 58, 29, 24], tone: 'success' },
	{ name: 'Escalated', data: [6, 9, 5, 11, 8, 3, 2], tone: 'warning' }
]

const formatUsdK = (v: number) => `$${v}k`

export const ReportsView = () => {
	const [period, setPeriod] = useState('quarter')
	const periodRef = useRef<HTMLElement>(null)
	useElEvent<{ value?: string[] }>(periodRef, 'change', (e) => {
		const first = e.detail?.value?.[0]
		if (first) setPeriod(first)
	})

	return (
		<div className="DashView">
			<div className="DashViewHead">
				<div>
					<z-heading tag="h1" size="xl">Reports & Telemetry</z-heading>
					<z-text size="sm" color="muted">Revenue velocity, SLA attainment, and journey resolution efficiency</z-text>
				</div>
				<z-toggle-button-group ref={periodRef as never} size="sm" value={[period]} aria-label="Reporting window">
					<z-toggle-button-group-item value="month">30D</z-toggle-button-group-item>
					<z-toggle-button-group-item value="quarter">Quarter</z-toggle-button-group-item>
					<z-toggle-button-group-item value="year">YTD</z-toggle-button-group-item>
				</z-toggle-button-group>
			</div>

			<div className="DashStatGrid4">
				<z-card className="DashStatCard" gap="1">
					<z-stat value="$1.42M" label="Net Expansion ARR" size="lg" />
					<z-badge size="sm" tone="success">+18.4% QoQ</z-badge>
				</z-card>
				<z-card className="DashStatCard" gap="1">
					<z-stat value="96.8%" label="SLA Attainment" size="lg" color="secondary" />
					<z-badge size="sm" tone="secondary">Target 95%</z-badge>
				</z-card>
				<z-card className="DashStatCard" gap="1">
					<z-stat value="14m" label="Median First Reply" size="lg" color="tertiary" />
					<z-badge size="sm" tone="success">-4m faster</z-badge>
				</z-card>
				<z-card className="DashStatCard" gap="1">
					<z-stat value="4.92" label="CSAT Rating" size="lg" color="success" />
					<z-badge size="sm" kind="soft">618 surveys</z-badge>
				</z-card>
			</div>

			<div className="DashSplit2">
				<z-card className="DashPanelCard" gap="3">
					<div className="DashRowBetween">
						<div>
							<z-heading tag="h2" size="xs">Recurring Revenue Trajectory</z-heading>
							<z-text size="xs" color="muted">Expansion vs. new logo bookings ({period})</z-text>
						</div>
						<z-badge size="sm" tone="secondary">
							<TrendUp slot="start" size={12} />
							Live
						</z-badge>
					</div>
					<z-chart
						type="area"
						curve="smooth"
						height="230px"
						labels={REVENUE_LABELS}
						series={REVENUE_SERIES}
						formatValue={formatUsdK}
						doesShowGrid
						doesShowYAxis
						doesShowLegend
					/>
				</z-card>

				<z-card className="DashPanelCard" gap="3">
					<div className="DashRowBetween">
						<div>
							<z-heading tag="h2" size="xs">Daily Resolution Volume</z-heading>
							<z-text size="xs" color="muted">Resolved within SLA vs. escalated cases</z-text>
						</div>
						<z-badge size="sm" tone="success">96.8% on-time</z-badge>
					</div>
					<z-chart
						type="bar"
						height="230px"
						labels={SLA_LABELS}
						series={SLA_SERIES}
						doesShowGrid
						doesShowYAxis
						doesShowLegend
					/>
				</z-card>
			</div>
		</div>
	)
}

/* ── 4. MESSAGES & SUPPORT INBOX ────────────────────────────── */

const INBOX_THREADS = [
	{
		id: 't1',
		customer: 'Claire Okafor',
		company: 'Helios Energy',
		subject: 'Webhook retry policy returning 429 burst',
		priority: 'Urgent',
		tone: 'danger' as const,
		time: '8m ago',
		snippet: 'Our EU-West worker hit rate limiting during the 06:00 sync window…'
	},
	{
		id: 't2',
		customer: 'Henrik Lindqvist',
		company: 'Vanguard Bio',
		subject: 'SAML group attribute mapping for Case Leads',
		priority: 'High',
		tone: 'warning' as const,
		time: '42m ago',
		snippet: 'Can we map Okta security groups directly into Journey roles?'
	},
	{
		id: 't3',
		customer: 'Kenji Sato',
		company: 'Stratos Cloud',
		subject: 'Seat expansion quote for Q3 APAC rollout',
		priority: 'Normal',
		tone: 'secondary' as const,
		time: '3h ago',
		snippet: 'Looking to add 120 support seats with dedicated TAM coverage.'
	}
]

const SAMPLE_WEBHOOK_LOG = `{
  "event": "journey.case.escalated",
  "caseId": "CS-9042",
  "status": 429,
  "retryAfterMs": 1500,
  "region": "eu-west-1"
}`

export const InboxView = () => {
	const [activeId, setActiveId] = useState(INBOX_THREADS[0].id)
	const [draft, setDraft] = useState('')
	const [sentReplies, setSentReplies] = useState<Record<string, string[]>>({})
	const replyRef = useRef<HTMLElement>(null)

	useElEvent<{ value?: string }>(replyRef, 'input', (e) => setDraft(e.detail?.value ?? ''))

	const active = INBOX_THREADS.find((t) => t.id === activeId) ?? INBOX_THREADS[0]
	const replies = sentReplies[active.id] ?? []

	const handleSend = () => {
		const body = draft.trim()
		if (!body) return
		setSentReplies((prev) => ({ ...prev, [active.id]: [...(prev[active.id] ?? []), body] }))
		setDraft('')
		toaster.show({
			tone: 'success',
			title: 'Reply sent',
			description: `Delivered to ${active.customer} (${active.company}).`
		})
	}

	return (
		<div className="DashView">
			<div className="DashViewHead">
				<div>
					<z-heading tag="h1" size="xl">Customer Inbox</z-heading>
					<z-text size="sm" color="muted">Active support threads linked directly to Customer Journeys</z-text>
				</div>
				<z-badge tone="secondary">{INBOX_THREADS.length} open threads</z-badge>
			</div>

			<div className="DashInboxGrid">
				<z-card className="DashPanelCard" gap="2">
					{INBOX_THREADS.map((thread) => (
						<button
							key={thread.id}
							type="button"
							className={thread.id === active.id ? 'DashThreadBtn is-active' : 'DashThreadBtn'}
							onClick={() => setActiveId(thread.id)}
						>
							<div className="DashRowBetween">
								<div className="DashInline">
									<z-status-dot status={thread.tone === 'danger' ? 'busy' : thread.tone === 'warning' ? 'away' : 'online'} />
									<strong>{thread.customer}</strong>
								</div>
								<span className="DashMono DashSmallMuted">{thread.time}</span>
							</div>
							<div className="DashThreadSubject">{thread.subject}</div>
							<div className="DashSmallMuted">{thread.company} · {thread.priority}</div>
						</button>
					))}
				</z-card>

				<z-card className="DashPanelCard" gap="4">
					<div className="DashRowBetween">
						<div className="DashInline">
							<z-avatar size="sm" name={active.customer} tone={active.tone} />
							<div>
								<z-heading tag="h2" size="xs">{active.subject}</z-heading>
								<z-text size="xs" color="muted">{active.customer} · {active.company}</z-text>
							</div>
						</div>
						<z-badge tone={active.tone}>{active.priority}</z-badge>
					</div>

					<z-line />

					<div className="DashMessageStream">
						<div className="DashMessageBubble">
							<z-text size="sm">{active.snippet}</z-text>
							<z-code-block language="json" code={SAMPLE_WEBHOOK_LOG} />
							<div className="DashInline">
								<z-attachment-chip name="eu-west-trace.json" fileSize="48 KB" />
								<z-attachment-chip name="sla-report.pdf" fileSize="214 KB" />
							</div>
						</div>

						{replies.map((msg, idx) => (
							<div key={idx} className="DashMessageBubble is-mine">
								<z-text size="sm">{msg}</z-text>
							</div>
						))}
					</div>

					<div className="DashReplyBox">
						<z-textarea
							ref={replyRef as never}
							rows={3}
							aria-label="Reply to customer"
							placeholder={`Reply to ${active.customer}…`}
							value={draft}
						/>
						<div className="DashRowBetween">
							<span className="DashSmallMuted">Linked to Journey #CS-9042</span>
							<z-button size="sm" kind="solid" tone="primary" onClick={handleSend}>
								<PaperPlaneTilt slot="start" size={14} />
								Send reply
							</z-button>
						</div>
					</div>
				</z-card>
			</div>
		</div>
	)
}

/* ── 5. CALENDAR & JOURNEY MILESTONES ───────────────────────── */

const MILESTONES = [
	{ time: '09:30', title: 'Helios Energy — Escalation Triage', owner: 'Alex Reed', tone: 'danger' as const, tag: 'SLA Check' },
	{ time: '11:00', title: 'Design Sprint Knowledge Review', owner: 'Sam Frank', tone: 'secondary' as const, tag: 'Playbook' },
	{ time: '14:15', title: 'Vanguard Bio — Technical Resolution Sync', owner: 'Priya Nair', tone: 'tertiary' as const, tag: 'Onboarding' },
	{ time: '16:00', title: 'Weekly Customer Journey Retrospective', owner: 'Elena Voss', tone: 'success' as const, tag: 'Team' }
]

export const CalendarView = () => {
	const [selectedDate, setSelectedDate] = useState('2026-12-02')
	const calRef = useRef<HTMLElement>(null)
	useElEvent<{ value?: string | null }>(calRef, 'change', (e) => {
		if (e.detail?.value) setSelectedDate(e.detail.value)
	})

	return (
		<div className="DashView">
			<div className="DashViewHead">
				<div>
					<z-heading tag="h1" size="xl">Journey Calendar</z-heading>
					<z-text size="sm" color="muted">Upcoming SLA checkpoints, onboarding milestones, and customer reviews</z-text>
				</div>
				<z-badge size="sm" tone="secondary">Selected: {selectedDate}</z-badge>
			</div>

			<div className="DashSplit1to2">
				<z-card className="DashPanelCard" gap="3">
					<z-calendar ref={calRef as never} value={selectedDate} isBorderless />
				</z-card>
				<z-card className="DashPanelCard" gap="3">
					<div className="DashRowBetween">
						<z-heading tag="h2" size="xs">Schedule for {selectedDate}</z-heading>
						<z-button
							size="xs"
							kind="outline"
							onClick={() =>
								toaster.show({
									tone: 'success',
									title: 'Milestone scheduled',
									description: `Added follow-up reminder on ${selectedDate}.`
								})
							}
						>
							<Plus slot="start" size={12} />
							Add milestone
						</z-button>
					</div>
					<div className="DashMilestoneList">
						{MILESTONES.map((m) => (
							<div key={m.title} className="DashMilestoneRow">
								<span className="DashMono DashMilestoneTime">{m.time}</span>
								<div className="DashMilestoneBody">
									<div className="DashStrongText">{m.title}</div>
									<div className="DashInline">
										<z-avatar size="xs" name={m.owner} tone={m.tone} />
										<span className="DashSmallMuted">{m.owner}</span>
									</div>
								</div>
								<z-badge size="sm" tone={m.tone}>{m.tag}</z-badge>
							</div>
						))}
					</div>
				</z-card>
			</div>
		</div>
	)
}

/* ── 6. WORKSPACE SETTINGS (Full Forms & Rule 18 Validation) ── */

const ROUTING_OPTIONS: NestedOptionT[] = [
	{ value: 'round-robin', label: 'Balanced Round-Robin' },
	{ value: 'capacity', label: 'Lowest Workload First' },
	{ value: 'enterprise', label: 'Dedicated Account Owner' }
]

export const SettingsView = () => {
	const [workspaceName, setWorkspaceName] = useState('Meridian CRM')
	const [escalationEmail, setEscalationEmail] = useState('alerts@meridian.example')
	const [routing, setRouting] = useState('capacity')
	const [slaTarget, setSlaTarget] = useState(24)
	const [defaultRole, setDefaultRole] = useState('editor')

	const emailRef = useRef<HTMLElement>(null)
	const nameRef = useRef<HTMLElement>(null)
	const routingRef = useRef<HTMLElement>(null)
	const slaRef = useRef<HTMLElement>(null)
	const roleRef = useRef<HTMLElement>(null)

	useElEvent<{ value?: string }>(nameRef, 'input', (e) => setWorkspaceName(e.detail?.value ?? ''))
	useElEvent<{ value?: string }>(emailRef, 'input', (e) => setEscalationEmail(e.detail?.value ?? ''))
	useElEvent<{ value?: string }>(routingRef, 'change', (e) => {
		if (e.detail?.value) setRouting(e.detail.value)
	})
	useElEvent<{ value?: number }>(slaRef, 'input', (e) => {
		if (typeof e.detail?.value === 'number') setSlaTarget(e.detail.value)
	})
	useElEvent<{ value?: string }>(roleRef, 'change', (e) => {
		if (e.detail?.value) setDefaultRole(e.detail.value)
	})

	const emailCustomValidity =
		escalationEmail.trim() && !escalationEmail.includes('@')
			? 'Enter a valid email address for SLA escalation alerts.'
			: ''

	return (
		<div className="DashView">
			<div className="DashViewHead">
				<div>
					<z-heading tag="h1" size="xl">Workspace Settings</z-heading>
					<z-text size="sm" color="muted">Form controls, live validation, routing rules, and security preferences</z-text>
				</div>
				<z-badge tone="success">
					<ShieldCheck slot="start" size={13} />
					SOC2 Verified
				</z-badge>
			</div>

			<z-alert tone="secondary" heading="Single-validity live preview">
				Try removing the <code>@</code> from the escalation email below to preview how your theme styles focus rings and{' '}
				<code>--status-danger</code> errors.
			</z-alert>

			<div className="DashSplit2to1">
				<z-card className="DashPanelCard" gap="4">
					<div className="DashFormGrid2">
						<z-field label="Workspace name">
							<z-input ref={nameRef as never} value={workspaceName} />
						</z-field>
						<z-field label="Escalation email" description="Receives urgent SLA breach notifications.">
							<z-input
								ref={emailRef as never}
								type="email"
								value={escalationEmail}
								customValidity={emailCustomValidity}
							/>
						</z-field>
					</div>

					<z-field label="Case routing strategy">
						<z-select ref={routingRef as never} value={routing} options={ROUTING_OPTIONS} />
					</z-field>

					<z-field label="Enterprise SLA response window">
						<z-slider
							ref={slaRef as never}
							value={slaTarget}
							min={4}
							max={72}
							step={2}
							valueSuffix=" hrs"
							tone="secondary"
							doesShowValue
						/>
					</z-field>

					<z-fieldset legend="Default collaborator permission">
						<z-radio-group ref={roleRef as never} value={defaultRole} isHorizontal>
							<z-radio value="viewer" label="Viewer" />
							<z-radio value="editor" label="Case Editor" />
							<z-radio value="admin" label="Workspace Admin" />
						</z-radio-group>
					</z-fieldset>

					<div className="DashSwitchList">
						<z-switch isChecked label="Auto-assign unassigned Technical Resolution tasks" />
						<z-switch isChecked label="Send weekly journey digest to account executives" />
						<z-checkbox isChecked label="Require hardware passkeys for enterprise data exports" />
					</div>

					<div className="DashDialogFooter">
						<z-button size="sm" kind="ghost">Discard</z-button>
						<z-button
							size="sm"
							kind="solid"
							tone="primary"
							onClick={() =>
								toaster.show({
									tone: 'success',
									title: 'Settings saved',
									description: `${workspaceName} updated with ${slaTarget}h SLA window.`
								})
							}
						>
							<CheckCircle slot="start" size={14} />
							Save changes
						</z-button>
					</div>
				</z-card>

				<div className="DashSideStack">
					<z-callout tone="tertiary" heading="Theme Identity Check">
						This view exercises Zest form controls, switches, sliders, radios, alerts, and callouts simultaneously so you can
						inspect typography, borders, and contrast in one place.
					</z-callout>
					<z-card className="DashPanelCard" gap="3">
						<div className="DashInline">
							<UsersThree size={16} />
							<z-heading tag="h2" size="xs">Active Seat Usage</z-heading>
						</div>
						<z-stat value="48 / 60" label="Licensed agents" size="lg" />
						<z-progress value={80} tone="primary" aria-label="Seat usage" />
						<z-button
							size="sm"
							kind="outline"
							onClick={() =>
								toaster.show({
									tone: 'success',
									title: 'Upgrade quote ready',
									description: 'Added 20 enterprise seats to draft quote.'
								})
							}
						>
							<Sparkle slot="start" size={14} />
							Manage plan
						</z-button>
					</z-card>
					<z-card className="DashPanelCard" gap="2">
						<div className="DashInline">
							<Star size={15} weight="fill" />
							<z-heading tag="h2" size="xs">Pinned Playbooks</z-heading>
						</div>
						<z-text size="xs" color="muted">
							6 automated journey templates active across 3 regions.
						</z-text>
					</z-card>
				</div>
			</div>
		</div>
	)
}
