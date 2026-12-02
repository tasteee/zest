import { useEffect, useRef, useState } from 'react'
import {
	Bell,
	Briefcase,
	CalendarBlank,
	CaretLeft,
	CaretRight,
	ChartBar,
	Checks,
	DotsThreeVertical,
	EnvelopeSimple,
	GearSix,
	GitBranch,
	MagnifyingGlass,
	PaperPlaneTilt,
	Plus,
	Star,
	UploadSimple,
	Users,
	WarningCircle
} from '@phosphor-icons/react'
import { toaster, type ChartDatumT } from '@tasteee/zest'
import {
	AccountsView,
	CalendarView,
	InboxView,
	OpportunitiesView,
	ReportsView,
	SettingsView,
	TEAM_MEMBERS
} from './DashboardSubPages'
import './DashboardApp.css'

export type DashboardPageIdT =
	| 'cases'
	| 'opportunities'
	| 'accounts'
	| 'calendar'
	| 'reports'
	| 'inbox'
	| 'settings'

type JourneyTaskT = {
	id: string
	stage: 'allocation' | 'identification' | 'resolution'
	title: string
	assigneeId: string | null
	isDone: boolean
	isHighlighted?: boolean
}

type KnowledgeItemT = {
	id: string
	starred: boolean
	subject: string
	status: 'Executed' | 'Active' | 'Review' | 'Pending'
	tone: 'secondary' | 'tertiary' | 'warning' | 'success'
	startDate: string
	endDate: string
	assignee: string
}

const INITIAL_TASKS: JourneyTaskT[] = [
	// Stage 1: Case Allocation
	{ id: 't1', stage: 'allocation', title: 'Allocate Case to User', assigneeId: 'alex', isDone: true },
	{ id: 't2', stage: 'allocation', title: 'Acknowledge Case receipt to customer', assigneeId: 'alex', isDone: true },
	// Stage 2: Issue Identification
	{ id: 't3', stage: 'identification', title: 'Identify Issue Category', assigneeId: 'priya', isDone: true },
	{ id: 't4', stage: 'identification', title: 'Identify Issue Severity', assigneeId: 'priya', isDone: true },
	{ id: 't5', stage: 'identification', title: 'Identify Issue Impact', assigneeId: 'priya', isDone: true },
	{ id: 't6', stage: 'identification', title: 'Allocate to Resolution Team', assigneeId: 'elena', isDone: false, isHighlighted: true },
	{ id: 't7', stage: 'identification', title: 'Advise Customer of Resolution estimate', assigneeId: 'maya', isDone: false, isHighlighted: true },
	// Stage 3: Technical Resolution
	{ id: 't8', stage: 'resolution', title: 'Identify Issue Dependencies', assigneeId: null, isDone: false },
	{ id: 't9', stage: 'resolution', title: 'Identify Issue Resolution', assigneeId: null, isDone: false },
	{ id: 't10', stage: 'resolution', title: 'Estimate Resolution Time', assigneeId: null, isDone: false },
	{ id: 't11', stage: 'resolution', title: 'Advise Customer of Resolution Estimate', assigneeId: 'elena', isDone: false },
	{ id: 't12', stage: 'resolution', title: 'Advise Customer Issue Resolved', assigneeId: null, isDone: false }
]

const NEW_TASK_TEMPLATES = [
	'Request Processing',
	'Problem Resolution',
	'Customer Communication',
	'Testing and Verification',
	'Customer Notification',
	'Customer Satisfaction'
]

