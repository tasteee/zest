import { useEffect, useRef, useState } from 'react'
import { RocketLaunch } from '@phosphor-icons/react'
import { toaster, type ChartSeriesT, type NestedOptionT } from '@tasteee/zest'

/*
 * Hero Product Preview — one substantial, full-scale interactive workspace
 * built from real Zest elements at default scale (`md` controls, default type
 * ramp, generous spacing). No tiny shrunken widgets or monospace headings.
 */

type PreviewTabT = 'overview' | 'settings' | 'access'

const TRAFFIC_LABELS = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00']

const TRAFFIC_SERIES: ChartSeriesT[] = [
	{ name: 'Edge requests', data: [480, 560, 840, 1180, 1290, 1380, 1420], tone: 'secondary' },
	{ name: 'Cache hits', data: [420, 495, 760, 1070, 1185, 1270, 1310], tone: 'tertiary' }
]

const REGION_OPTIONS: NestedOptionT[] = [
	{ value: 'iad-01', label: 'US East (iad-01)' },
	{ value: 'fra-02', label: 'EU Central (fra-02)' },
	{ value: 'sfo-03', label: 'US West (sfo-03)' }
]

const formatRequests = (value: number) => `${value}k`

const useElementEvent = <T = unknown>(
	ref: React.RefObject<HTMLElement | null>,
	name: string,
	handler: (event: CustomEvent<T>) => void
) => {
	const latest = useRef(handler)
	latest.current = handler
	useEffect(() => {
		const el = ref.current
		if (!el) return
		const listener = (event: Event) => latest.current(event as CustomEvent<T>)
		el.addEventListener(name, listener)
		return () => el.removeEventListener(name, listener)
	}, [ref, name])
}

