import { useState, type FormEvent } from 'react'
import '@tasteee/zest'

const MISMATCH_MESSAGE = 'Passwords don’t match.'

const preventSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault()

export const Example = () => {
  const [password, setPassword] = useState('')
  const [isMismatched, setIsMismatched] = useState(false)

  const handlePasswordInput = (event: CustomEvent<{ value: string }>) => setPassword(event.detail.value)

  // show the mismatch after the second field is filled, not while typing
  const handleConfirmChange = (event: CustomEvent<{ value: string }>) => {
    const doesMatch = event.detail.value === password
    setIsMismatched(!doesMatch)
  }

  const confirmError = isMismatched ? MISMATCH_MESSAGE : ''

  return (
    <z-card gap="5" style={{ width: 'min(24rem, 100%)', padding: '1.75rem' }}>
      <z-column gap="1">
        <z-heading size="xs" tag="h2">Choose a new password</z-heading>
        <z-text size="sm" color="muted">Use at least 8 characters.</z-text>
      </z-column>
      <form onSubmit={preventSubmit}>
        <z-column gap="4">
          <z-field label="New password">
            <z-input
              type="password"
              name="password"
              autocomplete="new-password"
              oninput={handlePasswordInput}
            />
          </z-field>
          <z-field label="Confirm password">
            <z-input
              type="password"
              name="confirm"
              autocomplete="new-password"
              custom-validity={confirmError || undefined}
              onchange={handleConfirmChange}
            />
          </z-field>
          <z-button type="submit" tone="secondary" isFullWidth>Update password</z-button>
        </z-column>
      </form>
    </z-card>
  )
}
