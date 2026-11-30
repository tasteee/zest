import { ComponentDoc } from '@app/docs/ComponentDoc'
import { DocExample } from '@app/docs/DocExample'
import { DocsLink } from '@app/docs/DocsLink'
import { RefTable } from '@app/docs/Prose'

export const ZBoxDoc = () => (
	<ComponentDoc
		tag="z-box"
		category="Layout"
		description="The single-purpose box-model primitive: spacing and sizing through attributes, with no flex or grid layout baked in. Compose with z-row, z-column, and z-grid for arrangement."
	>
		<DocExample
			demo="z-box/one-relationship"
			title="Spacing and sizing"
			description="z-box handles inner padding, outer margin, and sizing constraints on a single block without adding flex or grid behavior."
		/>
		<DocExample
			demo="z-box/column"
			title="Directional spacing"
			description="Combine padding-x, padding-y, and individual margin edges using the numeric --space-* scale."
		/>
		<DocExample
			demo="z-box/row-wrap"
			title="Inline boxes"
			description="Add is-inline to switch z-box from block to inline-block inside a wrapping flow."
		/>
		<DocExample
			demo="z-box/responsive-grid"
			title="Compose with z-grid for responsive columns"
			description="Flex and grid live on their dedicated primitives (z-row, z-column, z-grid); z-box supplies shared spacing and sizing."
		/>

		<h2>Display &amp; sizing flags</h2>
		<RefTable
			head={['Attribute', 'Effect']}
			rows={[
				['is-inline', 'switches display from block to inline-block'],
				['does-wrap-text', 'sets white-space: normal'],
				['is-full-width', 'sets width: 100%'],
				['is-full-height', 'sets height: 100%']
			]}
		/>

		<h2>Value attributes</h2>
		<p>
			Spacing attributes map numeric tokens directly to <code>--space-*</code> (for example <code>3</code> →{' '}
			<code>var(--space-3)</code>, <code>1-5</code> → <code>var(--space-1-5)</code>) or pass any explicit CSS length
			through. Sizing treats a bare number as <code>px</code> or accepts any CSS length.
		</p>
		<RefTable
			head={['Attribute', 'Value', 'Description']}
			rows={[
				['padding · padding-x · padding-y · padding-top · …', 'numeric space token or CSS length', 'inner spacing'],
				['margin · margin-x · margin-y · margin-top · …', 'numeric space token or CSS length', 'outer spacing'],
				['width · min-width · max-width · height · min-height · max-height', 'bare number (px) or CSS length', 'sizing']
			]}
		/>

		<h2>When to reach for something else</h2>
		<p>
			For flex or grid arrangement, use the dedicated primitives that build on the same box-model attributes:{' '}
			<DocsLink href="/elements/z-row">z-row</DocsLink>, <DocsLink href="/elements/z-column">z-column</DocsLink>,{' '}
			<DocsLink href="/elements/z-grid">z-grid</DocsLink>, <DocsLink href="/elements/z-center">z-center</DocsLink>.
		</p>
	</ComponentDoc>
)