export const ShowcaseWorkbench = () => {
	const [tab, setTab] = useState<PreviewTabT>('overview')
	const [deployCount, setDeployCount] = useState(42)
	const [isDeploying, setIsDeploying] = useState(false)
	const [isPromoted, setIsPromoted] = useState(false)

	// Settings tab state
	const [projectName, setProjectName] = useState('acme-edge')
	const [region, setRegion] = useState('iad-01')
	const [canaryWeight, setCanaryWeight] = useState(25)
	const [autoRollback, setAutoRollback] = useState(true)
	const [edgeCache, setEdgeCache] = useState(true)

	// Access tab state (Rule 18 single-validity demo)
	const [email, setEmail] = useState('ops@acme.example')
	const [isEmailTaken, setIsEmailTaken] = useState(true)
	const [role, setRole] = useState('editor')
	const [otp, setOtp] = useState('')
	const [isOtpVerified, setIsOtpVerified] = useState(false)

	const tabsRef = useRef<HTMLElement>(null)
	const projectRef = useRef<HTMLElement>(null)
	const regionRef = useRef<HTMLElement>(null)
	const canaryRef = useRef<HTMLElement>(null)
	const emailRef = useRef<HTMLElement>(null)
	const roleRef = useRef<HTMLElement>(null)
	const otpRef = useRef<HTMLElement>(null)

	useElementEvent<{ value?: string }>(tabsRef, 'change', (e) => {
		const next = e.detail?.value
		if (next === 'overview' || next === 'settings' || next === 'access') setTab(next)
	})
	useElementEvent<{ value?: string }>(projectRef, 'input', (e) => setProjectName(e.detail?.value ?? ''))
	useElementEvent<{ value?: string }>(regionRef, 'change', (e) => {
		if (e.detail?.value) setRegion(e.detail.value)
	})
	useElementEvent<{ value?: number }>(canaryRef, 'input', (e) => {
		if (typeof e.detail?.value === 'number') setCanaryWeight(e.detail.value)
	})
	useElementEvent<{ value?: string }>(emailRef, 'input', (e) => {
		const val = e.detail?.value ?? ''
		setEmail(val)
		setIsEmailTaken(val.trim().toLowerCase() === 'ops@acme.example')
	})
	useElementEvent<{ value?: string }>(roleRef, 'change', (e) => {
		if (e.detail?.value) setRole(e.detail.value)
	})
	useElementEvent<{ value?: string }>(otpRef, 'change', (e) => {
		const val = e.detail?.value ?? ''
		setOtp(val)
		if (val.length < 6) setIsOtpVerified(false)
	})
	useElementEvent<{ value?: string }>(otpRef, 'complete', (e) => {
		setOtp(e.detail?.value ?? '')
		setIsOtpVerified(true)
		toaster.show({
			tone: 'success',
			title: 'Verification complete',
			description: 'Hardware-backed session unlocked.'
		})
	})

	const handleDeploy = () => {
		if (isDeploying) return
		setIsDeploying(true)
		const nextVersion = `v2.18.${deployCount + 1}`
		const task = new Promise<string>((resolve) => {
			window.setTimeout(() => {
				setDeployCount((c) => c + 1)
				setIsDeploying(false)
				resolve(nextVersion)
			}, 950)
		})
		toaster.promise(task, {
			loading: { title: `Deploying ${nextVersion}`, description: 'Rolling out across 18 edge locations…' },
			success: (ver) => ({ title: `Release ${ver} live`, description: 'All regions healthy with zero dropped requests.' }),
			error: { title: 'Deployment cancelled' }
		})
	}

	const emailError = isEmailTaken ? 'That email is already registered.' : ''

	return (
		<section className="HeroPreviewSection" aria-labelledby="hero-preview-heading">
			<z-surface level="1" isBordered radius="xl" padding="6" className="HeroPreviewSurface">
				<z-column gap="6" isFullWidth>
					{/* Top workspace header */}
					<z-row alignsX="between" alignsY="center" doesWrap gap="4" isFullWidth>
						<z-column gap="1">
							<z-row alignsY="center" gap="3" doesWrap>
								<z-heading id="hero-preview-heading" tag="h2" size="md">
									Acme Production
								</z-heading>
								<z-status-dot status="online" doesPulse label="Healthy" />
							</z-row>
							<z-text color="muted" size="sm">
								Release pipeline, traffic telemetry, and access controls built with Zest.
							</z-text>
						</z-column>

						<z-row alignsY="center" gap="3" doesWrap>
							<z-avatar-stack max={3}>
								<z-avatar initials="EV" name="Elena Vance" status="online" />
								<z-avatar initials="MC" name="Marcus Chen" status="online" />
								<z-avatar initials="ST" name="Sora Takahashi" status="busy" />
								<z-avatar initials="NO" name="Nadia Okafor" />
							</z-avatar-stack>
							<z-theme-switcher size="sm" />
							<z-button kind="solid" tone="primary" isLoading={isDeploying} onClick={handleDeploy}>
								<RocketLaunch slot="start" size={16} weight="bold" aria-hidden="true" />
								Deploy v2.18.{deployCount + 1}
							</z-button>
						</z-row>
					</z-row>

					{/* Navigation tabs */}
					<z-tabs ref={tabsRef as never} value={tab} kind="underline">
						<z-tab value="overview">Overview</z-tab>
						<z-tab value="settings">Configuration</z-tab>
						<z-tab value="access">Access &amp; Validation</z-tab>
					</z-tabs>

					{/* Tab 1: Overview */}
					{tab === 'overview' && (
						<z-column gap="6" isFullWidth>
							<z-grid columns="1" mediumColumns="3" gap="4" isFullWidth>
								<z-card gap="2">
									<z-row alignsX="between" alignsY="center" isFullWidth>
										<z-text size="sm" color="muted">Availability</z-text>
										<z-badge tone="success" size="sm">SLA met</z-badge>
									</z-row>
									<z-stat value="99.98%" label="30-day rolling uptime" size="lg" />
								</z-card>

								<z-card gap="2">
									<z-row alignsX="between" alignsY="center" isFullWidth>
										<z-text size="sm" color="muted">Throughput</z-text>
										<z-badge tone="secondary" size="sm">+14.2%</z-badge>
									</z-row>
									<z-stat value="1.42M" label="Requests per minute" size="lg" color="secondary" />
								</z-card>

								<z-card gap="2">
									<z-row alignsX="between" alignsY="center" isFullWidth>
										<z-text size="sm" color="muted">Global P95</z-text>
										<z-badge tone="tertiary" size="sm">-3.1 ms</z-badge>
									</z-row>
									<z-stat value="18 ms" label="Across 18 edge regions" size="lg" />
								</z-card>
							</z-grid>

							<z-card gap="4">
								<z-row alignsX="between" alignsY="center" doesWrap gap="3" isFullWidth>
									<z-column gap="1">
										<z-heading tag="h3" size="xs">Edge Traffic &amp; Cache Ratio</z-heading>
										<z-text size="sm" color="muted">
											Hover or use arrow keys to inspect intervals. Click a legend item to toggle a series.
										</z-text>
									</z-column>
									<z-badge tone="secondary" size="sm">v2.18.{deployCount}</z-badge>
								</z-row>
								<z-chart
									type="area"
									curve="smooth"
									height="240px"
									labels={TRAFFIC_LABELS}
									series={TRAFFIC_SERIES}
									doesShowGrid
									doesShowYAxis
									doesShowLegend
									formatValue={formatRequests}
								/>
							</z-card>

							<z-alert
								tone={isPromoted ? 'success' : 'secondary'}
								heading={isPromoted ? 'Production rollout at 100%' : `Canary rollout active at ${canaryWeight}%`}
							>
								{isPromoted
									? `Release v2.18.${deployCount} is now serving all production traffic with zero errors.`
									: `Release v2.18.${deployCount} is receiving ${canaryWeight}% of live traffic before full promotion.`}
								{!isPromoted && (
									<z-button
										slot="actions"
										size="sm"
										kind="outline"
										onClick={() => {
											setIsPromoted(true)
											toaster.show({
												tone: 'success',
												title: 'Promoted to 100%',
												description: `Release v2.18.${deployCount} is now live globally.`
											})
										}}
									>
										Promote to 100%
									</z-button>
								)}
							</z-alert>
						</z-column>
					)}

					{/* Tab 2: Configuration */}
					{tab === 'settings' && (
						<z-grid columns="1" mediumColumns="2" gap="6" isFullWidth>
							<z-card gap="5">
								<z-heading tag="h3" size="xs">Deployment Target</z-heading>
								<z-field label="Service name" description="Used for routing domains and telemetry logs.">
									<z-input ref={projectRef as never} value={projectName} canClear isRequired />
								</z-field>
								<z-field label="Primary region">
									<z-select ref={regionRef as never} value={region} options={REGION_OPTIONS} />
								</z-field>
								<z-field label="Canary traffic weight">
									<z-slider
										ref={canaryRef as never}
										value={canaryWeight}
										min={5}
										max={100}
										step={5}
										valueSuffix="%"
										tone="secondary"
										doesShowValue
									/>
								</z-field>
							</z-card>

							<z-card gap="5">
								<z-heading tag="h3" size="xs">Safeguards</z-heading>
								<z-column gap="4" isFullWidth>
									<z-switch
										isChecked={autoRollback}
										label="Automatic rollback on 5xx spikes"
										onClick={() => setAutoRollback((v) => !v)}
									/>
									<z-switch
										isChecked={edgeCache}
										label="Pre-warm edge caches before cutover"
										onClick={() => setEdgeCache((v) => !v)}
									/>
									<z-meter
										label="Monthly compute budget"
										value={68}
										min={0}
										max={100}
										high={85}
										optimum={50}
										segments={10}
										tone="success"
										valueSuffix="%"
										doesShowValue
									/>
								</z-column>
								<z-spacer can-grow />
								<z-row alignsX="end" gap="3" isFullWidth>
									<z-button
										kind="outline"
										onClick={() => {
											setProjectName('acme-edge')
											setRegion('iad-01')
											setCanaryWeight(25)
										}}
									>
										Reset
									</z-button>
									<z-button
										kind="solid"
										tone="primary"
										onClick={() =>
											toaster.show({
												tone: 'success',
												title: 'Configuration saved',
												description: `${projectName || 'acme-edge'} updated in ${region}.`
											})
										}
									>
										Save changes
									</z-button>
								</z-row>
							</z-card>
						</z-grid>
					)}

					{/* Tab 3: Access & Validation */}
					{tab === 'access' && (
						<z-grid columns="1" mediumColumns="2" gap="6" isFullWidth>
							<z-card gap="5">
								<z-column gap="1">
									<z-heading tag="h3" size="xs">Invite Member</z-heading>
									<z-text size="sm" color="muted">
										Controls own validity; fields reflect it and render actionable follow-ups.
									</z-text>
								</z-column>

								<z-field label="Work email" description="Edit the address to clear the server error immediately.">
									<z-input
										ref={emailRef as never}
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
										onClick={() => {
											setEmail('maya@acme.example')
											setIsEmailTaken(false)
										}}
									>
										Use available email
									</z-button>
								</z-field>

								<z-fieldset legend="Member role">
									<z-radio-group ref={roleRef as never} value={role} isHorizontal>
										<z-radio value="viewer" label="Viewer" />
										<z-radio value="editor" label="Editor" />
										<z-radio value="admin" label="Admin" />
									</z-radio-group>
								</z-fieldset>

								<z-checkbox isChecked label="Require hardware passkey for deploys" />
							</z-card>

							<z-card gap="5">
								<z-column gap="1">
									<z-heading tag="h3" size="xs">Two-Factor Verification</z-heading>
									<z-text size="sm" color="muted">
										Enter any six digits or autofill to test the completion event.
									</z-text>
								</z-column>

								<z-input-otp
									ref={otpRef as never}
									length={6}
									value={otp}
									aria-label="Six-digit verification code"
								/>

								{isOtpVerified ? (
									<z-alert tone="success" heading="Passkey challenge verified">
										Code {otp} confirmed. Write permissions granted for this session.
									</z-alert>
								) : (
									<z-row alignsX="between" alignsY="center" doesWrap gap="3" isFullWidth>
										<z-text size="sm" color="muted">Supports paste and arrow keys.</z-text>
										<z-button
											size="sm"
											kind="outline"
											onClick={() => {
												setOtp('482910')
												setIsOtpVerified(true)
												toaster.show({ tone: 'success', title: 'Code verified' })
											}}
										>
											Autofill demo code
										</z-button>
									</z-row>
								)}
							</z-card>
						</z-grid>
					)}
				</z-column>
			</z-surface>
		</section>
	)
}
