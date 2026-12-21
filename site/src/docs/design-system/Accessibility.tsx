import { Link } from 'wouter'
import { Article, RefTable } from '@app/docs/Prose'
import { MarkupCode } from '@app/docs/frameworks/MarkupCode'

export const Accessibility = () => (
	<Article eyebrow="Foundations" title="Accessibility" lede="Check what people can hear, reach and activate in the interface you build.">
		<z-heading className="DocsHeading2" tag="h2" size="xs">Name each control</z-heading>
		<z-text>
			Wrap a single input in <Link href="/elements/z-field">z-field</Link>. Click the label to check that focus moves to the input.
			In the accessibility tree, check that the input has the same name as the visible label.
		</z-text>
		<MarkupCode html={`<z-field label="Project name" description="Shown in the project list.">
  <z-input name="project" is-required></z-input>
</z-field>`} />
		<z-text>For an icon button, name the action on the button and hide the decorative glyph from assistive technology.</z-text>
		<MarkupCode html={`<z-button is-icon aria-label="Close preview">
  <span aria-hidden="true">×</span>
</z-button>`} />

		<z-heading className="DocsHeading2" tag="h2" size="xs">Test without a pointer</z-heading>
		<RefTable head={['Try', 'Check']} rows={[
			['Tab / Shift+Tab', 'Focus stays visible, follows the reading order and skips disabled controls.'],
			['Arrow keys', 'In a toolbar, focus moves between enabled actions without invoking them.'],
			['Space / Enter', 'The focused button activates once.'],
			['Escape', 'Closing a dialog returns focus to the button that opened it.']
		]} />
		<z-text>Check the Keyboard section of the element reference for controls with their own navigation, such as <Link href="/elements/z-tabs">tabs</Link>.</z-text>

		<z-heading className="DocsHeading2" tag="h2" size="xs">Keep errors available</z-heading>
		<z-text>
			Submit an empty required input. Check that the field displays the error and that a screen reader announces it when you return to the input.
			For a server error, <Link href="/foundations/patterns">set custom validity</Link> so the message stays with the field.
		</z-text>
		<z-heading className="DocsHeading2" tag="h2" size="xs">Check theme changes</z-heading>
		<z-text>Test the focus ring and text against the actual background in both themes. Enable reduced motion and check that <Link href="/foundations/motion">custom transitions</Link> respect it.</z-text>
	</Article>
)
