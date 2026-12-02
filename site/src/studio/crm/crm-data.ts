import type { ChartSeriesT, NestedOptionT } from '@tasteee/zest'

export type DealStageT = 'Discovery' | 'Proposal' | 'Negotiation' | 'Closing'

export type SalesRepT = {
	id: string
	name: string
	initials: string
	role: string
	email: string
}

export type DealT = {
	id: string
	company: string
	dealName: string
	stage: DealStageT
	value: number
	probability: number
	closeDate: string
	closeDayOffset: number
	ownerId: string
	contactName: string
	contactTitle: string
	contactEmail: string
	region: string
	seats: number
	summary: string
	nextStep: string
}

export type ActivityItemT = {
	id: string
	dealId: string
	company: string
	heading: string
	detail: string
	time: string
	tone: 'primary' | 'secondary' | 'tertiary' | 'success'
}

export type FollowUpTaskT = {
	id: string
	dealId: string
	label: string
	due: string
	isDone: boolean
}

export const SALES_REPS: readonly SalesRepT[] = [
	{
		id: 'hp',
		name: 'Hannah Patel',
		initials: 'HP',
		role: 'Enterprise AE',
		email: 'hannah@fieldline.io'
	},
	{
		id: 'db',
		name: 'Devon Brooks',
		initials: 'DB',
		role: 'Enterprise AE',
		email: 'devon@fieldline.io'
	},
	{
		id: 'cl',
		name: 'Claire Lindholm',
		initials: 'CL',
		role: 'Solutions Lead',
		email: 'claire@fieldline.io'
	},
	{
		id: 'ro',
		name: 'Rafael Ortiz',
		initials: 'RO',
		role: 'Account Executive',
		email: 'rafael@fieldline.io'
	}
] as const

export const INITIAL_DEALS: DealT[] = [
	{
		id: 'd-kestrel',
		company: 'Kestrel Logistics',
		dealName: 'Fleet Telemetry Annual',
		stage: 'Negotiation',
		value: 86000,
		probability: 80,
		closeDate: 'Dec 11',
		closeDayOffset: 9,
		ownerId: 'hp',
		contactName: 'Owen Mercer',
		contactTitle: 'VP Operations',
		contactEmail: 'o.mercer@kestrellogistics.example',
		region: 'North America',
		seats: 180,
		summary: 'Annual dispatch telemetry and regional SLA rollout across 14 distribution hubs.',
		nextStep: 'Return revised indemnity clause to legal before Friday sign-off.'
	},
	{
		id: 'd-bramble',
		company: 'Bramble Health',
		dealName: 'Clinic Portal Expansion',
		stage: 'Proposal',
		value: 64500,
		probability: 65,
		closeDate: 'Dec 18',
		closeDayOffset: 16,
		ownerId: 'db',
		contactName: 'Dr. Priya Raman',
		contactTitle: 'Chief Technology Officer',
		contactEmail: 'priya.raman@bramblehealth.example',
		region: 'North America',
		seats: 120,
		summary: 'Expanding intake workflows from 6 pilot clinics to all 28 regional care sites.',
		nextStep: 'Review BAA addendum and annual billing cadence with procurement.'
	},
	{
		id: 'd-sable',
		company: 'Sable Robotics',
		dealName: 'Warehouse API Enterprise',
		stage: 'Proposal',
		value: 54200,
		probability: 55,
		closeDate: 'Dec 22',
		closeDayOffset: 20,
		ownerId: 'ro',
		contactName: 'Kenji Watanabe',
		contactTitle: 'VP Engineering',
		contactEmail: 'kenji@sablerobotics.example',
		region: 'APAC / US',
		seats: 95,
		summary: 'Dedicated event stream and hardware audit logging for autonomous fulfillment floors.',
		nextStep: 'Walk through load-test benchmark results with platform engineering.'
	},
	{
		id: 'd-alder',
		company: 'Alder & Finch',
		dealName: 'Multi-Region Billing Pack',
		stage: 'Negotiation',
		value: 42000,
		probability: 75,
		closeDate: 'Dec 9',
		closeDayOffset: 7,
		ownerId: 'hp',
		contactName: 'Martin Lindqvist',
		contactTitle: 'Head of Finance',
		contactEmail: 'm.lindqvist@alderfinch.example',
		region: 'EMEA',
		seats: 75,
		summary: 'Consolidated multi-entity invoicing seats for London, Stockholm, and Berlin teams.',
		nextStep: 'Counter-sign final MSA once VAT schedule is confirmed.'
	},
	{
		id: 'd-tidewater',
		company: 'Tidewater Energy',
		dealName: 'Grid Forecasting Pilot',
		stage: 'Discovery',
		value: 28400,
		probability: 40,
		closeDate: 'Dec 28',
		closeDayOffset: 26,
		ownerId: 'cl',
		contactName: 'Nora Gallagher',
		contactTitle: 'Director of Operations',
		contactEmail: 'n.gallagher@tidewaterenergy.example',
		region: 'North America',
		seats: 45,
		summary: '90-day substation telemetry pilot covering coastal wind dispatch desks.',
		nextStep: 'Finalize data-retention requirements with security architect.'
	},
	{
		id: 'd-hearthstone',
		company: 'Hearthstone Media',
		dealName: 'Editorial Workflow Renewal',
		stage: 'Closing',
		value: 19600,
		probability: 90,
		closeDate: 'Dec 6',
		closeDayOffset: 4,
		ownerId: 'db',
		contactName: 'Samira Haddad',
		contactTitle: 'VP Product',
		contactEmail: 'shaddad@hearthstonemedia.example',
		region: 'North America',
		seats: 60,
		summary: 'Two-year renewal plus 18 additional newsroom production seats.',
		nextStep: 'Confirm PO #HM-4418 receipt and schedule Q1 kickoff.'
	},
	{
		id: 'd-cinder',
		company: 'Cinder Studio',
		dealName: 'Team Analytics Add-On',
		stage: 'Proposal',
		value: 11200,
		probability: 60,
		closeDate: 'Dec 15',
		closeDayOffset: 13,
		ownerId: 'ro',
		contactName: 'Toby Vance',
		contactTitle: 'Design Operations Lead',
		contactEmail: 'toby@cinderstudio.example',
		region: 'EMEA',
		seats: 32,
		summary: 'Self-serve workspace reporting and export permissions for client delivery pods.',
		nextStep: 'Share updated seat-tier quote after design-ops sync.'
	},
	{
		id: 'd-larkspur',
		company: 'Larkspur Bio',
		dealName: 'Lab Compliance Starter',
		stage: 'Discovery',
		value: 4800,
		probability: 35,
		closeDate: 'Dec 30',
		closeDayOffset: 28,
		ownerId: 'cl',
		contactName: 'Dr. Tessa Kowalski',
		contactTitle: 'Lab Operations Lead',
		contactEmail: 'tkowalski@larkspurbio.example',
		region: 'North America',
		seats: 14,
		summary: 'Entry audit-trail package for bench sample intake and reagent inventory.',
		nextStep: 'Run 20-minute technical walkthrough with lab QA team.'
	}
]