const INITIAL_KNOWLEDGE: KnowledgeItemT[] = [
	{ id: 'k1', starred: true, subject: 'Design Sprint', status: 'Executed', tone: 'secondary', startDate: '2026-11-28 09:12', endDate: '2026-12-01 14:11', assignee: 'Sam Frank' },
	{ id: 'k2', starred: true, subject: 'Enterprise SSO Rollout Playbook', status: 'Active', tone: 'tertiary', startDate: '2026-11-29 11:00', endDate: '2026-12-04 17:30', assignee: 'Priya Nair' },
	{ id: 'k3', starred: false, subject: 'API Rate-Limit Triage Guide', status: 'Review', tone: 'warning', startDate: '2026-11-30 08:45', endDate: '2026-12-03 16:00', assignee: 'Elena Voss' },
	{ id: 'k4', starred: false, subject: 'Billing Webhook Retry Matrix', status: 'Executed', tone: 'success', startDate: '2026-11-24 10:20', endDate: '2026-11-27 15:40', assignee: 'Alex Reed' },
	{ id: 'k5', starred: true, subject: 'Priority Escalation Protocol', status: 'Active', tone: 'secondary', startDate: '2026-12-01 07:30', endDate: '2026-12-06 18:00', assignee: 'Maya Lin' },
	{ id: 'k6', starred: false, subject: 'Zero-Downtime Region Failover', status: 'Pending', tone: 'warning', startDate: '2026-12-02 13:00', endDate: '2026-12-09 12:00', assignee: 'David Kim' }
]

const TICKET_DONUT_DATA: ChartDatumT[] = [
	{ label: 'Executed', value: 5 },
	{ label: 'Active', value: 7 },
	{ label: 'Resolved', value: 18 },
	{ label: 'Escalated', value: 2 }
]

const TOP_NAV_ITEMS: ReadonlyArray<{ label: string; page: DashboardPageIdT }> = [
	{ label: 'Relationship', page: 'accounts' },
	{ label: 'Opportunities', page: 'opportunities' },
	{ label: 'Leads', page: 'accounts' },
	{ label: 'Calendar', page: 'calendar' },
	{ label: 'Cases', page: 'cases' },
	{ label: 'Reports', page: 'reports' },
	{ label: 'Quotes', page: 'opportunities' }
]

const RAIL_ITEMS: ReadonlyArray<{
	id: DashboardPageIdT
	label: string
	icon: React.ComponentType<{ size?: number; weight?: 'regular' | 'fill' | 'duotone' }>
}> = [
	{ id: 'cases', label: 'Customer Journeys', icon: GitBranch },
	{ id: 'opportunities', label: 'Opportunities', icon: Briefcase },
	{ id: 'accounts', label: 'Accounts & Leads', icon: Users },
	{ id: 'reports', label: 'Reports & Telemetry', icon: ChartBar },
	{ id: 'inbox', label: 'Customer Inbox', icon: PaperPlaneTilt },
	{ id: 'calendar', label: 'Journey Calendar', icon: CalendarBlank },
	{ id: 'settings', label: 'Workspace Settings', icon: GearSix }
]

const BrandLogo = () => (
	<span className="DashBrandMark" aria-hidden="true">
		<svg viewBox="0 0 24 24" width="22" height="22" fill="none">
			<path d="M12 3 21 8l-9 5-9-5 9-5Z" fill="var(--accent-primary)" />
			<path d="m3 12 9 5 9-5" stroke="var(--accent-secondary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
			<path d="m3 16 9 5 9-5" stroke="var(--accent-tertiary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	</span>
)

const StageConnectors = ({ variant }: { variant: 'col1to2' | 'col2to3' }) => (
	<div className="DashStageConnector" aria-hidden="true">
		{variant === 'col1to2' ? (
			<svg viewBox="0 0 44 320" preserveAspectRatio="none">
				<path d="M0 95 C 22 95, 22 40, 44 40" className="is-secondary" />
				<path d="M0 95 C 22 95, 22 104, 44 104" className="is-secondary" />
				<path d="M0 95 C 22 95, 22 168, 44 168" className="is-secondary" />
				<path d="M0 232 C 22 232, 22 232, 44 232" className="is-tertiary" />
				<path d="M0 232 C 22 232, 22 290, 44 290" className="is-tertiary" />
				<circle cx="2" cy="95" r="3" className="dot-secondary" />
				<circle cx="2" cy="232" r="3" className="dot-tertiary" />
			</svg>
		) : (
			<svg viewBox="0 0 44 320" preserveAspectRatio="none">
				<path d="M0 40 C 22 40, 22 40, 44 40" className="is-secondary" />
				<path d="M0 104 C 22 104, 22 104, 44 104" className="is-secondary" />
				<path d="M0 168 C 22 168, 22 168, 44 168" className="is-secondary is-dashed" />
				<path d="M0 232 C 22 232, 22 232, 44 232" className="is-tertiary is-dashed" />
				<path d="M0 290 C 22 290, 22 290, 44 290" className="is-tertiary is-dashed" />
			</svg>
		)}
	</div>
)

