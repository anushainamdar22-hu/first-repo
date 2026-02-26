/**
 * ErrorMessage — Clear explanation, how to fix, never blame the user
 */

import React from 'react'

export function ErrorMessage({ title = 'Something went wrong', message, action }) {
  return (
    <div
      style={{
        padding: 'var(--space-md)',
        border: 'var(--border-default)',
        borderRadius: 'var(--radius-md)',
        borderLeftWidth: '4px',
        borderLeftColor: 'var(--color-accent)',
        background: 'var(--color-bg)',
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 'var(--space-xs)' }}>{title}</div>
      <p style={{ margin: 0, fontSize: '15px', opacity: 0.9 }}>{message}</p>
      {action && <div style={{ marginTop: 'var(--space-sm)' }}>{action}</div>}
    </div>
  )
}
