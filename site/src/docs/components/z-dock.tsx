import { ComponentDoc, ComponentPart } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZDockDoc = () => (
	<ComponentDoc
		tag="z-dock"
		partTags={['z-dock-item']}
		description="Keep a handful of frequent destinations within reach. Use z-sidebar for grouped navigation or long labels."
	>
		<DocExample
			demo="z-dock/compose-with-dock-items"
			title="Label each icon"
			description="Give each z-dock-item a label. It names the icon for screen readers and appears on hover."
		/>
		<DocExample
			demo="z-dock/tune-the-physical-footprint"
			title="Adjust icon size and spacing"
			description="Set item-size and gap with CSS lengths. Adjust magnification to control how much icons grow on hover."
		/>
		<DocExample
			demo="z-dock/floating"
			title="Pin the dock to the viewport"
			description="is-floating fixes the dock to the bottom center of the viewport. This preview acts as its own viewport, so the dock floats inside it instead of over the docs."
			isContained
		/>
		<ComponentPart
			tag="z-dock-item"
			description="Use a dock item for a destination or a command."
		>
			<DocExample
				demo="z-dock-item/use-a-label-and-active"
				title="Use a label and active marker"
				description="The label becomes the accessible name and hover tooltip. is-active adds the small current-location marker."
			/>
			<DocExample
				demo="z-dock-item/choose-link-or-command-semantics"
				title="Choose link or command semantics"
				description="href renders a real link. Without it, the item is a button and emits select for application-controlled commands."
			/>
		</ComponentPart>
	</ComponentDoc>
)