export const DashboardApp = () => {
	const [activePage, setActivePage] = useState<DashboardPageIdT>('cases')
	const [activeTopLabel, setActiveTopLabel] = useState('Cases')
	const [isRailExpanded, setIsRailExpanded] = useState(false)
	const [isSearchOpen, setIsSearchOpen] = useState(false)
	const [globalQuery, setGlobalQuery] = useState('')

	// Customer Journeys interactive state
	const [tasks, setTasks] = useState<JourneyTaskT[]>(INITIAL_TASKS)
	const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null)
	const [knowledge, setKnowledge] = useState<KnowledgeItemT[]>(INITIAL_KNOWLEDGE)
	const [knowledgePage, setKnowledgePage] = useState(1)
	const [isAddTaskOpen, setIsAddTaskOpen] = useState(false)
	const [newTaskTitle, setNewTaskTitle] = useState('')

	const addTaskDialogRef = useRef<HTMLElement>(null)
	const addTaskInputRef = useRef<HTMLElement>(null)
	const globalSearchRef = useRef<HTMLElement>(null)
	const paginationRef = useRef<HTMLElement>(null)

	useEffect(() => {
		const el = addTaskDialogRef.current
		if (!el) return
		const onClose = () => setIsAddTaskOpen(false)
		el.addEventListener('close', onClose)
		return () => el.removeEventListener('close', onClose)
	}, [])

	useEffect(() => {
		const el = addTaskInputRef.current
		if (!el) return
		const onInput = (e: Event) => setNewTaskTitle((e as CustomEvent<{ value?: string }>).detail?.value ?? '')
		el.addEventListener('input', onInput)
		return () => el.removeEventListener('input', onInput)
	}, [isAddTaskOpen])

	useEffect(() => {
		const el = globalSearchRef.current
		if (!el) return
		const onInput = (e: Event) => setGlobalQuery((e as CustomEvent<{ value?: string }>).detail?.value ?? '')
		el.addEventListener('input', onInput)
		return () => el.removeEventListener('input', onInput)
	}, [isSearchOpen])

	useEffect(() => {
		const el = paginationRef.current
		if (!el) return
		const onChange = (e: Event) => {
			const nextPage = (e as CustomEvent<{ page?: number }>).detail?.page
			if (typeof nextPage === 'number') setKnowledgePage(nextPage)
		}
		el.addEventListener('change', onChange)
		return () => el.removeEventListener('change', onChange)
	}, [activePage])

	const navigateTo = (page: DashboardPageIdT, topLabel?: string) => {
		setActivePage(page)
		if (topLabel) {
			setActiveTopLabel(topLabel)
		} else {
			const match = TOP_NAV_ITEMS.find((item) => item.page === page)
			setActiveTopLabel(match?.label ?? '')
		}
	}

	const memberById = (id: string | null) => TEAM_MEMBERS.find((m) => m.id === id)

	const toggleTaskDone = (taskId: string) => {
		setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, isDone: !t.isDone } : t)))
	}

	const assignTask = (taskId: string) => {
		const assignee = selectedMemberId ?? 'maya'
		const member = memberById(assignee)
		setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, assigneeId: assignee } : t)))
		toaster.show({
			tone: 'success',
			title: 'Task assigned',
			description: `Assigned to ${member?.name ?? 'Maya Lin'}.`
		})
	}

	const addTemplateTask = (title: string) => {
		setTasks((prev) => [
			...prev,
			{
				id: `t-${Date.now()}`,
				stage: 'resolution',
				title,
				assigneeId: selectedMemberId,
				isDone: false
			}
		])
		toaster.show({
			tone: 'success',
			title: 'Added to Technical Resolution',
			description: `“${title}” queued in active customer journey.`
		})
	}

	const handleCreateCustomTask = () => {
		const title = newTaskTitle.trim()
		if (!title) return
		addTemplateTask(title)
		setNewTaskTitle('')
		setIsAddTaskOpen(false)
	}

	const toggleStarKnowledge = (id: string) => {
		setKnowledge((prev) => prev.map((k) => (k.id === id ? { ...k, starred: !k.starred } : k)))
	}

	const filteredKnowledge = knowledge.filter((item) => {
		if (!globalQuery.trim()) return true
		const q = globalQuery.trim().toLowerCase()
		return item.subject.toLowerCase().includes(q) || item.assignee.toLowerCase().includes(q)
	})
	const pagedKnowledge = filteredKnowledge.slice((knowledgePage - 1) * 4, knowledgePage * 4)

	const allocationTasks = tasks.filter((t) => t.stage === 'allocation')
	const identificationTasks = tasks.filter((t) => t.stage === 'identification')
	const resolutionTasks = tasks.filter((t) => t.stage === 'resolution')

	const isTaskDimmed = (task: JourneyTaskT) =>
		selectedMemberId !== null && task.assigneeId !== selectedMemberId

	return (
		<div className="DashApp">
			{/* Top App Bar */}
			<header className="DashTopbar">
				<div className="DashTopbarStart">
					<button
						type="button"
						className="DashBrandBtn"
						onClick={() => navigateTo('cases', 'Cases')}
					>
						<BrandLogo />
						<span className="DashBrandWord">meridian</span>
					</button>
				</div>

				<nav className="DashTopNav" aria-label="Workspace sections">
					{TOP_NAV_ITEMS.map((item) => {
						const isActive = activeTopLabel === item.label && activePage === item.page
						return (
							<button
								key={item.label}
								type="button"
								className={isActive ? 'DashTopNavPill is-active' : 'DashTopNavPill'}
								aria-current={isActive ? 'page' : undefined}
								onClick={() => navigateTo(item.page, item.label)}
							>
								{item.label}
							</button>
						)
					})}
				</nav>

				<div className="DashTopbarEnd">
					{isSearchOpen && (
						<z-input
							ref={globalSearchRef as never}
							size="sm"
							type="search"
							aria-label="Search workspace"
							placeholder="Filter cases & knowledge…"
							value={globalQuery}
							style={{ width: '12rem' }}
						/>
					)}
					<z-button
						size="sm"
						kind="outline"
						isIcon
						aria-label="Toggle search"
						onClick={() => setIsSearchOpen((v) => !v)}
					>
						<MagnifyingGlass size={16} />
					</z-button>
					<z-button
						size="sm"
						kind="outline"
						isIcon
						aria-label="Open customer inbox"
						onClick={() => navigateTo('inbox')}
					>
						<EnvelopeSimple size={16} />
					</z-button>
					<z-button
						size="sm"
						kind="outline"
						isIcon
						aria-label="Notifications"
						onClick={() =>
							toaster.show({
								tone: 'warning',
								title: '2 SLA alerts active',
								description: 'Helios Energy (#CS-9042) awaiting resolution estimate.'
							})
						}
					>
						<Bell size={16} />
					</z-button>
					<button
						type="button"
						className="DashAvatarTrigger"
						aria-label="Workspace settings"
						onClick={() => navigateTo('settings')}
					>
						<z-avatar size="sm" name="Maya Lin" tone="tertiary" status="online" />
					</button>
				</div>
			</header>

			{/* Body: Left Icon Rail + Main Canvas */}
			<div className="DashBody">
				<aside
					className={isRailExpanded ? 'DashRail is-expanded' : 'DashRail'}
					aria-label="Dashboard navigation"
				>
					<button
						type="button"
						className="DashRailToggle"
						aria-label={isRailExpanded ? 'Collapse navigation rail' : 'Expand navigation rail'}
						aria-expanded={isRailExpanded}
						onClick={() => setIsRailExpanded((v) => !v)}
					>
						{isRailExpanded ? <CaretLeft size={15} /> : <CaretRight size={15} />}
						{isRailExpanded && <span>Collapse</span>}
					</button>

					<nav className="DashRailNav">
						{RAIL_ITEMS.map((item) => {
							const Icon = item.icon
							const isActive = activePage === item.id
							const btn = (
								<button
									key={item.id}
									type="button"
									className={isActive ? 'DashRailBtn is-active' : 'DashRailBtn'}
									aria-current={isActive ? 'page' : undefined}
									aria-label={item.label}
									onClick={() => navigateTo(item.id)}
								>
									<span className="DashRailIcon">
										<Icon size={17} weight={isActive ? 'fill' : 'regular'} />
									</span>
									{isRailExpanded && <span className="DashRailLabel">{item.label}</span>}
								</button>
							)
							return isRailExpanded ? (
								btn
							) : (
								<z-tooltip key={item.id} content={item.label} placement="right">
									{btn}
								</z-tooltip>
							)
						})}
					</nav>

					<div className="DashRailFooter">
						<z-theme-switcher kind="icon" size="sm" />
					</div>
				</aside>

				<main className="DashMain">
					{/* DEFAULT VIEW: Customer Journeys (Cases) — structural homage to the uploaded design */}
					{activePage === 'cases' && (
						<div className="DashView">
							<div className="DashViewHead">
								<z-heading tag="h1" size="xl">Customer Journeys</z-heading>
								{selectedMemberId && (
									<div className="DashInline">
										<z-badge tone="secondary">
											Filtered: {memberById(selectedMemberId)?.name}
										</z-badge>
										<z-button size="xs" kind="ghost" onClick={() => setSelectedMemberId(null)}>
											Clear filter
										</z-button>
									</div>
								)}
							</div>

							{/* HERO PIPELINE BOARD: New Case Management */}
							<section className="DashJourneyBoard" aria-label="New Case Management">
								<div className="DashJourneyHead">
									<div className="DashJourneyHeadTitle">
										<z-heading tag="h2" size="sm">New Case Management</z-heading>
										<z-text size="xs" color="muted">
											Click an agent to filter · click any <code>+</code> to assign
										</z-text>
									</div>

									{/* Centered Team Roster Notch (matching inspiration screenshot) */}
									<div className="DashRosterPill" role="group" aria-label="Assigned case team">
										{TEAM_MEMBERS.map((member) => {
											const assignedCount = tasks.filter((t) => t.assigneeId === member.id).length
											const isSelected = selectedMemberId === member.id
											return (
												<z-tooltip key={member.id} content={`${member.name} · ${member.role}`}>
													<button
														type="button"
														className={isSelected ? 'DashRosterMember is-selected' : 'DashRosterMember'}
														aria-pressed={isSelected}
														onClick={() =>
															setSelectedMemberId((prev) => (prev === member.id ? null : member.id))
														}
													>
														<z-avatar size="sm" name={member.name} tone={member.tone} />
														<span
															className={
																assignedCount > 0
																	? `DashRosterCount is-${member.tone}`
																	: 'DashRosterCount is-empty'
															}
														>
															{assignedCount > 0 ? assignedCount : '+'}
														</span>
													</button>
												</z-tooltip>
											)
										})}
									</div>

									<div className="DashJourneyActions">
										<z-button
											size="sm"
											kind="outline"
											isIcon
											aria-label="Add journey task"
											onClick={() => setIsAddTaskOpen(true)}
										>
											<Plus size={15} />
										</z-button>
										<z-button
											size="sm"
											kind="outline"
											isIcon
											aria-label="Export journey snapshot"
											onClick={() =>
												toaster.show({
													title: 'Journey exported',
													description: 'Copied workflow summary for New Case Management.'
												})
											}
										>
											<UploadSimple size={15} />
										</z-button>
										<z-button
											size="sm"
											kind="outline"
											isIcon
											aria-label="View schedule"
											onClick={() => navigateTo('calendar', 'Calendar')}
										>
											<CalendarBlank size={15} />
										</z-button>
									</div>
								</div>

								{/* 4-Stage Workflow + SVG Dependency Connectors */}
								<div className="DashStageFlow">
									{/* Column 1: Case Allocation */}
									<div className="DashStageCol">
										<div className="DashStageCard is-allocation">
											{allocationTasks.map((task) => {
												const owner = memberById(task.assigneeId)
												return (
													<div
														key={task.id}
														className={isTaskDimmed(task) ? 'DashAllocBlock is-dimmed' : 'DashAllocBlock'}
													>
														<div className="DashRowBetween">
															<z-avatar size="sm" name={owner?.name ?? 'Alex Reed'} tone={owner?.tone ?? 'secondary'} />
															<div className="DashInline">
																<button
																	type="button"
																	className={task.isDone ? 'DashCheckBtn is-done' : 'DashCheckBtn'}
																	aria-label={`Toggle ${task.title}`}
																	onClick={() => toggleTaskDone(task.id)}
																>
																	<Checks size={15} />
																</button>
																<z-button
																	size="xs"
																	kind="outline"
																	isIcon
																	aria-label="Schedule task"
																	onClick={() => navigateTo('calendar', 'Calendar')}
																>
																	<CalendarBlank size={13} />
																</z-button>
															</div>
														</div>
														<p className="DashAllocText">{task.title}</p>
													</div>
												)
											})}
										</div>
										<span className="DashStageCaption">Case Allocation</span>
									</div>

									<StageConnectors variant="col1to2" />

									{/* Column 2: Issue Identification */}
									<div className="DashStageCol">
										<div className="DashStageCard">
											{identificationTasks.map((task) => {
												const owner = memberById(task.assigneeId)
												return (
													<div
														key={task.id}
														className={
															isTaskDimmed(task)
																? 'DashTaskRow is-dimmed'
																: task.isHighlighted
																	? 'DashTaskRow is-highlighted'
																	: 'DashTaskRow'
														}
													>
														<z-avatar size="sm" name={owner?.name ?? 'Priya Nair'} tone={owner?.tone ?? 'secondary'} />
														<span className="DashTaskTitle">{task.title}</span>
														<div className="DashInline">
															{task.isDone ? (
																<>
																	<button
																		type="button"
																		className="DashCheckBtn is-done"
																		aria-label={`Mark ${task.title} incomplete`}
																		onClick={() => toggleTaskDone(task.id)}
																	>
																		<Checks size={15} />
																	</button>
																	<z-button
																		size="xs"
																		kind="outline"
																		isIcon
																		aria-label="Due date"
																		onClick={() => navigateTo('calendar', 'Calendar')}
																	>
																		<CalendarBlank size={13} />
																	</z-button>
																</>
															) : (
																<z-button
																	size="xs"
																	kind="ghost"
																	isIcon
																	aria-label={`Complete ${task.title}`}
																	onClick={() => toggleTaskDone(task.id)}
																>
																	<DotsThreeVertical size={15} />
																</z-button>
															)}
														</div>
													</div>
												)
											})}
										</div>
										<span className="DashStageCaption">Issue Identification</span>
									</div>

									<StageConnectors variant="col2to3" />

									{/* Column 3: Technical Resolution */}
									<div className="DashStageCol">
										<div className="DashStageCard">
											{resolutionTasks.map((task) => {
												const owner = memberById(task.assigneeId)
												return (
													<div
														key={task.id}
														className={isTaskDimmed(task) ? 'DashTaskRow is-dimmed' : 'DashTaskRow'}
													>
														{owner ? (
															<z-avatar size="sm" name={owner.name} tone={owner.tone} />
														) : (
															<button
																type="button"
																className="DashAssignPlus"
																aria-label={`Assign ${task.title}`}
																title="Click to assign"
																onClick={() => assignTask(task.id)}
															>
																<Plus size={14} />
															</button>
														)}
														<span className="DashTaskTitle">{task.title}</span>
														<button
															type="button"
															className={task.isDone ? 'DashCheckBtn is-done' : 'DashCheckBtn'}
															aria-label={`Toggle ${task.title}`}
															onClick={() => toggleTaskDone(task.id)}
														>
															<Checks size={14} />
														</button>
													</div>
												)
											})}
										</div>
										<span className="DashStageCaption">Technical Resolution</span>
									</div>

									{/* Column 4: New Tasks Template Grid */}
									<div className="DashStageCol">
										<div className="DashTemplateGrid">
											{NEW_TASK_TEMPLATES.map((template) => (
												<button
													key={template}
													type="button"
													className="DashTemplateTile"
													onClick={() => addTemplateTask(template)}
												>
													<span>{template}</span>
													<span className="DashTemplatePlus" aria-hidden="true">
														<Plus size={12} />
													</span>
												</button>
											))}
										</div>
										<span className="DashStageCaption">New Tasks</span>
									</div>
								</div>
							</section>

							{/* LOWER SPLIT SECTION (Filling out what was cut off below the fold in the screenshot) */}
							<div className="DashLowerGrid">
								{/* Suggested Knowledge Table Card */}
								<z-card className="DashPanelCard" gap="3">
									<div className="DashRowBetween">
										<z-heading tag="h2" size="sm">Suggested Knowledge</z-heading>
										<div className="DashInline">
											<z-button size="xs" kind="outline" isIcon aria-label="Add playbook" onClick={() => setIsAddTaskOpen(true)}>
												<Plus size={14} />
											</z-button>
											<z-button
												size="xs"
												kind="outline"
												isIcon
												aria-label="Export knowledge"
												onClick={() =>
													toaster.show({
														title: 'Knowledge base exported',
														description: 'Downloaded 6 linked playbooks.'
													})
												}
											>
												<UploadSimple size={14} />
											</z-button>
											<z-button size="xs" kind="outline" isIcon aria-label="Open calendar" onClick={() => navigateTo('calendar', 'Calendar')}>
												<CalendarBlank size={14} />
											</z-button>
										</div>
									</div>

									<z-table>
										<z-table-head>
											<z-table-row>
												<z-table-cell isHeader width="2.25rem">★</z-table-cell>
												<z-table-cell isHeader>Subject</z-table-cell>
												<z-table-cell isHeader>Status</z-table-cell>
												<z-table-cell isHeader>Start Date</z-table-cell>
												<z-table-cell isHeader>End Date</z-table-cell>
												<z-table-cell isHeader>Assigned User</z-table-cell>
											</z-table-row>
										</z-table-head>
										{pagedKnowledge.map((item) => (
											<z-table-row key={item.id} rowId={item.id}>
												<z-table-cell>
													<button
														type="button"
														className={item.starred ? 'DashStarBtn is-starred' : 'DashStarBtn'}
														aria-label={`Star ${item.subject}`}
														onClick={() => toggleStarKnowledge(item.id)}
													>
														<Star size={14} weight={item.starred ? 'fill' : 'regular'} />
													</button>
												</z-table-cell>
												<z-table-cell>
													<span className="DashStrongText">{item.subject}</span>
												</z-table-cell>
												<z-table-cell>
													<z-badge size="sm" tone={item.tone}>{item.status}</z-badge>
												</z-table-cell>
												<z-table-cell isMono>{item.startDate}</z-table-cell>
												<z-table-cell isMono>{item.endDate}</z-table-cell>
												<z-table-cell>{item.assignee}</z-table-cell>
											</z-table-row>
										))}
									</z-table>

									<div className="DashRowBetween">
										<span className="DashSmallMuted">
											Showing {pagedKnowledge.length} of {filteredKnowledge.length} playbooks
										</span>
										<z-pagination
											ref={paginationRef as never}
											page={knowledgePage}
											total={Math.max(1, Math.ceil(filteredKnowledge.length / 4))}
										/>
									</div>
								</z-card>

								{/* Support Ticket Journey Donut & Metrics Card */}
								<z-card className="DashPanelCard" gap="4">
									<div className="DashRowBetween">
										<z-heading tag="h2" size="sm">Support Ticket Journey</z-heading>
										<div className="DashInline">
											<z-button size="xs" kind="outline" isIcon aria-label="New ticket" onClick={() => navigateTo('inbox')}>
												<Plus size={14} />
											</z-button>
											<z-button size="xs" kind="outline" isIcon aria-label="Open reports" onClick={() => navigateTo('reports', 'Reports')}>
												<UploadSimple size={14} />
											</z-button>
											<z-button size="xs" kind="outline" isIcon aria-label="Open calendar" onClick={() => navigateTo('calendar', 'Calendar')}>
												<CalendarBlank size={14} />
											</z-button>
										</div>
									</div>

									<div className="DashDonutWrap">
										<z-chart
											type="donut"
											height="190px"
											data={TICKET_DONUT_DATA}
											doesShowLegend
										/>
									</div>

									<div className="DashMiniStats">
										<div className="DashMiniStat">
											<z-stat value="32" label="Open Journey" size="md" />
										</div>
										<div className="DashMiniStat">
											<z-stat value="14m" label="First Reply" size="md" color="secondary" />
										</div>
										<div className="DashMiniStat">
											<z-stat value="96.4%" label="SLA Met" size="md" color="success" />
										</div>
									</div>

									<z-meter
										label="Resolution Velocity"
										value={84}
										min={0}
										max={100}
										high={80}
										optimum={90}
										tone="secondary"
										valueSuffix="%"
										doesShowValue
									/>
								</z-card>
							</div>

							{/* THIRD ROW BELOW THE FOLD: Escalations + Workload + Timeline */}
							<div className="DashSplit2">
								<z-card className="DashPanelCard" gap="4">
									<div className="DashRowBetween">
										<z-heading tag="h2" size="sm">Escalations & Team Capacity</z-heading>
										<z-badge size="sm" tone="warning">
											<WarningCircle slot="start" size={13} />
											2 Approaching SLA
										</z-badge>
									</div>

									<z-alert tone="warning" heading="Helios Energy (#CS-9042) needs resolution estimate">
										Customer waiting on Technical Resolution ETA. Assign an engineer above or reply directly in Inbox.
									</z-alert>

									<div className="DashCapacityList">
										{TEAM_MEMBERS.slice(0, 4).map((member) => (
											<div key={member.id} className="DashCapacityRow">
												<div className="DashRowBetween">
													<div className="DashInline">
														<z-avatar size="xs" name={member.name} tone={member.tone} />
														<span className="DashStrongText">{member.name}</span>
														<span className="DashSmallMuted">{member.role}</span>
													</div>
													<span className="DashMono DashSmallMuted">{member.capacity}%</span>
												</div>
												<z-progress
													value={member.capacity}
													size="sm"
													tone={member.capacity > 85 ? 'danger' : member.tone === 'tertiary' ? 'tertiary' : 'primary'}
													aria-label={`${member.name} capacity`}
												/>
											</div>
										))}
									</div>
								</z-card>

								<z-card className="DashPanelCard" gap="4">
									<div className="DashRowBetween">
										<z-heading tag="h2" size="sm">Recent Journey Activity</z-heading>
										<z-button size="xs" kind="ghost" onClick={() => navigateTo('reports', 'Reports')}>
											Full telemetry →
										</z-button>
									</div>

									<z-timeline>
										<z-timeline-item
											heading="Elena Voss escalated #CS-9042 to Technical Resolution"
											description="Webhook 429 burst confirmed across eu-west-1 workers."
											time="12m ago"
											tone="tertiary"
										/>
										<z-timeline-item
											heading="Priya Nair completed Issue Impact assessment"
											description="Severity downgraded from P1 to P2 after cache warm-up."
											time="48m ago"
											tone="secondary"
										/>
										<z-timeline-item
											heading="Sam Frank published Design Sprint playbook"
											description="Linked automatically to Suggested Knowledge for 14 enterprise accounts."
											time="2h ago"
											tone="success"
										/>
										<z-timeline-item
											heading="Alex Reed acknowledged new case receipt"
											description="SLA response clock met in 6 minutes."
											time="4h ago"
											tone="primary"
										/>
									</z-timeline>
								</z-card>
							</div>
						</div>
					)}

					{activePage === 'opportunities' && <OpportunitiesView />}
					{activePage === 'accounts' && <AccountsView />}
					{activePage === 'reports' && <ReportsView />}
					{activePage === 'inbox' && <InboxView />}
					{activePage === 'calendar' && <CalendarView />}
					{activePage === 'settings' && <SettingsView />}
				</main>
			</div>

			{/* Add Journey Task Dialog */}
			<z-dialog
				ref={addTaskDialogRef as never}
				size="sm"
				heading="Add Journey Step"
				description="Queue a new task inside Technical Resolution."
				isOpen={isAddTaskOpen}
			>
				<z-field label="Step title">
					<z-input
						ref={addTaskInputRef as never}
						placeholder="e.g. Run customer verification check"
						value={newTaskTitle}
					/>
				</z-field>
				<div slot="footer" className="DashDialogFooter">
					<z-button size="sm" kind="ghost" onClick={() => setIsAddTaskOpen(false)}>Cancel</z-button>
					<z-button size="sm" kind="solid" tone="primary" onClick={handleCreateCustomTask}>Add step</z-button>
				</div>
			</z-dialog>
		</div>
	)
}
