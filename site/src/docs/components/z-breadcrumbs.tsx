import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'

export const ZBreadcrumbsDoc = () => (
	<ComponentDoc
		tag="z-breadcrumbs"
		partTags={['z-breadcrumb-item']}
		category="Navigation"
		description="Show the path to a nested page and let readers return to a parent without retracing their browsing history."
	>
		<DocExample
			demo="z-breadcrumbs/show-the-current-location"
			title="Show the current location"
			description="Link each parent page. The last item is marked as current automatically."
		/>
		<DocExample
			demo="z-breadcrumbs/collapse-a-long-hierarchy"
			title="Collapse a long hierarchy"
			description="Set max to keep the first and last few items visible and replace the middle of the trail with an ellipsis."
		/>
		<DocExample
			demo="z-breadcrumbs/route-imperatively-when-there-is"
			title="Handle navigation in your router"
			description="Crumbs without href emit navigate with the label and original index, so routers can own navigation."
		/>
	</ComponentDoc>
)
