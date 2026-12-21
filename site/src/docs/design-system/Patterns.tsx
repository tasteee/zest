import { Link } from 'wouter'
import { Article, Code } from '@app/docs/Prose'
import { DocExample } from '@app/docs/DocExample'

export const Patterns = () => (
	<Article eyebrow="Foundations" title="Patterns">
		<z-heading className="DocsHeading2" tag="h2" size="xs" id="form-field">Clear a server error on edit</z-heading>
		<z-text>
			Set the message on the input when the server rejects a value. The field displays it immediately.
			Put a recovery link in <code>error-action</code> so it appears only while the field shows an error.
		</z-text>
		<Code code={`<z-field label="Email">
  <z-input id="email" name="email" type="email" is-required></z-input>
  <z-link slot="error-action" href="/sign-in">Sign in</z-link>
</z-field>`} />
		<Code language="js" code={`const email = document.querySelector('#email')

// After the server rejects this address:
email.setCustomValidity('This email is already registered.')
email.addEventListener('input', () => email.setCustomValidity(''), { once: true })`} />
		<z-text>Clearing the custom message restores the input’s required and email checks. Ignore late responses for values the user has already changed.</z-text>

		<z-heading className="DocsHeading2" tag="h2" size="xs" id="trigger">Confirm a destructive action</z-heading>
		<z-text>
			A button in <code>slot="trigger"</code> opens the <Link href="/elements/z-alert-dialog">alert dialog</Link>.
			Run the delete request in the dialog’s <code>confirm</code> handler. Closing the dialog alone tells you nothing about the choice.
		</z-text>
		<DocExample demo="z-alert-dialog/perform-the-action-only-after" title="Compare confirm and cancel"
			description="Try both paths. The preview logs the result without deleting any data." />
	</Article>
)
