import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZInputOtpDoc = () => (
	<ComponentDoc
		tag="z-input-otp"
		category="Forms"
		description="Collect a verification code of a known length. Wait for completion before sending the code for verification."
	>
		<DocExample
			demo="z-input-otp/request-a-numeric-verification-code"
			title="Request a numeric verification code"
			description="Set length and is-numeric for a six-digit code. Pasting fills consecutive cells."
		/>
		<DocExample
			demo="z-input-otp/submit-only-after-completion"
			title="Submit only after completion"
			description="Listen for complete and send event.detail.value for verification."
		/>
	</ComponentDoc>
)