export const STAGE_OPTIONS: NestedOptionT[] = [
	{ value: 'all', label: 'All stages' },
	{ value: 'Closing', label: 'Closing' },
	{ value: 'Negotiation', label: 'Negotiation' },
	{ value: 'Proposal', label: 'Proposal' },
	{ value: 'Discovery', label: 'Discovery' }
]

export const DEAL_STAGE_SELECT_OPTIONS: NestedOptionT[] = [
	{ value: 'Discovery', label: 'Discovery' },
	{ value: 'Proposal', label: 'Proposal' },
	{ value: 'Negotiation', label: 'Negotiation' },
	{ value: 'Closing', label: 'Closing' }
]

export const STAGE_TONE: Record<DealStageT, 'primary' | 'secondary' | 'tertiary' | 'success'> = {
	Discovery: 'primary',
	Proposal: 'tertiary',
	Negotiation: 'secondary',
	Closing: 'success'
}

export const STAGE_DEFAULT_PROB: Record<DealStageT, number> = {
	Discovery: 35,
	Proposal: 60,
	Negotiation: 80,
	Closing: 90
}

export const FORECAST_LABELS = ['Nov 16', 'Nov 23', 'Nov 30', 'Dec 7', 'Dec 14', 'Dec 21', 'Dec 28']

export const FORECAST_SERIES: ChartSeriesT[] = [
	{ name: 'Weighted', data: [28, 36, 44, 62, 74, 58, 48], tone: 'secondary' },
	{ name: 'Committed', data: [22, 29, 38, 49, 64, 42, 31], tone: 'tertiary' }
]

export const INITIAL_ACTIVITY: ActivityItemT[] = [
	{
		id: 'a1',
		dealId: 'd-kestrel',
		company: 'Kestrel Logistics',
		heading: 'Kestrel Logistics · Redline returned',
		detail: 'Owen Mercer uploaded final SLA comments; only indemnity cap remains.',
		time: '18m ago',
		tone: 'secondary'
	},
	{
		id: 'a2',
		dealId: 'd-hearthstone',
		company: 'Hearthstone Media',
		heading: 'Hearthstone Media · PO issued',
		detail: 'Samira Haddad confirmed PO #HM-4418 for $19,600 renewal.',
		time: '1h ago',
		tone: 'success'
	},
	{
		id: 'a3',
		dealId: 'd-bramble',
		company: 'Bramble Health',
		heading: 'Bramble Health · Security passed',
		detail: 'Dr. Priya Raman signed off on SOC 2 Type II and encryption review.',
		time: '3h ago',
		tone: 'secondary'
	},
	{
		id: 'a4',
		dealId: 'd-alder',
		company: 'Alder & Finch',
		heading: 'Alder & Finch · MSA reviewed',
		detail: 'Martin Lindqvist approved net-30 billing terms for EMEA entities.',
		time: 'Yesterday',
		tone: 'tertiary'
	},
	{
		id: 'a5',
		dealId: 'd-sable',
		company: 'Sable Robotics',
		heading: 'Sable Robotics · Sandbox live',
		detail: 'Provisioned staging webhook cluster for Kenji Watanabe’s team.',
		time: 'Yesterday',
		tone: 'primary'
	}
]

export const INITIAL_FOLLOW_UPS: FollowUpTaskT[] = [
	{
		id: 'f1',
		dealId: 'd-kestrel',
		label: 'Send revised SLA addendum to Owen Mercer (Kestrel Logistics)',
		due: 'Today',
		isDone: false
	},
	{
		id: 'f2',
		dealId: 'd-alder',
		label: 'Counter-sign MSA for Alder & Finch ($42,000)',
		due: 'Dec 4',
		isDone: false
	},
	{
		id: 'f3',
		dealId: 'd-hearthstone',
		label: 'Confirm PO #HM-4418 with Hearthstone Media billing',
		due: 'Dec 5',
		isDone: true
	}
]

export const formatCurrency = (amount: number): string =>
	new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		maximumFractionDigits: 0
	}).format(amount)

export const repById = (id: string): SalesRepT =>
	SALES_REPS.find((rep) => rep.id === id) ?? SALES_REPS[0]
