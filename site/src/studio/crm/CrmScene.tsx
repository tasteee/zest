import { useEffect, useMemo, useRef, useState } from 'react'
import {
	Briefcase,
	Buildings,
	ChartBar,
	EnvelopeSimple,
	Funnel,
	Phone,
	Plus,
	Users
} from '@phosphor-icons/react'
import { usePreset } from '@app/docs/preset-storage'
import { toaster } from '@tasteee/zest'
import {
	DEAL_STAGE_SELECT_OPTIONS,
	FORECAST_LABELS,
	FORECAST_SERIES,
	INITIAL_ACTIVITY,
	INITIAL_DEALS,
	INITIAL_FOLLOW_UPS,
	SALES_REPS,
	STAGE_DEFAULT_PROB,
	STAGE_OPTIONS,
	STAGE_TONE,
	formatCurrency,
	repById,
	type ActivityItemT,
	type DealStageT,
	type DealT,
	type FollowUpTaskT
} from './crm-data'
import './CrmScene.css'

type CrmNavIdT = 'pipeline' | 'accounts' | 'contacts' | 'forecast'
type SavedViewIdT = 'all' | 'closing-14d' | 'enterprise'

const NAV_ITEMS: ReadonlyArray<{
	id: CrmNavIdT
	label: string
	icon: React.ComponentType<{ size?: number; weight?: 'regular' | 'bold'; slot?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>
}> = [
	{ id: 'pipeline', label: 'Pipeline', icon: Briefcase },
	{ id: 'accounts', label: 'Accounts', icon: Buildings },
	{ id: 'contacts', label: 'Contacts', icon: Users },
	{ id: 'forecast', label: 'Forecast', icon: ChartBar }
]

const SAVED_VIEWS: ReadonlyArray<{ id: SavedViewIdT; label: string }> = [
	{ id: 'all', label: 'All open deals' },
	{ id: 'closing-14d', label: 'Closing in 14 days' },
	{ id: 'enterprise', label: 'Enterprise ($40k+)' }
]

const NAV_LABELS: Record<CrmNavIdT, string> = {
	pipeline: 'Pipeline',
	accounts: 'Accounts',
	contacts: 'Contacts',
	forecast: 'Forecast'
}

const Q4_QUOTA = 240000

const formatForecastK = (v: number) => `$${v}k`

const useElementEvent = <T = unknown>(
	ref: React.RefObject<HTMLElement | null>,
	eventName: string,
	handler: (event: CustomEvent<T>) => void
) => {
	const latest = useRef(handler)
	latest.current = handler
	useEffect(() => {
		const el = ref.current
		if (!el) return
		const listener = (event: Event) => latest.current(event as CustomEvent<T>)
		el.addEventListener(eventName, listener)
		return () => el.removeEventListener(eventName, listener)
	}, [ref, eventName])
}

export const CrmScene = () => {
	const isArtCraft = usePreset() === 'artcraft'
	const [activeNav, setActiveNav] = useState<CrmNavIdT>('pipeline')
	const [savedView, setSavedView] = useState<SavedViewIdT>('all')
	const [stageFilter, setStageFilter] = useState<string>('all')
	const [searchQuery, setSearchQuery] = useState('')

	const [deals, setDeals] = useState<DealT[]>(INITIAL_DEALS)
	const [selectedDealId, setSelectedDealId] = useState<string>(INITIAL_DEALS[0].id)
	const [activity, setActivity] = useState<ActivityItemT[]>(INITIAL_ACTIVITY)
	const [followUps, setFollowUps] = useState<FollowUpTaskT[]>(INITIAL_FOLLOW_UPS)

	// New Deal dialog state
	const [isNewDealOpen, setIsNewDealOpen] = useState(false)
	const [newCompany, setNewCompany] = useState('')
	const [newDealName, setNewDealName] = useState('')
	const [newValue, setNewValue] = useState(32000)
	const [newStage, setNewStage] = useState<DealStageT>('Proposal')

	const sidebarRef = useRef<HTMLElement>(null)
	const searchRef = useRef<HTMLElement>(null)
	const topStageRef = useRef<HTMLElement>(null)
	const tabsRef = useRef<HTMLElement>(null)
	const tableRef = useRef<HTMLElement>(null)
	const inspectorStageRef = useRef<HTMLElement>(null)
	const dialogRef = useRef<HTMLElement>(null)
	const newCompanyRef = useRef<HTMLElement>(null)
	const newDealNameRef = useRef<HTMLElement>(null)
	const newValueRef = useRef<HTMLElement>(null)
	const newStageRef = useRef<HTMLElement>(null)

	useElementEvent<{ value?: string }>(sidebarRef, 'select', (e) => {
		const val = e.detail?.value
		if (!val) return
		if (val.startsWith('view:')) {
			setActiveNav('pipeline')
			setSavedView(val.slice(5) as SavedViewIdT)
		} else if (val in NAV_LABELS) {
			setActiveNav(val as CrmNavIdT)
		}
	})
	useElementEvent<{ value?: string }>(searchRef, 'input', (e) => {
		setSearchQuery(e.detail?.value ?? '')
	})
	useElementEvent<{ value?: string }>(topStageRef, 'change', (e) => {
		if (e.detail?.value) setStageFilter(e.detail.value)
	})
	useElementEvent<{ value?: string }>(tabsRef, 'change', (e) => {
		if (e.detail?.value) setStageFilter(e.detail.value)
	})
	useElementEvent<{ row?: { id?: string } }>(tableRef, 'rowclick', (e) => {
		const id = e.detail?.row?.id
		if (id) setSelectedDealId(id)
	})
	useElementEvent<{ value?: string }>(inspectorStageRef, 'change', (e) => {
		const nextStage = e.detail?.value as DealStageT | undefined
		if (!nextStage || !(nextStage in STAGE_DEFAULT_PROB)) return
		handleStageUpdate(selectedDealId, nextStage)
	})
	useElementEvent(dialogRef, 'close', () => setIsNewDealOpen(false))
	useElementEvent<{ value?: string }>(newCompanyRef, 'input', (e) => setNewCompany(e.detail?.value ?? ''))
	useElementEvent<{ value?: string }>(newDealNameRef, 'input', (e) => setNewDealName(e.detail?.value ?? ''))
	useElementEvent<{ value?: number }>(newValueRef, 'input', (e) => {
		if (typeof e.detail?.value === 'number') setNewValue(e.detail.value)
	})
	useElementEvent<{ value?: string }>(newStageRef, 'change', (e) => {
		const v = e.detail?.value as DealStageT | undefined
		if (v && v in STAGE_DEFAULT_PROB) setNewStage(v)
	})

	const handleStageUpdate = (dealId: string, nextStage: DealStageT) => {
		const target = deals.find((d) => d.id === dealId)
		if (!target || target.stage === nextStage) return
		setDeals((prev) =>
			prev.map((deal) =>
				deal.id === dealId
					? { ...deal, stage: nextStage, probability: STAGE_DEFAULT_PROB[nextStage] }
					: deal
			)
		)
		setActivity((prev) => [
			{
				id: `a-${Date.now()}`,
				dealId,
				company: target.company,
				heading: `${target.company} · Moved to ${nextStage}`,
				detail: `${target.dealName} (${formatCurrency(target.value)}) probability updated to ${STAGE_DEFAULT_PROB[nextStage]}%.`,
				time: 'Just now',
				tone: STAGE_TONE[nextStage]
			},
			...prev
		])
		toaster.show({
			tone: 'success',
			title: `${target.company} updated`,
			description: `Stage moved to ${nextStage}.`
		})
	}

	const submitNewDeal = () => {
		const company = newCompany.trim() || 'Northbridge Freight'
		const dealName = newDealName.trim() || 'Core Telemetry License'
		const clampedValue = Math.max(4800, Math.min(250000, Math.round(newValue || 32000)))
		const id = `d-${Date.now()}`
		const created: DealT = {
			id,
			company,
			dealName,
			stage: newStage,
			value: clampedValue,
			probability: STAGE_DEFAULT_PROB[newStage],
			closeDate: 'Dec 27',
			closeDayOffset: 25,
			ownerId: 'hp',
			contactName: 'Claire Bennett',
			contactTitle: 'VP Operations',
			contactEmail: `c.bennett@${company.toLowerCase().replace(/[^a-z0-9]/g, '')}.example`,
			region: 'North America',
			seats: 48,
			summary: `New Q4 opportunity for ${company} covering ${dealName.toLowerCase()}.`,
			nextStep: 'Schedule technical discovery with solutions engineering.'
		}
		setDeals((prev) => [created, ...prev])
		setSelectedDealId(id)
		setActivity((prev) => [
			{
				id: `a-${Date.now()}`,
				dealId: id,
				company,
				heading: `${company} · Deal created`,
				detail: `Added ${dealName} (${formatCurrency(clampedValue)}) in ${newStage}.`,
				time: 'Just now',
				tone: 'secondary'
			},
			...prev
		])
		setNewCompany('')
		setNewDealName('')
		setNewValue(32000)
		setNewStage('Proposal')
		setIsNewDealOpen(false)
		setActiveNav('pipeline')
		toaster.show({
			tone: 'success',
			title: 'Deal created',
			description: `${company} — ${formatCurrency(clampedValue)}`
		})
	}

	const filteredDeals = useMemo(() => {
		const q = searchQuery.trim().toLowerCase()
		return deals.filter((deal) => {
			if (stageFilter !== 'all' && deal.stage !== stageFilter) return false
			if (savedView === 'closing-14d' && deal.closeDayOffset > 14) return false
			if (savedView === 'enterprise' && deal.value < 40000) return false
			if (!q) return true
			const rep = repById(deal.ownerId)
			return (
				deal.company.toLowerCase().includes(q) ||
				deal.dealName.toLowerCase().includes(q) ||
				deal.contactName.toLowerCase().includes(q) ||
				rep.name.toLowerCase().includes(q)
			)
		})
	}, [deals, stageFilter, savedView, searchQuery])

	const selectedDeal = useMemo(
		() => deals.find((d) => d.id === selectedDealId) ?? filteredDeals[0] ?? deals[0],
		[deals, filteredDeals, selectedDealId]
	)

	const metrics = useMemo(() => {
		const openTotal = deals.reduce((sum, d) => sum + d.value, 0)
		const weightedTotal = Math.round(deals.reduce((sum, d) => sum + (d.value * d.probability) / 100, 0))
		const closing14 = deals.filter((d) => d.closeDayOffset <= 14)
		const closing14Total = closing14.reduce((sum, d) => sum + d.value, 0)
		const quotaPct = Math.min(100, Math.round((weightedTotal / Q4_QUOTA) * 100))
		return {
			openTotal,
			weightedTotal,
			closing14Total,
			closing14Count: closing14.length,
			quotaPct
		}
	}, [deals])

	const selectedRep = repById(selectedDeal.ownerId)

	const stageSummary = useMemo(() => {
		const order: DealStageT[] = ['Discovery', 'Proposal', 'Negotiation', 'Closing']
		return order.map((stage) => {
			const items = deals.filter((d) => d.stage === stage)
			const total = items.reduce((sum, d) => sum + d.value, 0)
			const weighted = Math.round(items.reduce((sum, d) => sum + (d.value * d.probability) / 100, 0))
			return { stage, count: items.length, total, weighted }
		})
	}, [deals])

	const sidebarValue = activeNav === 'pipeline' && savedView !== 'all' ? `view:${savedView}` : activeNav

	return (
		<div className="CrmShell">
			{/* Zest Sidebar navigation rail (collapses to native drawer below 48rem) */}
			<z-sidebar
				ref={sidebarRef as never}
				isDocked
				collapseBelow="medium"
				collapseMode="drawer"
				value={sidebarValue}
				className="CrmSidebar"
				aria-label="Workspace navigation"
			>
				<z-row slot="header" gap="2-5" alignsY="center" className="CrmBrand">
					<span className="CrmBrandMark" aria-hidden="true">F</span>
					<z-column gap="0">
						<z-text size="sm" weight={600}>Fieldline</z-text>
						<z-text size="xs" color="muted">Q4 Revenue</z-text>
					</z-column>
				</z-row>

				<z-sidebar-group label="Workspace">
					{NAV_ITEMS.map((item) => {
						const Icon = item.icon
						const isActive = activeNav === item.id
						return (
							<z-sidebar-item
								key={item.id}
								value={item.id}
								badge={item.id === 'pipeline' ? String(deals.length) : undefined}
								onClick={() => {
									setActiveNav(item.id)
									if (item.id === 'pipeline') setSavedView('all')
								}}
							>
								<Icon slot="start" size={16} weight={isActive ? 'bold' : 'regular'} aria-hidden="true" />
								{item.label}
							</z-sidebar-item>
						)
					})}
				</z-sidebar-group>

				<z-sidebar-group label="Saved views">
					{SAVED_VIEWS.map((view) => (
						<z-sidebar-item
							key={view.id}
							value={`view:${view.id}`}
							onClick={() => {
								setActiveNav('pipeline')
								setSavedView(view.id)
							}}
						>
							<Funnel slot="start" size={15} aria-hidden="true" />
							{view.label}
						</z-sidebar-item>
					))}
				</z-sidebar-group>

				<z-row slot="footer" gap="2-5" alignsY="center" className="CrmSidebarFooter">
					<z-avatar initials="HP" name="Hannah Patel" status="online" size="sm" />
					<z-column gap="0" className="CrmRepMeta">
						<z-text size="xs" weight={500}>Hannah Patel</z-text>
						<z-text size="xs" color="muted">Enterprise AE</z-text>
					</z-column>
				</z-row>
			</z-sidebar>

			{/* Main product workspace */}
			<z-column className="CrmWorkspace">
				{/* Quiet top app bar */}
				<header className="CrmTopbar">
					<z-row alignsX="between" alignsY="center" gap="4" doesWrap isFullWidth>
						<z-breadcrumbs aria-label="Workspace path">
							<z-breadcrumb-item>Fieldline</z-breadcrumb-item>
							<z-breadcrumb-item>{NAV_LABELS[activeNav]}</z-breadcrumb-item>
						</z-breadcrumbs>

						<z-row gap="2-5" alignsY="center" doesWrap>
							<z-input
								ref={searchRef as never}
								size="sm"
								type="search"
								value={searchQuery}
								canClear
								aria-label="Search deals, accounts, or contacts"
								placeholder="Search deals or accounts…"
								className="CrmSearchInput"
							/>
							<z-select
								ref={topStageRef as never}
								size="sm"
								value={stageFilter}
								options={STAGE_OPTIONS}
								aria-label="Filter by deal stage"
								className="CrmStageSelect"
							/>
							<z-button
								size="sm"
								kind="solid"
								tone="primary"
								onClick={() => setIsNewDealOpen(true)}
							>
								<Plus slot="start" size={14} weight="bold" aria-hidden="true" />
								New deal
							</z-button>
						</z-row>
					</z-row>
				</header>

				<main className="CrmMain">
					<z-column gap="5">
						{/* Page title bar */}
						<z-row alignsX="between" alignsY="end" gap="4" doesWrap>
							<z-column gap={isArtCraft ? '2-5' : '1'}>
								{isArtCraft && <z-eyebrow>{String(NAV_ITEMS.findIndex((item) => item.id === activeNav) + 1).padStart(2, '0')}/Fieldline</z-eyebrow>}
								<z-heading tag="h1" size={isArtCraft ? 'lg' : 'sm'}>{NAV_LABELS[activeNav]}</z-heading>
								<z-text size="xs" color="muted">
									Q4 2026 · Next 30 days · {deals.length} active opportunities
								</z-text>
							</z-column>
							<z-row gap="3" alignsY="center">
								<z-status-dot status="online" label="CRM synced" />
								<z-button
									size="sm"
									kind="outline"
									onClick={() =>
										toaster.show({
											tone: 'success',
											title: 'Pipeline CSV exported',
											description: `Exported ${filteredDeals.length} opportunities.`
										})
									}
								>
									Export CSV
								</z-button>
							</z-row>
						</z-row>

						{/* Row 1: 4-Column KPI Strip using z-grid + z-card + z-stat */}
						<z-grid
							columns="1"
							smallColumns="2"
							largeColumns="4"
							gap="4"
							className="CrmMetrics"
							aria-label="Pipeline key metrics"
						>
							<z-card className="CrmKpiCard" gap="1-5">
								<z-row alignsX="between" alignsY="center" gap="2">
									<z-text size="xs" color="muted" weight={500}>Open pipeline</z-text>
									<z-badge tone="success" size="sm">+12.4%</z-badge>
								</z-row>
								<z-stat
									value={formatCurrency(metrics.openTotal)}
									label={`${deals.length} active deals · Q4 2026`}
									size="xs"
									labelSize="xs"
								/>
							</z-card>

							<z-card className="CrmKpiCard" gap="1-5">
								<z-row alignsX="between" alignsY="center" gap="2">
									<z-text size="xs" color="muted" weight={500}>Weighted forecast</z-text>
									<span className="CrmMonoStat">{metrics.quotaPct}%</span>
								</z-row>
								<z-stat
									value={formatCurrency(metrics.weightedTotal)}
									label={`of ${formatCurrency(Q4_QUOTA)} Q4 quota`}
									size="xs"
									labelSize="xs"
								/>
								<z-progress
									value={metrics.quotaPct}
									size="sm"
									aria-label="Quota attainment"
								/>
							</z-card>

							<z-card className="CrmKpiCard" gap="1-5">
								<z-row alignsX="between" alignsY="center" gap="2">
									<z-text size="xs" color="muted" weight={500}>Closing in 14 days</z-text>
									<z-badge tone="secondary" size="sm">On track</z-badge>
								</z-row>
								<z-stat
									value={formatCurrency(metrics.closing14Total)}
									label={`${metrics.closing14Count} deals due by Dec 16`}
									size="xs"
									labelSize="xs"
								/>
							</z-card>

							<z-card className="CrmKpiCard" gap="1-5">
								<z-row alignsX="between" alignsY="center" gap="2">
									<z-text size="xs" color="muted" weight={500}>Win rate (90d)</z-text>
									<z-badge tone="tertiary" size="sm">+2.8 pts</z-badge>
								</z-row>
								<z-stat
									value="34.2%"
									label="Avg. cycle 28 days · $38.8k ACV"
									size="xs"
									labelSize="xs"
								/>
							</z-card>
						</z-grid>

						{/* Primary view: Pipeline */}
						{activeNav === 'pipeline' && (
							<div className="CrmSplitGrid">
								{/* Left column: Active Deals Table + Weekly Forecast Chart */}
								<z-column gap="5" className="CrmColumnFill">
									<section aria-label="Active pipeline deals">
										<z-column gap="3">
											<z-row className="CrmSectionHead" alignsX="between" alignsY="center" gap="3" doesWrap>
												<z-row gap="2" alignsY="center">
													<z-text tag="h2" size="sm" weight={600}>Active deals</z-text>
													<z-badge size="sm">{filteredDeals.length}</z-badge>
												</z-row>
												<z-tabs ref={tabsRef as never} value={stageFilter} kind="underline">
													<z-tab value="all">All</z-tab>
													<z-tab value="Closing">Closing</z-tab>
													<z-tab value="Negotiation">Negotiation</z-tab>
													<z-tab value="Proposal">Proposal</z-tab>
													<z-tab value="Discovery">Discovery</z-tab>
												</z-tabs>
											</z-row>

											{filteredDeals.length > 0 ? (
												<z-table
													ref={tableRef as never}
													className="CrmTable"
													caption="Active Q4 sales pipeline deals"
													isClickable
												>
													<z-table-head>
														<z-table-row>
															<z-table-cell isHeader isSortable column="company" width="minmax(11rem, 1.8fr)">Deal &amp; account</z-table-cell>
															<z-table-cell isHeader isSortable column="stage" width="max-content">Stage</z-table-cell>
															<z-table-cell isHeader isSortable sortType="number" align="end" column="value" width="max-content">Value</z-table-cell>
															<z-table-cell isHeader isSortable sortType="number" align="end" column="prob" width="max-content">Prob.</z-table-cell>
															<z-table-cell isHeader isSortable column="close" width="max-content">Close</z-table-cell>
															<z-table-cell isHeader column="owner" width="max-content">Owner</z-table-cell>
														</z-table-row>
													</z-table-head>
													{filteredDeals.map((deal) => {
														const rep = repById(deal.ownerId)
														const isSelected = deal.id === selectedDeal.id
														return (
															<z-table-row
																key={deal.id}
																rowId={deal.id}
																aria-current={isSelected ? 'true' : undefined}
																className={isSelected ? 'CrmDealRow is-selected' : 'CrmDealRow'}
																onClick={() => setSelectedDealId(deal.id)}
															>
																<z-table-cell>
																	<z-column gap="0-5">
																		<z-text size="sm" weight={600}>{deal.company}</z-text>
																		<z-text size="xs" color="muted">{deal.dealName}</z-text>
																	</z-column>
																</z-table-cell>
																<z-table-cell>
																	<z-badge tone={STAGE_TONE[deal.stage]} size="sm">
																		{deal.stage}
																	</z-badge>
																</z-table-cell>
																<z-table-cell align="end" isMono sortValue={String(deal.value)}>
																	{formatCurrency(deal.value)}
																</z-table-cell>
																<z-table-cell align="end" isMono sortValue={String(deal.probability)}>
																	{deal.probability}%
																</z-table-cell>
																<z-table-cell isMono>{deal.closeDate}</z-table-cell>
																<z-table-cell>
																	<z-row gap="1-5" alignsY="center">
																		<z-avatar initials={rep.initials} name={rep.name} size="xs" />
																		<z-text size="xs">{rep.name.split(' ')[0]}</z-text>
																	</z-row>
																</z-table-cell>
															</z-table-row>
														)
													})}
												</z-table>
											) : (
												<z-card className="CrmEmptyCard">
													<z-empty-state
														heading="No matching deals"
														description="Adjust the stage filter or clear your search query to view all opportunities."
													>
														<z-button
															size="sm"
															kind="outline"
															onClick={() => {
																setStageFilter('all')
																setSavedView('all')
																setSearchQuery('')
															}}
														>
															Clear filters
														</z-button>
													</z-empty-state>
												</z-card>
											)}
										</z-column>
									</section>

									{/* Weekly Pipeline Forecast Chart */}
									<z-card className="CrmFlushCard" aria-label="Weekly revenue forecast">
										<z-row className="CrmCardHeader" alignsX="between" alignsY="center" gap="3" doesWrap>
											<z-column gap="0-5">
												<z-text tag="h2" size="sm" weight={600}>Weekly pipeline forecast</z-text>
												<z-text size="xs" color="muted">
													Weighted vs. committed revenue by expected close week
												</z-text>
											</z-column>
											<span className="CrmMonoStat">Q4 Target $240k</span>
										</z-row>
										<div className="CrmCardBody">
											<z-chart
												type="bar"
												height="200px"
												labels={FORECAST_LABELS}
												series={FORECAST_SERIES}
												doesShowGrid
												doesShowYAxis
												doesShowLegend
												formatValue={formatForecastK}
											/>
										</div>
									</z-card>
								</z-column>

								{/* Right column: Selected Deal Inspector + Activity & Follow-ups */}
								<z-column gap="5" className="CrmColumnFill">
									<z-card className="CrmInspectorCard" gap="4" aria-label="Selected deal details">
										<z-row alignsX="between" alignsY="start" gap="3">
											<z-column gap="0-5">
												<z-text size="xs" color="muted" weight={500}>{selectedDeal.company}</z-text>
												<z-text tag="h2" size="md" weight={600} color="strong">{selectedDeal.dealName}</z-text>
											</z-column>
											<span className="CrmInspectorAmount">{formatCurrency(selectedDeal.value)}</span>
										</z-row>

										<z-text size="xs" color="muted">{selectedDeal.summary}</z-text>

										<div className="CrmInspectorFields">
											<z-field label="Stage">
												<z-select
													ref={inspectorStageRef as never}
													size="sm"
													value={selectedDeal.stage}
													options={DEAL_STAGE_SELECT_OPTIONS}
												/>
											</z-field>
											<z-column gap="1-5" className="CrmInspectorMetaCol">
												<z-label>Expected close</z-label>
												<z-text size="xs" weight={500}>{selectedDeal.closeDate}, 2026</z-text>
											</z-column>
										</div>

										<z-meter
											label="Close probability"
											value={selectedDeal.probability}
											min={0}
											max={100}
											high={85}
											optimum={75}
											tone={STAGE_TONE[selectedDeal.stage]}
											valueSuffix="%"
											doesShowValue
											size="sm"
										/>

										<z-separator />

										<z-column gap="2">
											<z-label>Primary contact</z-label>
											<z-row gap="2-5" alignsY="center">
												<z-avatar
													initials={selectedDeal.contactName
														.replace(/^Dr\.\s*/, '')
														.split(' ')
														.map((p) => p[0])
														.join('')
														.slice(0, 2)}
													name={selectedDeal.contactName}
													size="sm"
												/>
												<z-column gap="0">
													<z-text size="sm" weight={500}>{selectedDeal.contactName}</z-text>
													<z-text size="xs" color="muted">{selectedDeal.contactTitle}</z-text>
												</z-column>
											</z-row>
											<z-link href={`mailto:${selectedDeal.contactEmail}`} size="sm">
												{selectedDeal.contactEmail}
											</z-link>
										</z-column>

										<z-grid columns="2" smallColumns="3" gap="3">
											<z-column gap="1">
												<z-label>Owner</z-label>
												<z-text size="xs" weight={500}>{selectedRep.name}</z-text>
											</z-column>
											<z-column gap="1">
												<z-label>Seats</z-label>
												<z-text size="xs" weight={500}>{selectedDeal.seats}</z-text>
											</z-column>
											<z-column gap="1">
												<z-label>Region</z-label>
												<z-text size="xs" weight={500}>{selectedDeal.region}</z-text>
											</z-column>
										</z-grid>

										<z-callout heading="Next step" tone="secondary">
											{selectedDeal.nextStep}
										</z-callout>

										<z-grid columns="2" gap="2">
											<z-button
												size="sm"
												kind="outline"
												isFullWidth
												onClick={() =>
													toaster.show({
														title: `Logged call with ${selectedDeal.contactName}`,
														description: `${selectedDeal.company} timeline updated.`
													})
												}
											>
												<Phone slot="start" size={14} aria-hidden="true" />
												Log call
											</z-button>
											<z-button
												size="sm"
												kind="outline"
												isFullWidth
												onClick={() =>
													toaster.show({
														tone: 'success',
														title: 'Proposal sent',
														description: `Emailed ${selectedDeal.contactEmail}.`
													})
												}
											>
												<EnvelopeSimple slot="start" size={14} aria-hidden="true" />
												Send quote
											</z-button>
										</z-grid>
									</z-card>

									{/* Activity Feed & Follow-ups */}
									<z-card className="CrmFlushCard" aria-label="Recent activity and follow-ups">
										<z-row className="CrmCardHeader" alignsX="between" alignsY="center" gap="3">
											<z-text tag="h2" size="sm" weight={600}>Recent activity</z-text>
											<span className="CrmMonoStat">{activity.length} updates</span>
										</z-row>

										<z-column className="CrmCardBody" gap="4">
											<z-timeline size="sm">
												{activity.slice(0, 5).map((item) => (
													<z-timeline-item
														key={item.id}
														heading={item.heading}
														time={item.time}
														tone={item.tone}
													>
														{item.detail}
													</z-timeline-item>
												))}
											</z-timeline>

											<z-separator />

											<z-column gap="2-5">
												<z-label>Upcoming follow-ups</z-label>
												<z-column gap="2">
													{followUps.map((task) => (
														<z-row key={task.id} alignsX="between" alignsY="start" gap="2">
															<z-checkbox
																size="sm"
																isChecked={task.isDone}
																label={task.label}
																onClick={() =>
																	setFollowUps((prev) =>
																		prev.map((f) =>
																			f.id === task.id ? { ...f, isDone: !f.isDone } : f
																		)
																	)
																}
															/>
															<span className="CrmTaskDue">{task.due}</span>
														</z-row>
													))}
												</z-column>
											</z-column>
										</z-column>
									</z-card>
								</z-column>
							</div>
						)}

						{/* Secondary View: Accounts */}
						{activeNav === 'accounts' && (
							<section aria-label="Accounts directory">
								<z-column gap="3">
									<z-row className="CrmSectionHead" alignsX="between" alignsY="center" gap="3">
										<z-text tag="h2" size="sm" weight={600}>Active accounts</z-text>
										<span className="CrmMonoStat">{deals.length} accounts</span>
									</z-row>
									<z-table className="CrmTable" caption="CRM accounts directory">
										<z-table-head>
											<z-table-row>
												<z-table-cell isHeader isSortable column="company">Account</z-table-cell>
												<z-table-cell isHeader column="region">Region</z-table-cell>
												<z-table-cell isHeader column="stage">Stage</z-table-cell>
												<z-table-cell isHeader isSortable sortType="number" align="end" column="seats">Seats</z-table-cell>
												<z-table-cell isHeader isSortable sortType="number" align="end" column="acv">Open ACV</z-table-cell>
												<z-table-cell isHeader column="owner">Owner</z-table-cell>
											</z-table-row>
										</z-table-head>
										{deals.map((deal) => {
											const rep = repById(deal.ownerId)
											return (
												<z-table-row key={deal.id} rowId={deal.id}>
													<z-table-cell>
														<z-column gap="0-5">
															<z-text size="sm" weight={600}>{deal.company}</z-text>
															<z-text size="xs" color="muted">{deal.dealName}</z-text>
														</z-column>
													</z-table-cell>
													<z-table-cell>{deal.region}</z-table-cell>
													<z-table-cell>
														<z-badge tone={STAGE_TONE[deal.stage]} size="sm">{deal.stage}</z-badge>
													</z-table-cell>
													<z-table-cell align="end" isMono sortValue={String(deal.seats)}>{deal.seats}</z-table-cell>
													<z-table-cell align="end" isMono sortValue={String(deal.value)}>{formatCurrency(deal.value)}</z-table-cell>
													<z-table-cell>
														<z-row gap="2" alignsY="center">
															<z-avatar initials={rep.initials} name={rep.name} size="xs" />
															<z-text size="xs">{rep.name}</z-text>
														</z-row>
													</z-table-cell>
												</z-table-row>
											)
										})}
									</z-table>
								</z-column>
							</section>
						)}

						{/* Secondary View: Contacts */}
						{activeNav === 'contacts' && (
							<section aria-label="Buying committee contacts">
								<z-column gap="3">
									<z-row className="CrmSectionHead" alignsX="between" alignsY="center" gap="3">
										<z-text tag="h2" size="sm" weight={600}>Primary contacts</z-text>
										<span className="CrmMonoStat">{deals.length} decision makers</span>
									</z-row>
									<z-table className="CrmTable" caption="Primary customer contacts">
										<z-table-head>
											<z-table-row>
												<z-table-cell isHeader column="name">Contact</z-table-cell>
												<z-table-cell isHeader column="company">Account</z-table-cell>
												<z-table-cell isHeader column="email">Email</z-table-cell>
												<z-table-cell isHeader align="end" column="value">Deal value</z-table-cell>
												<z-table-cell isHeader column="close">Target close</z-table-cell>
											</z-table-row>
										</z-table-head>
										{deals.map((deal) => (
											<z-table-row key={deal.id} rowId={deal.id}>
												<z-table-cell>
													<z-column gap="0-5">
														<z-text size="sm" weight={600}>{deal.contactName}</z-text>
														<z-text size="xs" color="muted">{deal.contactTitle}</z-text>
													</z-column>
												</z-table-cell>
												<z-table-cell>{deal.company}</z-table-cell>
												<z-table-cell>
													<z-link href={`mailto:${deal.contactEmail}`} size="sm">{deal.contactEmail}</z-link>
												</z-table-cell>
												<z-table-cell align="end" isMono>{formatCurrency(deal.value)}</z-table-cell>
												<z-table-cell isMono>{deal.closeDate}</z-table-cell>
											</z-table-row>
										))}
									</z-table>
								</z-column>
							</section>
						)}

						{/* Secondary View: Forecast */}
						{activeNav === 'forecast' && (
							<div className="CrmForecastGrid">
								<z-card className="CrmFlushCard" aria-label="Q4 forecast breakdown">
									<z-row className="CrmCardHeader" alignsX="between" alignsY="center" gap="3" doesWrap>
										<z-column gap="0-5">
											<z-text tag="h2" size="sm" weight={600}>Q4 commit trajectory</z-text>
											<z-text size="xs" color="muted">Weighted vs. committed revenue by week</z-text>
										</z-column>
										<span className="CrmMonoStat">Quota $240,000</span>
									</z-row>
									<div className="CrmCardBody">
										<z-chart
											type="area"
											curve="smooth"
											height="240px"
											labels={FORECAST_LABELS}
											series={FORECAST_SERIES}
											doesShowGrid
											doesShowYAxis
											doesShowLegend
											formatValue={formatForecastK}
										/>
									</div>
								</z-card>

								<z-card className="CrmFlushCard" aria-label="Stage breakdown">
									<z-row className="CrmCardHeader" alignsX="between" alignsY="center" gap="3">
										<z-text tag="h2" size="sm" weight={600}>By pipeline stage</z-text>
										<span className="CrmMonoStat">{formatCurrency(metrics.weightedTotal)} weighted</span>
									</z-row>
									<z-column className="CrmCardBody" gap="3-5">
										{stageSummary.map((row) => {
											const pct = metrics.openTotal > 0 ? Math.round((row.total / metrics.openTotal) * 100) : 0
											return (
												<z-column key={row.stage} gap="1-5">
													<z-row alignsX="between" alignsY="center" gap="2">
														<z-row gap="2" alignsY="center">
															<z-badge tone={STAGE_TONE[row.stage]} size="sm">{row.stage}</z-badge>
															<z-label>{row.count} deals</z-label>
														</z-row>
														<span className="CrmMonoStat">{formatCurrency(row.total)}</span>
													</z-row>
													<z-meter
														label={`${row.stage} share`}
														value={pct}
														min={0}
														max={100}
														tone={STAGE_TONE[row.stage]}
														valueSuffix="%"
														doesShowValue
														size="sm"
													/>
												</z-column>
											)
										})}
									</z-column>

									<z-separator />

									<z-column className="CrmCardBody" gap="2-5">
										<z-label>Quota by owner</z-label>
										{SALES_REPS.map((rep) => {
											const repTotal = deals
												.filter((d) => d.ownerId === rep.id)
												.reduce((sum, d) => sum + d.value, 0)
											return (
												<z-row key={rep.id} alignsX="between" alignsY="center" gap="2">
													<z-row gap="2" alignsY="center">
														<z-avatar initials={rep.initials} name={rep.name} size="xs" />
														<z-text size="xs">{rep.name}</z-text>
													</z-row>
													<span className="CrmMonoStat">{formatCurrency(repTotal)}</span>
												</z-row>
											)
										})}
									</z-column>
								</z-card>
							</div>
						)}
					</z-column>
				</main>
			</z-column>

			{/* Real Zest modal dialog for creating a deal */}
			<z-dialog
				ref={dialogRef as never}
				isOpen={isNewDealOpen}
				heading="New opportunity"
				description="Add an active Q4 deal to the Fieldline pipeline."
				size="sm"
			>
				<form
					id="crm-new-deal-form"
					onSubmit={(event) => {
						event.preventDefault()
						submitNewDeal()
					}}
				>
					<z-column gap="4">
						<z-field label="Account name">
							<z-input
								ref={newCompanyRef as never}
								size="sm"
								value={newCompany}
								placeholder="e.g. Northbridge Freight"
								isRequired
							/>
						</z-field>
						<z-field label="Deal title">
							<z-input
								ref={newDealNameRef as never}
								size="sm"
								value={newDealName}
								placeholder="e.g. Fleet Telemetry Annual"
								isRequired
							/>
						</z-field>
						<z-grid columns="1" smallColumns="2" gap="3">
							<z-field label="Value (USD)">
								<z-number-input
									ref={newValueRef as never}
									size="sm"
									value={newValue}
									min={4800}
									max={250000}
									step={1000}
									valuePrefix="$"
									hasStepperButtons
								/>
							</z-field>
							<z-field label="Stage">
								<z-select
									ref={newStageRef as never}
									size="sm"
									value={newStage}
									options={DEAL_STAGE_SELECT_OPTIONS}
								/>
							</z-field>
						</z-grid>
					</z-column>
				</form>
				<z-row slot="footer" alignsX="end" alignsY="center" gap="2">
					<z-button size="sm" kind="outline" onClick={() => setIsNewDealOpen(false)}>
						Cancel
					</z-button>
					<z-button size="sm" kind="solid" tone="primary" onClick={submitNewDeal}>
						Create deal
					</z-button>
				</z-row>
			</z-dialog>
		</div>
	)
}
